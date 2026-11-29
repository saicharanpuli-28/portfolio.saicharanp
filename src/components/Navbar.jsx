import { useTheme } from "../context/ThemeContext.jsx";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar" aria-label="Main">
      <div className="nav-links">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className="nav-pill">
            {l.label}
          </a>
        ))}
      </div>
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        {theme === "light" ? "Dark" : "Light"}
      </button>
    </nav>
  );
}
