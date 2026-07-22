import React, { useState, useEffect } from "react";
import "../styles/Dashboard.css"; // లేదా CSS ని pages లో పెడితే: import "./Dashboard.css";

export default function Dashboard() {
  const [niftyPrice, setNiftyPrice] = useState(23938.49);
  const [bankNiftyPrice, setBankNiftyPrice] = useState(51613.85);
  const [time, setTime] = useState("07:09:54");
  
  const [isBrokerConnected, setIsBrokerConnected] = useState(false);
  const [activeBroker, setActiveBroker] = useState("NONE");

  useEffect(() => {
    const brokerConnectedStatus = localStorage.getItem("brokerConnected") === "true";
    const savedBroker = localStorage.getItem("brokerName");
    
    setIsBrokerConnected(brokerConnectedStatus);
    if (brokerConnectedStatus && savedBroker) {
      setActiveBroker(savedBroker.toUpperCase());
    } else {
      setActiveBroker("NONE");
    }

    const timer = setInterval(() => {
      setNiftyPrice(prev => +(prev + (Math.random() * 2 - 1)).toFixed(2));
      setBankNiftyPrice(prev => +(prev + (Math.random() * 4 - 2)).toFixed(2));
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB'));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard-root">
      
      {/* 🏙️ TOP PRESTIGE MASTER HEADER */}
      <div className="dashboard-card-glass dashboard-header">
        <div className="header-left">
          <div className="header-title-section">
            <h1>Dashboard</h1>
            <p>Welcome back, Trader! 👋</p>
          </div>
        </div>
        
        <div className="header-center" style={{ gap: '2rem' }}>
          <div className="header-meta-badge">
            <span className="badge-label">Market Status</span>
            <span className="badge-value txt-green">OPEN ●</span>
          </div>
          <div className="header-meta-badge">
            <span className="badge-label">Next Candle</span>
            <span className="badge-value text-white">00:00:45</span>
          </div>
          <div className="header-meta-badge">
            <span className="badge-label">NIFTY 50</span>
            <span className="badge-value txt-green">{niftyPrice} (+0.65%)</span>
          </div>
          <div className="header-meta-badge">
            <span className="badge-label">BANKNIFTY</span>
            <span className="badge-value txt-red">{bankNiftyPrice} (-0.23%)</span>
          </div>
          <div className="header-meta-badge">
            <span className="badge-label">Live Terminal</span>
            <span className={`badge-value ${isBrokerConnected ? 'txt-cyan' : 'txt-red'}`}>
              {isBrokerConnected ? `✓ ${activeBroker}` : "✕ DISCONNECTED"}
            </span>
          </div>
        </div>

        <div className="header-right" style={{ display: 'none' }}></div>
      </div>

      {/* 🌌 DYNAMIC INTEGRATED HERO BANNER */}
      <div className="dashboard-card-glass hero-banner">
        <div className="hero-center-core">
          <div className="hero-tab-navigation">
            <div className="hero-tab-item">🧠 AI Signal Engine</div>
            <div className="hero-tab-item">📈 Advanced Analytics</div>
            <div className="hero-tab-item">🎯 High Accuracy</div>
            <div className="hero-tab-item">🔔 Real-time Alerts</div>
            <div className="hero-tab-item">🛡️ Smart Risk Control</div>
          </div>
        </div>
      </div>

      {/* 📊 6-GRID HIGH ACCURACY AI KPI ROW */}
      <div className="kpi-row-grid">
        <div className="dashboard-card-glass kpi-card-widget glow-accent-green">
          <span className="kpi-label-text">📡 AI Signal</span>
          <h2 className="kpi-numerical-value txt-green" style={{fontSize: '2rem'}}>BUY</h2>
          <div className="kpi-card-bottom txt-green" style={{fontWeight: '600'}}>› Strong Bullish (87%)</div>
        </div>

        <div className="dashboard-card-glass kpi-card-widget">
          <span className="kpi-label-text">📈 Market Trend</span>
          <h2 className="kpi-numerical-value txt-green">BULLISH</h2>
          <div className="kpi-card-bottom">Trend Strength: <b>78%</b></div>
        </div>

        <div className="dashboard-card-glass kpi-card-widget">
          <span className="kpi-label-text">🎯 Today's Signals</span>
          <h2 className="kpi-numerical-value txt-purple">8</h2>
          <div className="kpi-card-bottom" style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
            <span className="txt-green">Buy: 5</span> <span className="txt-red">Sell: 3</span>
          </div>
        </div>

        <div className="dashboard-card-glass kpi-card-widget">
          <span className="kpi-label-text">🏆 Win Rate</span>
          <h2 className="kpi-numerical-value txt-orange">72.4%</h2>
          <div className="kpi-card-bottom">Performance This Month</div>
        </div>

        <div className="dashboard-card-glass kpi-card-widget">
          <span className="kpi-label-text">🧠 AI Confidence</span>
          <h2 className="kpi-numerical-value txt-blue">87%</h2>
          <div className="kpi-card-bottom" style={{width: '100%'}}>
            <span className="txt-blue">Very High</span>
            <div className="metric-progress-wrapper"><div className="progressbar-fill" style={{width: '87%', background: 'var(--neon-blue)'}}></div></div>
          </div>
        </div>

        <div className="dashboard-card-glass kpi-card-widget">
          <span className="kpi-label-text">🔔 Notifications</span>
          <h2 className="kpi-numerical-value txt-amber">8</h2>
          <button className="cell-action-btn-mock">View All</button>
        </div>
      </div>

      {/* 🏢 MID-TIER DATA FEED GRID */}
      <div className="operational-grid-row">
        <div className="dashboard-card-glass operations-data-card">
          <div className="operations-card-title"><h4>Market Overview</h4></div>
          <table className="table-element">
            <thead>
              <tr><th>Index</th><th>Price</th><th>Change</th><th>Change %</th></tr>
            </thead>
            <tbody>
              <tr><td className="table-ticker-name">NIFTY 50</td><td className="table-ticker-price">{niftyPrice}</td><td className="txt-green">+155.35</td><td className="txt-green">+0.65%</td></tr>
              <tr><td className="table-ticker-name">BANKNIFTY</td><td className="table-ticker-price">{bankNiftyPrice}</td><td className="txt-red">-118.45</td><td className="txt-red">-0.23%</td></tr>
              <tr><td className="table-ticker-name">FINNIFTY</td><td className="table-ticker-price">23,125.80</td><td className="txt-green">+40.05</td><td className="txt-green">+0.18%</td></tr>
              <tr><td className="table-ticker-name">INDIA VIX</td><td className="table-ticker-price">11.24</td><td className="txt-red">-0.15</td><td className="txt-red">-1.32%</td></tr>
            </tbody>
          </table>
          <div className="panel-footer-action">View All Markets →</div>
        </div>

        <div className="dashboard-card-glass operations-data-card">
          <div className="operations-card-title">
            <h4>Today's Top Signals</h4>
            <span className="panel-header-link">View All</span>
          </div>
          <div className="signals-list-stack">
            <div className="signals-list-item">
              <span className="signal-status-badge status-badge-buy">BUY</span>
              <span className="signal-instrument">NIFTY</span>
              <span className="signal-strike-label">CE 23,900</span>
              <span className="signal-execution-price">₹186.45</span>
              <span className="signal-probability-badge probability-high">87%</span>
            </div>
            <div className="signals-list-item">
              <span className="signal-status-badge status-badge-buy">BUY</span>
              <span className="signal-instrument">BANKNIFTY</span>
              <span className="signal-strike-label">CE 51,600</span>
              <span className="signal-execution-price">₹402.35</span>
              <span className="signal-probability-badge probability-high">82%</span>
            </div>
            <div className="signals-list-item">
              <span className="signal-status-badge status-badge-sell">SELL</span>
              <span className="signal-instrument">NIFTY</span>
              <span className="signal-strike-label">PE 23,800</span>
              <span className="signal-execution-price">₹167.20</span>
              <span className="signal-probability-badge probability-med">76%</span>
            </div>
          </div>
          <div className="panel-footer-action">View All Signals →</div>
        </div>

        <div className="dashboard-card-glass operations-data-card">
          <div className="operations-card-title">
            <h4>News & Insights</h4>
            <span className="panel-header-link">View All</span>
          </div>
          <div className="news-feed-stack">
            <div className="news-item-module news-module-bullish">
              <div className="news-meta-top"><span className="news-category-label news-category-economy">Economy</span><span className="news-time-passed">10 min ago</span></div>
              <p className="news-headline-text">RBI keeps repo rate unchanged, maintains neutral stance on inflation.</p>
            </div>
            <div className="news-item-module news-module-bullish">
              <div className="news-meta-top"><span className="news-category-label news-category-global">Global</span><span className="news-time-passed">25 min ago</span></div>
              <p className="news-headline-text">Global cues positive as US markets close higher on tech rally.</p>
            </div>
            <div className="news-item-module news-module-bullish">
              <div className="news-meta-top"><span className="news-category-label news-category-market">Market</span><span className="news-time-passed">40 min ago</span></div>
              <p className="news-headline-text">FIIs net buyers in cash segment, inflows worth ₹1,245 Cr today.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 🛠️ LOWER UTILITY GRID ROW */}
      <div className="utility-grid-row">
        <div className="dashboard-card-glass utility-grid-card">
          <h4>Quick Actions</h4>
          <div className="actions-icon-matrix">
            <div className="action-tile-item">
              <div className="action-icon-container tile-purple">🔔</div>
              <span className="action-tile-text">New Alert</span>
            </div>
            <div className="action-tile-item">
              <div className="action-icon-container tile-gold">🥞</div>
              <span className="action-tile-text">Strategy Builder</span>
            </div>
            <div className="action-tile-item">
              <div className="action-icon-container tile-blue">🎯</div>
              <span className="action-tile-text">Backtest Now</span>
            </div>
            <div className="action-tile-item">
              <div className="action-icon-container tile-dark-purple">🔍</div>
              <span className="action-tile-text">Market Scanner</span>
            </div>
            <div className="action-tile-item">
              <div className="action-icon-container tile-orange">📅</div>
              <span className="action-tile-text">Economic Calendar</span>
            </div>
          </div>
        </div>

        <div className="dashboard-card-glass utility-grid-card portfolio-summary-card">
          <div className="operations-card-title" style={{border: 'none', paddingBottom: '0'}}>
            <h4>Portfolio Summary</h4>
            <span className="panel-header-link">View Portfolio</span>
          </div>
          
          <div className="portfolio-flex-metrics">
            <div className="portfolio-ledger-item">
              <span className="p-meta-lbl">Total Value</span>
              <h3 className="portfolio-val-large">₹2,45,680.75</h3>
            </div>
            <div className="portfolio-ledger-item">
              <span className="p-meta-lbl">Today's P&L</span>
              <p className="txt-green portfolio-val-sub">+₹4,325.50 <small>(+1.79%)</small></p>
            </div>
            <div className="portfolio-ledger-item">
              <span className="p-meta-lbl">Overall P&L</span>
              <p className="txt-green portfolio-val-sub">+₹18,765.25 <small>(+8.26%)</small></p>
            </div>
            <div className="portfolio-ledger-item">
              <span className="p-meta-lbl">Invested Value</span>
              <h3 className="portfolio-val-large" style={{color: '#94a3b8', fontSize: '1.1rem', marginTop: '0.4rem'}}>₹2,26,915.50</h3>
            </div>
          </div>

          <div className="overall-performance-bar-zone">
            <div className="performance-bar-header">
              <span>Overall Performance</span>
              <span className="txt-green">+8.26%</span>
            </div>
            <div className="metric-progress-wrapper">
              <div className="progressbar-fill" style={{width: '65%', background: 'linear-gradient(90deg, #00ff87, #00f2fe)'}}></div>
            </div>
          </div>
        </div>

        <div className="dashboard-card-glass utility-grid-card">
          <h4>System Status</h4>
          <div className="system-status-body">
            <div className="system-checks-list">
              <div className="status-ledger-row">
                <span className="status-check-node">AI Engine</span>
                <span className="status-check-result">Operational</span>
              </div>
              <div className="status-ledger-row">
                <span className="status-check-node">Data Feed</span>
                <span className="status-check-result">Connected</span>
              </div>
              <div className="status-ledger-row">
                <span className="status-check-node">Broker Connection</span>
                <span className={`status-check-result ${isBrokerConnected ? 'txt-green' : 'txt-red'}`}>
                  {isBrokerConnected ? `Connected (${activeBroker})` : "Not Connected"}
                </span>
              </div>
              <div className="status-ledger-row">
                <span className="status-check-node">Server Status</span>
                <span className="status-check-result">Healthy</span>
              </div>
            </div>
            
            <div className="radar-wrapper">
              <div className="radar-sweep-sweeper" style={{ animationPlayState: isBrokerConnected ? 'running' : 'paused' }}></div>
              <div className="radar-ring ring-outer"></div>
              <div className="radar-ring ring-mid"></div>
              <div className="radar-ring ring-inner"></div>
              <div className="radar-center-shield-glow">
                <svg width="24" height="28" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0L2 4V13C2 19.2 6.3 24.9 12 28C17.7 24.9 22 19.2 22 13V4L12 0Z" fill={isBrokerConnected ? "#00ff87" : "#ff0055"} fillOpacity="0.15"/>
                  <path d="M12 2L3.5 5.4V13C3.5 18.2 7.1 23 12 25.8C16.9 23 20.5 18.2 20.5 13V5.4L12 2Z" stroke={isBrokerConnected ? "#00ff87" : "#ff0055"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  {isBrokerConnected ? (
                    <path d="M9 13.5L11 16L15 11" stroke="#00ff80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  ) : (
                    <path d="M9 10L15 16M15 10L9 16" stroke="#ff0055" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  )}
                </svg>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}