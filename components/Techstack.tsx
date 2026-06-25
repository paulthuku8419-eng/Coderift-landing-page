import React from 'react'

function Techstack() {
  const technologies = [
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "Git",
    "MongoDB"
  ]

  return (
    <section className="max-w-5xl mx-auto py-16 text-center">
      <h2 className="text-4xl font-bold mb-8">
        Tech Stack
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-6 py-3 text-lg font-semibold bg-gray-100 border border-gray-200 rounded-full hover:border-blue-500 hover:bg-blue-50 hover:scale-105 transition-all duration-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  )
}

export default Techstack