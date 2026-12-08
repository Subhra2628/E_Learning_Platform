
import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  Star,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import api from "../../API_Interceptors/axios_instance";

const EMAIL = "subhrasv@gmail.com";
const PHONE_DISPLAY = "+91 75479 72652";
const PHONE_RAW = "917547972652";

const NAME_MAX = 100;
const COMMENT_MAX = 1000;

const RATING_LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

const CONTACT_LINKS = [
  {
    name: "Email",
    value: EMAIL,
    description: "Send me an email",
    href: `mailto:${EMAIL}`,
    icon: Mail,
    gradient: "from-rose-500 to-pink-600",
    shadow: "shadow-rose-500/20",
  },
  {
    name: "Phone",
    value: PHONE_DISPLAY,
    description: "Let's have a conversation",
    href: `tel:+${PHONE_RAW}`,
    icon: Phone,
    gradient: "from-blue-500 to-indigo-600",
    shadow: "shadow-blue-500/20",
  },
  {
    name: "WhatsApp",
    value: "Available on WhatsApp",
    description: "Send me a quick message",
    href: `https://wa.me/${PHONE_RAW}`,
    icon: MessageCircle,
    gradient: "from-emerald-500 to-green-600",
    shadow: "shadow-emerald-500/20",
  },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    description: "Professional profile",
    href: "https://www.linkedin.com/in/subhradip-ghosh-india/",
    icon: "in",
    color: "bg-[#0A66C2]",
  },
  {
    name: "GitHub",
    description: "Explore my projects",
    href: "https://github.com/Subhra2628",
    icon: "<>",
    color: "bg-slate-800",
  },
  {
    name: "Facebook",
    description: "Connect with me",
    href: "https://www.facebook.com/subhradip.ghosh.5872",
    icon: "f",
    color: "bg-[#1877F2]",
  },
];

