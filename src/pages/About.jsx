import React from 'react';
import { doctors } from '../data/mockData';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Mission & Vision */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">About HealthCamp</h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        We are dedicated to bridging the gap between quality healthcare and communities in need.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <div>
                        <h2 className="text-2xl font-bold text-medical-600 mb-4">Our Mission</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To provide accessible, free, and comprehensive healthcare services to underserved communities through regular medical camps, fostering a culture of preventive care and early diagnosis.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-medical-600 mb-4">Our Vision</h2>
                        <p className="text-gray-600 leading-relaxed">
                            A world where quality healthcare is a fundamental right, not a privilege. We envision healthy communities empowered with medical knowledge and timely interventions.
                        </p>
                    </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                    {[
                        { number: "500+", label: "Camps Organized" },
                        { number: "50k+", label: "Patients Served" },
                        { number: "200+", label: "Specialist Doctors" },
                        { number: "15+", label: "Cities Covered" }
                    ].map((stat, index) => (
                        <div key={index} className="bg-medical-600 text-white text-center p-8 rounded-2xl shadow-lg shadow-medical-500/30">
                            <div className="text-4xl font-bold mb-2">{stat.number}</div>
                            <div className="text-medical-100 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Doctors Team */}
                <div>
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Dedicated Medical Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {doctors.map((doctor, index) => (
                            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center">
                                <img src={doctor.image} alt={doctor.name} className="w-full h-64 object-cover" />
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
                                    <p className="text-medical-600 font-medium">{doctor.specialization}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
