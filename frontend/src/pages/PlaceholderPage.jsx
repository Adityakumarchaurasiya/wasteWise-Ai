import React from 'react';
import { FaCompass, FaCalendarAlt, FaUserCog, FaTrophy } from 'react-icons/fa';

export default function PlaceholderPage({ title, description, icon: Icon = FaCompass }) {
  return (
    <div className="placeholder-container d-flex align-items-center justify-content-center text-center">
      <div className="glow-shape" />
      <div className="glass-panel p-5">
        <div className="icon-wrapper mb-4">
          <Icon />
        </div>
        <h2 className="page-title mb-2">{title}</h2>
        <p className="page-description mb-4">{description || 'This feature component is ready for backend integration.'}</p>
        <div className="status-badge d-inline-flex align-items-center gap-2">
          <div className="pulse-dot" /> High Fidelity Mock
        </div>
      </div>

      <style>{`
        .placeholder-container {
          min-height: 100vh;
          padding-top: 100px;
          background-color: #0f172a;
          color: #ffffff;
          font-family: 'Outfit', 'Inter', system-ui, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .glow-shape {
          position: absolute;
          width: 300px;
          height: 300px;
          background-color: #10b981;
          filter: blur(140px);
          opacity: 0.12;
          top: 30%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .glass-panel {
          background: rgba(30, 41, 59, 0.75);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          max-width: 500px;
          width: 90%;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
          z-index: 10;
        }

        .icon-wrapper {
          font-size: 3rem;
          color: #10b981;
          display: inline-flex;
          animation: float 4s ease-in-out infinite alternate;
        }

        @keyframes float {
          0% { transform: translateY(0); }
          100% { transform: translateY(-10px); }
        }

        .page-title {
          font-size: 1.8rem;
          font-weight: 800;
          letter-spacing: -0.5px;
        }

        .page-description {
          color: #94a3b8;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .status-badge {
          background-color: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #10b981;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: 50px;
          letter-spacing: 0.25px;
          text-transform: uppercase;
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          background-color: #10b981;
          border-radius: 50%;
          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
          animation: pulse 1.6s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
          }
        }
      `}</style>
    </div>
  );
}
