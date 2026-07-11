export default function Contact() {
  const email = "raiyanar0@gmail.com"
  const mailtoLink = `mailto:${email}?subject=Portfolio%20Inquiry&body=Hi%20Raiyan%2C%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20wanted%20to%20connect.`

  return (
    <section id="contact" className="px-6 sm:px-10 py-20 text-center">
      <h2 className="text-3xl font-bold">Let's Work Together</h2>

      <p className="text-gray-400 mt-4">
        Open for freelance and full-stack opportunities
      </p>

      <p className="mt-3 text-cyan-300">{email}</p>

      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={mailtoLink}
          className="inline-flex rounded-lg bg-white px-6 py-3 font-medium text-black transition hover:bg-cyan-300"
        >
          Send Email
        </a>
        <a
          href="https://github.com/raiyan000"
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-lg border border-gray-600 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-300"
        >
          GitHub
        </a>

        <a
          href="https://medium.com/@raiyan-dev"
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-lg border border-gray-600 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-300"
        >
          Medium Articles
        </a>
      </div>
    </section>
  )
}
