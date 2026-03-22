import React, { useState } from 'react';
import CampCard from '../components/CampCard';
import { camps } from '../data/mockData';

const Camps = () => {
    const [filterLocation, setFilterLocation] = useState('');
    const [filterDate, setFilterDate] = useState('');

    const filteredCamps = camps.filter(camp => {
        const matchLocation = camp.location.toLowerCase().includes(filterLocation.toLowerCase());
        const matchDate = filterDate ? camp.date >= filterDate : true;
        return matchLocation && matchDate;
    });

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Health Camps Near You</h1>

                {/* Filters */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="w-full md:w-1/3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                            type="text"
                            placeholder="Filter by city or location..."
                            value={filterLocation}
                            onChange={(e) => setFilterLocation(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-medical-500 focus:border-medical-500 outline-none"
                        />
                    </div>
                    <div className="w-full md:w-1/3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date (From)</label>
                        <input
                            type="date"
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-medical-500 focus:border-medical-500 outline-none"
                        />
                    </div>
                    <div className="w-full md:w-1/3 flex items-end">
                        <button
                            onClick={() => { setFilterLocation(''); setFilterDate(''); }}
                            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors h-[42px] mt-6"
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>

                {/* Camp Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCamps.length > 0 ? (
                        filteredCamps.map(camp => (
                            <CampCard key={camp.id} camp={camp} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12 text-gray-500 text-lg">
                            No camps found matching your criteria.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Camps;
