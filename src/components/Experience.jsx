import geotabImage from "../assets/geotab-card.jpg"
import o2Image from "../assets/o2encrichment-card.jpg"
import proofmeshImage from "../assets/proofmesh-card.jpg"

const experiences = [
  {
    title: "Enterprise Fleet Automation Platform",
    label: "Geotab RailWorks",
    image: geotabImage,
    alt: "Geotab RailWorks dashboard",
    description:
      "Worked on enterprise fleet and operations systems using Django, React, and FastAPI. Contributed to inventory, order, and award management modules along with automation workflows and backend APIs.",
    details:
      "Developed Celery-based background tasks, email automation, and integrated third-party services like FedEx for logistics and tracking systems.",
    tech: ["Django", "React", "FastAPI", "Celery", "REST APIs", "MSSQL"],
  },
  {
    title: "O2 Enrichment System",
    label: "IoT Oxygen Control",
    image: o2Image,
    alt: "O2 Enrichment System interface",
    description:
      "Built an IoT-based oxygen enrichment system using Raspberry Pi and Flask for real-time monitoring and automated control.",
    details:
      "Implemented sensor calibration and fail-safe relay logic for safer oxygen delivery and hardware control.",
    tech: ["Raspberry Pi", "Flask", "Python", "GPIO"],
  },
  {
    title: "Enterprise Data Ingestion Platform",
    label: "ProofMesh",
    image: proofmeshImage,
    alt: "ProofMesh data ingestion platform",
    description:
      "Developed a unified data ingestion platform that collects and processes data from enterprise sources like SharePoint, Outlook, and Azure systems.",
    details:
      "Centralized source data for analytics, automation, and multi-source enterprise integrations.",
    tech: ["Python", "FastAPI", "APIs", "Azure"],
  },
]

export default function Experience() {
  return (
    <section className="px-6 sm:px-10 py-20 max-w-5xl mx-auto border-b border-gray-900">
      <h2 className="text-3xl font-bold mb-10">
        <span className="text-cyan-400">04.</span> Experience
      </h2>

      <div className="grid gap-6">
        {experiences.map((experience) => (
          <article
            key={experience.title}
            className="overflow-hidden rounded-lg border border-gray-800 bg-gray-950 transition hover:-translate-y-1 hover:border-cyan-500"
          >
            <img
              src={experience.image}
              alt={experience.alt}
              className="h-56 w-full object-cover border-b border-gray-800"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold text-white">
                {experience.title}
              </h3>

              <p className="mt-1 text-sm font-medium uppercase tracking-wide text-cyan-400">
                {experience.label}
              </p>

              <p className="mt-3 leading-7 text-gray-300">
                {experience.description}
              </p>

              <p className="mt-3 leading-7 text-gray-400">
                {experience.details}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {experience.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-gray-800 px-3 py-1 text-sm text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
