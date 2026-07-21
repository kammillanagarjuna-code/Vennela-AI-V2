const express = require('express');
const cors = require('cors');
require('dotenv').config();

// మన మోడల్స్ మరియు రూట్స్‌ని ఇంపోర్ట్ చేసుకుంటున్నాం పార్ట్నర్
const { createUsersTable } = require('./models/userModel');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// 🛠️ Middleware సెటప్
app.use(cors());
app.use(express.json()); // JSON డేటాను రీడ్ చేయడానికి

// 📊 సర్వర్ ఆన్ అవ్వగానే PostgreSQL లో 'users' టేబుల్ క్రియేట్ అవుతుంది friend
createUsersTable();

// 🌐 API Routes కనెక్షన్
// దీనివల్ల మన అకౌంట్ క్రియేషన్ API ఎండ్‌పాయింట్ http://localhost:5000/api/auth/register అవుతుంది
app.use('/api/auth', authRoutes);

// 🚀 బేసిక్ రూట్ టెస్టింగ్ కోసం
app.get('/', (req, res) => {
    res.send('🚀 Vennela AI V2 Backend Server is Running Perfectly, Friend!');
});

// 🔥 సర్వర్‌ను స్టార్ట్ చేస్తున్నాం
app.listen(PORT, () => {
    console.log(`🔥 Server is blazing fast on port ${PORT}!`);
});