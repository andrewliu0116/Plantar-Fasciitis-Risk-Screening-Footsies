export default function TreatmentPage() {
  return (
    <div className="treatment-page">
      <div className="treatment-hero">
        <h1 className="treatment-title">Treatment Options</h1>
        <p className="treatment-intro">
          This page provides general information about common approaches to treating plantar fasciitis.
          It is not a substitute for professional medical advice.
        </p>
      </div>

      <article className="treatment-content">

        <section>
          <h2>Stretching and Physical Therapy</h2>
          <p>
            Stretching the calf muscles and plantar fascia can improve flexibility
            and reduce tension on the heel.

            <br /><br />Suggested Exercises:
            <ul>
              <li>Performing stretching exercises using a towel to stretch the calf and foot muscles</li>
              <li>Rolling the foot over a tennis ball</li>
              <li>Post-activity, pull back the toes about 25 times</li>
              <li>Lifting and pressing against the wall to stretch the back of the foot</li>
            </ul>
          </p>
           <p>
            A physical therapist can provide personalized exercises and manual therapy to aid recovery.
          </p>
        </section>

        <section>
          <h2>Footwear and Orthotics</h2>
          <p>
            Supportive shoes and custom orthotic inserts can help distribute pressure
            more evenly across the foot.

            <br /><br />Suggested Adjustments:
            <ul>
              <li>Loosen shoe laces pre-activity to allow freedom of movement</li>
              <li>Avoid footwear without support like crocs or flip flops</li>
              <li>Use footwear with proper arch support and cushioning to reduce strain on the plantar fascia. Inserting insoles in your existing footwear is a viable option</li>
            </ul>
          </p>
        </section>

        <section>
          <h2>Reducing Discomfort</h2>
          <p>
            Placing ice on the foot and elevating it can help reduce swelling and alleviate pain.
          </p>
        </section>

        <section>
          <h2>Medical Interventions</h2>
          <p>
            If conservative measures fail, medical advice might include injections or even surgery after 9 to 12 months of persistent pain. Plantar fasciitis surgery has a varied success rate, ranging from 50% to 90%, making it a less favored option unless necessary.
          </p>
        </section>
      </article>
    </div>
  );
}

