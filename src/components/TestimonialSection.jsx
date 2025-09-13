import TestimonialCard from "./TestimonialCard"
export default function TestimonialSection() {
  const testimonials = [
    {
      quote:
        "Osto.one made securing our startup effortless. We were protected in under 10 minutes!",
      name: "Aarav Mehta",
      role: "Founder, TechNova",
      image: "/user1.jpg",
    },
    {
      quote:
        "The automation features saved us countless hours. Highly recommended for any fast-scaling team.",
      name: "Sara Kapoor",
      role: "CTO, Growthify",
      image: "/user1.jpg",
    },
    {
      quote:
        "Clean, simple, and powerful. Exactly what early-stage startups need for peace of mind.",
      name: "Rohan Sharma",
      role: "CEO, FinEdge",
      image: "/user1.jpg",
    },
  ]

  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Startups across industries trust Osto.one to safeguard their growth journey.
        </p>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={i}
              quote={t.quote}
              name={t.name}
              role={t.role}
              image={t.image}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
