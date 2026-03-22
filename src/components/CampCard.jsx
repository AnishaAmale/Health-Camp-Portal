import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CampCard = ({ camp }) => {
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();

    const handleApply = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isLoggedIn) {
            navigate('/login?redirect=/camp-registration', { state: { selectedCamp: camp.id } });
        } else {
            navigate('/camp-registration', { state: { selectedCamp: camp.id } });
        }
    };

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full">
            <div className="relative overflow-hidden h-48">
                <img
                    src={camp.image}
                    alt={camp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-medical-600 shadow-sm">
                    {new Date(camp.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{camp.title}</h3>
                <p className="text-gray-500 text-sm mb-4 flex items-center">
                    <span className="mr-1">📍</span> {camp.location}
                </p>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2 flex-grow">
                    {camp.shortDescription}
                </p>

                <div className="flex items-center justify-between mt-auto gap-4">
                    <Link
                        to={`/camps/${camp.id}`}
                        className="text-gray-500 font-medium text-sm hover:text-medical-600 transition-colors"
                    >
                        Details →
                    </Link>
                    <button
                        onClick={handleApply}
                        className="bg-medical-600 hover:bg-medical-700 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all shadow-md shadow-medical-500/20 active:scale-95"
                    >
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CampCard;
