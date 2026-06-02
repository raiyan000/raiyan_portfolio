const projects = [
  {
    title: "AI RAG Chatbot",
    desc: "Document-based chatbot with uploads, vector search, and GPT-powered answers.",
    tech: ["Flask", "ChromaDB", "OpenAI", "Sentence Transformers"],
    codeUrl: "https://github.com/raiyan000?tab=repositories",
  },
  {
    title: "Award Automation System",
    desc: "FedEx tracking automation with scheduled status checks and timezone-aware email alerts.",
    tech: ["Django", "Celery", "FedEx API", "pytz"],
    codeUrl: "https://github.com/raiyan000?tab=repositories",
  },
  {
    title: "Resume Search Platform",
    desc: "Resume portal with bulk uploads, role-based access, and content search using Elasticsearch.",
    tech: ["Django", "Elasticsearch", "Email Automation"],
    codeUrl: "https://github.com/raiyan000?tab=repositories",
  },
  {
    title: "Fake News Detector",
    desc: "Explainable news classifier with confidence scores and a simple Streamlit interface.",
    tech: ["Python", "TF-IDF", "Logistic Regression", "Streamlit"],
    codeUrl: "https://github.com/raiyan000?tab=repositories",
  },
  {
    title: "Payment Integration",
    desc: "Razorpay test payment flow built with React frontend and Django backend APIs.",
    tech: ["React", "Django", "Razorpay"],
    codeUrl: "https://github.com/raiyan000?tab=repositories",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="px-6 sm:px-10 py-20 max-w-5xl mx-auto border-b border-gray-900">
      <h2 className="text-3xl font-bold mb-10">
        <span className="text-cyan-400">03.</span> Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-lg border border-gray-800 bg-gray-950 p-6 transition hover:-translate-y-1 hover:border-cyan-500"
          >
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 leading-7 text-gray-400">{project.desc}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-gray-800 px-3 py-1 text-sm text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:text-cyan-300"
            >
              View Code
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
