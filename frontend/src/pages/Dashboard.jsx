import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaServer, FaCheckCircle, FaTrashAlt, FaLeaf, FaHourglassHalf, FaChartLine } from 'react-icons/fa';

export default function Dashboard() {
  const { user } = useAuth();
  const [checking, setChecking] = useState(false);
  const [apiResult, setApiResult] = useState(null);
  const [error, setError] = useState(null);

  async function checkBackend() {
    setChecking(true);
    setError(null);
    setApiResult(null);

    try {
      const res = await fetch('/api/health');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setApiResult(data);
    } catch (e) {
      setError(e.message || 'Server unreachable');
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="dashboard-container">
      <div className="container">
        {/* Header Section */}
        <div className="dashboard-header mb-5">
          <h1 className="welcome-text">
            Welcome back, <span className="highlight">{user?.name || 'User'}</span>!
          </h1>
          <p className="subtitle-text">Here is your real-time waste analytics and inventory health overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="row g-4 mb-5">
          {/* Card 1 */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon-wrapper red-theme">
                <FaTrashAlt />
              </div>
              <div className="stat-info">
                <span className="stat-label">Food Waste Prevented</span>
                <h3 className="stat-value">124.5 kg</h3>
                <span className="stat-subtext text-success">+12% from last week</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon-wrapper green-theme">
                <FaLeaf />
              </div>
              <div className="stat-info">
                <span className="stat-label">Sustainability Score</span>
                <h3 className="stat-value">94 / 100</h3>
                <span className="stat-subtext text-success">Grade A Excellent</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon-wrapper orange-theme">
                <FaHourglassHalf />
              </div>
              <div className="stat-info">
                <span className="stat-label">Items Near Expiry</span>
                <h3 className="stat-value">4 Items</h3>
                <span className="stat-subtext text-danger">Expiring within 48h</span>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="stat-card">
              <div className="stat-icon-wrapper blue-theme">
                <FaChartLine />
              </div>
              <div className="stat-info">
                <span className="stat-label">Weekly Savings</span>
                <h3 className="stat-value">$342.10</h3>
                <span className="stat-subtext text-success">Estimated surplus saved</span>
              </div>
            </div>
          </div>
        </div>

        {/* System Node Connection & API Status */}
        <div className="row">
          <div className="col-12">
            <div className="glass-panel p-4 mb-4">
              <h4 className="panel-title d-flex align-items-center gap-2 mb-3">
                <FaServer /> System Connectivity Monitor
              </h4>
              <p className="panel-description">
                Test communication from this client browser to your Express server through the Vite server proxy.
              </p>
              
              <button 
                onClick={checkBackend} 
                disabled={checking}
                className="btn-test d-flex align-items-center gap-2"
              >
                {checking ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Testing Connection...
                  </>
                ) : (
                  <>
                    Check Backend Server <FaCheckCircle />
                  </>
                )}
              </button>

              {(apiResult || error) && (
                <div className="result-container mt-4">
                  {error && (
                    <div className="alert alert-custom-danger">
                      <strong>Connection Failed:</strong> {error}
                    </div>
                  )}
                  {apiResult && (
                    <div className="alert alert-custom-success">
                      <strong>Connection Successful!</strong> Response:
                      <pre className="json-box mt-2">{JSON.stringify(apiResult, null, 2)}</pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-container {
          padding-top: 120px;
          min-height: 100vh;
          background-color: #0f172a;
          color: #ffffff;
          font-family: 'Outfit', 'Inter', system-ui, sans-serif;
          padding-bottom: 40px;
        }

        .welcome-text {
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -0.5px;
        }

        .welcome-text .highlight {
          color: #10b981;
        }

        .subtitle-text {
          color: #94a3b8;
          font-weight: 500;
          font-size: 1rem;
        }

        /* Stat Cards */
        .stat-card {
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .stat-card:hover {
          transform: translateY(-5px);
          border-color: rgba(16, 185, 129, 0.3);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        .stat-icon-wrapper {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
        }

        .red-theme { background-color: rgba(239, 68, 68, 0.15); color: #ef4444; }
        .green-theme { background-color: rgba(16, 185, 129, 0.15); color: #10b981; }
        .orange-theme { background-color: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .blue-theme { background-color: rgba(59, 130, 246, 0.15); color: #3b82f6; }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.8rem;
          color: #94a3b8;
          font-weight: 600;
          letter-spacing: 0.25px;
          text-transform: uppercase;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 800;
          color: #ffffff;
          margin: 4px 0;
        }

        .stat-subtext {
          font-size: 0.75rem;
          font-weight: 600;
        }

        /* Glass Panel */
        .glass-panel {
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
        }

        .panel-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
        }

        .panel-description {
          font-size: 0.9rem;
          color: #94a3b8;
          line-height: 1.5;
        }

        .btn-test {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: #ffffff;
          border: none;
          border-radius: 10px;
          padding: 10px 20px;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
        }

        .btn-test:hover {
          background: linear-gradient(135deg, #34d399 0%, #059669 100%);
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.3);
        }

        .btn-test:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .alert-custom-success {
          background-color: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 10px;
          color: #a7f3d0;
          font-size: 0.9rem;
        }

        .alert-custom-danger {
          background-color: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 10px;
          color: #fca5a5;
          font-size: 0.9rem;
        }

        .json-box {
          background-color: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 16px;
          font-family: 'Fira Code', 'Courier New', monospace;
          font-size: 0.85rem;
          color: #34d399;
          overflow-x: auto;
        }
      `}</style>
    </div>
  );
}
