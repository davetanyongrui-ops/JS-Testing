'use client';

import { useState, useEffect } from 'react';
import AOS from 'aos';

export default function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const brands = [
    { name: "Weinman", logo: "W" },
    { name: "Paragon", logo: "P" },
    { name: "American Marsh", logo: "AM" },
    { name: "Smedegaard", logo: "S" },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 shadow-lg border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-white rounded-lg px-3 py-1">
                <span className="text-blue-900 font-bold text-lg">ABEX ENGINEERING</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              <a href="/" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm">Home</a>
              <a href="#" className="text-white hover:bg-white/10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm bg-white/10">About Us</a>
              <a href="/services" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm">Products & Services</a>
              <a href="/projects" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm">Projects</a>
              <a href="/industries" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm">Industries</a>
              <a href="/clients" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm">Clients & Partners</a>
              <a href="/contact" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm">Contact Us</a>
            </nav>

            {/* CTA Button */}
            <div className="flex items-center space-x-4">
              <a href="/contact" className="hidden md:inline-flex bg-white text-blue-900 hover:bg-gray-100 font-semibold shadow-lg px-4 py-2 rounded-md transition-colors">
                Get a Quote
              </a>
              <button className="md:hidden text-white hover:bg-white/10 p-2 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
            <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="mb-6 inline-flex items-center bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>COMPANY PROFILE</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                About ABEX Engineering
              </h1>
              <p className="text-xl text-gray-200 mb-10 max-w-4xl mx-auto leading-relaxed">
                Delivering excellence in pump engineering solutions since our inception
              </p>
            </div>
          </div>
        </section>

        {/* Company Profile */}
        <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Company Profile</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  ABEX Engineering Pte Ltd is a premier provider of pump solutions, specializing in the supply, installation, maintenance, and custom engineering of pumps for diverse industrial applications. With years of experience in the field, we have built a reputation for reliability, quality, and exceptional service.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our expertise spans across building services, industrial manufacturing, marine applications, and specialized sectors. We partner with leading pump manufacturers to deliver cutting-edge solutions tailored to our clients' specific needs.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  At ABEX Engineering, we understand that every project has unique requirements. Our team of experienced engineers and technicians work closely with clients to develop customized solutions that optimize performance, reduce operational costs, and ensure long-term reliability.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100" data-aos="fade-left">
                <div className="text-center mb-8">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Years of Excellence</h3>
                  <p className="text-gray-600">Proven track record in pump engineering</p>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                    <p className="text-gray-700">Projects Completed</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                    <p className="text-gray-700">Years Experience</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
                    <p className="text-gray-700">Client Satisfaction</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                    <p className="text-gray-700">Support Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission & Vision</h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Guiding principles that drive our commitment to excellence
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20" data-aos="fade-right">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 text-white flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-blue-100 leading-relaxed">
                  To provide reliable, efficient, and innovative pump solutions that meet the evolving needs of our clients across diverse industries. We are committed to delivering exceptional service, maintaining the highest quality standards, and fostering long-term partnerships through technical expertise and unwavering dedication.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20" data-aos="fade-left">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 text-white flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-blue-100 leading-relaxed">
                  To be the leading provider of pump engineering solutions in Southeast Asia, recognized for our technical excellence, innovation, and commitment to sustainable practices. We envision a future where our solutions contribute to the efficient and responsible use of resources across industries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose ABEX */}
        <section className="py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="mb-4 inline-flex items-center bg-white/10 text-gray-900 hover:bg-white/20 backdrop-blur-sm border border-gray-200 px-4 py-2 rounded-full mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>WHY CHOOSE US</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Choose ABEX Engineering?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                What sets us apart from the competition
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up">
                <div className="flex items-start">
                  <div className="text-green-400 text-2xl mr-3 mt-1">✓</div>
                  <div>
                    <h3 className="text-gray-900 font-bold mb-2">Expert Engineering</h3>
                    <p className="text-gray-600">Our team of experienced engineers ensures optimal pump performance.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="100">
                <div className="flex items-start">
                  <div className="text-green-400 text-2xl mr-3 mt-1">✓</div>
                  <div>
                    <h3 className="text-gray-900 font-bold mb-2">Quality Assurance</h3>
                    <p className="text-gray-600">All our products meet international standards and certifications.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="200">
                <div className="flex items-start">
                  <div className="text-green-400 text-2xl mr-3 mt-1">✓</div>
                  <div>
                    <h3 className="text-gray-900 font-bold mb-2">Timely Delivery</h3>
                    <p className="text-gray-600">We understand the importance of project timelines and deliver on time.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="300">
                <div className="flex items-start">
                  <div className="text-green-400 text-2xl mr-3 mt-1">✓</div>
                  <div>
                    <h3 className="text-gray-900 font-bold mb-2">After-Sales Support</h3>
                    <p className="text-gray-600">Comprehensive support and service to keep your systems running.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="400">
                <div className="flex items-start">
                  <div className="text-green-400 text-2xl mr-3 mt-1">✓</div>
                  <div>
                    <h3 className="text-gray-900 font-bold mb-2">Custom Solutions</h3>
                    <p className="text-gray-600">Tailored engineering solutions designed for your specific requirements.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay="500">
                <div className="flex items-start">
                  <div className="text-green-400 text-2xl mr-3 mt-1">✓</div>
                  <div>
                    <h3 className="text-gray-900 font-bold mb-2">Cost-Effective</h3>
                    <p className="text-gray-600">Competitive pricing without compromising on quality or service.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Pump Brands */}
        <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="mb-4 inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>OUR PARTNERS</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Key Pump Brands We Represent</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Trusted partnerships with leading manufacturers
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {brands.map((brand, index) => (
                <div key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 flex flex-col items-center justify-center hover:shadow-xl transition-all duration-300" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-blue-800 flex items-center justify-center mb-6 text-2xl font-bold">
                    {brand.logo}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{brand.name}</h3>
                  <p className="text-gray-600 text-center mt-2">Premium Pump Manufacturer</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-white rounded-lg px-3 py-1">
                  <span className="text-blue-900 font-bold text-lg">ABEX ENGINEERING</span>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Providing reliable pump solutions for building, industrial, and marine sectors. 
                With expertise in supply, installation, maintenance, and custom engineering services.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 group">
                  <div className="bg-blue-600/20 p-2 rounded-lg group-hover:bg-blue-600/30 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-gray-300">info@abexengineering.com</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="bg-green-600/20 p-2 rounded-lg group-hover:bg-green-600/30 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <span className="text-gray-300">WhatsApp: +65 1234 5678</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="bg-blue-600/20 p-2 rounded-lg group-hover:bg-blue-600/30 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-gray-300">123 Engineering Drive, Singapore 123456</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <span className="w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>Home</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <span className="w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>About Us</span>
                  </a>
                </li>
                <li>
                  <a href="/services" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <span className="w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>Products & Services</span>
                  </a>
                </li>
                <li>
                  <a href="/projects" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <span className="w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>Projects</span>
                  </a>
                </li>
                <li>
                  <a href="/industries" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <span className="w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>Industries</span>
                  </a>
                </li>
                <li>
                  <a href="/clients" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <span className="w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>Clients & Partners</span>
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center space-x-2 group">
                    <span className="w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span>Contact Us</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Our Services</h3>
              <ul className="space-y-3">
                <li className="text-gray-300 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span>Pump Supply</span>
                </li>
                <li className="text-gray-300 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span>Installation</span>
                </li>
                <li className="text-gray-300 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span>Maintenance</span>
                </li>
                <li className="text-gray-300 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span>Spare Parts</span>
                </li>
                <li className="text-gray-300 flex items-center space-x-2">
                  <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  <span>Custom Solutions</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2024 ABEX Engineering Pte Ltd. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}