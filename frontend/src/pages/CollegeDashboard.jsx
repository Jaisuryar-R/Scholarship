import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Building2, UploadCloud, Users, CheckCircle, LogOut } from 'lucide-react';

const CollegeDashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('upload');

    // Mock Data
    const [myListings, setMyListings] = useState([
        { id: 201, title: 'Engineering Excellence Grant', amount: '$4,000', deadline: 'Jan 15, 2027', applicants: 45, status: 'Active' },
        { id: 202, title: 'Diversity in STEM Scholarship', amount: '$8,500', deadline: 'Feb 28, 2027', applicants: 120, status: 'Active' },
    ]);

    const [newListing, setNewListing] = useState({ title: '', amount: '', deadline: '' });

    const handleUpload = (e) => {
        e.preventDefault();
        if (newListing.title && newListing.amount) {
            setMyListings([{ id: Date.now(), ...newListing, applicants: 0, status: 'Active' }, ...myListings]);
            setNewListing({ title: '', amount: '', deadline: '' });
            alert('Scholarship successfully listed and verified!');
        }
    };

    if (!user || user.role !== 'college') {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h2>Access Denied</h2>
                <p>You must be a College or Bank Coordinator to view this page.</p>
                <button onClick={() => window.location.href = '/login'} className="btn btn-primary" style={{ marginTop: '1rem' }}>Return Home</button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0', display: 'flex', gap: '2rem', minHeight: '80vh' }}>
            {/* Sidebar */}
            <aside style={{ width: '250px', flexShrink: 0 }}>
                <div className="card" style={{ position: 'sticky', top: '2rem', padding: '1rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                            <Building2 size={28} />
                        </div>
                        <h4 style={{ margin: 0 }}>Coordinator Portal</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--secondary-color)', fontWeight: 'bold' }}>{user.name}</span>
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button onClick={() => setActiveTab('upload')} className={`btn ${activeTab === 'upload' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'upload' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'upload' ? 'white' : 'var(--text-primary)' }}>
                            <UploadCloud size={18} style={{ marginRight: '0.5rem' }} /> Upload Scholarship
                        </button>
                        <button onClick={() => setActiveTab('track')} className={`btn ${activeTab === 'track' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'track' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'track' ? 'white' : 'var(--text-primary)' }}>
                            <Users size={18} style={{ marginRight: '0.5rem' }} /> Track Applications
                        </button>
                        <hr style={{ margin: '1rem 0', borderColor: 'var(--border-color)', borderTop: 'none' }} />
                        <button onClick={logout} className="btn" style={{ justifyContent: 'flex-start', background: 'transparent', color: 'var(--text-secondary)' }}>
                            <LogOut size={18} style={{ marginRight: '0.5rem' }} /> Logout
                        </button>
                    </nav>
                </div>
            </aside>

            {/* Main Area */}
            <main style={{ flex: 1 }} className="animate-fade-in">
                <div className="card" style={{ minHeight: '100%' }}>

                    {/* UPLOAD TAB */}
                    {activeTab === 'upload' && (
                        <div className="animate-slide-up">
                            <h2>Upload Verified Scholarship</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                As an approved coordinator, your listings will automatically receive the <span style={{ color: 'var(--success-color)', fontWeight: 'bold' }}>Verified</span> badge instantly bypassing the fraud checker.
                            </p>

                            <form onSubmit={handleUpload} style={{ maxWidth: '600px', background: 'var(--surface-color)', padding: '2rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                                <div className="form-group">
                                    <label className="form-label">Scholarship Name</label>
                                    <input type="text" className="form-control" value={newListing.title} onChange={e => setNewListing({ ...newListing, title: e.target.value })} required placeholder="e.g., Computer Science Grant 2027" />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                        <label className="form-label">Amount Awarded</label>
                                        <input type="text" className="form-control" value={newListing.amount} onChange={e => setNewListing({ ...newListing, amount: e.target.value })} required placeholder="e.g., $5,000" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Application Deadline</label>
                                        <input type="date" className="form-control" value={newListing.deadline} onChange={e => setNewListing({ ...newListing, deadline: e.target.value })} required />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Target Criteria (Comma separated)</label>
                                    <input type="text" className="form-control" placeholder="Computer Science, Undergrad, Need-based" />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Description & Requirements</label>
                                    <textarea className="form-control" rows="4"></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}>
                                    <CheckCircle size={20} style={{ marginRight: '0.5rem' }} /> Publish Scholarship
                                </button>
                            </form>
                        </div>
                    )}

                    {/* TRACKING TAB */}
                    {activeTab === 'track' && (
                        <div className="animate-slide-up">
                            <h2>Your Active Listings</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Track student applications and engagement for your institution's scholarships.</p>

                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ background: 'var(--bg-color)', borderBottom: '2px solid var(--border-color)' }}>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Scholarship Title</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Amount</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Deadline</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Applicants</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {myListings.map(s => (
                                            <tr key={s.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                <td style={{ padding: '1rem', fontWeight: '500' }}>{s.title}</td>
                                                <td style={{ padding: '1rem' }}>{s.amount}</td>
                                                <td style={{ padding: '1rem' }}>{s.deadline}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{ background: 'rgba(20, 184, 166, 0.1)', color: 'var(--success-color)', padding: '0.25rem 0.75rem', borderRadius: '50px', fontWeight: 'bold' }}>
                                                        {s.applicants} Match(es)
                                                    </span>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>View Profiles</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
};

export default CollegeDashboard;
