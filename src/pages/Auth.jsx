import { useState } from "react";

export default function Auth() {
  // 🔹 mode controls login/register toggle
  const [mode, setMode] = useState("login");

  // 🔹 form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // 🔹 error message state
  const [error, setError] = useState("");

  // 🔹 success message (better UX than alert)
  const [success, setSuccess] = useState("");

  // 🔹 handle input change
  const onChange = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setError("");
    setSuccess("");
  };

  // 🔹 validation logic
  const validate = () => {
    const { name, email, password } = form;

    if (!email || !password || (mode === "register" && !name)) {
      return "All fields are required";
    }

    if (!email.includes("@")) return "Enter a valid email";

    if (password.length < 6) return "Password must be at least 6 characters";

    return "";
  };

  // 🔹 submit handler
  const handleSubmit = () => {
    const err = validate();

    if (err) {
      setError(err);
      return;
    }

    setError("");
    setSuccess(`${mode === "login" ? "Login" : "Account created"} successfully!`);

    // reset form
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      {/* MAIN CARD */}
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border">
        {/* TITLE */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold">{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
          <p className="text-gray-500 text-sm mt-1">
            {mode === "login" ? "Login to continue learning" : "Start your learning journey"}
          </p>
        </div>

        {/* 🔹 TOGGLE BUTTONS */}
        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => {
              setMode("login");
              setError("");
              setSuccess("");
            }}
            className={`w-1/2 py-2 rounded-md font-medium transition ${
              mode === "login" ? "bg-white shadow text-emerald-600" : "text-gray-500"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => {
              setMode("register");
              setError("");
              setSuccess("");
            }}
            className={`w-1/2 py-2 rounded-md font-medium transition ${
              mode === "register" ? "bg-white shadow text-indigo-600" : "text-gray-500"
            }`}
          >
            Register
          </button>
        </div>

        {/* 🔹 FORM */}

        {/* Name (only for register) */}
        {mode === "register" && (
          <input
            placeholder="Full Name"
            value={form.name}
            onChange={onChange("name")}
            className="w-full border border-gray-300 focus:ring-2 focus:ring-indigo-200 px-4 py-3 rounded-lg mb-4 outline-none"
          />
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={onChange("email")}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-200 px-4 py-3 rounded-lg mb-4 outline-none"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={onChange("password")}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-200 px-4 py-3 rounded-lg mb-4 outline-none"
        />

        {/* 🔹 ERROR MESSAGE */}
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        {/* 🔹 SUCCESS MESSAGE */}
        {success && <p className="text-emerald-600 text-sm mb-3">{success}</p>}

        {/* 🔹 SUBMIT BUTTON */}
        <button
          onClick={handleSubmit}
          className={`w-full py-3 rounded-lg font-semibold text-white transition ${
            mode === "login" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {mode === "login" ? "Login" : "Create Account"}
        </button>

        {/* 🔹 FOOTER TEXT */}
        <p className="text-center text-sm text-gray-500 mt-6">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
              setSuccess("");
            }}
            className="ml-1 text-indigo-600 cursor-pointer font-medium"
          >
            {mode === "login" ? "Register" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}
