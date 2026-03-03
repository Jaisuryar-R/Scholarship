import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, PlusCircle, ShieldAlert, BarChart3, Trash2, ShieldBan, LogOut } from 'lucide-react';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('analytics');

    // Mock Data
    const [scholarships, setScholarships] = useState([
        { id: 1, title: 'Global Excellence Award', provider: 'Oxford University', status: 'Active' },
        { id: 2, title: 'Women in Tech Grant', provider: 'TechForward Foundation', status: 'Active' },
    ]);

    const [fraudReports, setFraudReports] = useState([
        { id: 101, url: 'http://free-cash-scholarship.xyz', reason: 'Unverified domain, High keyword score', status: 'Pending Review' },
        { id: 102, url: 'urgent-lottery-funds.net', reason: 'Contains "urgent", "lottery"', status: 'Blocked' }
    ]);

    const [blockedDomains, setBlockedDomains] = useState(['free-cash-scholarship.xyz', 'urgent-lottery-funds.net', 'scam-university.info']);
    const [newDomain, setNewDomain] = useState('');

    const handleDeleteScholarship = (id) => {
        setScholarships(scholarships.filter(s => s.id !== id));
    };

    const handleBlockDomain = (e) => {
        e.preventDefault();
        if (newDomain && !blockedDomains.includes(newDomain)) {
            setBlockedDomains([...blockedDomains, newDomain]);
            setNewDomain('');
        }
    };

    const handleBlockReport = (reportId, domain) => {
        setFraudReports(fraudReports.map(r => r.id === reportId ? { ...r, status: 'Blocked' } : r));
        if (!blockedDomains.includes(domain)) {
            setBlockedDomains([...blockedDomains, domain]);
        }
    };

    if (!user || user.role !== 'admin') {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h2>Access Denied</h2>
                <p>You must be an administrator to view this page.</p>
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
                            <LayoutDashboard size={28} />
                        </div>
                        <h4 style={{ margin: 0 }}>Admin Panel</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--success-color)', fontWeight: 'bold' }}>{user.name}</span>
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button onClick={() => setActiveTab('analytics')} className={`btn ${activeTab === 'analytics' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'analytics' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'analytics' ? 'white' : 'var(--text-primary)' }}>
                            <BarChart3 size={18} style={{ marginRight: '0.5rem' }} /> Analytics
                        </button>
                        <button onClick={() => setActiveTab('manage')} className={`btn ${activeTab === 'manage' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'manage' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'manage' ? 'white' : 'var(--text-primary)' }}>
                            <LayoutDashboard size={18} style={{ marginRight: '0.5rem' }} /> Manage Listings
                        </button>
                        <button onClick={() => setActiveTab('reports')} className={`btn ${activeTab === 'reports' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'reports' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'reports' ? 'white' : 'var(--text-primary)' }}>
                            <ShieldAlert size={18} style={{ marginRight: '0.5rem' }} /> Fraud Reports
                        </button>
                        <button onClick={() => setActiveTab('domains')} className={`btn ${activeTab === 'domains' ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', border: 'none', background: activeTab === 'domains' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'domains' ? 'white' : 'var(--text-primary)' }}>
                            <ShieldBan size={18} style={{ marginRight: '0.5rem' }} /> Blocked Domains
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

                    {/* ANALYTICS TAB */}
                    {activeTab === 'analytics' && (
                        <div className="animate-slide-up">
                            <h2>Platform Analytics</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Overview of system metrics and fraud detection performance.</p>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{ padding: '1.5rem', background: 'rgba(13, 43, 86, 0.05)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(13, 43, 86, 0.1)' }}>
                                    <h3 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>12,450</h3>
                                    <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Total Users</p>
                                </div>
                                <div style={{ padding: '1.5rem', background: 'rgba(20, 184, 166, 0.05)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(20, 184, 166, 0.1)' }}>
                                    <h3 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', color: 'var(--success-color)' }}>850+</h3>
                                    <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Active Scholarships</p>
                                </div>
                                <div style={{ padding: '1.5rem', background: 'rgba(230, 57, 70, 0.05)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(230, 57, 70, 0.1)' }}>
                                    <h3 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', color: 'var(--danger-color)' }}>3,240</h3>
                                    <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Scams Blocked</p>
                                </div>
                            </div>

                            <div style={{ padding: '2rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                <em>[Analytics charts and graphs would render here using Chart.js or Recharts]</em>
                            </div>
                        </div>
                    )}

                    {/* MANAGE SCHOLARSHIPS TAB */}
                    {activeTab === 'manage' && (
                        <div className="animate-slide-up">
                            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                                <div>
                                    <h2 style={{ margin: 0 }}>Manage Scholarships</h2>
                                    <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0 0 0' }}>Review and remove active listings.</p>
                                </div>
                                <button className="btn btn-primary">
                                    <PlusCircle size={18} style={{ marginRight: '0.5rem' }} /> Add New
                                </button>
                            </div>

                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ background: 'var(--bg-color)', borderBottom: '2px solid var(--border-color)' }}>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>ID</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Title</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Provider</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Status</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {scholarships.map(s => (
                                            <tr key={s.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                <td style={{ padding: '1rem' }}>#{s.id}</td>
                                                <td style={{ padding: '1rem', fontWeight: '500' }}>{s.title}</td>
                                                <td style={{ padding: '1rem' }}>{s.provider}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{ background: 'rgba(20, 184, 166, 0.1)', color: 'var(--success-color)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                                        {s.status}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <button onClick={() => handleDeleteScholarship(s.id)} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', borderColor: 'var(--danger-color)', color: 'var(--danger-color)', fontSize: '0.85rem' }}>
                                                        <Trash2 size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* FRAUD REPORTS TAB */}
                    {activeTab === 'reports' && (
                        <div className="animate-slide-up">
                            <h2>Fraud Reports</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>User submissions flagged by the Fraud Engine.</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {fraudReports.map(report => (
                                    <div key={report.id} style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem' }}>
                                                <h5 style={{ margin: 0 }}>Report #{report.id}</h5>
                                                <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '50px', background: report.status === 'Pending Review' ? 'rgba(244, 162, 97, 0.1)' : 'rgba(230, 57, 70, 0.1)', color: report.status === 'Pending Review' ? 'var(--warning-color)' : 'var(--danger-color)', fontWeight: 'bold' }}>
                                                    {report.status}
                                                </span>
                                            </div>
                                            <p style={{ margin: '0 0 0.5rem 0', fontFamily: 'monospace', background: 'var(--bg-color)', padding: '0.5rem', borderRadius: '4px' }}>
                                                {report.url}
                                            </p>
                                            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Reason: {report.reason}</p>
                                        </div>
                                        {report.status === 'Pending Review' && (
                                            <button onClick={() => handleBlockReport(report.id, report.url)} className="btn" style={{ background: 'var(--danger-color)', color: 'white' }}>
                                                <ShieldBan size={16} style={{ marginRight: '0.5rem' }} /> Block Domain
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* BLOCKED DOMAINS TAB */}
                    {activeTab === 'domains' && (
                        <div className="animate-slide-up">
                            <h2>Global Blocklist</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Domains blocked by the fraud engine from being posted on the platform.</p>

                            <form onSubmit={handleBlockDomain} className="flex gap-2" style={{ marginBottom: '2rem' }}>
                                <input
                                    type="text"
                                    value={newDomain}
                                    onChange={(e) => setNewDomain(e.target.value)}
                                    className="form-control"
                                    placeholder="e.g., scummy-site.com"
                                    style={{ flex: 1 }}
                                />
                                <button type="submit" className="btn" style={{ background: 'var(--primary-color)', color: 'white' }}>
                                    Add to Blocklist
                                </button>
                            </form>

                            <div style={{ background: 'var(--bg-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                {blockedDomains.map((domain, index) => (
                                    <div key={index} className="flex justify-between items-center" style={{ padding: '1rem 1.5rem', borderBottom: index < blockedDomains.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                                        <div className="flex items-center gap-2">
                                            <ShieldBan size={18} color="var(--danger-color)" />
                                            <span style={{ fontFamily: 'monospace' }}>{domain}</span>
                                        </div>
                                        <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }} onClick={() => setBlockedDomains(blockedDomains.filter(d => d !== domain))}>
                                            Unblock
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
