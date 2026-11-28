import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header className="gymfit-navbar">
      <Link to={user ? '/dashboard' : '/login'} className="gymfit-brand">
        <span className="gymfit-brand-mark">⚡</span>
        <span>GymFit</span>
      </Link>

      {user ? (
        <div className="gymfit-nav-links">
          <span className="gymfit-role-badge">
            Role: <span>{user.role}</span>
          </span>

          <Link to="/dashboard" className="gymfit-nav-link">
            Dashboard
          </Link>
          {user.role === 'member' && (
            <Link to="/plans" className="gymfit-nav-link">
              Plans
            </Link>
          )}
          {user.role === 'member' && (
            <Link to="/workout-log" className="gymfit-nav-link">
              Log Workout
            </Link>
          )}
          {user.role === 'trainer' && (
            <Link to="/assign-routine" className="gymfit-nav-link">
              Assign Routine
            </Link>
          )}
          {user.role === 'admin' && (
            <Link to="/admin-reports" className="gymfit-nav-link">
              Reports
            </Link>
          )}

          <button type="button" onClick={handleLogout} className="gymfit-nav-logout">
            Logout
          </button>
        </div>
      ) : (
        <div className="gymfit-nav-links">
          <Link to="/login" className="gymfit-nav-link">
            Login
          </Link>
          <Link to="/register" className="gymfit-nav-cta">
            Register
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;