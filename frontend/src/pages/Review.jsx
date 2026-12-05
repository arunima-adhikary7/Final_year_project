
import { useState } from "react";
import {
  Star,
  Heart,
  MessageCircle,
  Send,
  ThumbsUp,
  Sparkles,
  Leaf,
  Quote
} from "lucide-react";

export default function Review() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [category, setCategory] = useState("Overall Experience");
  const [review, setReview] = useState("");
  const [name, setName] = useState("");
  const [reviews, setReviews] = useState([
    {
      name: "Ananya",
      rating: 5,
      category: "Overall Experience",
      review: "MoodMate has helped me become more aware of my emotions. I love the simple and peaceful design!",
      date: "Recently"
    },
    {
      name: "Riya",
      rating: 4,
      category: "Mood Tracking",
      review: "I enjoy tracking my mood every day. It helps me understand how my week is going.",
      date: "2 days ago"
    },
    {
      name: "Priya",
      rating: 5,
      category: "User Interface",
      review: "Such a beautiful and calming application. The experience feels really comfortable.",
      date: "5 days ago"
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!rating || !name.trim() || !review.trim()) {
      alert("Please complete all required fields.");
      return;
    }

    const newReview = {
      name: name.trim(),
      rating,
      category,
      review: review.trim(),
      date: "Just now"
    };

    setReviews([newReview, ...reviews]);
    setRating(0);
    setName("");
    setReview("");
    setCategory("Overall Experience");

    alert("Thank you for sharing your feedback! 💚");
  };

  const average =
    reviews.reduce((sum, item) => sum + item.rating, 0) /
    (reviews.length || 1);

  return (
    <div className="min-h-screen bg-[#f3f8f1] text-gray-800">

      {/* Header */}
      <header className="bg-white border-b border-green-100 px-6 md:px-12 py-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#dff0df] p-2 rounded-xl">
              <Heart className="text-[#548b61]" size={23} />
            </div>
            <h1 className="text-2xl font-bold text-[#477a52]">
              MoodMate
            </h1>
          </div>

          <span className="text-sm text-[#66836b] font-medium">
            User Feedback
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 md:px-8 py-10">

        {/* Page introduction */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#e2f1df] text-[#548b61] px-4 py-2 rounded-full text-sm mb-4">
            <Sparkles size={16} />
            Your voice matters
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-[#355d3e]">
            We'd Love Your Feedback!
          </h2>

          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Your experience helps us make MoodMate a better and more
            supportive space for everyone.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Review Form */}
          <section className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-9 shadow-sm border border-green-100">

            <div className="flex items-center gap-3 mb-7">
              <div className="bg-[#e5f2e2] p-3 rounded-xl">
                <MessageCircle className="text-[#568b60]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#355d3e]">
                  Write a Review
                </h3>
                <p className="text-sm text-gray-400">
                  Tell us about your experience.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Name */}
              <label className="block font-semibold text-sm mb-2">
                Your Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-green-100 bg-[#f9fcf8] rounded-xl px-4 py-3 mb-6 outline-none focus:ring-2 focus:ring-green-200"
                required
              />

              {/* Rating */}
              <label className="block font-semibold text-sm mb-3">
                How would you rate MoodMate?
              </label>

              <div className="flex gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5`}
                    className="transition hover:scale-110"
                  >
                    <Star
                      size={34}
                      className={
                        star <= (hover || rating)
                          ? "fill-[#eabf57] text-[#eabf57]"
                          : "text-gray-300"
                      }
                    />
                  </button>
                ))}
              </div>

              <p className="text-sm text-[#729077] mb-6">
                {rating === 0
                  ? "Select your rating"
                  : ["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
              </p>

              {/* Category */}
              <label className="block font-semibold text-sm mb-2">
                What would you like to review?
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-green-100 bg-[#f9fcf8] rounded-xl px-4 py-3 mb-6 outline-none focus:ring-2 focus:ring-green-200"
              >
                <option>Overall Experience</option>
                <option>Mood Tracking</option>
                <option>User Interface</option>
                <option>Journal Feature</option>
                <option>Wellness Activities</option>
                <option>Suggestions</option>
              </select>

              {/* Review */}
              <label className="block font-semibold text-sm mb-2">
                Your Feedback
              </label>

              <textarea
                rows="5"
                placeholder="Share your thoughts, suggestions or experience with MoodMate..."
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="w-full border border-green-100 bg-[#f9fcf8] rounded-xl px-4 py-3 mb-6 resize-none outline-none focus:ring-2 focus:ring-green-200"
                required
              />

              <button
                type="submit"
                className="w-full bg-[#669b70] hover:bg-[#4e8059] text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition shadow-md shadow-green-100"
              >
                Submit Review
                <Send size={17} />
              </button>

            </form>
          </section>

          {/* Rating summary */}
          <aside className="space-y-6">

            <div className="bg-[#dceedd] rounded-3xl p-7 text-center">
              <div className="bg-white/70 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="text-[#548b61]" size={28} />
              </div>

              <p className="text-[#54775a] font-medium">
                Community Rating
              </p>

              <h3 className="text-5xl font-bold text-[#355d3e] my-3">
                {average.toFixed(1)}
              </h3>

              <div className="flex justify-center gap-1 text-[#eabf57] mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={19}
                    className={
                      s <= Math.round(average)
                        ? "fill-current"
                        : "text-[#a8c4a8]"
                    }
                  />
                ))}
              </div>

              <p className="text-sm text-[#63836a]">
                Based on {reviews.length} reviews
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-green-100 shadow-sm">
              <div className="flex gap-3 items-center mb-3">
                <div className="bg-[#e5f2e2] p-2 rounded-xl">
                  <ThumbsUp className="text-[#568b60]" />
                </div>
                <h3 className="font-bold text-[#355d3e]">
                  Thank You!
                </h3>
              </div>

              <p className="text-sm text-gray-500 leading-6">
                Every review helps us understand what works and
                what we can improve. Thank you for being part
                of the MoodMate community.
              </p>

              <div className="mt-5 flex items-center gap-2 text-[#669b70] text-sm font-medium">
                <Heart size={16} fill="currentColor" />
                Your feelings matter.
              </div>
            </div>

          </aside>
        </div>

        {/* Previous reviews */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-[#355d3e]">
                What Users Say
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Experiences from our MoodMate community
              </p>
            </div>
            <span className="bg-[#e2f1df] text-[#548b61] px-3 py-2 rounded-full text-xs font-semibold">
              {reviews.length} Reviews
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl border border-green-100 shadow-sm hover:shadow-md transition"
              >
                <Quote className="text-[#a6c9a8] mb-4" size={25} />

                <div className="flex gap-1 text-[#eabf57] mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={15}
                      className={
                        s <= item.rating
                          ? "fill-current"
                          : "text-gray-200"
                      }
                    />
                  ))}
                </div>

                <p className="text-gray-600 text-sm leading-6 mb-5">
                  "{item.review}"
                </p>

                <div className="border-t border-green-50 pt-4 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-[#426c49]">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      {item.category}
                    </p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {item.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center text-sm text-[#8aa28d] mt-14 pb-5">
          Made with 💚 by MoodMate · Grow at your own pace.
        </footer>

      </main>
    </div>
  );
}
