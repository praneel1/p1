import React, { useMemo } from "react"
import ForceGraph2D from "react-force-graph-2d"

export default function NetworkVisualization() {
  // sample network data
  const data = useMemo(
    () => ({
      nodes: [
        { id: "Server", group: 1 },
        { id: "Firewall", group: 2 },
        { id: "Database", group: 3 },
        { id: "Client 1", group: 4 },
        { id: "Client 2", group: 4 },
        { id: "Client 3", group: 4 },
      ],
      links: [
        { source: "Client 1", target: "Firewall" },
        { source: "Client 2", target: "Firewall" },
        { source: "Client 3", target: "Firewall" },
        { source: "Firewall", target: "Server" },
        { source: "Server", target: "Database" },
      ],
    }),
    []
  )

  return (
    <section className="bg-gray-50 p-6 rounded-xl">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Network Visualization
      </h2>
      <div className="h-[500px] w-full bg-white border rounded-lg shadow-sm">
        <ForceGraph2D
          graphData={data}
          nodeLabel="id"
          nodeAutoColorBy="group"
          linkDirectionalArrowLength={6}
          linkDirectionalArrowRelPos={1}
          linkCurvature={0.2}
        />
      </div>
    </section>
  )
}