              import React, { useState, useContext, useEffect } from 'react'
import { FaCoins, FaRocket, FaChartLine, FaFire, FaClock, FaWallet } from 'react-icons/fa'
import { ConnectorContext } from '../connector/sdk-connection-provider'
import './Mining.css'

interface MiningPool {
	id: number
	name: string
	token: string
	apy: string
	totalStaked: string
	minStake: string
	lockPeriod: string
	icon: string
	color: string
}

export function Mining() {
	const connection = useContext(ConnectorContext)
	const [activeTab, setActiveTab] = useState<'mining' | 'staking'>('mining')
	const [stakedAmount] = useState('0')
	const [earnings, setEarnings] = useState('0.00')
	const [miningActive, setMiningActive] = useState(false)
	const [hashRate, setHashRate] = useState(0)

	const isConnected = connection?.state?.status === 'connected'

	// Simulate mining hash rate
	useEffect(() => {
		if (miningActive) {
			const interval = setInterval(() => {
				setHashRate(prev => Math.floor(Math.random() * 100) + 50)
				setEarnings(prev => (parseFloat(prev) + 0.000001 * Math.random()).toFixed(8))
			}, 1000)
			return () => clearInterval(interval)
		}
	}, [miningActive])

	const miningPools: MiningPool[] = [
		{
			id: 1,
			name: 'Ethereum Mining',
			token: 'ETH',
			apy: '12.5%',
			totalStaked: '$125M',
			minStake: '0.1 ETH',
			lockPeriod: 'Flexible',
			icon: '⟠',
			color: '#627eea'
		},
		{
			id: 2,
			name: 'Bitcoin Pool',
			token: 'BTC',
			apy: '8.3%',
			totalStaked: '$450M',
			minStake: '0.001 BTC',
			lockPeriod: '30 Days',
			icon: '₿',
			color: '#f7931a'
		},
		{
			id: 3,
			name: 'Solana Staking',
			token: 'SOL',
			apy: '15.7%',
			totalStaked: '$85M',
			minStake: '1 SOL',
			lockPeriod: 'Flexible',
			icon: '◎',
			color: '#00ffbd'
		},
		{
			id: 4,
			name: 'Polygon Pool',
			token: 'MATIC',
			apy: '18.2%',
			totalStaked: '$62M',
			minStake: '10 MATIC',
			lockPeriod: '7 Days',
			icon: 'Ⓜ',
			color: '#8247e5'
		}
	]

	const toggleMining = () => {
		if (!isConnected) {
			alert('Please connect your wallet first')
			return
		}
		setMiningActive(!miningActive)
	}

	return (
		<div className="mining">
			<div className="mining-header">
				<h1 className="page-title">
					<FaCoins className="title-icon" /> Mining & Staking
				</h1>
				<p className="page-subtitle">Earn passive income by mining or staking your crypto</p>
			</div>

			{/* Tab Selector */}
			<div className="tab-selector">
				<button
					className={`tab-button ${activeTab === 'mining' ? 'active' : ''}`}
					onClick={() => setActiveTab('mining')}
				>
					<FaCoins /> Mining
				</button>
				<button
					className={`tab-button ${activeTab === 'staking' ? 'active' : ''}`}
					onClick={() => setActiveTab('staking')}
				>
					<FaRocket /> Staking
				</button>
			</div>

			{/* Dashboard Stats */}
			<div className="dashboard-stats">
				<div className="stat-card">
					<div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
						<FaWallet />
					</div>
					<div className="stat-content">
						<div className="stat-label">Total Staked</div>
						<div className="stat-value">{stakedAmount} ETH</div>
						<div className="stat-change positive">+2.5% this week</div>
					</div>
				</div>

				<div className="stat-card">
					<div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
						<FaCoins />
					</div>
					<div className="stat-content">
						<div className="stat-label">Total Earnings</div>
						<div className="stat-value">{earnings} ETH</div>
						<div className="stat-change positive">+$127.50</div>
					</div>
				</div>

				<div className="stat-card">
					<div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
						<FaChartLine />
					</div>
					<div className="stat-content">
						<div className="stat-label">Average APY</div>
						<div className="stat-value">13.5%</div>
						<div className="stat-change positive">+1.2%</div>
					</div>
				</div>

				<div className="stat-card">
					<div className="stat-icon" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
						<FaFire />
					</div>
					<div className="stat-content">
						<div className="stat-label">Hash Rate</div>
						<div className="stat-value">{miningActive ? `${hashRate} MH/s` : '0 MH/s'}</div>
						<div className={`stat-change ${miningActive ? 'positive' : ''}`}>
							{miningActive ? 'Active' : 'Inactive'}
						</div>
					</div>
				</div>
			</div>

			{activeTab === 'mining' && (
				<div className="mining-section">
					{/* Mining Control Panel */}
					<div className="mining-control">
						<div className="control-header">
							<h2>
								<FaCoins /> Mining Control Panel
							</h2>
							<div className={`mining-status ${miningActive ? 'active' : 'inactive'}`}>
								{miningActive ? '● Mining Active' : '○ Mining Stopped'}
							</div>
						</div>

						<div className="control-body">
							<div className="mining-display">
								<div className="display-item">
									<div className="display-label">Current Hash Rate</div>
									<div className="display-value">{miningActive ? `${hashRate} MH/s` : '0 MH/s'}</div>
								</div>
								<div className="display-item">
									<div className="display-label">Estimated Daily</div>
									<div className="display-value">0.0024 ETH</div>
								</div>
								<div className="display-item">
									<div className="display-label">Total Mined</div>
									<div className="display-value">{earnings} ETH</div>
								</div>
							</div>

							<button
								className={`mining-toggle ${miningActive ? 'stop' : 'start'}`}
								onClick={toggleMining}
								disabled={!isConnected}
							>
								{!isConnected ? (
									<><FaWallet /> Connect Wallet to Mine</>
								) : miningActive ? (
									<>⏹ Stop Mining</>
								) : (
									<>▶ Start Mining</>
								)}
							</button>

							{miningActive && (
								<div className="mining-animation">
									<div className="mining-bar">
										<div className="mining-progress"></div>
									</div>
									<div className="mining-particles">
										{[...Array(20)].map((_, i) => (
											<div key={i} className="particle" style={{
												left: `${Math.random() * 100}%`,
												animationDelay: `${Math.random() * 2}s`
											}}></div>
										))}
									</div>
								</div>
							)}
						</div>
					</div>

					{/* Mining Pools */}
					<div className="pools-section">
						<h2>
							<FaRocket /> Available Mining Pools
						</h2>
						<div className="pools-grid">
							{miningPools.map(pool => (
								<div key={pool.id} className="pool-card">
									<div className="pool-header">
										<div className="pool-icon" style={{ background: pool.color }}>
											{pool.icon}
										</div>
										<div className="pool-info">
											<h3>{pool.name}</h3>
											<div className="pool-token">{pool.token}</div>
										</div>
									</div>

									<div className="pool-stats">
										<div className="pool-stat">
											<FaChartLine className="pool-stat-icon" />
											<div>
												<div className="pool-stat-label">APY</div>
												<div className="pool-stat-value">{pool.apy}</div>
											</div>
										</div>
										<div className="pool-stat">
											<FaCoins className="pool-stat-icon" />
											<div>
												<div className="pool-stat-label">Total Staked</div>
												<div className="pool-stat-value">{pool.totalStaked}</div>
											</div>
										</div>
										<div className="pool-stat">
											<FaClock className="pool-stat-icon" />
											<div>
												<div className="pool-stat-label">Lock Period</div>
												<div className="pool-stat-value">{pool.lockPeriod}</div>
											</div>
										</div>
									</div>

									<div className="pool-footer">
										<div className="pool-min-stake">Min: {pool.minStake}</div>
										<button
											className="pool-join-button"
											disabled={!isConnected}
										>
											{isConnected ? 'Join Pool' : 'Connect Wallet'}
										</button>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			)}

			{activeTab === 'staking' && (
				<div className="staking-section">
					<div className="staking-info">
						<h2>
							<FaRocket /> Staking Pools
						</h2>
						<p>Lock your tokens to earn rewards. Higher APY for longer lock periods.</p>
					</div>

					<div className="pools-grid">
						{miningPools.map(pool => (
							<div key={pool.id} className="pool-card">
								<div className="pool-header">
									<div className="pool-icon" style={{ background: pool.color }}>
										{pool.icon}
									</div>
									<div className="pool-info">
										<h3>{pool.name}</h3>
										<div className="pool-token">{pool.token}</div>
									</div>
								</div>

								<div className="pool-stats">
									<div className="pool-stat">
										<FaChartLine className="pool-stat-icon" />
										<div>
											<div className="pool-stat-label">APY</div>
											<div className="pool-stat-value">{pool.apy}</div>
										</div>
									</div>
									<div className="pool-stat">
										<FaCoins className="pool-stat-icon" />
										<div>
											<div className="pool-stat-label">Total Staked</div>
											<div className="pool-stat-value">{pool.totalStaked}</div>
										</div>
									</div>
									<div className="pool-stat">
										<FaClock className="pool-stat-icon" />
										<div>
											<div className="pool-stat-label">Lock Period</div>
											<div className="pool-stat-value">{pool.lockPeriod}</div>
										</div>
									</div>
								</div>

								<div className="staking-input">
									<input
										type="number"
										placeholder="Amount to stake"
										className="stake-input"
										disabled={!isConnected}
									/>
								</div>

								<div className="pool-footer">
									<div className="pool-min-stake">Min: {pool.minStake}</div>
									<button
										className="pool-join-button"
										disabled={!isConnected}
									>
										{isConnected ? 'Stake Now' : 'Connect Wallet'}
									</button>
								</div>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	)
}
