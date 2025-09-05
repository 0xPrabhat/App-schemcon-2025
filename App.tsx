import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import type { Attendee } from './types';
import { MOCK_ATTENDEES } from './constants';
import Header from './components/Header';
import Home from './pages/Home';
import Schedule from './pages/Schedule';
import MapPage from './pages/Map';
import Live from './pages/Live';
import Profile from './pages/Profile';
import LoginPage from './pages/Login';
import OrganizerDashboard from './pages/Organizer';

const App: React.FC = () => {
    const [attendees, setAttendees] = useState<Attendee[]>(() => {
        // Attempt to load from localStorage to persist state changes within a session
        const savedAttendees = localStorage.getItem('attendees');
        return savedAttendees ? JSON.parse(savedAttendees) : MOCK_ATTENDEES;
    });
    const [currentAttendee, setCurrentAttendee] = useState<Attendee | null>(null);
    const [userRole, setUserRole] = useState<'attendee' | 'organizer' | null>(null);

    useEffect(() => {
        localStorage.setItem('attendees', JSON.stringify(attendees));
    }, [attendees]);
    
    useEffect(() => {
        const loggedInRole = localStorage.getItem('userRole');
        if (loggedInRole === 'organizer') {
            setUserRole('organizer');
        } else {
            const loggedInAttendeeId = localStorage.getItem('loggedInAttendeeId');
            if (loggedInAttendeeId) {
                const attendee = attendees.find(a => a.id === loggedInAttendeeId);
                if (attendee) {
                    setCurrentAttendee(attendee);
                    setUserRole('attendee');
                }
            }
        }
    }, [attendees]);

    const handleLogin = (abstractId: string, name: string): boolean => {
        if (abstractId.trim().toUpperCase() === 'ORGANIZER' && name.trim().toUpperCase() === 'ADMIN') {
            setUserRole('organizer');
            localStorage.setItem('userRole', 'organizer');
            localStorage.removeItem('loggedInAttendeeId');
            return true;
        }

        const attendee = attendees.find(a => {
            const nameMatch = a.name.toLowerCase() === name.trim().toLowerCase();
            if (!nameMatch) return false;
            if (a.abstractId === 'N/A') return false;
            const registeredAbstractIds = a.abstractId.split(',').map(id => id.trim().toLowerCase());
            return registeredAbstractIds.includes(abstractId.trim().toLowerCase());
        });
    
        if (attendee) {
            setCurrentAttendee(attendee);
            setUserRole('attendee');
            localStorage.setItem('loggedInAttendeeId', attendee.id);
            localStorage.setItem('userRole', 'attendee');
            return true;
        }
        return false;
    };

    const handleLogout = () => {
        setCurrentAttendee(null);
        setUserRole(null);
        localStorage.removeItem('loggedInAttendeeId');
        localStorage.removeItem('userRole');
        // Optional: Reset attendees state to original if desired on logout
        // setAttendees(MOCK_ATTENDEES);
        // localStorage.removeItem('attendees');
    };
    
    const redeemCouponForAttendee = (attendeeId: string): { success: boolean; message: string } => {
        const attendeeIndex = attendees.findIndex(a => a.id === attendeeId);
        if (attendeeIndex === -1) return { success: false, message: 'Attendee not found.' };

        if (attendees[attendeeIndex].foodCouponUsed) {
            return { success: false, message: 'Coupon has already been redeemed.' };
        }
        
        const updatedAttendees = [...attendees];
        const updatedAttendee = { ...updatedAttendees[attendeeIndex], foodCouponUsed: true };
        updatedAttendees[attendeeIndex] = updatedAttendee;
        setAttendees(updatedAttendees);
        
        // If the updated attendee is the one currently logged in, update their state too
        if (currentAttendee && currentAttendee.id === attendeeId) {
            setCurrentAttendee(updatedAttendee);
        }

        return { success: true, message: 'Food coupon successfully redeemed!' };
    };

    const PageTitleUpdater: React.FC = () => {
      const location = useLocation();
      useEffect(() => {
        if (userRole === 'organizer') {
            document.title = 'SCHEMCON 2025 | Organizer';
            return;
        }
        if (!currentAttendee) {
            document.title = 'SCHEMCON 2025 | Login';
            return;
        }
        const path = location.pathname.replace('/', '');
        const title = path.charAt(0).toUpperCase() + path.slice(1);
        document.title = title ? `SCHEMCON 2025 | ${title}` : 'SCHEMCON 2025';
      }, [location, currentAttendee, userRole]);
      return null;
    };
    
    if (!userRole) {
        return <LoginPage onLogin={handleLogin} />;
    }

    if (userRole === 'organizer') {
        return <OrganizerDashboard attendees={attendees} onRedeem={redeemCouponForAttendee} onLogout={handleLogout} />;
    }
    
    // This check is required because userRole could be 'attendee' but currentAttendee might not be set yet.
    if (userRole === 'attendee' && !currentAttendee) {
         return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <HashRouter>
            <PageTitleUpdater />
            <div className="min-h-screen bg-brand-primary font-sans flex flex-col">
                <div className="flex-grow pb-24">
                    <Routes>
                        <Route path="/" element={<Home attendee={currentAttendee!} />} />
                        <Route path="/schedule" element={<Schedule />} />
                        <Route path="/map" element={<MapPage />} />
                        <Route path="/live" element={<Live />} />
                        <Route 
                            path="/profile" 
                            element={
                                <Profile 
                                    attendee={currentAttendee!} 
                                    redeemFoodCoupon={(attendeeId) => redeemCouponForAttendee(attendeeId)}
                                    onLogout={handleLogout}
                                />
                            } 
                        />
                    </Routes>
                </div>
                <Header />
            </div>
        </HashRouter>
    );
};

export default App;