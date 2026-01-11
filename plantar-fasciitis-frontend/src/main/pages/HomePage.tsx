import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1 className="about-title">Welcome to Footsie!</h1>
      </div>

      <div className="about-content">
        <section className="about-card">
            <p>Footsie helps users explore plantar fasciitis, the most common cause of heel pain. Upload a demo of your walking to see if you overpronate your foot, the most common symptom of plantar fasciitis. Based on the result, learn more about what you can do to reduce heel pain.
              <br /><br />See the {" "}
        <Link to="/about">about</Link>{" "}
        page to learn more about our mission.</p>
        <p>Get started at the {" "}
        <Link to="/upload">upload</Link>{" "}
        page to begin learning about plantar fasciitis.</p>
        </section>
      </div>
    </div>
    )
}
