const pool = require('../config/db');
const bcrypt = require('bcrypt');

const registerUser = async (req, res) => {
    const { firstName, lastName, cellNo, email, password } = req.body;

    // 1. First Name & Last Name వాలిడేషన్ (Only Alphabets A-Z, a-z)
    const nameRegex = /^[A-Za-z]+$/;
    if (!firstName || !lastName || !nameRegex.test(firstName) || !nameRegex.test(lastName)) {
        return res.status(400).json({ 
            message: "❌ First Name మరియు Last Name లో కేవలం అక్షరాలు (ABCD...) మాత్రమే ఉండాలి, Partner!" 
        });
    }

    // 2. Cell Number వాలిడేషన్ (Exactly 10 Digits)
    const cellRegex = /^\d{10}$/;
    if (!cellNo || !cellRegex.test(cellNo)) {
        return res.status(400).json({ 
            message: "❌ Cell Number కచ్చితంగా 10 అంకెల నంబర్ మాత్రమే అయి ఉండాలి, Friend!" 
        });
    }

    // 3. Email బేసిక్ వాలిడేషన్
    if (!email || !email.includes('@')) {
        return res.status(400).json({ message: "❌ దయచేసి సరైన Email ID ఇవ్వండి." });
    }

    // 4. Strong Password రూల్స్ చెకింగ్ (యూజర్ ఇచ్చిన కండిషన్స్)
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[@#$%&*!?_]/.test(password);
    const hasSpace = /\s/.test(password);
    const minLength = password && password.length >= 8;

    // Username లేదా Email భాగం పాస్‌వర్డ్‌లో ఉందేమో చెకింగ్
    const lowerPassword = password ? password.toLowerCase() : '';
    const lowerEmailPart = email ? email.split('@')[0].toLowerCase() : '';
    const isEmailInPassword = lowerPassword.includes(lowerEmailPart);

    if (!minLength || !hasUppercase || !hasLowercase || !hasNumber || !hasSpecial || hasSpace || isEmailInPassword) {
        return res.status(400).json({
            message: "Password must contain:\n• Minimum 8 characters\n• At least one uppercase letter (A-Z)\n• At least one lowercase letter (a-z)\n• At least one number (0-9)\n• At least one special character (@#$%&*!?)"
        });
    }

    try {
        // ఇమెయిల్ లేదా సెల్ నంబర్ ఆల్రెడీ రిజిస్టర్ అయి ఉందో లేదో చెకింగ్
        const userExists = await pool.query(
            'SELECT * FROM users WHERE email = $1 OR cell_no = $2', 
            [email, cellNo]
        );
        
        if (userExists.rows.length > 0) {
            return res.status(400).json({ message: "❌ ఈ Email లేదా Cell Number తో ఆల్రెడీ అకౌంట్ ఉంది, Partner!" });
        }

        // పాస్‌వర్డ్ హ్యాషింగ్ (సెక్యూరిటీ కోసం)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // డేటాబేస్ లో యూజర్‌ను ఇన్సర్ట్ చేయడం
        const newUser = await pool.query(
            'INSERT INTO users (first_name, last_name, cell_no, email, password) VALUES ($1, $2, $3, $4, $5) RETURNING id, first_name, email',
            [firstName, lastName, cellNo, email, hashedPassword]
        );

        res.status(201).json({
            message: "🎉 Account Created Successfully, Friend! 🚀",
            user: newUser.rows[0]
        });

    } catch (err) {
        console.error("Database Error:", err.message);
        res.status(500).json({ message: "❌ సర్వర్ ఎర్రర్ వచ్చింది పార్ట్నర్!" });
    }
};

module.exports = { registerUser };