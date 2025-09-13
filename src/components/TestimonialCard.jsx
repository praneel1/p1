export default function TestimonialCard({ quote, name, role, image }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 text-left">
      <p className="text-gray-700 italic mb-4">“{quote}”</p>
      <div className="flex items-center space-x-4">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="text-gray-900 font-semibold">{name}</h4>
          <p className="text-gray-500 text-sm">{role}</p>
        </div>
      </div>
    </div>
  )
}
