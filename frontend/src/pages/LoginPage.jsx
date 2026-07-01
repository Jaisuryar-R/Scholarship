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
        role: 'student'
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password || (isRegister && !formData.name)) {
            setError('Please fill all fields');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const url = isRegister
                ? 'http://localhost:5000/api/auth/register'
                : 'http://localhost:5000/api/auth/login';

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Something went wrong');
                setLoading(false);
                return;
            }

            login(data.user);

            if (data.user.role === 'admin') {
                navigate('/admin');
            } else if (data.user.role === 'college') {
                navigate('/college');
            } else {
                navigate('/student');
            }

        } catch (err) {
            setError('Cannot connect to backend server');
            console.error(err);
        }

        setLoading(false);
    };

    return (
        <div
            className="container"
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: 'calc(100vh - 200px)',
                padding: '4rem 0'
            }}
        >
            <div
                className="card"
                style={{
                    width: '100%',
                    maxWidth: '450px'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <ShieldCheck size={48} />
                    <h2>
                        {isRegister ? 'Create Account' : 'Login'}
                    </h2>
                </div>

                {error && (
                    <div
                        style={{
                            color: 'red',
                            marginBottom: '1rem'
                        }}
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <>
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </>
                    )}

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control"
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="form-control"
                    />

                    {isRegister && (
                        <>
                            <label>Role</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="form-control"
                            >
                                <option value="student">Student</option>
                                <option value="college">College</option>
                                <option value="admin">Admin</option>
                            </select>
                        </>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '15px' }}
                    >
                        {loading
                            ? 'Please wait...'
                            : isRegister
                            ? 'Register'
                            : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;