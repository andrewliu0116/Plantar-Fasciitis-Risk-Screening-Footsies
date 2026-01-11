import { Container } from "react-bootstrap";

export default function Footer() {
  const sourceRepo = "https://github.com/keigoomura/Plantar-Fasciitis-Risk-Screening";

  return (
    <footer className="site-footer pt-3 pt-md-4 pb-4 pb-md-5 px-4" data-testid="Footer">
      <Container>
        <p>
          This website was created for SB Hacks XII. {" "}
          Check out the source code on{" "}
          <a href={sourceRepo}>GitHub</a>! The information on this website is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </Container>
    </footer>
  );
}

