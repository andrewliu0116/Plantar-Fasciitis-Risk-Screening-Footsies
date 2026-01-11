import { useState } from "react";

type TutorialItem = {
  id: string;
  question: string;
  answer: string;
  image?: string;
};

const ITEMS: TutorialItem[] = [
  {
    id: "record",
    question: "How do I record the video?",
    answer:
      "Use your phone's camera app or any video recording tool to capture a demo of you walking away from the camera. Make sure to record a clear view of your whole body when walking. We recommend recording in a well-lit area and keeping the camera steady for the best results. Please be barefoot to ensure the system can analyze your foot movements accurately.",
  },
  {
    id: "record",
    question: "How do I edit the video?",
    answer:
      "Find a frame in the video where either your left or right foot is completely on the floor (heel and toes on the floor), just before your foot leaves the ground. Save this frame.",
  },
  {
    id: "upload",
    question: "How do I upload the photo?",
    answer:
      "Go to the Upload page under Analyze, follow the instructions, and upload your photo when prompted. Choose which foot is down. You'll then see results and guidance.",
  },
];

export default function TutorialPage() {
  const [openId, setOpenId] = useState<string | null>(ITEMS[0]?.id ?? null);

  return (
    <div className="tutorial-page">
      <div className="tutorial-hero">
        <h1 className="tutorial-title">Tutorial</h1>
        <p className="tutorial-subtitle">Select a question to explore answers.</p>
      </div>

      <div className="tutorial-content">
        {ITEMS.map((item) => (
          <TutorialCard
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={() => setOpenId(openId === item.id ? null : item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function TutorialCard({
  item,
  isOpen,
  onToggle,
}: {
  item: TutorialItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <section className="tutorial-card">
      <button
        className="tutorial-card-header"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`panel-${item.id}`}
        type="button"
      >
        <span className="tutorial-question">{item.question}</span>
        <span className="tutorial-chevron" aria-hidden="true">
          {isOpen ? "▲" : "▼"}
        </span>
      </button>

      {isOpen && (
        <div className="tutorial-card-body" id={`panel-${item.id}`}>
          {item.image && <img className="tutorial-image" src={item.image} alt="" />}
          <p className="tutorial-answer">{item.answer}</p>
        </div>
      )}
    </section>
  );
}