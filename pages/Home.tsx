
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { ScheduleEvent, Attendee } from '../types';
import { SCHEDULE_DATA } from '../constants';
import { ClockIcon, LocationMarkerIcon, TicketIcon } from '../components/IconComponents';

interface HomeProps {
    attendee: Attendee;
}

const EventCard: React.FC<{ event: ScheduleEvent; status: 'live' | 'next' }> = ({ event, status }) => {
    const isLive = status === 'live';
    return (
        <div className={`bg-brand-secondary rounded-lg p-4 border-l-4 ${isLive ? 'border-green-400' : 'border-brand-highlight'}`}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg text-brand-text">{event.title}</h3>
                    <p className="text-sm text-brand-light">{event.speaker}</p>
                </div>
                {isLive && <span className="text-xs font-bold uppercase text-green-400 bg-green-900/50 px-2 py-1 rounded-full">LIVE</span>}
            </div>
            <div className="mt-3 text-sm space-y-2">
                <div className="flex items-center text-brand-light">
                    <ClockIcon className="w-4 h-4 mr-2" />
                    <span>{event.startTime} - {event.endTime}</span>
                </div>
                <div className="flex items-center text-brand-light">
                    <LocationMarkerIcon className="w-4 h-4 mr-2" />
                    <span>{event.location}</span>
                </div>
            </div>
        </div>
    );
};

const Home: React.FC<HomeProps> = ({ attendee }) => {
    const [nowEvents, setNowEvents] = useState<ScheduleEvent[]>([]);
    const [nextEvents, setNextEvents] = useState<ScheduleEvent[]>([]);

    useEffect(() => {
        const updateEvents = () => {
            const now = new Date();
            const currentTime = now.getHours() * 60 + now.getMinutes();

            // Determine which day of the conference it is based on the actual date
            const dayOfMonth = now.getDate();
            const month = now.getMonth(); // 0-indexed, October is 9
            const year = now.getFullYear();
            
            let currentConferenceDay = 0;
            if (year === 2025 && month === 9) { // 9 is October
                if (dayOfMonth === 3) {
                    currentConferenceDay = 1;
                } else if (dayOfMonth === 4) {
                    currentConferenceDay = 2;
                }
            }
            
            const todaySchedule = SCHEDULE_DATA.filter(e => e.day === currentConferenceDay);

            const parseTime = (time: string) => {
                const [h, m] = time.split(':').map(Number);
                return h * 60 + m;
            };

            const live = todaySchedule.filter(e => {
                const start = parseTime(e.startTime);
                const end = parseTime(e.endTime);
                return currentTime >= start && currentTime < end;
            });
            
            const upcoming = todaySchedule.filter(e => {
                const start = parseTime(e.startTime);
                return start > currentTime;
            }).slice(0, 2);

            setNowEvents(live);
            setNextEvents(upcoming);
        };

        updateEvents();
        const interval = setInterval(updateEvents, 60000); // Update every minute
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-4">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-brand-text">Welcome, {attendee.name.split(' ')[0]}!</h1>
                <p className="text-brand-light mt-1">Ready for an exciting day at SCHEMCON 2025?</p>
            </header>

            <section className="mb-8">
                <Link to="/profile" className="block bg-brand-secondary rounded-lg p-4 hover:bg-brand-accent transition-colors duration-200 shadow-lg">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <TicketIcon className="w-8 h-8 mr-4 text-brand-highlight" />
                            <div>
                                <h3 className="font-bold text-lg text-brand-text">Food Stall Coupon</h3>
                                <p className="text-sm text-brand-light">Tap to view your QR code</p>
                            </div>
                        </div>
                        {attendee.foodCouponUsed ? (
                            <span className="font-bold text-red-400 bg-red-900/50 px-3 py-1 rounded-full text-sm">Redeemed</span>
                        ) : (
                            <span className="font-bold text-green-400 bg-green-900/50 px-3 py-1 rounded-full text-sm">Available</span>
                        )}
                    </div>
                </Link>
            </section>

            <section className="space-y-6">
                <div>
                    <h2 className="text-xl font-semibold text-brand-highlight mb-3">Happening Now</h2>
                    {nowEvents.length > 0 ? (
                        <div className="space-y-4">
                            {nowEvents.map(event => <EventCard key={event.id} event={event} status="live" />)}
                        </div>
                    ) : (
                        <p className="text-brand-light bg-brand-secondary p-4 rounded-lg">No events currently live. Check what's up next!</p>
                    )}
                </div>

                <div>
                    <h2 className="text-xl font-semibold text-brand-highlight mb-3">Up Next</h2>
                    {nextEvents.length > 0 ? (
                        <div className="space-y-4">
                            {nextEvents.map(event => <EventCard key={event.id} event={event} status="next" />)}
                        </div>
                    ) : (
                        <p className="text-brand-light bg-brand-secondary p-4 rounded-lg">That's all for today. See you tomorrow!</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
