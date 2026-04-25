import { useNavigate } from "react-router-dom";
import data from "../..//data/courses.json";

export default function CoursesPreview() {
  const navigate = useNavigate();

  // take first 3 courses from JSON
  const courses = data.slice(0, 3);

  return (
    <div className="py-24 px-6 bg-gray-50">
      {/* HEADER */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Popular <span className="text-indigo-600">Courses</span>
        </h2>
        <p className="text-gray-600 text-lg">Start with our most loved courses and build real-world skills.</p>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {courses.map((c) => (
          <div
            key={c.id}
            onClick={() => navigate(`/courses/${c.id}`)}
            className="cursor-pointer bg-white p-6 rounded-2xl border flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 hover:border-emerald-200 transition duration-300"
          >
            {/* IMAGE */}
            <img src={c.image} alt={c.title} className="w-full h-40 object-cover rounded-lg mb-4" />

            <div>
              <span className="text-xs font-medium bg-emerald-100 text-emerald-600 px-2 py-1 rounded">{c.level}</span>

              <h3 className="text-xl font-semibold mt-3 mb-2 line-clamp-2 min-h-[48px]">{c.title}</h3>

              <p className="text-sm text-gray-500 mb-2 truncate">by {c.instructor}</p>

              <div className="flex justify-between text-sm text-gray-500 mb-3">
                <span>{c.lessons} lessons</span>
                <span>{c.duration}</span>
              </div>

              <div className="flex justify-between items-center text-sm mb-4">
                <span className="text-yellow-500 font-medium">⭐ {c.rating}</span>
                <span className="text-gray-500">{c.students}</span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/courses/${c.id}`);
              }}
              className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-700 transition"
            >
              View Course
            </button>
          </div>
        ))}
      </div>

      {/* EXPLORE ALL */}
      <div className="text-center mt-16">
        <button
          onClick={() => navigate("/courses")}
          className="border border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
        >
          Explore All Courses
        </button>
      </div>
    </div>
  );
}
