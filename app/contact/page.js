"use client";

// "use client" is required here to manage interactive form state (useState)
// and handle user form submit events on the client side for Lab Exercise 9 & 10.

import { useState } from "react";

export default function ContactPage() {
  // Form input state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Submission feedback state
  const [status, setStatus] = useState({
    submitted: false,
    error: false,
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Client-Side Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        submitted: false,
        error: true,
        message: "Please fill in all fields before sending.",
      });
      return;
    }

    // Simulate successful submission
    setStatus({
      submitted: true,
      error: false,
      message: "Thank you! Your message has been received successfully.",
    });

    // Reset form fields
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Title */}
      <div className="text-center space-y-3">
        <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 uppercase">
          REACH OUT
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Let&apos;s <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Connect</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          Have a project opportunity, research inquiry, or collaboration idea? Feel free to reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct Contact Info Cards */}
        <div className="lg:col-span-5 bg-[#0b132b]/80 backdrop-blur-md border border-blue-900/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></span>
            Contact Details
          </h2>

          <div className="space-y-5 text-sm">
            {/* Email */}
            <div className="flex items-start space-x-3.5 group">
              <div className="p-3 bg-blue-950/80 text-blue-400 rounded-xl border border-blue-800/50 group-hover:border-cyan-400 transition-colors">
                ✉
              </div>
              <div className="overflow-hidden">
                <p className="text-xs text-slate-400 font-mono">Email</p>
                <a
                  href="mailto:charles.benny@mca.christuniversity.in"
                  className="text-slate-200 hover:text-cyan-400 font-mono transition text-xs sm:text-sm break-all font-medium"
                >
                  charles.benny@mca.christuniversity.in
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-start space-x-3.5 group">
              <div className="p-3 bg-blue-950/80 text-blue-400 rounded-xl border border-blue-800/50 group-hover:border-cyan-400 transition-colors font-bold text-xs">
                in
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">LinkedIn</p>
                <a
                  href="https://linkedin.com/in/charlesbenny14"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-cyan-400 font-mono transition text-xs sm:text-sm font-medium"
                >
                  linkedin.com/in/charlesbenny14
                </a>
              </div>
            </div>

            {/* GitHub */}
            <div className="flex items-start space-x-3.5 group">
              <div className="p-3 bg-blue-950/80 text-blue-400 rounded-xl border border-blue-800/50 group-hover:border-cyan-400 transition-colors">
                ⚙
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">GitHub</p>
                <a
                  href="https://github.com/charlzbenny"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-cyan-400 font-mono transition text-xs sm:text-sm font-medium"
                >
                  github.com/charlzbenny
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-3.5 group">
              <div className="p-3 bg-blue-950/80 text-blue-400 rounded-xl border border-blue-800/50 group-hover:border-cyan-400 transition-colors">
                ☎
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">Phone</p>
                <a
                  href="tel:+919645724825"
                  className="text-slate-200 hover:text-cyan-400 font-mono transition text-xs sm:text-sm font-medium"
                >
                  +91 9645724825
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="lg:col-span-7 bg-[#0b132b]/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></span>
            Send a Message
          </h2>

          {/* Feedback Banner */}
          {status.message && (
            <div
              className={`p-4 rounded-xl text-xs sm:text-sm font-medium border ${
                status.error
                  ? "bg-red-950/70 border-red-800 text-red-300"
                  : "bg-emerald-950/70 border-emerald-800 text-emerald-300"
              }`}
            >
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-950/60 hover:shadow-blue-600/40 transition duration-300 flex items-center justify-center gap-2"
            >
              <span>Send Message</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9-7-9-7-9 7 9 7z" />
              </svg>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}



