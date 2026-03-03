import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Navbar = () => {
    return (
        <nav style={{ background: 'var(--primary-color)', color: 'white', padding: '1rem 0', boxShadow: 'var(--shadow-md)' }}>
            <div className="container flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2" style={{ color: 'white' }}>
                    <ShieldCheck size={32} color="var(--secondary-color)" />
                    <span style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '0.5px' }}>EduTrust</span>
                </Link>
                <div className="flex gap-4">
                    <Link to="/login" className="btn btn-outline" style={{ color: 'white', borderColor: 'var(--secondary-color)' }}>Login</Link>
                    <Link to="/login?mode=register" className="btn btn-secondary">Register</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
