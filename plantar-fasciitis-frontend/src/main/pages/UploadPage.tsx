import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { DragEvent, ChangeEvent } from "react";

import { Pose, POSE_CONNECTIONS, type Results } from "@mediapipe/pose";
import { drawConnectors, drawLandmarks } from "@mediapipe/drawing_utils";

type SelectedFile = {
  file: File;
  previewUrl?: string;
};

type UploadResponse = {
  filename?: string;
  error?: string;
};

export default function UploadPage() {
  const inputRef = useRef<HTMLInputElement | null>(null);

  // For running pose on the uploaded image:
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selected, setSelected] = useState<SelectedFile | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  type FootSide = "left" | "right";
  const [footDown, setFootDown] = useState<FootSide | null>(null);



  // Pose outputs:
  const [angleDeg, setAngleDeg] = useState<number | null>(null);
  const [haveCondition, setHaveCondition] = useState<boolean | null>(null);

  function openFilePicker() {
    setError(null);
    inputRef.current?.click();
  }

  function handleFile(file: File) {
    setError(null);

    const maxBytes = 200 * 1024 * 1024; // 200 MB
    if (file.size > maxBytes) {
      setError("File is too large. Please upload a file under 200 MB.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (JPG, PNG, etc).");
      return;
    }

    setSelected({ file });
  }

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // allow selecting same file again
    e.target.value = "";
  }

  function onDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }

  function onDragLeave(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function clearSelected() {
    setFootDown("left");
    setSelected(null);
    setUploadedUrl(null);
    setAngleDeg(null);
    setHaveCondition(null);
    setError(null);
  }

  // Create Pose instance once.
  const pose = useMemo(() => {
    const p = new Pose({
      // IMPORTANT: use CDN so Vite can load assets
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
    });

    p.setOptions({
      modelComplexity: 1,
      smoothLandmarks: false,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });




    p.onResults((results: Results) => {
      const canvas = canvasRef.current;
      const inputImg = imgRef.current;
      if (!canvas || !inputImg) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = inputImg.naturalWidth || inputImg.width;
      canvas.height = inputImg.naturalHeight || inputImg.height;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const src = results.image as unknown as CanvasImageSource;
      ctx.drawImage(src, 0, 0, canvas.width, canvas.height);

      if (!results.poseLandmarks) {
        setAngleDeg(null);
        setHaveCondition(null);
        return;
      }

      drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS);
      drawLandmarks(ctx, results.poseLandmarks);

      const lm = results.poseLandmarks;

      if (footDown === null) {
        setAngleDeg(null);
        setHaveCondition(null);
        return;
      }

      const knee  = footDown === "left" ? lm[25] : lm[26];
      const ankle = footDown === "left" ? lm[27] : lm[28];
      const heel  = footDown === "left" ? lm[29] : lm[30];


      const vHA = { x: ankle.x - heel.x, y: ankle.y - heel.y };
      const vAK = { x: knee.x - ankle.x, y: knee.y - ankle.y };


      const dot = vHA.x * vAK.x + vHA.y * vAK.y;
      const magHA = Math.hypot(vHA.x, vHA.y);
      const magAK = Math.hypot(vAK.x, vAK.y);

      if (magHA > 1e-9 && magAK > 1e-9) {
        const cos = Math.max(-1, Math.min(1, dot / (magHA * magAK)));
        const deg = (Math.acos(cos) * 180) / Math.PI;

        setAngleDeg(deg);
        setHaveCondition(deg >= 8);
      } else {
        setAngleDeg(null);
        setHaveCondition(null);
      }
    });

    return p;
  }, [footDown]);


  // When uploadedUrl changes, load the image element and run pose on it.
  useEffect(() => {
    if (!uploadedUrl) return;
    const img = imgRef.current;
    if (!img) return;

    // Reset outputs while loading new image
    setAngleDeg(null);
    setHaveCondition(null);

    const run = async () => {
      try {
        await pose.send({ image: img });
      } catch (e) {
        console.error("pose.send failed:", e);
        setError("Pose processing failed. Check console for details.");
      }
    };

    if (img.complete) {
      void run();
    } else {
      img.onload = () => void run();
      img.onerror = () => setError("Failed to load the uploaded image.");
    }
  }, [uploadedUrl, pose, footDown]);


  async function handleSubmit() {
    if (!selected) {
      alert("Please upload a file");
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadSuccess(false);

    try {
      const formData = new FormData();
      formData.append("file", selected.file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      // Read response once
      const raw = await response.text();

      let data: UploadResponse = {};
      if (raw) {
        try {
          data = JSON.parse(raw) as UploadResponse;
        } catch {
          // not JSON
        }
      }

      if (!response.ok) {
        throw new Error(data.error || `Upload failed (${response.status})`);
      }

      const filename = data.filename;
      if (!filename) {
        throw new Error("Upload succeeded but backend did not return a filename.");
      }

      setUploadSuccess(true);

      // IMPORTANT:
      // This assumes you added Vite proxy for /files -> backend (localhost:3001)
      // OR you can use full URL: `http://localhost:3001/files/${filename}`
      setUploadedUrl(`/files/${filename}`);

      // Clear the selected file after successful upload
      setTimeout(() => {
        setSelected(null);
        setUploadSuccess(false);
      }, 1500);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to upload file. Make sure the backend server is running.";
      setError(message);
      console.error("Upload error:", err);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="upload-page">
      <div className="upload-hero">
        <p className="upload-subtitle">
          Not sure what to upload? Read the <Link to="/tutorial">tutorial</Link>{" "}
          for step-by-step instructions.
        </p>
      </div>

      <div className="upload-content">
        {!selected && (
          <div
            className={`upload-dropzone ${isDragging ? "dragging" : ""}`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
          >
            <input
              ref={inputRef}
              type="file"
              className="upload-hidden-input"
              onChange={onInputChange}
              accept="image/*"
            />

            <button type="button" className="upload-button" onClick={openFilePicker}>
              <UploadIcon />
              <span>Upload</span>
            </button>

            <div className="upload-hint">or drag & drop a file here</div>
          </div>
        )}

        {error && <div className="upload-error">{error}</div>}

        {uploadSuccess && (
          <div
            className="upload-success"
            style={{
              marginTop: "1rem",
              background: "white",
              borderLeft: "4px solid #4caf50",
              padding: "0.75rem 1rem",
              borderRadius: "8px",
              color: "#2e7d32",
            }}
          >
            File saved successfully!
          </div>
        )}

        {selected && (
          <div className="upload-filecard">
            <div>
              <div className="upload-filename">{selected.file.name}</div>
              <div className="upload-filesize">{formatBytes(selected.file.size)}</div>
            </div>

            <button type="button" className="upload-clear" onClick={clearSelected}>
              Remove
            </button>
          </div>
        )}

        <button
          type="button"
          className="upload-submit"
          onClick={handleSubmit}
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Submit"}
        </button>

        {/* --- Pose result section --- */}
        {uploadedUrl && (
          
          <div style={{ marginTop: "1.25rem" }}>
            {/* Hidden image used as MediaPipe input */}
            <img
              ref={imgRef}
              src={uploadedUrl}
              alt="Uploaded"
              style={{ display: "none" }}
              crossOrigin="anonymous"
            />
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
  <button
    type="button"
    onClick={() => setFootDown("left")}
    style={{
      padding: "8px 12px",
      borderRadius: 10,
      border: "1px solid #ccc",
      background: footDown === "left" ? "#e6f0ff" : "white",
      color: "#000",
      cursor: "pointer",
    }}
  >
    Left foot down
  </button>

  <button
    type="button"
    onClick={() => setFootDown("right")}
    style={{
      padding: "8px 12px",
      borderRadius: 10,
      border: "1px solid #ccc",
      background: footDown === "right" ? "#e6f0ff" : "white",
      color: "#000",
      cursor: "pointer",
    }}
  >
    Right foot down
  </button>
</div>

            <canvas ref={canvasRef} style={{ maxWidth: "100%", borderRadius: 12 }} />

            <div style={{ marginTop: 10 }}>
  {footDown === null ? (
    <div style={{ opacity: 0.85 }}>Choose which foot is down to compute the angle.</div>
  ) : angleDeg === null ? (
    <div style={{ opacity: 0.85 }}>No pose detected (or still processing)…</div>
  ) : (
    <div>
      <div>Angle: {angleDeg.toFixed(2)}°</div>
      <div>Condition: {haveCondition ? "YES" : "NO"}</div>
<div style={{ opacity: 0.85 }}>
  {haveCondition
    ? "A risk of overpronation, a common symptom of plantar fasciitis, has been detected based on your angle threshold."
    : "No risk of overpronation, a common symptom of plantar fasciitis, has been detected based on your angle threshold. However, our resources remain available should you wish to review them."}
</div>

<div style={{ marginTop: 10, opacity: 0.9 }}>
    <strong>Next steps:</strong>
    <p>
            Overpronation is just one indicator of plantar fasciitis. 

            If you believe you may have plantar fasciitis, see {" "}
            <Link to="/treatment">the treatment page</Link>{" "} for recommendations. 
          </p>
  </div>


    </div>
  )}
</div>

          </div>
        )}
      </div>
    </div>
  );
}

function UploadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 16V4m0 0 4 4m-4-4-4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function formatBytes(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit++;
  }
  return `${size.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}
