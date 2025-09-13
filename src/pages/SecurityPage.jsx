import React from 'react'
import FeatureGrid from '../components/FeatureGrid'
import Navbar from '../components/Navbar'
import UseCaseGrid from '../components/UseCaseGrid'
import BenefitsGrid from '../components/BenefitsGrid'

const SecurityPage = () => {
  return (
    <>
    <Navbar/>

    <section className="text-center py-16 px-6">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
        Protect Every Security Endpoint
      </h1>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Comprehensive security for your startup. Our solution features a next-gen 
        antimalware engine, device & app controls, and data leakage prevention — 
        so your business stays secure.
      </p>
    </section>

    <FeatureGrid/>
    <UseCaseGrid/>
    <BenefitsGrid/>
    </>
  )
}

export default SecurityPage