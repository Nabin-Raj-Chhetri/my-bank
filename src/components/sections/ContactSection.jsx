import { useState } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = () => {
    if (!name || !message) {
      setError("All fields are required");
      setSuccess("");
      return;
    }

    if (message.length < 10) {
      setError("Message must be at least 10 characters");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Message sent successfully!");
    setName("");
    setMessage("");
  };

  return (
    <div className="bg-white py-16 px-6 mt-16 border-t">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Get in <span className="text-indigo-600">Touch</span>
          </h2>

          <p className="text-gray-600 mb-6">Have questions? Send us a message and we’ll help you.</p>

          <div className="text-sm text-gray-500 space-y-2">
            <p>📧 support@skilltrack.com</p>
            <p>📍 Sydney, Australia</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-gray-50 p-6 rounded-xl border">
          <input
            aria-label="Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
              setSuccess("");
            }}
            placeholder="Your name"
            className="w-full border px-3 py-2 rounded mb-4"
          />

          <textarea
            aria-label="Message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setError("");
              setSuccess("");
            }}
            placeholder="Your message"
            rows="4"
            className="w-full border px-3 py-2 rounded mb-4"
          />

          <button onClick={handleSubmit} className="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700">
            Send Message
          </button>

          {error && <p className="text-red-500 mt-2">{error}</p>}
          {success && <p className="text-emerald-600 mt-2">{success}</p>}
        </div>
      </div>
    </div>
  );
}
