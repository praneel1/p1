import { useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const trafficData = [
  { name: "00:00", value: 40 },
  { name: "04:00", value: 30 },
  { name: "08:00", value: 60 },
  { name: "12:00", value: 45 },
  { name: "16:00", value: 80 },
  { name: "20:00", value: 50 },
  { name: "24:00", value: 70 },
]

export default function TrafficAnalysis() {
  const [activeTab, setActiveTab] = useState("ZTNA")
  const tabs = ["ZTNA", "Web Filtering", "Firewall"]

  return (
    <section className="bg-white p-6 rounded-xl">
      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 text-sm font-medium ${
              activeTab === tab
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Heading */}
      <h2 className="text-lg font-semibold text-gray-900 mt-6">
        Real-time Traffic Analysis
      </h2>

      {/* Grid with 2 cards */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {/* Network Traffic Card */}
        <div className="bg-white border rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-medium text-gray-500">Network Traffic</h3>
            <button className="text-gray-400 hover:text-gray-600">⋮</button>
          </div>
          <p className="mt-4 text-2xl font-bold text-gray-900">120 Gbps</p>
          <p className="text-sm text-gray-500">
            Last 24 Hours <span className="text-green-600 ml-1">+15%</span>
          </p>
          <div className="h-32 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" hide />
                <YAxis hide />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Threat Detection Card */}
        <div className="bg-white border rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-medium text-gray-500">Threat Detection</h3>
            <button className="text-gray-400 hover:text-gray-600">⋮</button>
          </div>
          <p className="mt-4 text-2xl font-bold text-gray-900">500</p>
          <p className="text-sm text-gray-500">
            Last 24 Hours <span className="text-green-600 ml-1">+10%</span>
          </p>
          <div className="flex justify-between text-xs text-gray-500 mt-6">
            <span>High</span>
            <span>Medium</span>
            <span>Low</span>
          </div>
        </div>
      </div>
    </section>
  )
}