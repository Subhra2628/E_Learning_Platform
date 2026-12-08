
function WhyChooseUs() {
  const benefits = [
    {
      icon: "👨‍🏫",
      title: "Expert Instructors",
      description: "Learn from knowledgeable instructors with practical experience.",
    },
    {
      icon: "⏰",
      title: "Flexible Learning",
      description: "Access your learning materials and study at your own pace.",
    },
    {
      icon: "💻",
      title: "Practical Projects",
      description: "Improve your skills through practical exercises and projects.",
    },
    {
      icon: "🤖",
      title: "AI Learning Support",
      description: "Get additional learning assistance with our AI Tutor.",
    },
  ];

  return (
    <section className="bg-slate-50 px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold tracking-widest text-blue-600">
            WHY CHOOSE US
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Learn Better, Grow Faster
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            We provide the tools and support you need to build
            knowledge and develop practical skills.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex size-14 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
