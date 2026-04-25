import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import Footer from "./components/layout/Foooter";
import CourseDetails from "./pages/CourseDetail";

import { AppProvider } from "./context/AppContext";
import Auth from "./pages/Auth";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      <Navbar />

      <main className="w-full p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
