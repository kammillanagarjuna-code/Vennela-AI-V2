const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); // 1. JWT ఇంపోర్ట్

// USER REGISTRATION
const registerUser = async (req, res) => {
    const { firstName, lastName, cellNo, email, password } = req.body;

    const nameRegex = /^[A-Za-z]+$/;
    if (!firstName || !lastName || !nameRegex.test(firstName) || !nameRegex.test(lastName)) {
        return res.status(400).json({ message: "❌ First Name మరియు Last Name లో కేవలం అక్షరాలు మాత్రమే ఉండాలి!" });
    }

    const cellRegex = /^\d{10}$/;
    if (!cellNo || !cellRegex.test(cellNo)) {
        return res.status(400).json({ message: "❌ Cell Number కచ్చితంగా 10 అంకెలు ఉండాలి!" });
    }

    if (!email || !email.includes('@')) {
        return res.status(400).json({ message: "❌ దయచేసి సరైన Email ID ఇవ్వండి." });
    }

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[@#$%&*!?_]/.test(password);
    const hasSpace = /\s/.test(password);
    const minLength = password && password.length >= 8;

    const lowerPassword = password ? password.toLowerCase() : '';
    const lowerEmailPart = email ? email.split('@')[0].toLowerCase() : '';
    const isEmailInPassword = lowerPassword.includes(lowerEmailPart);

    if (!minLength || !hasUppercase || !hasLowercase || !hasNumber || !hasSpecial || hasSpace || isEmailInPassword) {
        return res.status(400).json({ message: "Password Rules Match అవ్వలేదు పార్ట్నర్!" });
    }

    try {
        const userExists = await pool.query('SELECT * FROM users WHERE email = $1 OR cell_no = $2', [email, cellNo]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ message: "❌ ఈ Email లేదా Cell Number తో ఆల్రెడీ అకౌంట్ ఉంది!" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await pool.query(
            'INSERT INTO users (first_name, last_name, cell_no, email, password) VALUES ($1, $2, $3, $4, $5) RETURNING id, first_name, email',
            [firstName, lastName, cellNo, email, hashedPassword]
        );

        res.status(201).json({ message: "🎉 Account Created Successfully! 🚀", user: newUser.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "❌ సర్వర్ ఎర్రర్!" });
    }
};

// 2. USER LOGIN (మన సరికొత్త లాగిన్ లాజిక్)
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "❌ దయచేసి Email మరియు Password ఎంటర్ చేయండి!" });
    }

    try {
        const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userResult.rows.length === 0) {
            return res.status(400).json({ message: "❌ Invalid Email or Password, Partner!" });
        }

        const user = userResult.rows[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "❌ Invalid Email or Password, Partner!" });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET || 'vennela_secret_key_v2',
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: `🎉 Welcome back, ${user.first_name}! 🚀`,
            token,
            user: {
                id: user.id,
                firstName: user.first_name,
                lastName: user.last_name,
                cellNo: user.cell_no,
                email: user.email
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "❌ లాగిన్ ఎర్రర్ వచ్చింది పార్ట్నర్!" });
    }
};

module.exports = { registerUser, loginUser };