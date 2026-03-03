const Footer = () => {
    return (
        <footer style={{ background: 'var(--primary-color)', color: 'var(--border-color)', padding: '2rem 0', marginTop: 'auto' }}>
            <div className="container flex-col items-center justify-center text-center gap-2">
                <h4 style={{ color: 'white', margin: 0 }}>EduTrust Scholarships</h4>
                <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Empowering students with verified opportunities and protecting against fraud.</p>
                <div style={{ fontSize: '0.8rem', marginTop: '1rem', opacity: 0.6 }}>
                    &copy; {new Date().getFullYear()} EduTrust Platform. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
