import data from "../data/courses.json";

export default function Progress() {
  const progressData = {
    1: 70,
    2: 50,
    3: 30,
    4: 0,
    5: 100,
    6: 20,
  };

  const courses = data.map((c) => ({
    ...c,
    progress: progressData[c.id] || 0,
  }));

  const completed = courses.filter((c) => c.progress === 100).length;
  const inProgress = courses.filter((c) => c.progress > 0 && c.progress < 100).length;
  const notStarted = courses.filter((c) => c.progress === 0).length;

  const total = courses.length;

  return (
    <div className="py-20 max-w-6xl mx-auto px-6">
      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-10">Learning Analytics</h1>

      {/* TOP GRID */}
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {/* PIE CHART */}
        <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col items-center">
          <h3 className="font-semibold mb-4">Course Status</h3>
          <PieChart completed={completed} inProgress={inProgress} notStarted={notStarted} total={total} />
        </div>

        {/* STATS */}
        <div className="lg:col-span-2 grid sm:grid-cols-3 gap-6">
          <Stat title="Completed" value={completed} color="emerald" />
          <Stat title="In Progress" value={inProgress} color="indigo" />
          <Stat title="Not Started" value={notStarted} color="gray" />
        </div>
      </div>

      {/* COURSE LIST */}
      <div className="space-y-6">
        {courses.map((c) => (
          <div key={c.id} className="bg-white p-5 rounded-xl border shadow-sm">
            <div className="flex justify-between mb-2">
              <h3 className="font-semibold">{c.title}</h3>
              <span className="text-sm text-gray-500">{c.progress}%</span>
            </div>

            <div className="w-full bg-gray-200 h-3 rounded">
              <div
                className={`h-3 rounded ${
                  c.progress === 100 ? "bg-emerald-600" : c.progress > 0 ? "bg-indigo-500" : "bg-gray-300"
                }`}
                style={{ width: `${c.progress}%` }}
              ></div>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              {c.progress === 100 ? "Completed" : c.progress > 0 ? "In Progress" : "Not Started"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* PIE CHART */
function PieChart({ completed, inProgress, notStarted, total }) {
  const completedAngle = (completed / total) * 360;
  const progressAngle = (inProgress / total) * 360;

  return (
    <div className="relative w-40 h-40">
      <div
        className="w-full h-full rounded-full"
        style={{
          background: `conic-gradient(
            #10b981 0deg ${completedAngle}deg,
            #6366f1 ${completedAngle}deg ${completedAngle + progressAngle}deg,
            #d1d5db ${completedAngle + progressAngle}deg 360deg
          )`,
        }}
      ></div>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-semibold">{total} Courses</span>
      </div>
    </div>
  );
}

/* STAT CARD */
function Stat({ title, value, color }) {
  const colors = {
    emerald: "from-emerald-50 to-emerald-100 text-emerald-600",
    indigo: "from-indigo-50 to-indigo-100 text-indigo-600",
    gray: "from-gray-50 to-gray-100 text-gray-600",
  };

  return (
    <div className={`p-6 rounded-xl bg-gradient-to-r border ${colors[color]}`}>
      <p className="text-sm">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}
