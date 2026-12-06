import { useState } from "react";
import { Heart, ThumbsDown, Lightbulb } from "lucide-react";
import "./RecommendationCard.css";

function RecommendationCard({ item, category, onFeedback }) {
  const [feedback, setFeedback] = useState(null);

  function handleFeedback(value) {
    const newFeedback = feedback === value ? null : value;

    setFeedback(newFeedback);

    if (onFeedback) {
      onFeedback({
        itemId: item.id,
        category,
        feedback: newFeedback,
      });
    }
  }

  return (
    <article className="recommendation-card">
      <img
        src={item.image}
        alt={item.title}
        className="recommendation-image"
        loading="lazy"
      />

      <div className="card-content">
        <h3>{item.title}</h3>

        <p className="card-details">{item.details}</p>

        <div className="recommendation-reason">
          <div className="reason-heading">
            <Lightbulb size={18} />
            <strong>Why we recommend it</strong>
          </div>

          <p>{item.reason}</p>
        </div>

        <div className="card-actions">
          <button
            className={`feedback-button like-button ${
              feedback === "like" ? "selected" : ""
            }`}
            onClick={() => handleFeedback("like")}
            aria-pressed={feedback === "like"}
          >
            <Heart size={18} />
            Like
          </button>

          <button
            className={`feedback-button dislike-button ${
              feedback === "dislike" ? "selected" : ""
            }`}
            onClick={() => handleFeedback("dislike")}
            aria-pressed={feedback === "dislike"}
          >
            <ThumbsDown size={18} />
            Dislike
          </button>
        </div>
      </div>
    </article>
  );
}

export default RecommendationCard;