import React, { useState, useMemo } from 'react';
import type { Attendee } from '../types';

interface OrganizerDashboardProps {
    attendees: Attendee[];
    onRedeem: (attendeeId: string) => { success: boolean, message: string };
    onLogout: () => void;
}

const ConfirmationModal: React.FC<{ attendeeName: string; onConfirm: () => void; onCancel: () => void; }> = ({ attendeeName, onConfirm, onCancel }) => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="bg-brand-secondary rounded-lg p-6 w-full max-w-sm text-center shadow-2xl">
            <h3 id="modal-title" className="text-xl font-bold text-brand-text mb-2">Confirm Redemption</h3>
            <p className="text-brand-light mb-6">
                Are you sure you want to redeem the food coupon for <span className="font-bold text-brand-text">{attendeeName}</span>? This action cannot be undone.
            </p>
            <div className="flex justify-center space-x-4">
                <button
                    onClick={onCancel}
                    className="px-6 py-2 bg-brand-accent text-brand-text font-semibold rounded-lg hover:bg-brand-light hover:text-brand-primary transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-500 transition-colors"
                >
                    Redeem
                </button>
            </div>
        </div>
    </div>
);


const OrganizerDashboard: React.FC<OrganizerDashboardProps> = ({ attendees, onRedeem, onLogout }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [confirmingAttendee, setConfirmingAttendee] = useState<Attendee | null>(null);

    const filteredAttendees = useMemo(() => {
        const lowercasedFilter = searchTerm.toLowerCase();
        return attendees.filter(attendee =>
            attendee.name.toLowerCase().includes(lowercasedFilter) ||
            attendee.abstractId.toLowerCase().includes(lowercasedFilter)
        ).sort((a, b) => a.name.localeCompare(b.name));
    }, [searchTerm, attendees]);
    
    const handleRedeemClick = (attendee: Attendee) => {
        if (!attendee.foodCouponUsed) {
            setConfirmingAttendee(attendee);
        }
    };
    
    const executeRedeem = () => {
        if (confirmingAttendee) {
            onRedeem(confirmingAttendee.id);
            setConfirmingAttendee(null);
        }
    };

    return (
        <>
            {confirmingAttendee && (
                <ConfirmationModal 
                    attendeeName={confirmingAttendee.name}
                    onConfirm={executeRedeem} 
                    onCancel={() => setConfirmingAttendee(null)} 
                />
            )}
            <div className="min-h-screen bg-brand-primary text-brand-text p-4 font-sans">
                <header className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-brand-text">Organizer Dashboard</h1>
                    <button
                        onClick={onLogout}
                        className="bg-brand-accent text-brand-text font-bold py-2 px-4 rounded-lg hover:bg-brand-light hover:text-brand-primary transition-colors"
                    >
                        Logout
                    </button>
                </header>

                <div className="mb-6 sticky top-4 z-10">
                    <input
                        type="text"
                        placeholder="Search by name or Abstract ID..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-3 text-brand-text bg-brand-secondary border-2 border-brand-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-highlight"
                    />
                </div>

                <div className="space-y-3">
                    {filteredAttendees.map(attendee => (
                        <div key={attendee.id} className="bg-brand-secondary p-4 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                            <div>
                                <h2 className="font-bold text-lg text-brand-text">{attendee.name}</h2>
                                <p className="text-sm text-brand-light">{attendee.college}</p>
                                <p className="text-xs text-brand-accent font-mono mt-1">ID: {attendee.abstractId}</p>
                            </div>
                            <div className="flex-shrink-0">
                                {attendee.foodCouponUsed ? (
                                    <span className="font-bold text-red-400 bg-red-900/50 px-3 py-2 rounded-full text-sm w-full text-center inline-block sm:w-auto">
                                        Redeemed
                                    </span>
                                ) : (
                                    <button
                                        onClick={() => handleRedeemClick(attendee)}
                                        className="w-full sm:w-auto bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-500 transition-colors"
                                    >
                                        Redeem Coupon
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                    {filteredAttendees.length === 0 && (
                        <p className="text-center text-brand-light py-8">No attendees found.</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default OrganizerDashboard;
