import { useState, useEffect } from "react";
import data from "../data/courses.json";
import { useNavigate } from "react-router-dom";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  const perPage = 6;

  useEffect(() => {
    setTimeout(() => {
      setCourses(data);
    }, 500);
  }, []);

  // 🔹 filter
  const filtered = courses.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));

  // 🔹 pagination logic
  const totalPages = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const current = filtered.slice(start, start + perPage);

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* HEADER */}
        <div className="max-w-2xl mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-3">
            Explore <span className="text-indigo-600">Courses</span>
          </h1>
          <p className="text-gray-600">Find the right course and continue building your skills.</p>
        </div>

        {/* SEARCH */}
        <div className="mb-10">
          <input
            className="w-full md:w-96 bg-white border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 outline-none"
            placeholder="Search courses..."
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); // 🔥 reset page on search
            }}
          />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {current.map((course) => (
            <div
              key={course.id}
              onClick={() => navigate(`/courses/${course.id}`)}
              className="cursor-pointer bg-white p-5 rounded-2xl border flex flex-col justify-between h-full hover:shadow-2xl hover:-translate-y-2 hover:border-emerald-200 transition duration-300"
            >
              <div>
                <img src={course.image} alt={course.title} className="w-full h-40 object-cover rounded-lg mb-4" />

                <span className="text-xs font-medium bg-emerald-100 text-emerald-600 px-2 py-1 rounded">
                  {course.level}
                </span>

                <h3 className="text-lg font-semibold mt-3 mb-1 line-clamp-2 min-h-[48px]">{course.title}</h3>

                <p className="text-sm text-gray-500 mb-2 truncate">by {course.instructor}</p>

                <div className="flex justify-between text-sm text-gray-500 mb-3">
                  <span>{course.lessons} lessons</span>
                  <span>{course.duration}</span>
                </div>

                <div className="flex justify-between text-sm mb-4">
                  <span className="text-yellow-500">⭐ {course.rating}</span>
                  <span className="text-gray-500">{course.students}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/courses/${course.id}`);
                }}
                className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-700 transition"
              >
                View Course
              </button>
            </div>
          ))}
        </div>

        {/* EMPTY */}
        {filtered.length === 0 && <p className="text-center text-gray-500 mt-10">No courses found.</p>}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-12 gap-2 flex-wrap">
            {/* PREV */}
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Prev
            </button>

            {/* PAGE NUMBERS */}
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-4 py-2 rounded ${
                  page === i + 1 ? "bg-emerald-600 text-white" : "border hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}

            {/* NEXT */}
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
