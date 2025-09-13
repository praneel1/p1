import { Shield, HardDrive, AppWindow, Lock } from "lucide-react"
export default function FeatureGrid() {
  const features = [
    { icon: <Shield className="w-8 h-8 text-blue-600" />, title: "Next-Gen Antimalware", desc: "Advanced protection against viruses, ransomware, and zero-day threats." },
    { icon: <HardDrive className="w-8 h-8 text-blue-600" />, title: "Device Control", desc: "Manage USB, Bluetooth, and peripheral device access to prevent misuse." },
    { icon: <AppWindow className="w-8 h-8 text-blue-600" />, title: "Application Control", desc: "Whitelist and block apps to ensure only trusted software runs." },
    { icon: <Lock className="w-8 h-8 text-blue-600" />, title: "Data Leakage Prevention", desc: "Stop sensitive data from leaving your network with DLP policies." },
  ]

  return (
    <section className="bg-gray-50 py-16 px-6">
      <h2 className="text-2xl font-semibold text-center text-gray-900">
        Powerful Features for Complete Protection
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 max-w-6xl mx-auto">
        {features.map((f, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border text-center">
            <div className="flex justify-center mb-4">{f.icon}</div>
            <h3 className="font-bold text-gray-800">{f.title}</h3>
            <p className="text-gray-600 mt-2 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}