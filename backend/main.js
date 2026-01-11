console.log("main.js running");
console.log("Pose:", typeof Pose);
console.log("drawLandmarks:", typeof drawLandmarks);

const img = document.getElementById("input");
const canvas = document.getElementById("out");
const ctx = canvas.getContext("2d");
const jsonEl = document.getElementById("json");

const pose = new Pose({
  locateFile: (file) => `./node_modules/@mediapipe/pose/${file}`,
});

pose.setOptions({
  staticImageMode: true,
  modelComplexity: 1,
  smoothLandmarks: false,
  minDetectionConfidence: 0.5,
  minTrackingConfidence: 0.5,
});

pose.onResults((results) => {
  console.log("onResults fired", !!results.poseLandmarks);

  canvas.width = results.image.width;
  canvas.height = results.image.height;
  ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

  if (!results.poseLandmarks) {
    jsonEl.textContent = "No pose detected.";
    return;
  }

  drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS);
  drawLandmarks(ctx, results.poseLandmarks);

  const lm = results.poseLandmarks;
  const feetAndKnees = {
    left_knee: lm[25],
    right_knee: lm[26],
    left_ankle: lm[27],
    right_ankle: lm[28],
    left_heel: lm[29],
    right_heel: lm[30],
    left_toe: lm[31],
    right_toe: lm[32],
  };

  let angleDeg = 0;
  let leftFootDown = true;
  // ************************* Doing math *************************
    // angle between vectors = arccos( (a dot b) / (|a||b|) )
    if ( leftFootDown ) {
      const { left_knee, left_ankle, left_heel } = feetAndKnees;
      const xKnee = left_knee.x;
      const yKnee = left_knee.y;

      const xAnkle = left_ankle.x;
      const yAnkle = left_ankle.y;

      const xHeel = left_heel.x;
      const yHeel = left_heel.y;

      const vHA = { x: xAnkle - xHeel , y: yAnkle - yHeel };
      const vAK = { x: xKnee - xAnkle , y: yKnee - yAnkle };

      const dotProduct = (vHA.x * vAK.x) + (vHA.y * vAK.y);
      const magnitudeHA = Math.sqrt( ( vHA.x * vHA.x ) + ( vHA.y * vHA.y ) );
      const magnitudeAK = Math.sqrt( ( vAK.x * vAK.x ) + ( vAK.y * vAK.y ) );

      if (magnitudeHA > 1e-9 && magnitudeAK > 1e-9) {
      // clamp to avoid NaN
      const cosTheta = Math.max(-1 , Math.min(1, dotProduct / (magnitudeHA * magnitudeAK)));
      const angleRad = Math.acos(cosTheta);
      angleDeg = angleRad * 180 / Math.PI; // output
      console.log("Angle (degrees):", angleDeg);
      };
    }
    else {
      const { right_knee, right_ankle, right_heel } = feetAndKnees;
      const xKnee = right_knee.x;
      const yKnee = right_knee.y;

      const xAnkle = right_ankle.x;
      const yAnkle = right_ankle.y;

      const xHeel = right_heel.x;
      const yHeel = right_heel.y;

      const vHA = { x: xAnkle - xHeel , y: yAnkle - yHeel };
      const vAK = { x: xKnee - xAnkle , y: yKnee - yAnkle };

      const dotProduct = (vHA.x * vAK.x) + (vHA.y * vAK.y);
      const magnitudeHA = Math.sqrt( ( vHA.x * vHA.x ) + ( vHA.y * vHA.y ) );
      const magnitudeAK = Math.sqrt( ( vAK.x * vAK.x ) + ( vAK.y * vAK.y ) );

      if (magnitudeHA > 1e-9 && magnitudeAK > 1e-9) {
      // clamp to avoid NaN
      const cosTheta = Math.max(-1 , Math.min(1, dotProduct / (magnitudeHA * magnitudeAK)));
      const angleRad = Math.acos(cosTheta);
      angleDeg = angleRad * 180 / Math.PI; // output
      console.log("Angle (degrees):", angleDeg);
    }
  }
  // ************************* Doing math *************************

  let haveCondition = true;

  if ( angleDeg < 8 ) {
    haveCondition = false;
  }
  //jsonEl.textContent = JSON.stringify(feetAndKnees, null, 2);
});

async function runOnce() {
  if (!img.complete) {
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });
  }
  await pose.send({ image: img });
}

runOnce();