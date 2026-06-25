function Services() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-center mb-10">
        Services
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg bg-white p-6 rounded-xl shadow-lg border border-transparent hover:border-blue-500 
            hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-3">
            Portfolio pages
          </h3>
          <p className="text-gray-600">
            Professional online portfolios that showcase your work and skills.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg bg-white p-6 rounded-xl shadow-lg border border-transparent hover:border-blue-500 
            hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-3">
            Business landing pages
          </h3>
          <p className="text-gray-600">
            Focused pages designed to generate leads and increase conversions.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg bg-white p-6 rounded-xl shadow-lg border border-transparent hover:border-blue-500 
            hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-xl font-bold mb-3">
            E-commerce websites
          </h3>
          <p className="text-gray-600">
            Custom online stores built for seamless shopping and business growth.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Services;