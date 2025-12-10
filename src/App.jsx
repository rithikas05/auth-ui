import AuthTabs from "./components/AuthTabs";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user, logout } = useAuth();

  if (user) {
    return (
      <div className="mini-project-container">
        <div className="welcome">
          <h2>Welcome, {user.name} 👋</h2>
          <p className="muted">Email: {user.email}</p>
          <div style={{ marginTop: 18 }}>
            <button className="auth-submit" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mini-project-container">
      <h1 className="project-heading">Auth UI — Login & Signup</h1>

      <AuthTabs
        tabs={{
          Login: <Login />,
          Signup: <Signup />,
        }}
      />
    </div>
  );
}
