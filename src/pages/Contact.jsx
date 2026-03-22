import React, { useState } from 'react';
import { submitContact } from '../services/api';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setSubmitting(true);
        try {
            const res = await submitContact(formData);
            setSuccess(res.message || 'Message sent successfully!');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setError(err.message || 'Failed to send message. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">Contact Us</h1>
                <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                    Have questions about our health camps or want to volunteer? We'd love to hear from you.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info & Map */}
                    <div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 bg-medical-50 w-12 h-12 rounded-full flex items-center justify-center text-xl">📍</div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900">Headquarters</h3>
                                        <p className="text-gray-600 mt-1">123 Health Ave, Wellness City, NY 10001, United States</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 bg-medical-50 w-12 h-12 rounded-full flex items-center justify-center text-xl">📞</div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900">Phone</h3>
                                        <p className="text-gray-600 mt-1">+1 (555) 123-4567<br />Mon-Fri 9am to 6pm</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 bg-medical-50 w-12 h-12 rounded-full flex items-center justify-center text-xl">✉️</div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900">Email</h3>
                                        <p className="text-gray-600 mt-1">support@healthcamp.org<br />info@healthcamp.org</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-gray-200 h-64 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center relative border border-gray-300">
                            <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                            <div className="bg-white/90 px-6 py-3 rounded-xl shadow-lg z-10 font-medium text-gray-800 flex items-center">
                                <span className="mr-2 text-medical-600">🌍</span> Interactive Map View
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>

                        {success && (
                            <div className="mb-4 p-3 bg-green-50 text-green-700 border border-green-200 rounded-lg text-sm">
                                ✅ {success}
                            </div>
                        )}
                        {error && (
                            <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm">
                                ⚠️ {error}
                            </div>
                        )}

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                                <input
                                    type="text" name="name" value={formData.name} onChange={handleChange} required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-medical-500 focus:border-medical-500 outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleChange} required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-medical-500 focus:border-medical-500 outline-none"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                                <input
                                    type="text" name="subject" value={formData.subject} onChange={handleChange} required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-medical-500 focus:border-medical-500 outline-none"
                                    placeholder="How can we help?"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea
                                    rows="5" name="message" value={formData.message} onChange={handleChange} required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-medical-500 focus:border-medical-500 outline-none resize-none"
                                    placeholder="Write your message here..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-medical-600 hover:bg-medical-700 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md shadow-medical-500/30"
                            >
                                {submitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