function Contact() {
  const [form, setForm] = useState({
    name: "",
    rating: 0,
    comment: "",
  });

  const [hoverRating, setHoverRating] = useState(0);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    setFieldErrors((prev) =>
      prev[field] ? { ...prev, [field]: "" } : prev
    );

    setSuccessMessage("");
    setSubmitError("");
  };

  const validate = () => {
    const errors = {};

    if (!form.name.trim()) {
      errors.name = "Please enter your name.";
    }

    if (form.rating < 1 || form.rating > 5) {
      errors.rating = "Please select a rating.";
    }

    if (!form.comment.trim()) {
      errors.comment = "Please write your feedback.";
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setSubmitError("");
    setSuccessMessage("");

    const errors = validate();
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) return;

    try {
      setLoading(true);

      const { data } = await api.post("/send/all", {
        name: form.name.trim(),
        rating: form.rating,
        comment: form.comment.trim(),
      });

      setSuccessMessage(
        data?.message || "Thank you for sharing your feedback!"
      );

      setForm({ name: "", rating: 0, comment: "" });
      setFieldErrors({});
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "Unable to submit your review. Please try again."
      );

      console.error("Website review error:", error);
    } finally {
      setLoading(false);
    }
  };

  const shownRating = hoverRating || form.rating;

  return (
    <main className="overflow-hidden bg-slate-50 text-slate-900">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[520px] items-center justify-center bg-cover bg-center px-5 py-24"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(8,15,35,.88), rgba(30,41,90,.68)), url('/images/contact-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />

        <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-sky-100 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Let's connect and collaborate
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-7xl">
            Let's Build Something
            <span className="block bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Have a project in mind, a job opportunity, or simply want to
            connect? I'd love to hear from you.
          </p>

          <a
            href="#contact-options"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-indigo-700 shadow-xl transition hover:-translate-y-1 hover:bg-sky-100"
          >
            Get in touch
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact-options"
        className="relative px-5 py-20 md:py-28"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-50 to-slate-50" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              Contact information
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Let's Start a Conversation
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-slate-600">
              Choose your preferred way to reach me. I'll be happy to
              discuss opportunities, projects, and ideas.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {CONTACT_LINKS.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.name === "WhatsApp" ? "_blank" : undefined}
                  rel={
                    item.name === "WhatsApp"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl"
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-slate-100 transition group-hover:scale-150" />

                  <div
                    className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-white shadow-lg ${item.shadow}`}
                  >
                    <Icon size={29} />
                  </div>

                  <div className="relative mt-7">
                    <h3 className="text-xl font-bold">{item.name}</h3>

                    <p className="mt-2 break-words text-sm text-slate-500">
                      {item.description}
                    </p>

                    <p className="mt-5 break-words text-sm font-semibold text-slate-800">
                      {item.value}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-bold text-indigo-600">
                      Contact now
                      <ArrowUpRight
                        size={17}
                        className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="mt-9 flex items-center justify-center gap-2 text-sm text-slate-500">
            <MapPin size={17} className="text-indigo-500" />
            Kolkata, West Bengal, India
          </div>
        </div>
      </section>

      {/* SOCIAL SECTION */}
      <section className="bg-slate-950 px-5 py-20 text-white md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-sky-400">
              Find me online
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Let's Connect
            </h2>

            <p className="mt-4 text-slate-400">
              Follow my journey, explore my work, and stay connected.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/10"
              >
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${item.color} text-2xl font-extrabold text-white shadow-lg`}
                >
                  {item.icon}
                </span>

                <span className="min-w-0">
                  <span className="block text-lg font-bold">
                    {item.name}
                  </span>

                  <span className="mt-1 block text-sm text-slate-400">
                    {item.description}
                  </span>
                </span>

                <ArrowUpRight
                  size={20}
                  className="ml-auto shrink-0 text-slate-500 transition group-hover:text-sky-400"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEW SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-sky-50 to-purple-50 px-5 py-20 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-2xl">
          <div className="mb-9 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              Your feedback matters
            </span>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Review This Website
            </h2>

            <p className="mt-4 text-slate-600">
              Your suggestions help improve the website and user experience.
            </p>
          </div>

          <div className="rounded-3xl border border-white bg-white/90 p-6 shadow-xl shadow-indigo-900/5 backdrop-blur-xl sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">

              {/* NAME */}
              <div>
                <label
                  htmlFor="review-name"
                  className="mb-2 block text-sm font-bold text-slate-800"
                >
                  Your name
                </label>

                <input
                  id="review-name"
                  type="text"
                  autoComplete="name"
                  maxLength={NAME_MAX}
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={`w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:bg-white focus:ring-4 ${
                    fieldErrors.name
                      ? "border-red-400 focus:ring-red-100"
                      : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-100"
                  }`}
                  placeholder="Enter your name"
                />

                {fieldErrors.name && (
                  <p className="mt-2 text-sm text-red-600">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              {/* RATING */}
              <fieldset>
                <legend className="mb-3 text-sm font-bold text-slate-800">
                  How would you rate this website?
                </legend>

                <div
                  className="flex flex-wrap items-center gap-2"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <label
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      className="cursor-pointer rounded-lg p-1"
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={star}
                        checked={form.rating === star}
                        onChange={() => update("rating", star)}
                        className="sr-only"
                      />

                      <Star
                        size={34}
                        className={`transition ${
                          star <= shownRating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }`}
                      />
                    </label>
                  ))}

                  <span className="ml-2 text-sm font-semibold text-slate-600">
                    {RATING_LABELS[shownRating]}
                  </span>
                </div>

                {fieldErrors.rating && (
                  <p className="mt-2 text-sm text-red-600">
                    {fieldErrors.rating}
                  </p>
                )}
              </fieldset>

              {/* COMMENT */}
              <div>
                <label
                  htmlFor="review-comment"
                  className="mb-2 block text-sm font-bold text-slate-800"
                >
                  Your feedback
                </label>

                <textarea
                  id="review-comment"
                  rows={4}
                  maxLength={COMMENT_MAX}
                  value={form.comment}
                  onChange={(e) => update("comment", e.target.value)}
                  className={`w-full resize-y rounded-xl border bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:bg-white focus:ring-4 ${
                    fieldErrors.comment
                      ? "border-red-400 focus:ring-red-100"
                      : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-100"
                  }`}
                  placeholder="Share your experience..."
                />

                <div className="mt-2 flex justify-between">
                  {fieldErrors.comment ? (
                    <p className="text-sm text-red-600">
                      {fieldErrors.comment}
                    </p>
                  ) : (
                    <span />
                  )}

                  <span className="text-xs text-slate-400">
                    {form.comment.length}/{COMMENT_MAX}
                  </span>
                </div>
              </div>

              {/* RESPONSE */}
              {submitError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle size={19} />
                  {submitError}
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
                >
                  <CheckCircle2 size={19} />
                  {successMessage}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Sending review...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Submit Feedback
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-5 py-9 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-lg font-bold">Subhradip Ghosh</p>
            <p className="mt-1 text-sm text-slate-400">
              Aspiring Software Developer
            </p>
          </div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Subhradip Ghosh. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

export default Contact;
