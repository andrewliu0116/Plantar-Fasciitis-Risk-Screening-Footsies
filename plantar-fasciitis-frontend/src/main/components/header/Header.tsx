import { Link } from "react-router-dom";
import logo from "../../assets/footprint.jpg"; 

export default function Header() {
  return (
    <header className="site-header px-4 py-2 d-flex justify-content-between align-items-center">

      {/* Left side */}
      <div className="d-flex align-items-center gap-2">
        <img src={logo} alt="Logo" style={{ height: "50px" }} />
        <Link to="/" className="fs-2">Footsie</Link>
        <div className="nav-dropdown">
            <span className="nav-trigger fs-7 ms-4 fw-semibold">Analyze</span>
            <div className="nav-menu">
                <Link to="/tutorial">Tutorial</Link>
                <Link to="/upload">Upload</Link>
            </div>
          </div>
        <Link to="/treatment" className="fs-7 ms-4">Treatment</Link>
      </div>

      {/* Right side */}
      <div>
        <Link to="/about" className="fs-7">About</Link>
      </div>
    </header>
  );
}
