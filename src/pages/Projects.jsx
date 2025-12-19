const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#F5EFE6] py-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-[#5A3E2B] mb-12">
          My Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Website Portofolio",
            "Landing Page",
            "To-Do App",
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#FBF7F2] p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-[#5A3E2B]">
                {item}
              </h3>
              <p className="mt-3 text-[#6B4F3A]">
                Project dengan desain modern dan responsive.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
