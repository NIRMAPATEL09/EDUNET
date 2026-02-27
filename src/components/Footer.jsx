import React from 'react';
import { Droplet, Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-dark)] pt-16 pb-8">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
                            <div className="bg-[var(--color-primary)] p-2 rounded-lg">
                                <Droplet className="w-6 h-6 text-white fill-current" />
                            </div>
                            <span>Blood<span className="text-[var(--color-primary)]">Ping</span></span>
                        </Link>
                        <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                            Connecting blood donors with patients in critical need. Every second counts, every drop matters.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
                            <li><Link to="/how-it-works" className="hover:text-[var(--color-primary)]">How It Works</Link></li>
                            <li><Link to="/find-donors" className="hover:text-[var(--color-primary)]">Find Donors</Link></li>
                            <li><Link to="/hospitals" className="hover:text-[var(--color-primary)]">Partner Hospitals</Link></li>
                            <li><Link to="/success-stories" className="hover:text-[var(--color-primary)]">Success Stories</Link></li>
                            <li><Link to="/blog" className="hover:text-[var(--color-primary)]">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
                            <li><Link to="/help" className="hover:text-[var(--color-primary)]">Help Center</Link></li>
                            <li><Link to="/safety" className="hover:text-[var(--color-primary)]">Safety Guidelines</Link></li>
                            <li><Link to="/contact" className="hover:text-[var(--color-primary)]">Contact Us</Link></li>
                            <li><Link to="/privacy" className="hover:text-[var(--color-primary)]">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-[var(--color-primary)]">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Contact</h4>
                        <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
                            <li>contact@bloodping.com</li>
                            <li>+1 (555) 123-4567</li>
                            <li>123 Life Street, Tech City</li>
                        </ul>
                        <div className="flex gap-4 mt-6">
                            <a href="#" className="p-2 rounded-full bg-[var(--color-bg-card)] hover:bg-[var(--color-primary)] transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-[var(--color-bg-card)] hover:bg-[var(--color-primary)] transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-[var(--color-bg-card)] hover:bg-[var(--color-primary)] transition-colors">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-[var(--color-bg-card)] hover:bg-[var(--color-primary)] transition-colors">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[var(--color-border)] pt-8 text-center text-sm text-[var(--color-text-muted)]">
                    &copy; {new Date().getFullYear()} BloodPing. All rights reserved. Built for Hackathon.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
