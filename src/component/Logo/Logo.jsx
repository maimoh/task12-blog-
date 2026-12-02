import { IoIosAperture } from "react-icons/io";
import { Link } from "react-router";


export default function Logo({ name, tagline }) {
  return (
    <Link href="/" className="d-flex">
      <span className="logo-text">
        <p>{name}</p>
        <p>{tagline}</p>
      </span>
      <span className="log-mark"><IoIosAperture color="orange" size={38} /></span>
    </Link>
  );
}
