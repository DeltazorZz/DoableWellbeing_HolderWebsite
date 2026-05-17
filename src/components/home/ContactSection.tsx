"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Mail, MessageCircle, Send } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error("Failed");
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="px-12 py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 lg:grid-cols-2">
        <motion.div
          className="max-w-[650px]"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="mb-4 text-[15px] font-semibold uppercase tracking-[0.2em] text-[#4da3ff]">
            Contact Us
          </p>

          <h2 className="text-[46px] font-extrabold leading-[1.15] tracking-tight">
            Ready to take the first small step?
          </h2>

          <p className="mt-6 max-w-[520px] text-[19px] leading-8 text-[#4b4d6b]">
            Send a message and we’ll get back to you as soon as possible.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-100">
                <Mail className="text-[#4da3ff]" />
              </div>
              <span className="text-[17px] font-medium">
                Contact form ready for email service
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-pink-100">
                <MessageCircle className="text-[#ff5db8]" />
              </div>
              <span className="text-[17px] font-medium">
                Simple, private and approachable
              </span>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="rounded-[34px] bg-white p-8 shadow-lg shadow-slate-100"
        >
          <div className="grid grid-cols-1 gap-5">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-[#4da3ff]"
            />

            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-[#4da3ff]"
            />

            <textarea
              placeholder="How can we help?"
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="resize-none rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:border-[#4da3ff]"
            />

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="mt-2 flex items-center justify-center gap-3 rounded-full bg-[#4da3ff] px-8 py-5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send message"}
              <Send size={19} />
            </button>

            {success && (
              <p className="font-medium text-green-600">
                Message sent successfully.
              </p>
            )}

            {error && <p className="font-medium text-red-500">{error}</p>}
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="lg:col-span-2"
        >
          <div className="rounded-[28px] border border-red-200 bg-red-50 p-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white">
                <AlertTriangle className="text-red-500" size={24} />
              </div>

              <div>
                <h3 className="text-[20px] font-bold text-red-900">
                  Your safety is our priority
                </h3>

                <p className="mt-3 max-w-[900px] text-[16px] leading-7 text-red-800">
                  Doable Wellbeing is not a crisis service. If you feel you may
                  harm yourself, call the Samaritans at{" "}
                  <span className="font-bold whitespace-nowrap">116 123</span>,
                  call <span className="font-bold whitespace-nowrap">999</span>,
                  or seek immediate help at A&amp;E.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}