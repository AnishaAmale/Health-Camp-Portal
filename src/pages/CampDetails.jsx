import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { camps } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const CampDetails = () => {
    const { id } = useParams();
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const camp = camps.find(c => c.id === parseInt(id));

    if (!camp) {
        return <div className="text-center py-20 text-2xl font-bold text-gray-700">Camp Not Found</div>;
    }

    const handleRegister = () => {
        if (!isLoggedIn) {
            // Redirect to login, then to camp registration
            navigate('/login?redirect=/camp-registration', { state: { selectedCamp: id } });
        } else {
            navigate('/camp-registration', { state: { selectedCamp: id } });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="h-64 sm:h-96 w-full relative">
                        <img src={camp.image} alt={camp.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex items-end">
                            <div className="p-8 pb-12 w-full">
                                <span className="bg-medical-500 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                                    {new Date(camp.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </span>
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">{camp.title}</h1>
                                <p className="text-gray-200 flex items-center text-lg">
                                    <span className="mr-2">📍</span> {camp.location}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 lg:p-12">
                        <div className="flex flex-col lg:flex-row gap-12">
                            <div className="flex-grow">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">About The Camp</h2>
                                <p className="text-gray-600 leading-relaxed mb-8">{camp.shortDescription} Over the course of the day, our dedicated team of medical professionals will conduct thorough checkups to ensure the well-being of all attendees. This initiative is aimed at promoting preventive healthcare in the community.</p>

                                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">Available Services</h2>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                    {camp.services.map((service, idx) => (
                                        <li key={idx} className="flex items-center text-gray-600 bg-gray-50 px-4 py-2 rounded-lg inline-flex">
                                            <span className="text-medical-500 mr-2">✓</span> {service}
                                        </li>
                                    ))}
                                </ul>

                                <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">Attending Doctors</h2>
                                <ul className="space-y-3 mb-8">
                                    {camp.doctors.map((doc, idx) => (
                                        <li key={idx} className="flex items-center text-gray-700">
                                            <div className="w-10 h-10 rounded-full bg-medical-100 text-medical-600 flex items-center justify-center font-bold mr-3">
                                                {doc.charAt(4)}
                                            </div>
                                            <span className="font-medium">{doc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="lg:w-80 flex-shrink-0">
                                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 sticky top-24">
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">Camp Details</h3>
                                    <div className="space-y-4 mb-8">
                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">Date</p>
                                            <p className="font-semibold text-gray-800">{new Date(camp.date).toLocaleDateString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">Schedule</p>
                                            <p className="font-semibold text-gray-800">{camp.schedule}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">Location</p>
                                            <p className="font-semibold text-gray-800">{camp.location}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleApply}
                                        className="block w-full bg-medical-600 hover:bg-medical-700 text-white text-center py-3 rounded-xl font-bold transition-colors shadow-md shadow-medical-500/30"
                                    >
                                        Apply Now
                                    </button>
                                    {!isLoggedIn && (
                                        <p className="text-xs text-gray-400 text-center mt-2">
                                            You'll be asked to sign in or create an account
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CampDetails;
