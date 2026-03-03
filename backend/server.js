const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'edutrust_super_secret_key_2026';

app.use(cors());
app.use(express.json());

// --- Mock Database Helper ---
const dbFile = path.join(__dirname, 'data', 'db.json');

// Initialize empty DB if it doesn't exist
if (!fs.existsSync(dbFile)) {
    fs.writeFileSync(dbFile, JSON.stringify({
        users: [],
        scholarships: [
            { id: 1, title: 'Global Excellence Award', provider: 'Oxford University', amount: '$5,000', deadline: 'Oct 30, 2026', tags: ['Merit-based', 'International'], status: 'Active' },
            { id: 2, title: 'Women in Tech Grant', provider: 'TechForward Foundation', amount: '$10,000', deadline: 'Nov 15, 2026', tags: ['STEM', 'Women'], status: 'Active' },
            { id: 3, title: 'First-Gen Scholars', provider: 'National Education Bank', amount: '$2,500', deadline: 'Dec 01, 2026', tags: ['Need-based', 'Undergrad'], status: 'Active' }
        ],
        fraudReports: [],
        blockedDomains: ['scam-university.info', 'urgent-lottery-funds.net']
    }, null, 2));
}

const getDB = () => JSON.parse(fs.readFileSync(dbFile, 'utf8'));
const saveDB = (data) => fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));

// --- Auth Routes ---
app.post('/api/auth/register', (req, res) => {
    const { name, email, password, role } = req.body;
    const db = getDB();

    if (db.users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'Email already exists' });
    }

    const newUser = { id: Date.now().toString(), name, email, password, role };
    db.users.push(newUser);
    saveDB(db);

    const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ user: { id: newUser.id, name, email, role }, token });
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const db = getDB();

    const user = db.users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
});

// --- Scholarship Routes ---
app.get('/api/scholarships', (req, res) => {
    const db = getDB();
    res.json(db.scholarships);
});

app.post('/api/scholarships', (req, res) => {
    const db = getDB();
    const newScholarship = { id: Date.now(), ...req.body, status: 'Active' };
    db.scholarships.push(newScholarship);
    saveDB(db);
    res.json(newScholarship);
});

app.delete('/api/scholarships/:id', (req, res) => {
    const db = getDB();
    db.scholarships = db.scholarships.filter(s => s.id !== parseInt(req.params.id));
    saveDB(db);
    res.json({ message: 'Deleted successfully' });
});

// --- Advanced Fraud Detection Engine ---
app.post('/api/fraud/check', (req, res) => {
    const { text } = req.body;
    const db = getDB();

    if (!text) return res.status(400).json({ message: 'Text input required' });

    const lowercaseText = text.toLowerCase();
    let score = 0;
    let reasons = [];

    // Check against global blocked domains
    db.blockedDomains.forEach(domain => {
        if (lowercaseText.includes(domain)) {
            score += 10; // Auto High Risk
            reasons.push(`Contains globally blocked domain: ${domain}`);
        }
    });

    // Keyword Checks
    const keywords = ['fee', 'urgent', 'payment', 'lottery', 'click now', 'limited offer', 'bank details'];
    keywords.forEach(keyword => {
        if (lowercaseText.includes(keyword)) {
            score += 3;
            reasons.push(`Contains financially suspicious keyword: "${keyword}"`);
        }
    });

    // Domain Verification Logic
    const hasValidDomain = lowercaseText.includes('.edu') || lowercaseText.includes('.gov') || lowercaseText.includes('.org');
    const hasAnyLink = lowercaseText.includes('http') || lowercaseText.includes('www');

    if (hasAnyLink && !hasValidDomain) {
        score += 2;
        reasons.push('Contains unverified domain extension (missing .edu/.gov/.org)');
    } else if (hasValidDomain) {
        // Reduce risk slightly if it's a valid domain but has some keywords
        score = Math.max(0, score - 1);
        reasons.push('Contains verified official domain extension (.edu/.gov/.org)');
    }

    // Calculate Risk Level
    let risk = 'Low';
    if (score >= 5) risk = 'High';
    else if (score >= 2) risk = 'Medium';

    if (reasons.length === 0) {
        reasons.push('No obvious fraudulent indicators detected.');
    }

    // If High Risk, auto-log to fraudReports
    if (risk === 'High') {
        db.fraudReports.push({ id: Date.now(), text, reasons: reasons.join(', '), status: 'Pending Review' });
        saveDB(db);
    }

    res.json({ risk, score, reasons });
});

// --- Admin Settings Routes ---
app.get('/api/admin/reports', (req, res) => {
    const db = getDB();
    res.json(db.fraudReports);
});

app.post('/api/admin/block-domain', (req, res) => {
    const { domain } = req.body;
    const db = getDB();
    if (!db.blockedDomains.includes(domain)) {
        db.blockedDomains.push(domain);
        saveDB(db);
    }
    res.json({ message: 'Domain blocked', blockedDomains: db.blockedDomains });
});

app.listen(PORT, () => console.log(`EduTrust Backend Server running on port ${PORT}`));
