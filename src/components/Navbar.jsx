import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Droplet } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--color-border)]">
            <div className="container flex items-center justify-between h-20">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
                    <div className="bg-[var(--color-primary)] p-2 rounded-lg">
                        <Droplet className="w-6 h-6 text-white fill-current" />
                    </div>
                    <span>Blood<span className="text-[var(--color-primary)]">Ping</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-[var(--color-text-muted)] hover:text-white transition-colors">Home</Link>
                    <Link to="/how-it-works" className="text-[var(--color-text-muted)] hover:text-white transition-colors">How It Works</Link>
                    <Link to="/find-donors" className="text-[var(--color-text-muted)] hover:text-white transition-colors">Find Donors</Link>
                    <Link to="/emergency" className="text-[var(--color-primary)] font-medium">Emergency</Link>
                </div>

                {/* Auth Buttons */}
                <div className="hidden md:flex items-center gap-4">
                    <Link to="/login">
                        <Button variant="outline" className="px-5">Login</Button>
                    </Link>
                    <Link to="/register">
                        <Button variant="primary">Register</Button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-[var(--color-border)] absolute w-full animate-fade-in">
                    <div className="flex flex-col p-4 gap-4">
                        <Link to="/" className="text-lg text-[var(--color-text-muted)]" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/how-it-works" className="text-lg text-[var(--color-text-muted)]" onClick={() => setIsOpen(false)}>How It Works</Link>
                        <Link to="/find-donors" className="text-lg text-[var(--color-text-muted)]" onClick={() => setIsOpen(false)}>Find Donors</Link>
                        <Link to="/emergency" className="text-lg text-[var(--color-primary)]" onClick={() => setIsOpen(false)}>Emergency</Link>
                        <div className="h-px bg-[var(--color-border)] my-2"></div>
                        <Link to="/login" onClick={() => setIsOpen(false)}>
                            <Button variant="outline" className="w-full justify-center">Login</Button>
                        </Link>
                        <Link to="/register" onClick={() => setIsOpen(false)}>
                            <Button variant="primary" className="w-full justify-center">Register</Button>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
