import { Shield, Rocket, Settings } from "lucide-react"

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-200">
      <div className="flex justify-center mb-4 text-[#1c267a] text-3xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}

export default function FeatureSection() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
          Secure your startup in 9 minutes
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Our platform is designed for speed and ease of use, allowing you to implement
          robust security measures in just minutes.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Shield />}
            title="Comprehensive Protection"
            description="Cover all critical security areas, from endpoint protection to cloud security, with a single platform."
          />
          <FeatureCard
            icon={<Rocket />}
            title="Rapid Deployment"
            description="Get up and running in just 9 minutes with our intuitive setup process."
          />
          <FeatureCard
            icon={<Settings />}
            title="Automated Security"
            description="Automate key security tasks, such as threat detection and response, to minimize manual effort."
          />
        </div>
      </div>
    </section>
  )
}
