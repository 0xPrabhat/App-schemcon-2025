
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, CalendarIcon, MapIcon, LiveIcon, ProfileIcon } from './IconComponents';

const Header: React.FC = () => {
    const navItems = [
        { path: '/', label: 'Home', icon: HomeIcon },
        { path: '/schedule', label: 'Schedule', icon: CalendarIcon },
        { path: '/map', label: 'Map', icon: MapIcon },
        { path: '/live', label: 'Live', icon: LiveIcon },
        { path: '/profile', label: 'Profile', icon: ProfileIcon },
    ];

    const navLinkClasses = "flex flex-col items-center justify-center text-brand-light hover:text-brand-text transition-colors duration-200";
    const activeNavLinkClasses = "text-brand-highlight";

    return (
        <header className="fixed bottom-0 left-0 right-0 bg-brand-secondary/80 backdrop-blur-sm border-t border-brand-accent/50 shadow-lg z-50">
            <nav className="flex justify-around items-center h-20 max-w-2xl mx-auto px-4">
                {navItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}
                    >
                        <item.icon className="w-7 h-7 mb-1" />
                        <span className="text-xs font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </header>
    );
};

export default Header;
