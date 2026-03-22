import React from 'react';
import { Link } from 'react-router-dom';
import CampCard from '../components/CampCard';
import { camps } from '../data/mockData';

const Home = () => {
    const upcomingCamps = camps.slice(0, 3); // Get first 3 camps

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-medical-50 py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1538108149393-cebb47acddb2?auto=format&fit=crop&q=80&w=2000"
                        alt="Medical background"
                        className="w-full h-full object-cover opacity-10"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-2xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-medical-100 text-medical-700 text-sm font-semibold mb-4 border border-medical-200">
                            Community Health Initiative
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Accessible Healthcare <br />
                            <span className="text-medical-600">For Everyone</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                            Join our mission to provide quality healthcare services to communities. Find upcoming health camps, register easily, and consult with specialist doctors for free.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/camps"
                                className="bg-medical-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-medical-700 transition-colors shadow-lg shadow-medical-500/30"
                            >
                                Find a Camp
                            </Link>
                            <Link
                                to="/about"
                                className="bg-white text-gray-700 border border-gray-200 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-sm"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Services</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">We provide comprehensive health screening and diagnostic services directly to the community.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: '🩺', title: 'Free Checkup', desc: 'Comprehensive full-body screening by expert doctors.' },
                            { icon: '🩸', title: 'Blood Tests', desc: 'Basic blood profiling including CBC, sugar, and cholesterol.' },
                            { icon: '👁️', title: 'Eye Camps', desc: 'Vision test, cataract screening and spectacles distribution.' },
                            { icon: '🦷', title: 'Dental Care', desc: 'Oral hygiene checkups, scaling and cavity treatments.' }
                        ].map((service, index) => (
                            <div key={index} className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all text-center group hover:-translate-y-1">
                                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 text-sm">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Upcoming Camps Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Health Camps</h2>
                            <p className="text-gray-600">Register now for free medical checkups in your area.</p>
                        </div>
                        <Link to="/camps" className="hidden md:inline-flex text-medical-600 font-semibold hover:text-medical-700 items-center">
                            View All Camps <span className="ml-1">→</span>
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {upcomingCamps.map(camp => (
                            <CampCard key={camp.id} camp={camp} />
                        ))}
                    </div>
                    <div className="mt-10 text-center md:hidden">
                        <Link to="/camps" className="inline-flex bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-full font-semibold shadow-sm">
                            View All Camps
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-medical-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-16">What People Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { text: "The health camp was well organized. The doctors were very patient and explained everything clearly. Truly grateful for this service.", author: "Jane Doe, NY" },
                            { text: "Got my free eye checkup done here. Fast process, and they even provided free spectacles. Excellent initiative!", author: "Mark Smith, CA" },
                            { text: "A blessing for the elderly in our community. Regular camps help us keep track of our health without worrying about expenses.", author: "Robert Wilson, TX" }
                        ].map((item, index) => (
                            <div key={index} className="bg-medical-700/50 backdrop-blur-sm p-8 rounded-2xl border border-medical-500/50 text-left">
                                <div className="text-medical-300 text-4xl mb-4">"</div>
                                <p className="text-gray-100 mb-6 italic">{item.text}</p>
                                <p className="font-semibold text-white">- {item.author}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
