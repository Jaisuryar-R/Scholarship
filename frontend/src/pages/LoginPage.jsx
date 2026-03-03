import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { login } = useAuth();

    const isRegister = searchParams.get('mode') === 'register';

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student' // default
    });

    const [error, setError] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulation: Basic validation
        if (!formData.email || !formData.password || (isRegister && !formData.name)) {
            setError('Please fill in all fields.');
            return;
        }
        setError('');

        // Backend Simulation: In a real app we perform a fetch to backend here
        // For now we mock login and redirect based on role
        const mockUser = {
            id: Date.now().toString(),
            name: isRegister ? formData.name : 'Demo User',
            email: formData.email,
            role: formData.role,
            token: 'mock-jwt-token-xyz'
        };

        login(mockUser);

        // Redirect based on role
        if (formData.role === 'admin') navigate('/admin');
        else if (formData.role === 'college') navigate('/college');
        else navigate('/student');
    };

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 200px)', padding: '4rem 0' }}>
            <div className="card animate-scale-in" style={{ width: '100%', maxWidth: '450px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <ShieldCheck size={48} color="var(--primary-color)" style={{ margin: '0 auto 1rem auto' }} />
                    <h2 style={{ marginBottom: '0.5rem' }}>{isRegister ? 'Create an Account' : 'Welcome Back'}</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        {isRegister ? 'Join EduTrust to securely find and verify scholarships.' : 'Log in to access your dashboard.'}
                    </p>
                </div>

                {error && (
                    <div style={{ background: 'rgba(230, 57, 70, 0.1)', color: 'var(--danger-color)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" placeholder="John Doe" />
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" placeholder="john@example.com" />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-control" placeholder="••••••••" />
                    </div>

                    {isRegister && (
                        <div className="form-group">
                            <label className="form-label">I am a...</label>
                            <select name="role" value={formData.role} onChange={handleChange} className="form-control">
                                <option value="student">Student / Applicant</option>
                                <option value="college">College / University Coordinator</option>
                                <option value="admin">Platform Admin</option>
                            </select>
                        </div>
                    )}

                    {!isRegister && (
                        <div className="form-group">
                            <label className="form-label">Login as Role (Demo Switcher)</label>
                            <select name="role" value={formData.role} onChange={handleChange} className="form-control">
                                <option value="student">Student</option>
                                <option value="college">College Coordinator</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                        {isRegister ? 'Create Account' : 'Sign In'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {isRegister ? (
                        <>Already have an account? <a href="/login" style={{ fontWeight: 'bold' }}>Log in</a></>
                    ) : (
                        <>Don't have an account? <a href="/login?mode=register" style={{ fontWeight: 'bold' }}>Register</a></>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
