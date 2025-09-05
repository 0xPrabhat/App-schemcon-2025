import React, { useState } from 'react';
import type { Attendee } from '../types';

// We need to access QRCode from the global scope since it's loaded via CDN
const QRCode = (window as any).QRCode;

interface ProfileProps {
    attendee: Attendee;
    redeemFoodCoupon: (attendeeId: string) => { success: boolean, message: string };
    onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ attendee, onLogout }) => {
    const couponCode = `SCHEMCON2025-FOOD-${attendee.id}`;
    
    return (
        <div className="p-4 flex flex-col items-center">
            <div className="w-full max-w-md">
                <header className="flex items-center space-x-4 mb-8">
                    <img src={attendee.avatarUrl} alt={attendee.name} className="w-20 h-20 rounded-full border-4 border-brand-accent" />
                    <div>
                        <h1 className="text-2xl font-bold text-brand-text">{attendee.name}</h1>
                        <p className="text-brand-light">{attendee.college}</p>
                    </div>
                </header>

                <div className="bg-white p-6 rounded-lg shadow-2xl flex flex-col items-center">
                    <h2 className="text-gray-800 font-bold text-lg mb-2">Your Unique ID</h2>
                    <p className="text-gray-500 text-sm mb-4">Present this for general check-ins</p>
                    {QRCode && <QRCode value={attendee.id} size={200} fgColor="#0D1B2A" />}
                    <p className="mt-4 font-mono text-gray-700 bg-gray-200 px-3 py-1 rounded-md">{attendee.id}</p>
                </div>
                
                <div className="mt-8 bg-brand-secondary p-5 rounded-lg w-full text-center">
                    <h3 className="font-semibold text-lg text-brand-highlight mb-2">Food Stall Coupon</h3>
                    <p className="text-xs text-brand-light mb-4">
                        Present this QR code to the food stall vendor to redeem.
                    </p>

                    <div
                        className="relative inline-block p-4 rounded-lg bg-white"
                        aria-label="Food Stall Coupon QR Code"
                    >
                        {QRCode && <QRCode value={couponCode} size={160} fgColor="#0D1B2A" />}
                        {attendee.foodCouponUsed && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                                <p className="text-5xl font-black text-red-600 transform -rotate-12 select-none border-4 border-red-600 px-4 py-2 rounded-md">
                                    REDEEMED
                                </p>
                            </div>
                        )}
                    </div>
                    
                    <div className="mt-4">
                        <p className="text-sm text-brand-light">STATUS</p>
                        <p className={`text-2xl font-bold ${attendee.foodCouponUsed ? 'text-red-400' : 'text-green-400'}`}>
                            {attendee.foodCouponUsed ? 'REDEEMED' : 'AVAILABLE'}
                        </p>
                    </div>
                </div>

                <div className="text-center mt-8 space-y-4">
                     <button
                        onClick={onLogout}
                        className="w-full max-w-xs mx-auto bg-brand-accent text-brand-text font-bold py-3 rounded-lg hover:bg-brand-light hover:text-brand-primary transition-colors"
                    >
                        Logout
                    </button>
                    <p className="text-brand-accent text-sm">Having issues? Visit the Info Desk near the entrance.</p>
                </div>
            </div>
        </div>
    );
};

export default Profile;