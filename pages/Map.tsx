import React, { useState } from 'react';
import type { MapPoint } from '../types';
import { MAP_POINTS } from '../constants';

const MapMarker: React.FC<{ point: MapPoint; onClick: () => void; isActive: boolean }> = ({ point, onClick, isActive }) => {
    const typeClasses = {
        auditorium: 'bg-indigo-500',
        food: 'bg-green-500',
        info: 'bg-amber-500',
        restroom: 'bg-sky-500',
        lab: 'bg-red-500',
        sports: 'bg-orange-500',
    };

    return (
        <button
            onClick={onClick}
            className="absolute -translate-x-1/2 -translate-y-1/2 transform transition-transform duration-300"
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
        >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${typeClasses[point.type]} ${isActive ? 'ring-4 ring-white' : 'ring-2 ring-brand-secondary/50'} shadow-lg`}>
                <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            {isActive && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-brand-secondary text-brand-text p-3 rounded-lg shadow-xl text-left z-10">
                    <h4 className="font-bold">{point.name}</h4>
                    <p className="text-sm text-brand-light">{point.description}</p>
                </div>
            )}
        </button>
    );
};

const MapPage: React.FC = () => {
    const [activePoint, setActivePoint] = useState<string | null>(null);

    const handleMarkerClick = (pointId: string) => {
        setActivePoint(activePoint === pointId ? null : pointId);
    };

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-brand-text mb-4">Venue Map</h1>
            <p className="text-brand-light mb-6">Tap on the markers to see details about each location.</p>
            
            <div className="relative w-full aspect-video bg-gray-700 rounded-lg overflow-hidden shadow-2xl border-2 border-brand-accent">
                <img src="https://i.imgur.com/A5p3937.png" alt="VIT Campus Map" className="w-full h-full object-cover" />
                
                {MAP_POINTS.map(point => (
                    <MapMarker 
                        key={point.id} 
                        point={point} 
                        onClick={() => handleMarkerClick(point.id)}
                        isActive={activePoint === point.id}
                    />
                ))}
            </div>
             <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-indigo-500 mr-2"></div>Auditorium/Hall</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>Presentation Hall</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>Food/Dining</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-sky-500 mr-2"></div>Restroom</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div>Info Desk</div>
                <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-orange-500 mr-2"></div>Sports Area</div>
            </div>
        </div>
    );
};

export default MapPage;