const Hero = () => {
  return (
       <section className="h-[40vh] flex flex-col justify-center items-center text-center px-6 bg-gray-50">
      <h1 className="text-5xl md:text-7xl font-bold mb-4">
        Coderift
      </h1>

      <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6">
        Professional Full-Stack Web Developers
      </h2>

      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        Building digital experiences that help businesses grow,
        streamline operations, and connect with their customers.
      </p>

      <a
        href="#contact"
        className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
      >
        Contact us
      </a>
    </section>
  );
};

export default Hero;