import { Link } from 'react-router-dom';
import { ShieldAlert, Search, CheckCircle, Users, BookOpen, AlertTriangle } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%)',
                color: 'white',
                padding: '6rem 0',
                textAlign: 'center'
            }}>
                <div className="container flex-col items-center animate-slide-up">
                    <div style={{ display: 'inline-block', background: 'rgba(252, 163, 17, 0.2)', color: 'var(--secondary-color)', padding: '0.5rem 1rem', borderRadius: '50px', marginBottom: '1.5rem', fontWeight: '600' }}>
                        Smart Matching & Fraud Protection
                    </div>
                    <h1 style={{ fontSize: '3.5rem', color: 'white', maxWidth: '800px', margin: '0 auto 1.5rem auto' }}>
                        Find Your Scholarship <br /><span style={{ color: 'var(--secondary-color)' }}>Without the Risks</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2.5rem auto', opacity: 0.9 }}>
                        Our AI-driven platform matches you with the best educational funds while our advanced fraud detection shields you from scams.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/login?mode=register" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>Get Started Free</Link>
                        <Link to="#features" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', color: 'white', borderColor: 'white' }}>Learn More</Link>
                    </div>
                </div>
            </section>

            {/* Stats/Objectives Banner */}
            <div style={{ background: 'var(--surface-color)', padding: '2rem 0', borderBottom: '1px solid var(--border-color)' }}>
                <div className="container flex justify-center gap-8 text-center flex-md-col">
                    <div className="animate-scale-in delay-100">
                        <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>10K+</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Verified Scholarships</p>
                    </div>
                    <div className="animate-scale-in delay-200">
                        <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>99.9%</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Fraud Detection Rate</p>
                    </div>
                    <div className="animate-scale-in delay-300">
                        <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>500+</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Partner Colleges</p>
                    </div>
                </div>
            </div>

            {/* Key Features */}
            <section id="features" style={{ padding: '5rem 0', background: 'var(--bg-color)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem' }}>Platform Features</h2>
                        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Everything you need to secure funding safely and efficiently.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div className="card text-center animate-slide-up delay-100">
                            <div style={{ background: 'rgba(20, 184, 166, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                                <Search size={32} color="var(--success-color)" />
                            </div>
                            <h4 style={{ fontSize: '1.25rem' }}>AI Smart Matching</h4>
                            <p style={{ color: 'var(--text-secondary)' }}>Instantly matches your profile against thousands of verified opportunities to find the perfect fit.</p>
                        </div>
                        <div className="card text-center animate-slide-up delay-200" style={{ transform: 'translateY(-10px)', border: '2px solid var(--primary-light)' }}>
                            <div style={{ background: 'rgba(230, 57, 70, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                                <ShieldAlert size={32} color="var(--danger-color)" />
                            </div>
                            <h4 style={{ fontSize: '1.25rem' }}>Advanced Fraud Detection</h4>
                            <p style={{ color: 'var(--text-secondary)' }}>Analyzes links, domains, and keywords to flag suspicious offers instantly with risk scoring.</p>
                        </div>
                        <div className="card text-center animate-slide-up delay-300">
                            <div style={{ background: 'rgba(252, 163, 17, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                                <CheckCircle size={32} color="var(--secondary-color)" />
                            </div>
                            <h4 style={{ fontSize: '1.25rem' }}>One-Click Save & Track</h4>
                            <p style={{ color: 'var(--text-secondary)' }}>Organize your applications, track deadlines, and save your favorite scholarships in your dashboard.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section style={{ padding: '5rem 0', background: 'var(--surface-color)' }}>
                <div className="container">
                    <div className="flex justify-between items-center gap-8 flex-md-col">
                        <div style={{ flex: 1 }} className="animate-slide-up">
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>How It Works</h2>

                            <div className="flex gap-4" style={{ marginBottom: '1.5rem' }}>
                                <div style={{ background: 'var(--primary-color)', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>1</div>
                                <div>
                                    <h4 style={{ marginBottom: '0.25rem' }}>Create your Profile</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Sign up and enter your academic details, interests, and background.</p>
                                </div>
                            </div>

                            <div className="flex gap-4" style={{ marginBottom: '1.5rem' }}>
                                <div style={{ background: 'var(--primary-color)', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>2</div>
                                <div>
                                    <h4 style={{ marginBottom: '0.25rem' }}>Get Matched</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Our system recommends scholarships you are highly likely to win.</p>
                                </div>
                            </div>

                            <div className="flex gap-4" style={{ marginBottom: '1.5rem' }}>
                                <div style={{ background: 'var(--primary-color)', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>3</div>
                                <div>
                                    <h4 style={{ marginBottom: '0.25rem' }}>Verify & Apply</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Use our Fraud Tool to check external links, then apply securely.</p>
                                </div>
                            </div>
                        </div>
                        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }} className="animate-scale-in">
                            <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', background: 'linear-gradient(135deg, rgba(13,43,86,0.05) 0%, rgba(20,184,166,0.1) 100%)', border: '1px solid rgba(13,43,86,0.1)' }}>
                                <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', marginBottom: '1rem' }}>
                                    <div className="flex items-center gap-4" style={{ marginBottom: '1rem' }}>
                                        <AlertTriangle color="var(--danger-color)" />
                                        <span style={{ fontWeight: 'bold', color: 'var(--danger-color)' }}>High Risk Detected</span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Reason: Contains suspicious keywords ("urgent", "fee"). Unverified domain.</p>
                                </div>
                                <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                                    <div className="flex items-center gap-4" style={{ marginBottom: '1rem' }}>
                                        <span style={{color: "green", fontSize: "24px"}}>🔒</span>
                                        <span style={{ fontWeight: 'bold', color: 'var(--success-color)' }}>Safe Scholarship</span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Verified by partner university. Official .edu domain.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Customer Segments */}
            <section style={{ padding: '5rem 0', background: 'var(--bg-color)' }}>
                <div className="container text-center">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Who Is This For?</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        <div className="card">
                            <Users size={40} color="var(--primary-light)" style={{ margin: '0 auto 1rem auto' }} />
                            <h4>Students & Parents</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Primary users seeking safe, legitimate funding opportunities without falling prey to scams.</p>
                        </div>
                        <div className="card">
                            <BookOpen size={40} color="var(--secondary-color)" style={{ margin: '0 auto 1rem auto' }} />
                            <h4>Colleges & Universities</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Institutions wanting to promote their verified scholarships to a wide pool of safe applicants.</p>
                        </div>
                        <div className="card">
                            <ShieldAlert size={40} color="var(--success-color)" style={{ margin: '0 auto 1rem auto' }} />
                            <h4>Organizations & Banks</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Corporate sponsors and banks distributing CSR funds in a verified ecosystem.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Bottom */}
            <section style={{ background: 'var(--primary-color)', color: 'white', padding: '4rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>Ready to Secure Your Future?</h2>
                    <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>Join thousands of students finding safe scholarships today.</p>
                    <Link to="/login?mode=register" className="btn btn-secondary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>Create Free Account</Link>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
