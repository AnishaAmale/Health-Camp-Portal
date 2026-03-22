import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchCamps, submitRegistration } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Registration = () => {
    const location = useLocation();
    const { user } = useAuth();
    const preSelectedCamp = location.state?.selectedCamp || '';

    const [camps, setCamps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [apiError, setApiError] = useState('');

    const [formData, setFormData] = useState({
        full_name: user?.full_name || '',
        age: user?.age || '',
        gender: user?.gender || '',
        phone: '', // Do not pre-fill phone
        email: '', // Do not pre-fill email
        camp_id: preSelectedCamp,
        address: user?.address || '',
        medical_history: '',
        emergency_contact: ''
    });

    const [errors, setErrors] = useState({});

    // Keep form in sync if user changes (only for fields we want to pre-fill)
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                full_name: prev.full_name || user.full_name || '',
                age: prev.age || user.age || '',
                gender: prev.gender || user.gender || '',
                address: prev.address || user.address || ''
            }));
        }
    }, [user]);

    // Load camps from backend on mount
    useEffect(() => {
        fetchCamps()
            .then(res => setCamps(res.data))
            .catch(() => setCamps([]))
            .finally(() => setLoading(false));
    }, []);

    const validate = () => {
        let newErrors = {};
        if (!formData.full_name.trim()) newErrors.full_name = 'Name is required';
        if (!formData.age || isNaN(formData.age) || formData.age < 1) newErrors.age = 'Valid age is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Valid 10-digit phone number is required';
        if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email is required';
        if (!formData.camp_id) newErrors.camp_id = 'Please select a camp';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        if (!validate()) return;

        setSubmitting(true);
        try {
            await submitRegistration({ ...formData, age: Number(formData.age) });
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setFormData({ full_name: '', age: '', gender: '', phone: '', email: '', camp_id: '', address: '', medical_history: '', emergency_contact: '' });
            }, 4000);
        } catch (err) {
            setApiError(err.message || 'Registration failed. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-xl w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Camp Application</h2>
                    <p className="text-gray-500">Submit your details to apply for this health camp</p>
                </div>

                {submitted && (
                    <div className="mb-6 p-4 bg-green-50 text-green-700 border border-green-200 rounded-xl text-center font-medium">
                        ✅ Application successful! We will contact you shortly.
                    </div>
                )}

                {apiError && (
                    <div className="mb-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl text-center font-medium">
                        ⚠️ {apiError}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text" name="full_name" value={formData.full_name} onChange={handleChange}
                            className={`w-full border ${errors.full_name ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:ring-medical-500 focus:border-medical-500 outline-none transition-colors`}
                            placeholder="John Doe"
                        />
                        {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
                    </div>

                    {/* Age & Gender */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                            <input
                                type="number" name="age" value={formData.age} onChange={handleChange}
                                className={`w-full border ${errors.age ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:ring-medical-500 focus:border-medical-500 outline-none`}
                                placeholder="25"
                            />
                            {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                            <select
                                name="gender" value={formData.gender} onChange={handleChange}
                                className={`w-full border ${errors.gender ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:ring-medical-500 focus:border-medical-500 outline-none`}
                            >
                                <option value="">Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                            {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                        </div>
                    </div>

                    {/* Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                className={`w-full border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 outline-none`}
                                placeholder="1234567890"
                            />
                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                type="text" name="email" value={formData.email} onChange={handleChange}
                                className={`w-full border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 outline-none`}
                                placeholder="john@example.com"
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                    </div>

                    {/* Select Camp */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Health Camp</label>
                        <select
                            name="camp_id" value={formData.camp_id} onChange={handleChange}
                            className={`w-full border ${errors.camp_id ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 outline-none bg-white`}
                            disabled={loading}
                        >
                            <option value="">{loading ? 'Loading camps...' : '-- Choose a Camp --'}</option>
                            {camps.map(camp => (
                                <option key={camp.id} value={camp.id}>{camp.title} ({camp.date})</option>
                            ))}
                        </select>
                        {errors.camp_id && <p className="text-red-500 text-xs mt-1">{errors.camp_id}</p>}
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Address <span className="text-gray-400 text-xs">(optional)</span></label>
                        <input
                            type="text" name="address" value={formData.address} onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none"
                            placeholder="123 Main St, City"
                        />
                    </div>

                    {/* Emergency Contact */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact <span className="text-gray-400 text-xs">(optional)</span></label>
                        <input
                            type="tel" name="emergency_contact" value={formData.emergency_contact} onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none"
                            placeholder="9876543210"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-medical-600 hover:bg-medical-700 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md shadow-medical-500/30 mt-4"
                    >
                        {submitting ? 'Applying...' : 'Apply Now'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Registration;
