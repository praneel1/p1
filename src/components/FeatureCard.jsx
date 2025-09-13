export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-[#0B0E17] p-6 rounded-lg shadow-md text-center border border-gray-800">
      <div className="flex justify-center mb-4 text-blue-500 text-3xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  )
}