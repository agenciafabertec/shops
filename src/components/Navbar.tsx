
import navbarImage from "../assets/Navbar.png";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <img
        src={navbarImage}
        alt="Navbar"
        className="w-full object-cover max-h-30 sm:max-h-35 md:max-h-40"
      />
    </nav>
  );
}
