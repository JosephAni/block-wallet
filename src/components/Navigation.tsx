import React, { useContext, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaWallet, FaStore, FaCoins, FaHome, FaBars, FaTimes } from 'react-icons/fa'
import { ConnectorContext } from '../connector/sdk-connection-provider'
import './Navigation.css'

export function Navigation() {
	const location = useLocation()
	const connection = useContext(ConnectorContext)
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

	const isActive = (path: string) => location.pathname === path

	const getShortAddress = (address: string) => {
		if (!address) return ''
		return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
	}

	const walletAddress = connection?.state?.status === 'connected' && 
		connection?.state?.connection?.address ? 
		getShortAddress(connection.state.connection.address) : null

	return (
		<nav className="navigation">
			<div className="nav-container">
				<Link to="/" className="nav-logo">
					<FaCoins className="nav-logo-icon" />
					<span>BlockWallet</span>
				</Link>

				<button 
					className="mobile-menu-toggle"
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
				>
					{mobileMenuOpen ? <FaTimes /> : <FaBars />}
				</button>

				<div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
					<Link 
						to="/" 
						className={`nav-link ${isActive('/') ? 'active' : ''}`}
						onClick={() => setMobileMenuOpen(false)}
					>
						<FaHome /> Home
					</Link>
					<Link 
						to="/wallet" 
						className={`nav-link ${isActive('/wallet') ? 'active' : ''}`}
						onClick={() => setMobileMenuOpen(false)}
					>
						<FaWallet /> Wallet
					</Link>
					<Link 
						to="/marketplace" 
						className={`nav-link ${isActive('/marketplace') ? 'active' : ''}`}
						onClick={() => setMobileMenuOpen(false)}
					>
						<FaStore /> Marketplace
					</Link>
					<Link 
						to="/mining" 
						className={`nav-link ${isActive('/mining') ? 'active' : ''}`}
						onClick={() => setMobileMenuOpen(false)}
					>
						<FaCoins /> Mining
					</Link>
				</div>

				<div className="nav-wallet-status">
					{walletAddress ? (
						<div className="wallet-connected">
							<span className="status-indicator"></span>
							<span className="wallet-address">{walletAddress}</span>
						</div>
					) : (
						<Link to="/wallet" className="connect-button">
							Connect Wallet
						</Link>
					)}
				</div>
			</div>
		</nav>
	)
}
