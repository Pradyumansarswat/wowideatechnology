import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import Seo from "../Components/Seo";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="not-found">
      <Seo title="Page Not Found" noindex description="The page you are looking for does not exist." />
      <p className="not-found-code">404</p>
      <h1>This page took a wrong turn.</h1>
      <p className="not-found-text">
        The link may be broken or the page may have moved. Let's get you back on track.
      </p>
      <div className="not-found-actions">
        <Link to="/" className="not-found-btn">
          Back to Home <FaArrowRightLong />
        </Link>
        <Link to="/services" className="not-found-link">Explore Services</Link>
        <Link to="/contact" className="not-found-link">Contact Us</Link>
      </div>
    </main>
  );
}
