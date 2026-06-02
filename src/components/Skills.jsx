const skills = [
  "Python",
  "Django",
  "FastAPI",
  "React",
  "JavaScript",
  "RAG",
  "OpenAI",
  "PostgreSQL",
  "MySQL",
  "Celery",
  "n8n",
]

export default function Skills() {
  return (
    <section className="px-6 sm:px-10 py-20 max-w-4xl mx-auto border-b border-gray-900">
      <h2 className="text-3xl font-bold mb-6">
        <span className="text-cyan-400">02.</span> Skills
      </h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-gray-800 bg-gray-950 px-4 py-2 text-gray-200 transition hover:border-cyan-500 hover:text-cyan-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
