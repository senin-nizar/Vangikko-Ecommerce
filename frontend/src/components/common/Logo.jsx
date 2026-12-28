import { Link } from "react-router";
import logo from "../../assets/logodark2.png";

function Logo({ className = "" }) {
  return (
    <Link to="/" className={`inline-block rounded-xl px-4 py-2 ${className}`}>
      <img src={logo} alt="Vaangikko" className="h-18 w-auto" />
    </Link>
  );
}


export default Logo;