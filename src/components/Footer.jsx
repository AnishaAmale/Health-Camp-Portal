import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl font-bold text-medical-500 tracking-tight">HealthCamp</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Providing free healthcare access and organizing medical camps across communities to build a healthier tomorrow.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-100 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/" className="hover:text-medical-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-medical-400 transition-colors">About Us</Link></li>
                            <li><Link to="/camps" className="hover:text-medical-400 transition-colors">Upcoming Camps</Link></li>
                            <li><Link to="/contact" className="hover:text-medical-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-100 border-b border-gray-700 pb-2 inline-block">Services</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>General Checkup</li>
                            <li>Blood Donation</li>
                            <li>Eye Care</li>
                            <li>Dental Hygiene</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-100 border-b border-gray-700 pb-2 inline-block">Contact Us</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex items-start">
                                <span className="mr-2 mt-1">📍</span>
                                <span>123 Health Ave, Wellness City, NY 10001</span>
                            </li>
                            <li className="flex items-center">
                                <span className="mr-2">📞</span>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center">
                                <span className="mr-2">✉️</span>
                                <span>support@healthcamp.org</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} HealthCamp Portal. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Facebook</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
