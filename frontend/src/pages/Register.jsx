import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import appLogo from '../assets/logo.jpg'; 

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        cellNo: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        if (name === 'cellNo') {
            const onlyNums = value.replace(/[^0-9]/g, '');
            setFormData({ ...formData, [name]: onlyNums });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        
        if (formData.cellNo.length !== 10) {
            setIsError(true);
            setMessage('దయచేసి 10 అంకెల మొబైల్ నెంబర్ ఎంటర్ చేయండి.');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setIsError(true);
            setMessage('పాస్‌వర్డ్ మరియు కన్ఫర్మ్ పాస్‌వర్డ్ మ్యాచ్ అవ్వడం లేదు!');
            return;
        }

        try {
            const { firstName, lastName, cellNo, email, password } = formData;
            const response = await axios.post('http://localhost:5000/api/auth/register', {
                firstName, lastName, cellNo, email, password
            });
            
            setIsError(false);
            setMessage(response.data.message);
            
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (error) {
            setIsError(true);
            // బ్యాకెండ్ మెసేజ్ లో ఒకవేళ "పార్ట్నర్" అని ఉంటే దాన్ని క్లీన్ చేసి చూపిస్తున్నాం
            let errorMsg = error.response?.data?.message || 'కనెక్షన్ ఎర్రర్ వచ్చింది. దయచేసి మళ్ళీ ప్రయత్నించండి.';
            errorMsg = errorMsg.replace(/పార్ట్నర్!|partner|friend/gi, '');
            setMessage(errorMsg);
        }
    };

    // రెండు పాస్‌వర్డ్‌లు మ్యాచ్ అయ్యాయో లేదో చెక్ చేసే లాజిక్ (ఎంప్టీగా ఉండకూడదు)
    const isPasswordMatched = formData.password && formData.confirmPassword && (formData.password === formData.confirmPassword);

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <img src={appLogo} alt="App Logo" style={styles.logoImg} />
                <h2 style={styles.subtitle}>Create Your Account</h2>
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    
                    {/* First Name */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                        <div style={styles.exampleText}>Ex: Ravi</div>
                    </div>

                    {/* Last Name */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                        <div style={styles.exampleText}>Ex: Rachapalli</div>
                    </div>

                    {/* Cell Number */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Cell Number</label>
                        <input
                            type="text"
                            name="cellNo"
                            value={formData.cellNo}
                            onChange={handleChange}
                            maxLength={10}
                            style={styles.input}
                            required
                        />
                        <div style={styles.exampleText}>Ex: 9876543210</div>
                    </div>

                    {/* Email */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            style={styles.input}
                            required
                        />
                        <div style={styles.exampleText}>Ex: ravi.rachapalli@email.com</div>
                    </div>

                    {/* Password */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={styles.passwordWrapper}>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                style={styles.passwordInput}
                                required
                            />
                            <span 
                                onClick={() => setShowPassword(!showPassword)} 
                                style={styles.eyeIcon}
                            >
                                {showPassword ? "👁️" : "🙈"}
                            </span>
                        </div>
                        <div style={styles.exampleText}>Ex: Ravi@1234</div>
                    </div>

                    {/* Confirm Password */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Confirm Password</label>
                        <div style={styles.passwordWrapper}>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                style={styles.passwordInput}
                                required
                            />
                            {/* మ్యాచ్ అవ్వగానే కంటి గుర్తు పక్కనే గ్రీన్ టిక్ ✅ వచ్చేలా సెట్ చేసాం */}
                            <div style={styles.actionIconsWrapper}>
                                {isPasswordMatched && <span style={styles.tickIcon}>✅</span>}
                                <span 
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                                    style={styles.eyeIconRelative}
                                >
                                    {showConfirmPassword ? "👁️" : "🙈"}
                                </span>
                            </div>
                        </div>
                        <div style={styles.exampleText}>Ex: Re-type Ravi@1234</div>
                    </div>

                    <button type="submit" style={styles.button}>Register</button>
                </form>

                {message && (
                    <div style={{ ...styles.message, color: isError ? '#ff4d4d' : '#2ecc71' }}>
                        {message}
                    </div>
                )}

                <p style={styles.footerText}>
                    Already have an account? <Link to="/login" style={styles.link}>Login here</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '30px 0', backgroundColor: '#5149c2', color: '#fff', fontFamily: "'Segoe UI', Tahoma, sans-serif" },
    card: { background: '#3f5b96', padding: '40px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.6)', width: '380px', textAlign: 'center', border: '1px solid #2b2b2b' },
    logoImg: { width: '100%', maxHeight: '90px', marginBottom: '20px', borderRadius: '6px', objectFit: 'contain' },
    subtitle: { margin: '0 0 25px 0', fontSize: '20px', color: '#00adb5', fontWeight: 'bold' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    inputGroup: { display: 'flex', flexDirection: 'column', textAlign: 'left' },
    label: { fontSize: '13px', color: '#ccc', marginBottom: '6px', fontWeight: '600', letterSpacing: '0.3px' },
    input: { padding: '12px 14px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#252525', color: '#fff', fontSize: '14px', outline: 'none' },
    
    passwordWrapper: { display: 'flex', alignItems: 'center', position: 'relative', width: '100%' },
    passwordInput: { padding: '12px 65px 12px 14px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#252525', color: '#fff', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box' },
    eyeIcon: { position: 'absolute', right: '12px', cursor: 'pointer', fontSize: '16px', userSelect: 'none' },
    
    // గ్రీన్ టిక్ మరియు ఐకాన్ ఒకే లైన్ లో ఉంచడానికి కొత్త స్టైల్స్
    actionIconsWrapper: { position: 'absolute', right: '12px', display: 'flex', alignItems: 'center', gap: '8px' },
    tickIcon: { fontSize: '14px', userSelect: 'none' },
    eyeIconRelative: { cursor: 'pointer', fontSize: '16px', userSelect: 'none' },
    
    exampleText: { fontSize: '11px', color: '#777777', marginTop: '4px', marginLeft: '4px' },
    button: { padding: '14px', borderRadius: '6px', border: 'none', backgroundColor: '#00adb5', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
    message: { marginTop: '15px', fontSize: '14px', fontWeight: 'bold' },
    footerText: { marginTop: '25px', fontSize: '13px', color: '#888' },
    link: { color: '#00adb5', textDecoration: 'none', fontWeight: 'bold', marginLeft: '5px' }
};

export default Register;
