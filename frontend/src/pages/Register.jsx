import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../App.css';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'member' });
  const [error, setError] = useState('');
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        loginUser(data);
        navigate('/dashboard');
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Server error during registration');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create GymFit Account</h2>
        {error && <p style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '1rem', fontWeight: '600' }}>{error}</p>}
        
        <form onSubmit={handleSubmit} className="gymfit-form">
          <input
            type="text"
            className="gymfit-input"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            className="gymfit-input"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <input
            type="password"
            className="gymfit-input"
            placeholder="Password (min 6 chars)"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
          <select
            className="gymfit-select"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="member" style={{ background: '#23160f', color: '#fff' }}>Member</option>
            <option value="trainer" style={{ background: '#23160f', color: '#fff' }}>Trainer</option>
            <option value="admin" style={{ background: '#23160f', color: '#fff' }}>Admin</option>
          </select>
          <button type="submit" className="gymfit-btn-primary">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;