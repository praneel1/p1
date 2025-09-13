import { File, Search, Gavel } from "lucide-react"
export default function UseCaseGrid() {
  const useCases = [
    { icon: <File className="w-8 h-8 text-blue-600" />, title: "File Upload Blocking", desc: "Prevent unapproved file uploads to cloud storage or external drives." },
    { icon: <Search className="w-8 h-8 text-blue-600" />, title: "PII Detection", desc: "Identify and block sensitive data like PAN, Aadhaar, or financial details." },
    { icon: <Gavel className="w-8 h-8 text-blue-600" />, title: "Policy Enforcement", desc: "Automate enforcement of compliance and security regulations." },
  ]

  return (
    <section className="py-16 px-6">
      <h2 className="text-2xl font-semibold text-center text-gray-900">
        Real-World Use Cases
      </h2>
      <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
        {useCases.map((u, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border text-center">
            <div className="flex justify-center mb-4">{u.icon}</div>
            <h3 className="font-bold text-gray-800">{u.title}</h3>
            <p className="text-gray-600 mt-2 text-sm">{u.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}