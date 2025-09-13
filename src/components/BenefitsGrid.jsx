import { Activity, CheckCircle, Shield } from "lucide-react"
export default function BenefitsGrid() {
  const benefits = [
    { icon: <Activity className="w-8 h-8 text-blue-600" />, title: "Risk Reduction", desc: "Lower your attack surface with proactive defenses." },
    { icon: <CheckCircle className="w-8 h-8 text-blue-600" />, title: "Compliance Support", desc: "Easily meet data protection and industry compliance needs." },
    { icon: <Shield className="w-8 h-8 text-blue-600" />, title: "Real-Time Monitoring", desc: "Stay updated with live dashboards and instant alerts." },
  ]

  return (
    <section className="bg-gray-50 py-16 px-6">
      <h2 className="text-2xl font-semibold text-center text-gray-900">
        Key Benefits for Your Business
      </h2>
      <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
        {benefits.map((b, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border text-center">
            <div className="flex justify-center mb-4">{b.icon}</div>
            <h3 className="font-bold text-gray-800">{b.title}</h3>
            <p className="text-gray-600 mt-2 text-sm">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}