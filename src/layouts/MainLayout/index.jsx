import { Outlet, Link } from "react-router-dom";
import styles from "./style.module.css";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
function AppLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };
  return (
    <div className={styles.wrapper}>
      <nav className={styles.navbar}>
        <h2>Finance App</h2>
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <button className={styles.logout} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
