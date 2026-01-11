import { Link } from "react-router-dom";

export default function ResultsPage() {
  const hasOverpronation = true;

  return (
    <div className="treatment-page">
      <div className="treatment-hero">
        <h1 className="treatment-title">Your Results</h1>
        <p className="treatment-intro">
          This result is only a prediction. Please seek professional medical advice to confirm the diagnosis.
        </p>
      </div>

      <article className="treatment-content">

        <section>
          <h2>
            {hasOverpronation
              ? "We have detected a common symptom of plantar fasciitis, overpronation, in your walking."
              : "We have not detected a common symptom of plantar fasciitis, overpronation, in your walking."}
          </h2>
          <p>
            However, overpronation is just one indicator of plantar fasciitis. 

            If you believe you may have plantar fasciitis, see {" "}
            <Link to="/treatmeant">the treatment page</Link>{" "} for recommendations. 
          </p>
        </section>
      </article>
    </div>
  );
}

