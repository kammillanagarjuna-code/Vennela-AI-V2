import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import appLogo from '../assets/logo.jpg'; 

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false); // పాస్‌వర్డ్ చూపించడానికి స్టేట్
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', formData);
            setIsError(false);
            setMessage(response.data.message);
            localStorage.setItem('token', response.data.token);

            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);
        } catch (error) {
            setIsError(true);
            let errorMsg = error.response?.data?.message || 'లాగిన్ అవ్వడంలో ఎర్రర్ వచ్చింది. దయచేసి మళ్ళీ ప్రయత్నించండి.';
            errorMsg = errorMsg.replace(/పార్ట్నర్!|partner|friend/gi, '');
            setMessage(errorMsg);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <img src={appLogo} alt="App Logo" style={styles.logoImg} />
                <h2 style={styles.subtitle}>Welcome Back! Login to continue</h2>
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    {/* Email Address */}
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
                    
                    {/* Password with Eye Icon */}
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
                    
                    <button type="submit" style={styles.button}>Login</button>
                </form>

                {message && (
                    <div style={{ ...styles.message, color: isError ? '#ff4d4d' : '#2ecc71' }}>
                        {message}
                    </div>
                )}

                <p style={styles.footerText}>
                    Don't have an account? <Link to="/register" style={styles.link}>Register here</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#141414', color: '#fff', fontFamily: "'Segoe UI', Tahoma, sans-serif" },
    card: { background: '#1e1e1e', padding: '40px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.6)', width: '380px', textAlign: 'center', border: '1px solid #2b2b2b' },
    logoImg: { width: '100%', maxHeight: '90px', marginBottom: '20px', borderRadius: '6px', objectFit: 'contain' },
    subtitle: { margin: '0 0 25px 0', fontSize: '20px', color: '#00adb5', fontWeight: 'bold', lineHeight: '1.4' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    inputGroup: { display: 'flex', flexDirection: 'column', textAlign: 'left' },
    label: { fontSize: '13px', color: '#ccc', marginBottom: '6px', fontWeight: '600', letterSpacing: '0.3px' },
    input: { padding: '12px 14px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#252525', color: '#fff', fontSize: '14px', outline: 'none' },
    
    // పాస్‌వర్డ్ ఐకాన్ కోసం అమర్చిన స్టైల్స్
    passwordWrapper: { display: 'flex', alignItems: 'center', position: 'relative', width: '100%' },
    passwordInput: { padding: '12px 40px 12px 14px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#252525', color: '#fff', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box' },
    eyeIcon: { position: 'absolute', right: '12px', cursor: 'pointer', fontSize: '16px', userSelect: 'none' },
    
    exampleText: { fontSize: '11px', color: '#777', marginTop: '4px', marginLeft: '4px' },
    button: { padding: '14px', borderRadius: '6px', border: 'none', backgroundColor: '#00adb5', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
    message: { marginTop: '15px', fontSize: '14px', fontWeight: 'bold' },
    footerText: { marginTop: '25px', fontSize: '13px', color: '#888' },
    link: { color: '#00adb5', textDecoration: 'none', fontWeight: 'bold', marginLeft: '5px' }
};

export default Login;