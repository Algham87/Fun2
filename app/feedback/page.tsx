"use client";

import { useState } from "react";
import Navbar from "@/app/components/Navbar";
import { supabase } from "@/Lib/Supabase";

const ratingQuestions = [
  { key: "service_rating", title: "How would you rate the service provided by our staff?" },
  { key: "food_rating", title: "How would you rate the food at our restaurant?" },
  { key: "cleanliness_rating", title: "How would you rate the cleanliness and ambience of our restaurant?" },
] as const;

const ratingLabels = ["Very Poor", "Poor", "Okay", "Good", "Excellent"];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-sm text-white placeholder:text-white/35 outline-none backdrop-blur-xl transition duration-300 focus:border-orange-400/70 focus:bg-white/[0.09] focus:ring-2 focus:ring-orange-400/15";

export default function FeedbackPage() {
  const [branch, setBranch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ratings, setRatings] = useState({
    service_rating: 0,
    food_rating: 0,
    cleanliness_rating: 0,
  });
  const [comments, setComments] = useState("");
  const [allowTestimonial, setAllowTestimonial] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const allRatingsSelected = Object.values(ratings).every(
    (rating) => rating >= 1 && rating <= 5
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!branch || !allRatingsSelected) {
      setMessage("Please select your branch and complete all ratings.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("feedback").insert({
      branch,
      customer_name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service_rating: ratings.service_rating,
      food_rating: ratings.food_rating,
      cleanliness_rating: ratings.cleanliness_rating,
      comments: comments.trim() || null,
      allow_testimonial: allowTestimonial,
    });

    setLoading(false);

    if (error) {
      console.error("Feedback submission error:", error);
      setMessage("Sorry, we could not submit your feedback. Please try again.");
      return;
    }

    setMessage("Thank you! Your feedback has been submitted successfully.");
    setBranch("");
    setName("");
    setEmail("");
    setPhone("");
    setRatings({
      service_rating: 0,
      food_rating: 0,
      cleanliness_rating: 0,
    });
    setComments("");
    setAllowTestimonial(false);
  }

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-[#080910] px-4 pb-16 pt-28 text-white sm:px-6 sm:pt-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[110px] sm:h-96 sm:w-96" />
          <div className="absolute -right-32 top-64 h-80 w-80 rounded-full bg-orange-500/15 blur-[120px] sm:h-[450px] sm:w-[450px]" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-600/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_55%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <header className="mb-8 text-center sm:mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/[0.08] px-4 py-2 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.9)]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-orange-300 sm:text-xs sm:tracking-[0.35em]">
                FUN2 STEAMBOAT & GRILL
              </p>
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              We Value Your{" "}
              <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                Feedback
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/55 sm:text-base">
              Thank you for dining with us. Your feedback helps us improve
              your experience at FUN2.
            </p>
          </header>

          <form
            onSubmit={handleSubmit}
            className="relative space-y-8 overflow-hidden rounded-2xl border border-white/[0.13] bg-white/[0.055] p-4 shadow-[0_20px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:space-y-10 sm:rounded-3xl sm:p-8 md:p-10"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-400/10 text-lg">📍</div>
                <div>
                  <h2 className="text-base font-bold sm:text-lg">Your Visit</h2>
                  <p className="text-xs text-white/40 sm:text-sm">Tell us which branch you visited</p>
                </div>
              </div>
              <label htmlFor="branch" className="mb-2 block text-sm text-white/70">
                Which FUN2 branch are you currently visiting?
              </label>
              <select id="branch" required value={branch} onChange={(e) => setBranch(e.target.value)} className={inputClass}>
                <option value="" className="bg-[#171923]">Select branch</option>
                <option value="Berakas Branch" className="bg-[#171923]">Berakas Branch</option>
                <option value="Babu Raja Branch" className="bg-[#171923]">Babu Raja Branch</option>
              </select>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <section className="space-y-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-400/10 text-lg">⭐</div>
                <div>
                  <h2 className="text-base font-bold sm:text-lg">Rate Your Experience</h2>
                  <p className="text-xs text-white/40 sm:text-sm">Choose a rating from 1 to 5</p>
                </div>
              </div>

              {ratingQuestions.map((question, questionIndex) => (
                <div key={question.key}>
                  <p className="mb-3 text-sm leading-6 text-white/75">
                    <span className="mr-2 text-orange-400">0{questionIndex + 1}</span>
                    {question.title}
                  </p>
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
                    {ratingLabels.map((label, index) => {
                      const value = index + 1;
                      const selected = ratings[question.key] === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={selected}
                          aria-label={`${value} - ${label}`}
                          onClick={() => setRatings((previous) => ({ ...previous, [question.key]: value }))}
                          className={`group flex min-h-[76px] flex-col items-center justify-center rounded-xl border px-0.5 py-3 transition duration-300 active:scale-95 sm:min-h-[94px] sm:rounded-2xl sm:px-2 ${
                            selected
                              ? "scale-[1.02] border-orange-400/80 bg-gradient-to-br from-orange-500/30 to-orange-400/10 text-orange-200 shadow-[0_0_24px_rgba(249,115,22,0.16)]"
                              : "border-white/10 bg-white/[0.035] text-white/50 hover:border-orange-400/40 hover:bg-white/[0.08] hover:text-white"
                          }`}
                        >
                          <span className={`text-xl font-bold transition sm:text-2xl ${selected ? "text-orange-300" : "text-white/80 group-hover:text-orange-300"}`}>
                            {value}
                          </span>
                          <span className="mt-1 text-[9px] leading-tight sm:text-xs">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-400/10 text-lg">💬</div>
                <div>
                  <h2 className="text-base font-bold sm:text-lg">Additional Comments</h2>
                  <p className="text-xs text-white/40 sm:text-sm">Share more about your experience</p>
                </div>
              </div>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                maxLength={1000}
                placeholder="Tell us about your experience (optional)"
                className={`${inputClass} min-h-28 resize-y`}
              />
              <p className="mt-2 text-right text-xs text-white/35">{comments.length}/1000</p>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-400/10 text-lg">👤</div>
                <div>
                  <h2 className="text-base font-bold sm:text-lg">Your Contact Details</h2>
                  <p className="text-xs text-white/40 sm:text-sm">Your information will remain private</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-sm text-white/70">Full Name</label>
                  <input id="fullName" required value={name} onChange={(e) => setName(e.target.value)} maxLength={100} autoComplete="name" className={inputClass} placeholder="Your full name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm text-white/70">Email Address</label>
                  <input id="email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} autoComplete="email" className={inputClass} placeholder="Your email address" />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm text-white/70">Phone Number</label>
                  <input id="phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} autoComplete="tel" className={inputClass} placeholder="Your phone number" />
                </div>
              </div>
            </section>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:bg-white/[0.06] sm:rounded-2xl sm:p-5">
              <input type="checkbox" checked={allowTestimonial} onChange={(e) => setAllowTestimonial(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-orange-500" />
              <span className="text-xs leading-6 text-white/55 sm:text-sm">
                I agree that FUN2 Steamboat & Grill may publish my name and comments as a testimonial on its website and social media. My email address and phone number will remain private.
              </span>
            </label>

            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border p-4 text-sm backdrop-blur-xl ${
                  message.startsWith("Thank you!")
                    ? "border-green-400/20 bg-green-400/10 text-green-300"
                    : "border-orange-400/20 bg-orange-400/10 text-orange-200"
                }`}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 py-4 text-sm font-bold text-white shadow-[0_8px_30px_rgba(249,115,22,0.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_38px_rgba(249,115,22,0.35)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:rounded-2xl sm:py-5 sm:text-base"
            >
              <span className="relative z-10">{loading ? "Submitting..." : "Submit Feedback →"}</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>

            <p className="text-center text-xs leading-5 text-white/35">
              Thank you for helping us make FUN2 better.
            </p>
          </form>

          <p className="mt-6 text-center text-[10px] tracking-wider text-white/25 sm:text-xs">
            FUN2 STEAMBOAT & GRILL · YOUR EXPERIENCE MATTERS
          </p>
        </div>
      </main>
    </>
  );
}
