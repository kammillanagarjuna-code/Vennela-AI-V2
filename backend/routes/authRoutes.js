const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { Pool } = require('pg'); // PostgreSQL కనెక్షన్ కోసం

// మీ డేటాబేస్ పూల్ (Pool) కాన్ఫిగరేషన్ ఇక్కడ ఇంపోర్ట్ చేసుకోండి లేదా ఆల్రెడీ ఉంటే దాన్ని వాడండి
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

// controllers నుండి registerUser మరియు loginUser రెండింటినీ ఇంపోర్ట్ చేసుకుంటున్నాం
const { registerUser, loginUser } = require('../controllers/authController');

// 1. User Registration Route
// URL: http://localhost:5000/api/auth/register
router.post('/register', registerUser);

// 2. User Login Route
// URL: http://localhost:5000/api/auth/login
router.post('/login', loginUser);

// 3. User Profile Route (డాష్‌బోర్డ్‌లో పేరు చూపించడానికి మరియు రీడైరెక్ట్ అవ్వడానికి)
// URL: http://localhost:5000/api/auth/profile
router.get('/profile', async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'అథెంటికేషన్ టోకెన్ దొరకలేదు.' });
        }

        const token = authHeader.split(' ')[1];
        
        // టోకెన్ వెరిఫికేషన్ (JWT_SECRET మీ .env ఫైల్ లో ఉన్నది మ్యాచ్ అవ్వాలి)
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key');
        
        // PostgreSQL నుండి యూజర్ వివరాలు తెచ్చుకుంటున్నాం (V2 ఫీల్డ్స్ తో)
        const userResult = await pool.query(
            'SELECT id, "firstName", "lastName", "cellNo", email FROM users WHERE id = $1', 
            [decoded.id]
        );
        
        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: 'యూజర్ దొరకలేదు.' });
        }

        // ప్రొఫైల్ డేటాని సక్సెస్ ఫుల్ గా పంపుతున్నాం (పదాలు క్లీన్ గా ఉన్నాయి)
        res.json(userResult.rows[0]);
    } catch (error) {
        console.error("Profile Router Error:", error);
        res.status(401).json({ message: 'టోకెన్ వాలిడ్ కాదు లేదా ఎక్స్పైర్ అయింది.' });
    }
});

module.exports = router;