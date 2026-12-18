"use client";

import { useState } from "react";

const contactInfo = [
  { label: "Email", value: "hello@careerly.ai" },
  { label: "Phone", value: "+91 98765 43210" },
  { label: "Location", value: "Bengaluru, Karnataka, India" },
  { label: "Working Hours", value: "Mon–Sat, 9:00 AM – 7:00 PM IST" },
];

const inputStyle =
  "w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-blue-500";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-16 px-4 max-w-5xl mx-auto">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
          Get In Touch
        </span>
        <h2 className="mt-3 text-3xl font-bold text-gray-900">
          Let's Find Your True North Together
        </h2>
        <p className="mt-2 text-gray-600 text-sm">
          Have a question or want a free guidance call? Reach out.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {contactInfo.map((item) => (
          <div key={item.label} className="p-4 rounded-xl bg-white border border-gray-200">
            <p className="text-xs text-gray-400">{item.label}</p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        {submitted ? (
          <div className="py-8 text-center space-y-2">
            <p className="text-2xl font-bold text-green-600">✓</p>
            <h3 className="text-lg font-bold text-gray-900">Message Sent!</h3>
            <p className="text-sm text-gray-600">
              Thank you for reaching out. Our team will get back to you soon.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-3 text-xs font-semibold text-blue-600 hover:underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <input type="text" required placeholder="Your name" className={inputStyle} />
            <input type="email" required placeholder="Email address" className={inputStyle} />
            <textarea rows={4} required placeholder="How can we help?" className={inputStyle} />
            <button
              type="submit"
              className="w-full py-3 px-6 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition"
            >
              Send Message →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}