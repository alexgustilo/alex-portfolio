"use client";

import { useState, type FormEvent } from "react";
import { apiRequest } from "@/lib/api";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSuccess("");
    setError("");
    setIsSubmitting(true);

    try {
      await apiRequest<{ message: string }>("/contact/", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || null,
          message: message.trim(),
        }),
      });

      setSuccess(
        "Your message has been sent successfully. Thank you for reaching out!",
      );

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your message. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section-padding bg-muted">
      <div className="container">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#6d5ce7] to-[#3978e8] px-7 py-16 text-white shadow-xl shadow-purple-200 sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20" />
          <div className="pointer-events-none absolute -bottom-32 -right-10 h-80 w-80 rounded-full border border-white/20" />

          <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-widest text-white/75">
                06 / CONTACT
              </p>

              <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Let’s create something meaningful.
              </h2>

              <p className="mt-6 leading-8 text-white/80">
                Interested in collaborating, discussing opportunities,
                or connecting about technology? I’d be happy to hear from you.
              </p>

              <p className="mt-8 text-sm leading-7 text-white/75">
                Have a project idea, question, or opportunity?
                Send me a message using the form and I’ll get back to you.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="relative rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    maxLength={100}
                    required
                    className="w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-white focus:ring-2 focus:ring-white/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-white focus:ring-2 focus:ring-white/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Subject <span className="font-normal text-white/65">(Optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="What is your message about?"
                    maxLength={200}
                    className="w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-white focus:ring-2 focus:ring-white/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Write your message here..."
                    rows={5}
                    maxLength={10000}
                    required
                    className="w-full resize-y rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-white focus:ring-2 focus:ring-white/30"
                  />
                </div>

                {success && (
                  <p
                    role="status"
                    className="rounded-xl bg-white/15 p-4 text-sm leading-6 text-white"
                  >
                    {success}
                  </p>
                )}

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200/40 bg-red-500/20 p-4 text-sm leading-6 text-white"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-4 font-bold text-[#6d5ce7] transition hover:-translate-y-1 hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Sending Message..." : "Send Message ↗"}
                </button>

                <p className="text-center text-xs leading-5 text-white/65">
                  Your message will be stored securely for review.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
