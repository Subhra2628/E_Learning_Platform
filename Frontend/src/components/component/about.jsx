
import { useNavigate } from "react-router";
import {
  BookOpen,
  Target,
  Lightbulb,
  Code2,
  BrainCircuit,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function About() {
  const navigate = useNavigate();

  const features = [
    {
      icon: BookOpen,
      title: "Quality Courses",
      description:
        "Explore courses covering programming, web development, databases, and other technology topics.",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      icon: Code2,
      title: "Practical Learning",
      description:
        "Build your technical knowledge through practical examples and project-based learning.",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: BrainCircuit,
      title: "AI Learning Support",
      description:
        "Get additional learning assistance through our AI-powered learning support.",
      color: "bg-violet-50 text-violet-600",
    },
    {
      icon: GraduationCap,
      title: "Learn at Your Pace",
      description:
        "Explore learning materials at your own pace and develop skills step by step.",
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 px-6 py-24 text-white md:py-32">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-indigo-100">
            <Sparkles size={16} />
            About EduLearn
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Learn Today.
            <span className="block text-indigo-300">
              Build Your Tomorrow.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-indigo-100 md:text-lg">
            EduLearn is an online learning platform designed to help learners
            explore technology, develop practical skills, and move forward
            in their learning journey.
          </p>

          <button
            onClick={() => navigate("/course")}
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-indigo-900 shadow-lg transition hover:-translate-y-1 hover:bg-indigo-50"
          >
            Explore Courses
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              Making Learning More Accessible and Practical
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              EduLearn is built around a simple idea: learning should be
              accessible, understandable, and useful in the real world.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you are starting your programming journey or improving
              your existing technical knowledge, our platform helps you
              discover relevant courses and learn new concepts step by step.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <GraduationCap size={26} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Learning for Everyone
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Start learning and keep improving.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-indigo-100/70 blur-xl" />

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=85"
              alt="Students learning together"
              className="relative h-80 w-full rounded-3xl object-cover shadow-xl md:h-[420px]"
            />

            <div className="absolute -bottom-6 -left-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl md:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <Lightbulb size={23} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">
                    Keep Exploring
                  </p>
                  <p className="text-xs text-slate-500">
                    Knowledge never stops growing
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Our Purpose
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              What Drives EduLearn
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-8 md:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                <Target size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                To make technology education easier to access and understand
                by providing useful learning resources and a supportive
                learning experience.
              </p>
            </div>

            <div className="rounded-3xl border border-violet-100 bg-violet-50/70 p-8 md:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-white">
                <Lightbulb size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                To create a learning environment where people can continuously
                develop their knowledge, improve their abilities, and prepare
                for future opportunities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Why Choose Us
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              A Better Way to Learn
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Everything you need to explore new topics and improve your
              technical knowledge.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 to-violet-700 px-6 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Learning?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-indigo-100">
            Discover courses, explore new technologies, and take the next
            step in your learning journey with EduLearn.
          </p>

          <button
            onClick={() => navigate("/course")}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
          >
            Browse Courses
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

    </main>
  );
}

export default About;
