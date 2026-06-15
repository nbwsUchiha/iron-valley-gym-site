import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">Iron Valley Gym</Link>
        <nav>
          <Link to="/catalog">Plans</Link>
          
          <Link to="/login">Account</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
