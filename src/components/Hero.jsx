export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 border-b border-gray-900">
      <p className="mb-4 text-sm font-medium uppercase tracking-widest text-cyan-400">
        Full Stack + AI Developer
      </p>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
        Hi, I'm Raiyan
      </h1>

      <p className="mt-4 text-xl text-gray-300">
        Full Stack Developer | AI Engineer | Automation Specialist
      </p>

      <p className="mt-6 text-gray-400 max-w-2xl leading-7">
        I build AI systems, scalable backend platforms, and automation workflows.
      </p>

      <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:w-auto sm:flex-row sm:gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-white px-6 py-3 font-medium text-black transition hover:bg-cyan-300"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-gray-600 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-300"
        >
          Contact Me
        </a>
        <a
          href="https://github.com/raiyan000"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-gray-600 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-300"
        >
          GitHub
        </a>
        
        <a
          href="https://medium.com/@raiyan-dev"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-gray-600 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-300"
        >
         Medium Articles
        </a>
      </div>
    </section>
  )
}
