import React from "react";
import { Heart, UserRound } from "lucide-react";
import "./header.css";

const Header = () => {
  return (
    <header className="mood-header">
      <div className="header-container">
        
        <div className="brand">
          <Heart className="brand-icon" size={29} strokeWidth={2} />

          <div className="brand-text">
            <h2>MoodMate</h2>
            <p>Your personal AI companion</p>
          </div>
        </div>

        
        <div className="header-right">
          <div className="status">
            <span className="status-dot"></span>
            <span>Here for you</span>
          </div>

          <button
            className="profile-button"
            onClick={() => {
              window.location.href = "/profile";
            }}
          >
            <UserRound size={21} />
            <span>My Profile</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;