import React from 'react';
import { useNavigate } from 'react-router-dom';
// పాతది: import './Home.css';
import '../styles/Home.css'; // ఇలా మార్చాలి
import homepageBanner from '../assets/homepage-banner.jpg'; 
import appLogo from '../assets/logo.jpg'; // రిజిస్టర్ పేజీలో వాడిన లోగోని ఇక్కడ ఇంపోర్ట్ చేశాం

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="wrapper">
            
            {/* 1. NAVBAR SECTION */}
            <nav className="navbar">
                <div className="navLogoSection">
                    {/* పాత ఐకాన్ తీసేసి రిజిస్టర్ పేజీ లోగోను ఇక్కడ సెట్ చేశాం */}
                    <img src={appLogo} alt="Vennela AI Logo" className="navLogoImage" />
                </div>
                <div className="navLinks">
                    <span className="navLink active">Home</span>
                    <span className="navLink">Features</span>
                    <span className="navLink">Strategies</span>
                    <span className="navLink">About</span>
                    <span className="navLink">Pricing</span>
                    <span className="navLink">Help</span>
                </div>
                <div className="navButtons">
                    <button onClick={() => navigate('/register')} className="navRegisterBtn">
                        Create Account
                    </button>
                    <button onClick={() => navigate('/login')} className="navLoginBtn">
                        Login
                    </button>
                </div>
            </nav>

            {/* 2. MAIN APP CONTENT */}
            <div className="mainBannerContainer">
                <img src={homepageBanner} alt="Vennela AI Dashboard" className="homepageMainImage" />
                
                {/* ఇమేజ్ కుడివైపుకి మారినందున దానికి తగ్గట్టుగా ఇన్విజిబుల్ లాగిన్ బాక్స్ పొజిషన్ మార్చాం */}
                <div className="overlayLoginTrigger" onClick={() => navigate('/login')} title="Login Now"></div>
            </div>

            {/* 3. SIMPLE FOOTER */}
            <footer className="footerContainer">
                <div>© 2026 Vennela AI. All Rights Reserved.</div>
            </footer>
        </div>
    );
};

export default Home;