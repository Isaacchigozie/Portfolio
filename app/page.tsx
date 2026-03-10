export default function Home() {
  const projects = [
    {
      name: "Grocsale",
      description: "Full-featured e-commerce POS system with inventory management, multi-language support (RTL), and payment integration. Built with Django, React, and PostgreSQL.",
      tech: ["Django", "React", "PostgreSQL", "Tailwind CSS"],
      link: null,
      status: "Production",
      isPrivate: true
    },
    {
      name: "Sparklabtech",
      description: "IT solutions and digital transformation services platform. Modern tech stack with responsive design.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://github.com/Isaacchigozie/Sparklabtech",
      status: "Live"
    },
    {
      name: "Regulyn",
      description: "Full-featured application showcasing advanced development practices and modern web technologies.",
      tech: ["React", "Node.js", "MongoDB", "JavaScript"],
      link: "https://github.com/Isaacchigozie/Regulyn",
      status: "Active"
    }
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Isaac Chigozie</h1>
        <p className="text-xl text-gray-600 mb-6">Full-Stack Developer | Building innovative web solutions</p>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          I develop scalable, user-friendly applications with modern technology stacks. Specialized in e-commerce platforms, POS systems, and web applications.
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">View Projects</a>
          <a href="#contact" className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50">Get in Touch</a>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12">
        <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.name} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold">{project.name}</h3>
                <div className="flex gap-2">
                  {project.isPrivate && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">
                      Private
                    </span>
                  )}
                  <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded">
                    {project.status}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium hover:text-blue-700"
                >
                  View Project →
                </a>
              )}
              {project.isPrivate && (
                <p className="text-gray-500 text-sm">Proprietary project - code available upon request</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 bg-white rounded-lg p-8 shadow-sm">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            I'm a passionate full-stack developer with expertise in building end-to-end web applications. My work spans from designing intuitive user interfaces to architecting robust backend systems.
          </p>
          <p>
            Specializing in e-commerce and retail technology, I've developed complex POS systems, inventory management platforms, and payment integration solutions. I'm comfortable working with both modern JavaScript frameworks and Python-based backends.
          </p>
          <p>
            When I'm not coding, I'm exploring new technologies, optimizing application performance, and helping businesses digitize their operations.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Django", "Python", "React", "TypeScript",
            "Next.js", "Tailwind CSS", "PostgreSQL", "REST APIs",
            "Git", "Docker", "AWS", "Payment Integration"
          ].map((skill) => (
            <div key={skill} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg text-center border border-blue-100">
              <p className="font-medium text-gray-800">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 text-center bg-gray-900 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
        <p className="text-gray-300 mb-6">Interested in collaborating or have a project in mind?</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://github.com/Isaacchigozie"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white hover:bg-white hover:text-gray-900 px-6 py-3 rounded-lg"
          >
            GitHub
          </a>
          <a
            href="mailto:isaacchigozie860@gmail.com"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
          >
            Send Email
          </a>
        </div>
      </section>
    </main>
  );
}
