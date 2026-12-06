import React from "react";
import { Heart, Sparkles, Smile } from "lucide-react";
import RecommendationCard from "../recommendationcard/recommendationcard";
import {
  recommendations,
  categoryTitles,
} from "../../data/recommendations";
import "./recommendation.css";

function RecommendationSection({ mood = "sad", category = "movies" }) {
  const items = recommendations[category] || [];

  const moodText = {
    sad: "It's okay to have difficult days.",
    happy: "Let's keep that beautiful energy going!",
    angry: "Take a moment to slow down and recharge.",
    neutral: "A little something to make your day better.",
    anxious: "Take a breath. You're doing just fine.",
  };

  const description = moodText[mood.toLowerCase()] ||
    "Here are some recommendations picked just for you.";

  return (
    <main className="recommendation-section">

      {/* Mood Banner */}
      <section className="mood-banner">
        <div className="mood-banner-content">

          <div className="banner-label">
            <Sparkles size={15} />
            YOUR PERSONAL MOOD SPACE
          </div>

          <h1>
            A little happiness,
            <br />
            <span>just for you.</span>
          </h1>

          <p className="banner-description">
            {description} We've picked a few things
            that might make you feel a little better.
          </p>

          <div className="mood-pill">
            <Smile size={17} />
            Current mood: {mood}
          </div>

        </div>

        <div className="banner-decoration">
          <div className="decoration-circle circle-one">
            <Heart size={55} strokeWidth={1.3} />
          </div>
          <div className="decoration-circle circle-two">
            <Sparkles size={24} />
          </div>
          <span className="decoration-dot dot-one"></span>
          <span className="decoration-dot dot-two"></span>
        </div>
      </section>

      {/* Recommendations */}
      <section className="recommendations-content">

        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              MADE FOR YOUR MOOD
            </span>

            <h2>
              {categoryTitles[category] || "Recommendations"}
            </h2>

            <p>
              A little comfort for how you're feeling right now.
            </p>
          </div>

          <div className="recommendation-count">
            <Sparkles size={16} />
            {items.length} picks for you
          </div>
        </div>

        {items.length > 0 ? (
          <div className="recommendation-grid">
            {items.map((item) => (
              <RecommendationCard
                key={item.id}
                item={item}
                category={category}
              />
            ))}
          </div>
        ) : (
          <div className="empty-message">
            <Heart size={30} />
            <h3>Something lovely is coming!</h3>
            <p>No recommendations available yet.</p>
          </div>
        )}

      </section>

    </main>
  );
}

export default RecommendationSection;
