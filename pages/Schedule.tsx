
import React, { useState } from 'react';
import type { ScheduleEvent } from '../types';
import { SCHEDULE_DATA } from '../constants';
import { ClockIcon, LocationMarkerIcon, TagIcon } from '../components/IconComponents';

const ScheduleCard: React.FC<{ event: ScheduleEvent }> = ({ event }) => {
    const typeColors = {
        keynote: 'bg-indigo-500',
        workshop: 'bg-sky-500',
        break: 'bg-green-500',
        competition: 'bg-amber-500',
    };

    return (
        <div className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
                <p className="font-semibold text-brand-text whitespace-nowrap">{event.startTime}</p>
                <div className="w-px h-full bg-brand-accent my-2"></div>
            </div>
            <div className="bg-brand-secondary rounded-lg p-4 flex-1 -mt-1">
                <div className={`text-xs uppercase font-bold text-white px-2 py-1 rounded-full inline-block mb-2 ${typeColors[event.type]}`}>
                    {event.type}
                </div>
                <h3 className="font-bold text-lg text-brand-text">{event.title}</h3>
                {event.speaker && <p className="text-sm text-brand-light mt-1">{event.speaker}</p>}
                <p className="text-sm text-brand-light mt-2">{event.description}</p>
                <div className="flex items-center text-brand-light mt-3 text-sm">
                    <LocationMarkerIcon className="w-4 h-4 mr-2" />
                    <span>{event.location}</span>
                </div>
            </div>
        </div>
    );
};

const Schedule: React.FC = () => {
    const [activeDay, setActiveDay] = useState(1);
    const days = [...new Set(SCHEDULE_DATA.map(e => e.day))];

    const eventsForDay = SCHEDULE_DATA.filter(event => event.day === activeDay);

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-brand-text mb-6">Event Schedule</h1>
            
            <div className="flex space-x-2 bg-brand-secondary p-1 rounded-lg mb-6">
                {days.map(day => (
                    <button
                        key={day}
                        onClick={() => setActiveDay(day)}
                        className={`w-full py-2 rounded-md text-sm font-semibold transition-colors ${activeDay === day ? 'bg-brand-highlight text-brand-primary' : 'text-brand-light'}`}
                    >
                        Day {day}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {eventsForDay.map((event, index) => (
                    <ScheduleCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default Schedule;
