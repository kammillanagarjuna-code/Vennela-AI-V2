const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 5432,
});

// కనెక్షన్ ఒకసారి చెక్ చేసి వదిలేస్తుంది పార్ట్నర్, సర్వర్ ఆఫ్ చేయదు
pool.connect((err, client, release) => {
    if (err) {
        console.error("\n❌ PostgreSQL Connection Failed, Partner!");
        console.error("👉 Error Code:", err.code);
        console.error("👉 Error Message:", err.message);
    } else {
        console.log("\n🎉 Success! Vennela AI V2 (PostgreSQL) Connected Perfectly! 🚀\n");
        release();
    }
});

// పూల్ ఆబ్జెక్ట్‌ని బయటకి పంపిస్తున్నాం
module.exports = pool;