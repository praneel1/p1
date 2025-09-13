export default function HeroSection() {
  return (
    <section className="relative bg-white text-gray-900 py-20 px-6 text-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/officespace.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-transparent"></div>

      {/* Content */}
      <div className="relative max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Fortify Your Startup. <br />
          <span className="text-[#1c267a]">Instantly.</span>
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Go from vulnerable to secure in <span className="font-semibold">less than 9 minutes.</span> 
          Osto.one delivers comprehensive, end-to-end security, so you can focus on growth.
        </p>

        <button className="mt-8 bg-[#384b78] hover:bg-[#1c267a] px-6 py-3 rounded text-lg font-medium text-white shadow-md">
          Secure Your Startup Now →
        </button>
      </div>
    </section>
  )
}