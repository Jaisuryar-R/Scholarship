import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Search, Bookmark, ShieldAlert, LogOut } from 'lucide-react';

const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('find');

    // Mock Data
    const [scholarships, setScholarships] = useState([
        { id: 1, title: 'Global Excellence Award', provider: 'Oxford University', amount: '$5,000', deadline: 'Oct 30, 2026', tags: ['Merit-based', 'International'], matchScore: 95 },
        { id: 2, title: 'Women in Tech Grant', provider: 'TechForward Foundation', amount: '$10,000', deadline: 'Nov 15, 2026', tags: ['STEM', 'Women'], matchScore: 88 },
        { id: 3, title: 'First-Gen Scholars', provider: 'National Education Bank', amount: '$2,500', deadline: 'Dec 01, 2026', tags: ['Need-based', 'Undergrad'], matchScore: 76 }
    ]);

    const [savedIds, setSavedIds] = useState([]);

    // Fraud check state
    const [fraudUrl, setFraudUrl] = useState('');
    const [fraudResult, setFraudResult] = useState(null);

    const toggleSave = (id) => {
        if (savedIds.includes(id)) {
            setSavedIds(savedIds.filter(savedId => savedId !== id));
        } else {
            setSavedIds([...savedIds, id]);
        }
    };

    const handleFraudCheck = (e) => {
        e.preventDefault();
        if (!fraudUrl) return;

        const text = fraudUrl.toLowerCase();
        const suspiciousKeywords = ['fee', 'urgent', 'payment', 'lottery', 'click now', 'limited offer', 'bank details', 'western union', 'crypto'];

        let score = 0;
        let reasons = [];

        // Basic Domain Check
        if (!text.includes('.edu') && !text.includes('.org') && !text.includes('.gov')) {
            score += 2;
            reasons.push("Unverified domain extension (not .edu, .org, or .gov).");
        }

        // Keyword Check
        suspiciousKeywords.forEach(keyword => {
            if (text.includes(keyword)) {
                score += 3;
                reasons.push(`Contains suspicious keyword: "${keyword}".`);
            }
        });

        // Score Mapping
        let risk = 'Low';
        if (score >= 5) risk = 'High';
        else if (score >= 2) risk = 'Medium';

        setFraudResult({
            risk,
            score,
            reasons: reasons.length > 0 ? reasons : ["No immediate suspicious indicators found. Always apply with caution."]
        });
    };

    if (!user) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h2>Access Denied</h2>
                <p>Please log in to view the student dashboard.</p>
                <button onClick={() => window.location.href = '/login'} className="btn btn-primary" style={{ marginTop: '1rem' }}>Go to Login</button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0', display: 'flex', gap: '2rem', minHeight: '80vh' }}>
            {/* Sidebar */}
            <aside style={{ width: '250px', flexShrink: 0 }}>
                <div className="card" style={{ position: 'sticky', top: '2rem', padding: '1rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', fontSize: '1.5rem', fontWeight: 'bold' }}>
                            {user.name.charAt(0)}
                        </div>
                        <h4 style={{ margin: 0 }}>{user.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Student Profile</span>
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button onClick={() => setActiveTab('profile')} className={`btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'profile' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'profile' ? 'white' : 'var(--text-primary)' }}>
                            <User size={18} style={{ marginRight: '0.5rem' }} /> Profile Setup
                        </button>
                        <button onClick={() => setActiveTab('find')} className={`btn ${activeTab === 'find' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'find' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'find' ? 'white' : 'var(--text-primary)' }}>
                            <Search size={18} style={{ marginRight: '0.5rem' }} /> Match Scholarships
                        </button>
                        <button onClick={() => setActiveTab('saved')} className={`btn ${activeTab === 'saved' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'saved' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'saved' ? 'white' : 'var(--text-primary)' }}>
                            <Bookmark size={18} style={{ marginRight: '0.5rem' }} /> Saved ({savedIds.length})
                        </button>
                        <button onClick={() => setActiveTab('fraud')} className={`btn ${activeTab === 'fraud' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'fraud' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'fraud' ? 'white' : 'var(--danger-color)' }}>
                            <ShieldAlert size={18} style={{ marginRight: '0.5rem', color: activeTab === 'fraud' ? 'white' : 'var(--danger-color)' }} /> Fraud Checker
                        </button>
                        <hr style={{ margin: '1rem 0', borderColor: 'var(--border-color)', borderTop: 'none' }} />
                        <button onClick={logout} className="btn" style={{ justifyContent: 'flex-start', background: 'transparent', color: 'var(--text-secondary)' }}>
                            <LogOut size={18} style={{ marginRight: '0.5rem' }} /> Logout
                        </button>
                    </nav>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1 }} className="animate-fade-in">
                <div className="card" style={{ minHeight: '100%' }}>

                    {/* PROFILE TAB */}
                    {activeTab === 'profile' && (
                        <div className="animate-slide-up">
                            <h2>Student Profile</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Update your academic details to get better matches.</p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Current Education Level</label>
                                    <select className="form-control" defaultValue="Undergraduate">
                                        <option>High School</option>
                                        <option>Undergraduate</option>
                                        <option>Masters</option>
                                        <option>PhD</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">GPA / Percentage</label>
                                    <input type="text" className="form-control" placeholder="e.g., 3.8 or 90%" defaultValue="3.5" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Major / Field of Study</label>
                                    <input type="text" className="form-control" placeholder="e.g., Computer Science" defaultValue="Computer Science" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Country of Residence</label>
                                    <input type="text" className="form-control" placeholder="e.g., USA" defaultValue="USA" />
                                </div>
                            </div>
                            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => alert('Profile saved! Matches updated.')}>Save Profile</button>
                        </div>
                    )}

                    {/* FIND SCHOLARSHIPS TAB */}
                    {activeTab === 'find' && (
                        <div className="animate-slide-up">
                            <h2>Recommended For You</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Based on your profile, here are your top matched scholarships.</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {scholarships.sort((a, b) => b.matchScore - a.matchScore).map(sch => (
                                    <div key={sch.id} style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem' }}>
                                                <h4 style={{ margin: 0 }}>{sch.title}</h4>
                                                <span style={{ background: 'rgba(20, 184, 166, 0.1)', color: 'var(--success-color)', fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '50px', fontWeight: 'bold' }}>
                                                    {sch.matchScore}% Match
                                                </span>
                                            </div>
                                            <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)' }}>Offered by: <strong>{sch.provider}</strong></p>
                                            <div className="flex gap-4" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                                <span>Amount: <strong style={{ color: 'var(--text-primary)' }}>{sch.amount}</strong></span>
                                                <span>Deadline: <strong style={{ color: 'var(--danger-color)' }}>{sch.deadline}</strong></span>
                                            </div>
                                        </div>
                                        <div>
                                            <button onClick={() => toggleSave(sch.id)} className={`btn ${savedIds.includes(sch.id) ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.5rem 1rem' }}>
                                                <Bookmark size={18} fill={savedIds.includes(sch.id) ? "white" : "none"} />
                                                <span style={{ marginLeft: '0.5rem' }}>{savedIds.includes(sch.id) ? 'Saved' : 'Save'}</span>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* SAVED SCHOLARSHIPS TAB */}
                    {activeTab === 'saved' && (
                        <div className="animate-slide-up">
                            <h2>Saved Scholarships</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Manage and track the opportunities you've saved.</p>

                            {savedIds.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
                                    <Bookmark size={48} style={{ opacity: 0.2, margin: '0 auto 1rem auto' }} />
                                    <p>You haven't saved any scholarships yet.</p>
                                    <button onClick={() => setActiveTab('find')} className="btn btn-outline" style={{ marginTop: '1rem' }}>Browse Scholarships</button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {scholarships.filter(s => savedIds.includes(s.id)).map(sch => (
                                        <div key={sch.id} style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                                            <h4 style={{ margin: '0 0 0.5rem 0' }}>{sch.title}</h4>
                                            <p style={{ margin: '0 0 1rem 0', color: 'var(--text-secondary)' }}>Amount: {sch.amount} | Deadline: {sch.deadline}</p>
                                            <div className="flex gap-2">
                                                <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Apply Now</button>
                                                <button onClick={() => toggleSave(sch.id)} className="btn btn-outline" style={{ padding: '0.5rem 1rem', borderColor: 'var(--danger-color)', color: 'var(--danger-color)' }}>Remove</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* FRAUD DETECTOR TAB */}
                    {activeTab === 'fraud' && (
                        <div className="animate-slide-up">
                            <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
                                <ShieldAlert size={32} color="var(--danger-color)" />
                                <h2 style={{ margin: 0, color: 'var(--danger-color)' }}>Advanced Fraud Detector</h2>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                Paste a scholarship link, email snippet, or message to scan against our global database of scams.
                            </p>

                            <form onSubmit={handleFraudCheck} style={{ marginBottom: '2rem' }}>
                                <div className="form-group">
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        placeholder="E.g., https://scholarship-lottery.com or 'Urgent: Pay $50 fee to unlock your $10,000 scholarship'"
                                        value={fraudUrl}
                                        onChange={(e) => setFraudUrl(e.target.value)}
                                        style={{ resize: 'vertical' }}
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn" style={{ background: 'var(--danger-color)', color: 'white' }}>
                                    Analyze Risk
                                </button>
                            </form>

                            {fraudResult && (
                                <div className="animate-scale-in" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: `2px solid var(--${fraudResult.risk === 'High' ? 'danger' : fraudResult.risk === 'Medium' ? 'warning' : 'success'}-color)`, background: `rgba(${fraudResult.risk === 'High' ? '230, 57, 70' : fraudResult.risk === 'Medium' ? '244, 162, 97' : '42, 157, 143'}, 0.05)` }}>
                                    <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
                                        <div style={{
                                            padding: '0.5rem 1rem',
                                            borderRadius: '50px',
                                            background: `var(--${fraudResult.risk === 'High' ? 'danger' : fraudResult.risk === 'Medium' ? 'warning' : 'success'}-color)`,
                                            color: 'white',
                                            fontWeight: 'bold'
                                        }}>
                                            {fraudResult.risk} Risk
                                        </div>
                                        <span style={{ fontWeight: '500', fontSize: '1.1rem' }}>
                                            {fraudResult.risk === 'High' ? 'Highly Suspicious! Do not proceed.' : fraudResult.risk === 'Medium' ? 'Proceed with caution. Verify the source.' : 'Appears Safe. No obvious red flags.'}
                                        </span>
                                    </div>

                                    <h5 style={{ marginBottom: '0.5rem' }}>Detection Reasons:</h5>
                                    <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                                        {fraudResult.reasons.map((r, i) => (
                                            <li key={i} style={{ marginBottom: '0.25rem' }}>{r}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
