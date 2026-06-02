import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUtensils, FaUser, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await signup(name, email, password);
      if (res.ok) {
        navigate('/');
      } else {
        setError(res.error || 'Registration failed');
      }
    } catch (err) {
      setError('Something went wrong. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-container d-flex align-items-center justify-content-center">
      {/* Background ambient glowing shapes */}
      <div className="glow-shape shape-1" />
      <div className="glow-shape shape-2" />

      <div className="glass-card p-5">
        {/* Brand Header */}
        <div className="text-center mb-4">
          <div className="brand-logo-container d-inline-flex align-items-center justify-content-center mb-3">
            <FaUtensils className="brand-logo-icon" />
          </div>
          <h2 className="brand-title">
            WasteWise <span className="brand-highlight">AI</span>
          </h2>
          <p className="brand-subtitle">Smart Food Inventory & Sustainability Manager</p>
        </div>

        <h3 className="card-heading text-center mb-4">Create Account</h3>

        {error && (
          <div className="alert alert-custom-danger mb-4 d-flex align-items-center">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Full Name Input */}
          <div className="form-group mb-3">
            <label className="form-label mb-2">Full Name</label>
            <div className="input-group-custom">
              <span className="input-icon">
                <FaUser />
              </span>
              <input
                type="text"
                className="input-field"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="form-group mb-3">
            <label className="form-label mb-2">Email Address</label>
            <div className="input-group-custom">
              <span className="input-icon">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className="input-field"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="form-group mb-3">
            <label className="form-label mb-2">Password</label>
            <div className="input-group-custom">
              <span className="input-icon">
                <FaLock />
              </span>
              <input
                type="password"
                className="input-field"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Confirm Password Input */}
          <div className="form-group mb-4">
            <label className="form-label mb-2">Confirm Password</label>
            <div className="input-group-custom">
              <span className="input-icon">
                <FaLock />
              </span>
              <input
                type="password"
                className="input-field"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-signup w-100 d-flex align-items-center justify-content-center gap-2 mb-4" disabled={loading}>
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
            ) : (
              <>
                Register Account <FaUserPlus />
              </>
            )}
          </button>
        </form>

        {/* Footer Links */}
        <p className="text-center card-footer-text mb-0">
          Already have an account? <Link to="/login" className="login-link">Sign In</Link>
        </p>
      </div>

      <style>{`
        .signup-container {
          min-height: 100vh;
          background-color: #0f172a;
          position: relative;
          overflow: hidden;
          font-family: 'Outfit', 'Inter', system-ui, sans-serif;
          padding: 40px 20px;
        }

        /* Ambient Glow Shapes */
        .glow-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.15;
          z-index: 1;
        }

        .shape-1 {
          width: 350px;
          height: 350px;
          background-color: #10b981;
          top: 5%;
          right: 10%;
          animation: float 8s ease-in-out infinite alternate;
        }

        .shape-2 {
          width: 450px;
          height: 450px;
          background-color: #1a56db;
          bottom: 5%;
          left: 10%;
          animation: float 10s ease-in-out infinite alternate-reverse;
        }

        @keyframes float {
          0% { transform: translateY(0) scale(1); }
          100% { transform: translateY(30px) scale(1.1); }
        }

        /* Glassmorphic Card */
        .glass-card {
          width: 100%;
          max-width: 480px;
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          z-index: 10;
          position: relative;
        }

        /* Brand Styling */
        .brand-logo-container {
          width: 52px;
          height: 52px;
          background-color: #10b981;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        }

        .brand-logo-icon {
          color: #ffffff;
          font-size: 1.5rem;
        }

        .brand-title {
          font-size: 1.8rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.5px;
          margin-bottom: 4px;
        }

        .brand-highlight {
          color: #10b981;
        }

        .brand-subtitle {
          font-size: 0.85rem;
          color: #94a3b8;
          font-weight: 500;
        }

        .card-heading {
          font-size: 1.4rem;
          color: #ffffff;
          font-weight: 700;
          letter-spacing: -0.25px;
        }

        /* Forms & Inputs */
        .form-label {
          color: #e2e8f0;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.25px;
        }

        .input-group-custom {
          position: relative;
          width: 100%;
        }

        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          font-size: 1rem;
          transition: color 0.3s ease;
          display: flex;
          align-items: center;
        }

        .input-field {
          width: 100%;
          padding: 12px 16px 12px 46px;
          background-color: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: all 0.3s ease;
        }

        .input-field::placeholder {
          color: #475569;
        }

        .input-field:focus {
          border-color: #10b981;
          background-color: rgba(15, 23, 42, 0.8);
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
        }

        .input-field:focus + .input-icon {
          color: #10b981;
        }

        /* Custom Alert */
        .alert-custom-danger {
          background-color: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 10px;
          color: #f87171;
          font-size: 0.85rem;
          padding: 12px 16px;
          font-weight: 500;
        }

        /* Signup Button */
        .btn-signup {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 12px 20px;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.25px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.25);
          cursor: pointer;
        }

        .btn-signup:hover {
          background: linear-gradient(135deg, #34d399 0%, #059669 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.35);
        }

        .btn-signup:active {
          transform: translateY(0);
        }

        .btn-signup:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        /* Card Footer */
        .card-footer-text {
          color: #94a3b8;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .login-link {
          color: #10b981;
          font-weight: 700;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .login-link:hover {
          color: #34d399;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
