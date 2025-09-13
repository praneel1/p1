import React from 'react';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 space-y-16">
      
      {/* Company Mission */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
          Our Mission
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Empowering startups with enterprise-grade security and getting it live in just 9 minutes. Startups today are prime targets for cyberattacks but often lack the time, money, or expertise to defend themselves properly. Osto provides instant, enterprise-grade protection without the need for technical teams. It keeps your startup safe from day one, allowing you to focus entirely on growing your product and customers.
        </p>
      </section>


      {/* Company Stats */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold mb-8 text-gray-800">Our Impact</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-8">
          <div className="bg-white p-6 shadow-md rounded-lg w-48 hover:shadow-xl transition">
            <p className="text-4xl font-bold text-indigo-600">500+</p>
            <p className="text-gray-600 mt-2">Customers Protected</p>
          </div>
          <div className="bg-white p-6 shadow-md rounded-lg w-48 hover:shadow-xl transition">
            <p className="text-4xl font-bold text-indigo-600">1M+</p>
            <p className="text-gray-600 mt-2">Threats Blocked</p>
          </div>
          <div className="bg-white p-6 shadow-md rounded-lg w-48 hover:shadow-xl transition">
            <p className="text-4xl font-bold text-indigo-600">50+</p>
            <p className="text-gray-600 mt-2">Team Members</p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">Contact Us</h2>
        <p className="text-gray-700 mb-2">📍 Office: 3rd Floor, 90, Sector 44, Gurugram, India</p>
        <p className="text-gray-700 mb-2">✉️ Email: contact@osto.one</p>
        <p className="text-gray-700">📞 Phone: +91 9876543210</p>
      </section>
    </div>
  );
};

export default AboutUs;
