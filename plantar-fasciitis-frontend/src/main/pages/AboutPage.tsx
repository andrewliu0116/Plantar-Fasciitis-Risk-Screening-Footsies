import image from "../assets/Plantar_Fasciitis_Example.jpg"; 

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1 className="about-title">About Footsie</h1>
      </div>

      <div className="about-content">
        <section className="about-card">
            <h2 className="about-heading">What this project is</h2>
            <p>
            Footsie is a web tool designed to help users explore plantar fasciitis risk screening.
            This site was created as part of SB Hacks XII and is intended for educational purposes.
            </p>
            <p>
            The goal is to help users identify signs of plantar fasciitis and see potential treatment options.
            </p>
        </section>

        <section className="about-card">
            <h2 className="about-heading">How it works</h2>
            <p>
            Users will be able to upload a demo of their walking.
            The system processes the inputs and determines whether the user exhibits a sign of plantar fasciitis. It detects when the user overpronates, which is a common sign of plantar fasciitis. The system then provides feedback and treatment suggestions based on the results.
            </p>
        </section>

        <section className="about-card">
            <h2 className="about-heading">What is plantar fasciitis?</h2>
            <p>
            Plantar fasciitis is the inflammation of the plantar fascia: a thick band of tissue that runs along the bottom of your foot, connecting your heel bone to your toes.

            </p>

            <img className="about-image" src={image} alt="Placeholder" />
        </section>
      </div>
    </div>
  );
}

