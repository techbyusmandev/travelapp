import { NavLink } from "react-router-dom";
export default function NavbarLinks({ Icon, LinkTitle, path }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        isActive
          ? "bg-primary text-white flex gap-4 rounded-[10px] p-2"
          : "text-secondary flex gap-4 font-medium"
      }
    >
      {Icon}
      <p>{LinkTitle}</p>
    </NavLink>
  );
}
