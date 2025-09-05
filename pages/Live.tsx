
import React from 'react';

const Live: React.FC = () => {
    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-brand-text mb-4">Live Stream</h1>
            <p className="text-brand-light mb-6">Watch the main stage events live from anywhere. Currently streaming from the Main Auditorium.</p>

            <div className="aspect-video w-full bg-brand-secondary rounded-lg overflow-hidden shadow-2xl border-2 border-brand-accent">
                {/* Placeholder for a live stream embed, e.g., YouTube or Vimeo */}
                <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1" // A classic placeholder
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            <div className="mt-8 bg-brand-secondary p-4 rounded-lg">
                <h2 className="text-xl font-semibold text-brand-highlight mb-2">Now Streaming</h2>
                <h3 className="text-lg font-bold text-brand-text">Opening Ceremony & Keynote</h3>
                <p className="text-brand-light">by Dr. Evelyn Reed</p>
            </div>
        </div>
    );
};

export default Live;
