import React, { useContext, useEffect, useState } from 'react'
import { ConnectorContext } from '../connector/sdk-connection-provider'
import type { ProviderOption } from '@rarible/connector/build/connector'
import type { IWalletAndAddress } from '@rarible/connector-helper'
import { FaWallet, FaEthereum, FaCoins, FaCopy, FaExternalLinkAlt, FaPowerOff } from 'react-icons/fa'
import './Wallet.css'

interface Token {
	symbol: string
	name: string
	balance: string
	value: string
	icon: string
	color: string
}

export function Wallet() {
	const [options, setOptions] = useState<ProviderOption<string, IWalletAndAddress>[]>([])
	const connection = useContext(ConnectorContext)
	const [copiedAddress, setCopiedAddress] = useState(false)

	useEffect(() => {
		connection?.connector?.getOptions().then((o: ProviderOption<string, IWalletAndAddress>[]) => {
			setOptions(o)
		})
	}, [connection])

	const connect = async (option: ProviderOption<string, IWalletAndAddress>) => {
		try {
			await connection.connector?.connect(option)
		} catch (error) {
			console.error('Connection error:', error)
		}
	}

	const disconnect = async () => {
		if (connection?.state.status === 'connected' && connection?.state?.disconnect) {
			await connection?.state?.disconnect()
		}
	}

	const copyAddress = () => {
		if (connection?.state?.status === 'connected' && connection?.state?.connection?.address) {
			navigator.clipboard.writeText(connection.state.connection.address)
			setCopiedAddress(true)
			setTimeout(() => setCopiedAddress(false), 2000)
		}
	}

	const getShortAddress = (address: string) => {
		if (!address) return ''
		return `${address.substring(0, 10)}...${address.substring(address.length - 8)}`
	}

	// Mock token data - in production, this would come from Rarible SDK
	const mockTokens: Token[] = [
		{
			symbol: 'ETH',
			name: 'Ethereum',
			balance: '2.5',
			value: '$4,250.00',
			icon: '⟠',
			color: '#627eea'
		},
		{
			symbol: 'SOL',
			name: 'Solana',
			balance: '15.8',
			value: '$1,580.00',
			icon: '◎',
			color: '#00ffbd'
		},
		{
			symbol: 'MATIC',
			name: 'Polygon',
			balance: '450',
			value: '$540.00',
			icon: 'Ⓜ',
			color: '#8247e5'
		}
	]

	const isConnected = connection?.state?.status === 'connected'
	const walletAddress = isConnected && connection?.state?.status === 'connected' 
		? connection.state.connection?.address 
		: null

	return (
		<div className="wallet-page">
			<div className="wallet-header">
				<h1 className="page-title">
					<FaWallet /> My Wallet
				</h1>
				<p className="page-subtitle">Connect your wallet and manage your digital assets</p>
			</div>

			{!isConnected ? (
				<div className="connect-section">
					<div className="connect-card">
						<div className="connect-icon">
							<FaWallet />
						</div>
						<h2>Connect Your Wallet</h2>
						<p>Choose a wallet provider to connect to the blockchain</p>

						<div className="wallet-options">
							{options.map((option, i) => {
								const walletIcons: { [key: string]: string } = {
									'injected': '🦊',
									'walletlink': '🔗',
									'walletconnect': '🔌',
									'phantom': '👻',
									'solflare': '☀️',
									'fcl': '🌊',
									'torus': '🔷',
								}

								const getWalletIcon = (optionName: string) => {
									const lowerOption = optionName.toLowerCase()
									for (const key in walletIcons) {
										if (lowerOption.includes(key)) {
											return walletIcons[key]
										}
									}
									return '💼'
								}

								return (
									<button
										key={option.option}
										className="wallet-option"
										onClick={() => connect(option)}
										disabled={connection?.state?.status !== 'disconnected'}
									>
										<span className="wallet-icon">{getWalletIcon(option.option)}</span>
										<span className="wallet-name">{option.option}</span>
									</button>
								)
							})}
						</div>

						<div className="connection-status">
							<div className={`status-indicator ${connection?.state?.status}`}></div>
							<span>Status: {connection?.state?.status || 'initializing'}</span>
						</div>
					</div>
				</div>
			) : (
				<div className="connected-section">
					{/* Wallet Info Card */}
					<div className="wallet-info-card">
						<div className="wallet-info-header">
							<div className="wallet-info-title">
								<FaWallet className="wallet-info-icon" />
								<h2>Connected Wallet</h2>
							</div>
							<button className="disconnect-button" onClick={disconnect}>
								<FaPowerOff /> Disconnect
							</button>
						</div>

						<div className="wallet-address-section">
							<div className="address-label">Wallet Address</div>
							<div className="address-container">
								<span className="address-text">
									{walletAddress && getShortAddress(walletAddress)}
								</span>
								<div className="address-actions">
									<button
										className="address-action-button"
										onClick={copyAddress}
										title="Copy address"
									>
										<FaCopy />
										{copiedAddress && <span className="copied-tooltip">Copied!</span>}
									</button>
									<a
										href={`https://etherscan.io/address/${walletAddress}`}
										target="_blank"
										rel="noopener noreferrer"
										className="address-action-button"
										title="View on explorer"
									>
										<FaExternalLinkAlt />
									</a>
								</div>
							</div>
						</div>

						<div className="wallet-balance">
							<div className="balance-label">Total Balance</div>
							<div className="balance-value">$6,370.00</div>
							<div className="balance-change positive">+5.2% ($315.00)</div>
						</div>
					</div>

					{/* Token Holdings */}
					<div className="token-holdings">
						<h2>
							<FaCoins /> Token Holdings
						</h2>

						<div className="tokens-grid">
							{mockTokens.map(token => (
								<div key={token.symbol} className="token-card">
									<div className="token-header">
										<div className="token-icon" style={{ background: token.color }}>
											{token.icon}
										</div>
										<div className="token-info">
											<h3>{token.name}</h3>
											<div className="token-symbol">{token.symbol}</div>
										</div>
									</div>

									<div className="token-balance">
										<div className="token-amount">{token.balance} {token.symbol}</div>
										<div className="token-value">{token.value}</div>
									</div>

									<div className="token-actions">
										<button className="token-action-button send">Send</button>
										<button className="token-action-button receive">Receive</button>
										<button className="token-action-button swap">Swap</button>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Quick Actions */}
					<div className="quick-actions">
						<h2>Quick Actions</h2>
						<div className="actions-grid">
							<button className="action-card">
								<FaCoins className="action-icon" />
								<h3>Buy Crypto</h3>
								<p>Purchase crypto with fiat</p>
							</button>
							<button className="action-card">
								<FaEthereum className="action-icon" />
								<h3>Swap Tokens</h3>
								<p>Exchange between assets</p>
							</button>
							<button className="action-card">
								<FaWallet className="action-icon" />
								<h3>Send</h3>
								<p>Transfer to another wallet</p>
							</button>
							<button className="action-card">
								<FaExternalLinkAlt className="action-icon" />
								<h3>Bridge</h3>
								<p>Move assets cross-chain</p>
							</button>
						</div>
					</div>

					{/* Recent Activity */}
					<div className="recent-activity">
						<h2>Recent Activity</h2>
						<div className="activity-list">
							<div className="activity-item">
								<div className="activity-icon sent">↗</div>
								<div className="activity-details">
									<div className="activity-type">Sent ETH</div>
									<div className="activity-time">2 hours ago</div>
								</div>
								<div className="activity-amount">-0.5 ETH</div>
							</div>
							<div className="activity-item">
								<div className="activity-icon received">↙</div>
								<div className="activity-details">
									<div className="activity-type">Received SOL</div>
									<div className="activity-time">1 day ago</div>
								</div>
								<div className="activity-amount positive">+5 SOL</div>
							</div>
							<div className="activity-item">
								<div className="activity-icon swap">⇄</div>
								<div className="activity-details">
									<div className="activity-type">Swapped MATIC</div>
									<div className="activity-time">3 days ago</div>
								</div>
								<div className="activity-amount">100 MATIC</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
