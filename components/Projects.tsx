import React from 'react'

function Projects() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-center mb-10">
        Some of Our Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md hover:border-blue-500 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-3">
            Coderift Portfolio
          </h3>

          <p className="text-gray-600">
            A modern portfolio website showcasing services, projects, and contact information.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md hover:border-blue-500 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-3">
            Cynertech Landing Page
          </h3>

          <p className="text-gray-600">
            A responsive landing page designed to increase conversions and brand visibility.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md hover:border-blue-500 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-3">
            Restaurant Website
          </h3>

          <p className="text-gray-600">
            A restaurant website featuring menus, reservations, and contact details.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Projects