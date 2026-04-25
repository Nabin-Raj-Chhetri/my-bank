import { useParams } from "react-router-dom";
import data from "../data/courses.json";
import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function CourseDetails() {
  const { id } = useParams();
  const { setFavorite } = useApp();

  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const course = data.find((c) => String(c.id) === String(id));

  const handleReview = () => {
    if (!review) {
      setError("Review cannot be empty");
      setSuccess("");
      return;
    }

    if (review.length < 10) {
      setError("Review must be at least 10 characters");
      setSuccess("");
      return;
    }

    if (rating === 0) {
      setError("Please select a rating");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Review submitted successfully!");
    setReview("");
    setRating(0);
  };

  if (!course) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
      </div>
    );
  }

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <img src={course.image} alt={course.title} className="w-full h-80 object-cover rounded-xl shadow" />

          <div>
            <h1 className="text-4xl font-bold mb-3">{course.title}</h1>
            <p className="text-gray-500 mb-2">by {course.instructor}</p>

            <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded text-sm">{course.level}</span>

            <p className="mt-6 text-gray-600">{course.description}</p>

            <div className="mt-6 flex gap-4 text-gray-500">
              <span>{course.lessons} lessons</span>
              <span>{course.duration}</span>
              <span>⭐ {course.rating}</span>
            </div>

            <button className="mt-6 bg-emerald-600 text-white px-6 py-3 rounded hover:bg-emerald-700">
              Start Learning
            </button>

            <button onClick={() => setFavorite(course)} className="mt-4 border px-4 py-2 rounded hover:bg-gray-100">
              Add to Favorites
            </button>
          </div>
        </div>

        <p className="mt-6 text-gray-600">
          {course.description || "This course will help you build real-world skills step by step."}
        </p>

        {/* COURSE CONTENT */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-4">Course Content</h2>

          <div className="bg-white border rounded divide-y">
            {["Intro", "Basics", "Advanced", "Project"].map((s, i) => (
              <div key={i} className="p-3 flex justify-between">
                <span>{s}</span>
                <span className="text-sm text-gray-400">{i + 3} lessons</span>
              </div>
            ))}
          </div>
        </div>

        {/* INSTRUCTOR */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-4">Instructor</h2>

          <div className="flex gap-4 items-center bg-white p-4 border rounded">
            <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
            <div>
              <p className="font-semibold">{course.instructor}</p>
              <p className="text-sm text-gray-500">10+ years experience</p>
            </div>
          </div>
        </div>

        {/* ⭐ REVIEW FORM */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-4">Leave a Review</h2>

          {/* Rating */}
          <div className="flex gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                role="button"
                tabIndex={0}
                aria-label={`Rate ${star} star`}
                onClick={() => {
                  setRating(star);
                  setError("");
                  setSuccess("");
                }}
                className={`cursor-pointer text-2xl ${star <= rating ? "text-yellow-500" : "text-gray-300"}`}
              >
                ★
              </span>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            aria-label="Write course review"
            value={review}
            onChange={(e) => {
              setReview(e.target.value);
              setError("");
              setSuccess("");
            }}
            placeholder="Write your review..."
            className="w-full max-w-xl border rounded p-3 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            rows="4"
          />

          {/* Button */}
          <button
            onClick={handleReview}
            className="mt-3 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
          >
            Submit Review
          </button>

          {/* Feedback */}
          {error && <p className="text-red-500 mt-2">{error}</p>}
          {success && <p className="text-emerald-600 mt-2">{success}</p>}
        </div>
      </div>
    </div>
  );
}
