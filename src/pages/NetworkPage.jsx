import React from 'react'
import TrafficAnalysis from '../components/TrafficAnalysis'
import NetworkVisualization from '../components/NetworkVisualization'
import Navbar from '../components/Navbar'

const NetworkPage = () => {
  return (
    <>
    <Navbar/>
    
    <section className="text-center py-16 px-6 bg-white">
  <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
    Secure Every Corner of Your Network
  </h1>
  <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
    Next-gen network protection designed for modern businesses. From 
    <span className="font-semibold"> ZTNA </span> and 
    <span className="font-semibold"> web filtering </span> to real-time traffic 
    analysis and visualization — stay one step ahead of evolving cyber threats.
  </p>
</section>

    <TrafficAnalysis/>
    <NetworkVisualization/>
    </>
  )
}

export default NetworkPage