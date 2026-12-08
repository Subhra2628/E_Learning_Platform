
import { NavLink } from "react-router";
import hero from "../../assets/images/hero.jpg";
import hero1 from "../../assets/images/hero1.jpg";
import hero2 from "../../assets/images/hero2.jpg";
import { useEffect, useState } from "react";

const Images = [hero, hero1, hero2];


function Hero()
{

 const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative isolate overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-40 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-200/30 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-[450px] w-[450px] rounded-full bg-indigo-200/25 blur-[110px]" />

      {/* Hero Section */}
<section className="
  mx-auto grid max-w-7xl items-center gap-10
  px-6 pt-10 pb-16
  md:grid-cols-2 md:gap-12 md:px-10 md:pt-12 md:pb-20
  lg:gap-16 lg:px-12 lg:pt-14 lg:pb-24
">
        {/* Left Content */}
        <div className="relative z-10">

          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold tracking-[0.15em] text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            LEARN · GROW · SUCCEED
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Learn New Skills.
            <span className="mt-2 block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Build Your Future.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-600 md:text-lg">
            Explore quality courses, learn from structured lessons,
            and develop practical skills at your own pace.
          </p>

          {/* CTA Button */}
          <div className="mt-9">
            <NavLink
              to="/course"
              className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/30 active:translate-y-0"
            >
              Explore Courses
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </NavLink>
          </div>
        </div>

        {/* Right Image Slider */}
        <div className="relative mx-auto w-full max-w-xl">

          {/* Image background glow */}
          <div className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-400/20 via-indigo-300/15 to-violet-400/20 blur-2xl" />

          {/* Image Card */}
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white p-2 shadow-[0_25px_70px_-20px_rgba(37,99,235,0.28)]">

            {/* Slider Track */}
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {Images.map((img, index) => (
                <div key={img} className="min-w-full">
                  <img
                    src={img}
                    alt={`Student learning online ${index + 1}`}
                    className="h-[280px] w-full rounded-[1.1rem] object-cover sm:h-[360px] lg:h-[420px]"
                  />
                </div>
              ))}
            </div>

            {/* Bottom image overlay */}
            <div className="pointer-events-none absolute inset-x-2 bottom-2 h-20 rounded-b-[1.1rem] bg-gradient-to-t from-slate-950/20 to-transparent" />
          </div>

          {/* Slide Indicators */}
          <div className="mt-6 flex justify-center gap-2.5">
            {Images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentIndex === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "w-8 bg-blue-600"
                    : "w-2.5 bg-slate-300 hover:bg-blue-400"
                }`}
              />
            ))}
          </div>

        </div>
      </section>
    </main>

    )
}
export default Hero;
