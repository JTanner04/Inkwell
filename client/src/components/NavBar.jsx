import { NavLink } from "react-router-dom";
import { useAuth } from "../lib/auth-context";

const linkClass = "inline-flex min-h-11 items-center rounded px-2 text-sm text-indigo-700";
export function NavBar() {
  const { user, signOut } = useAuth();
  return <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-3 lg:px-8">
    <NavLink to="/" className="text-lg font-bold text-gray-900" aria-label="Inkwell home">Inkwell</NavLink>
    <div className="flex flex-wrap items-center gap-2">
      {user ? <><NavLink to="/write" className={linkClass}>Write</NavLink><span className="text-sm">Signed in as {user.displayName}</span><button className={linkClass} onClick={signOut}>Log out</button></>
        : <><NavLink to="/login" className={linkClass}>Log in</NavLink><NavLink to="/register" className={linkClass}>Register</NavLink></>}
    </div>
  </nav>;
}
