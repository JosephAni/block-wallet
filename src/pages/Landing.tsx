import React from 'react'
import { Link } from 'react-router-dom'
import { FaWallet, FaStore, FaCoins, FaShieldAlt, FaBolt, FaGlobe, FaRocket, FaChartLine } from 'react-icons/fa'
import './Landing.css'

export function Landing() {
	return (
		<div className="landing">
			{/* Hero Section */}
			<section className="hero">
				<div className="hero-background">
					<div className="gradient-orb orb-1"></div>
					<div className="gradient-orb orb-2"></div>
					<div className="gradient-orb orb-3"></div>
				</div>
				<div className="hero-content">
					<h1 className="hero-title">
						Welcome to the Future of
						<span className="gradient-text"> Web3 Finance</span>
					</h1>
					<p className="hero-subtitle">
						Connect your wallet, trade NFTs, and earn rewards through mining and staking.
						All in one beautiful, secure platform.
					</p>
					<div className="hero-buttons">
						<Link to="/wallet" className="btn btn-primary">
							<FaWallet /> Get Started
						</Link>
						<Link to="/marketplace" className="btn btn-secondary">
							<FaStore /> Explore Marketplace
						</Link>
					</div>
					<div className="hero-stats">
						<div className="stat">
							<div className="stat-value">$2.5B+</div>
							<div className="stat-label">Total Volume</div>
						</div>
						<div className="stat">
							<div className="stat-value">500K+</div>
							<div className="stat-label">Active Users</div>
						</div>
						<div className="stat">
							<div className="stat-value">1M+</div>
							<div className="stat-label">NFTs Traded</div>
						</div>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className="features">
				<div className="features-header">
					<h2 className="section-title">Powerful Features</h2>
					<p className="section-subtitle">Everything you need for your Web3 journey</p>
				</div>
				<div className="features-grid">
					<div className="feature-card">
						<div className="feature-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
							<FaWallet />
						</div>
						<h3>Multi-Chain Wallet</h3>
						<p>Connect to Ethereum, Solana, Flow, and more. Support for MetaMask, Phantom, WalletConnect, and 10+ wallets.</p>
					</div>

					<div className="feature-card">
						<div className="feature-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
							<FaStore />
						</div>
						<h3>NFT Marketplace</h3>
						<p>Buy, sell, and discover unique NFTs. Browse collections, place bids, and manage your digital assets.</p>
					</div>

					<div className="feature-card">
						<div className="feature-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
							<FaCoins />
						</div>
						<h3>Mining & Staking</h3>
						<p>Earn passive income by mining tokens or staking your assets. Real-time rewards tracking and auto-compounding.</p>
					</div>

					<div className="feature-card">
						<div className="feature-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
							<FaShieldAlt />
						</div>
						<h3>Secure & Safe</h3>
						<p>Bank-level security with encrypted transactions. Your keys, your crypto - we never access your funds.</p>
					</div>

					<div className="feature-card">
						<div className="feature-icon" style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
							<FaBolt />
						</div>
						<h3>Lightning Fast</h3>
						<p>Instant transactions with minimal gas fees. Optimized for speed without compromising security.</p>
					</div>

					<div className="feature-card">
						<div className="feature-icon" style={{ background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }}>
							<FaGlobe />
						</div>
						<h3>Global Access</h3>
						<p>Available worldwide, 24/7. Trade with anyone, anywhere, without borders or restrictions.</p>
					</div>
				</div>
			</section>

			{/* How It Works Section */}
			<section className="how-it-works">
				<div className="features-header">
					<h2 className="section-title">How It Works</h2>
					<p className="section-subtitle">Get started in three simple steps</p>
				</div>
				<div className="steps-grid">
					<div className="step-card">
						<div className="step-number">01</div>
						<FaWallet className="step-icon" />
						<h3>Connect Wallet</h3>
						<p>Choose from 10+ supported wallets including MetaMask, Phantom, and WalletConnect.</p>
					</div>

					<div className="step-card">
						<div className="step-number">02</div>
						<FaStore className="step-icon" />
						<h3>Browse & Trade</h3>
						<p>Explore the marketplace, discover NFTs, or start mining to earn rewards.</p>
					</div>

					<div className="step-card">
						<div className="step-number">03</div>
						<FaRocket className="step-icon" />
						<h3>Earn & Grow</h3>
						<p>Stake your assets, participate in mining, and watch your portfolio grow.</p>
					</div>
				</div>
			</section>

			{/* Stats Section */}
			<section className="stats-section">
				<div className="stats-container">
					<div className="stats-content">
						<h2 className="section-title">Join Our Growing Community</h2>
						<p className="section-subtitle">Trusted by thousands of users worldwide</p>
					</div>
					<div className="stats-grid">
						<div className="stats-card">
							<FaChartLine className="stats-icon" />
							<div className="stats-value">99.9%</div>
							<div className="stats-label">Uptime</div>
						</div>
						<div className="stats-card">
							<FaCoins className="stats-icon" />
							<div className="stats-value">$50M+</div>
							<div className="stats-label">Daily Volume</div>
						</div>
						<div className="stats-card">
							<FaShieldAlt className="stats-icon" />
							<div className="stats-value">100%</div>
							<div className="stats-label">Secure</div>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="cta-section">
				<div className="cta-content">
					<h2>Ready to Get Started?</h2>
					<p>Connect your wallet and join the Web3 revolution today</p>
					<Link to="/wallet" className="btn btn-large">
						<FaWallet /> Connect Wallet Now
					</Link>
				</div>
			</section>
		</div>
	)
}
