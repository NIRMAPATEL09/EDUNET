import React from 'react';
import {
    Bell, MapPin, Activity, ShieldCheck, MessageSquare, Clock,
    Heart, Users, ArrowRight
} from 'lucide-react';
import Button from '../components/Button';

const Home = () => {
    return (
        <div className="min-h-screen bg-[var(--color-bg-dark)]">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute inset-0 bg-[var(--gradient-hero)] -z-10"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-primary)] opacity-10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>

                <div className="container text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-border)] bg-white/5 backdrop-blur-sm mb-8 animate-fade-in">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
                        <span className="text-sm font-medium text-[var(--color-text-muted)]">Live: Critical Blood Shortage in 3 Regions</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        Every Drop Counts. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">
                            Every Second Matters.
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-[var(--color-text-muted)] mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        The world's fastest real-time blood donor alert network. Connect with nearby donors instantly in emergencies.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <Button variant="primary" className="px-8 py-4 text-lg">Become a Donor</Button>
                        <Button variant="outline" className="px-8 py-4 text-lg">
                            <Activity className="w-5 h-5 mr-2" />
                            Emergency Request
                        </Button>
                    </div>

                    {/* Blood Type Chips */}
                    <div className="flex flex-wrap justify-center gap-3 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((type) => (
                            <span key={type} className="px-4 py-2 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-white hover:border-[var(--color-primary)] transition-all cursor-pointer font-bold">
                                {type}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-card)]/50 backdrop-blur-lg">
                <div className="container py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
                        <div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">50k+</div>
                            <div className="text-sm text-[var(--color-text-muted)]">Registered Donors</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-1">10k+</div>
                            <div className="text-sm text-[var(--color-text-muted)]">Lives Saved</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">&lt; 5m</div>
                            <div className="text-sm text-[var(--color-text-muted)]">Avg Response</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">100+</div>
                            <div className="text-sm text-[var(--color-text-muted)]">Partner Hospitals</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-white text-black">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-black">Simple. Fast. Life-Saving.</h2>
                        <p className="text-lg text-gray-600">Connect with donors in 4 easy steps.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: <Users size={32} />, title: "Register", desc: "Sign up with your blood group & location" },
                            { icon: <Bell size={32} />, title: "Get Alerted", desc: "Nearby emergency alerts in real time" },
                            { icon: <MessageSquare size={32} />, title: "Respond", desc: "Accept or decline with one tap" },
                            { icon: <Heart size={32} />, title: "Save Lives", desc: "Donate blood and help costantly" }
                        ].map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center group">
                                <div className="w-16 h-16 rounded-2xl bg-red-100 text-[var(--color-primary)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-black">{step.title}</h3>
                                <p className="text-gray-500">{step.desc}</p>
                                {idx < 3 && <div className="hidden md:block absolute w-24 h-0.5 bg-gray-200 mt-8 ml-64 -z-10"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-[var(--color-bg-dark)]">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: <Bell className="text-[var(--color-primary)]" />, title: "Real-Time Alerts", desc: "Instant notifications sent to donors within 5km radius." },
                            { icon: <MapPin className="text-[var(--color-primary)]" />, title: "Location Matching", desc: "Smart geolocation matching ensures closest donors are alerted first." },
                            { icon: <ShieldCheck className="text-[var(--color-primary)]" />, title: "Verified Requests", desc: "All emergency requests are verified by partner hospitals." },
                            { icon: <Clock className="text-[var(--color-primary)]" />, title: "Eligibility Tracker", desc: "Auto-tracking of donation cycles to ensure donor safety." },
                            { icon: <MessageSquare className="text-[var(--color-primary)]" />, title: "AI Assistant", desc: "24/7 Chatbot to help answer queries and manage requests." },
                            { icon: <Activity className="text-[var(--color-primary)]" />, title: "Live Updates", desc: "Track donor movement and estimated arrival time." }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-8 rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors group">
                                <div className="w-12 h-12 rounded-lg bg-[var(--color-bg-dark)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-[var(--color-text-muted)] leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
