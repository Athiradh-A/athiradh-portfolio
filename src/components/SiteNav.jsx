import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Me", end: true },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/photographs", label: "Photographs" },
  { to: "/data-science", label: "Data Science" },
  { to: "/contact", label: "Contact" },
];

export default function SiteNav() {
  return (
    <nav className="nav" aria-label="Primary">
      {links.map((l) => (
        <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "active" : "")}>
          {l.label}
        </NavLink>
      ))}
    </nav>
  );
}
