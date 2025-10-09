import React, { useState, useContext } from 'react'
import { FaSearch, FaFilter, FaEthereum, FaHeart, FaShoppingCart } from 'react-icons/fa'
import { ConnectorContext } from '../connector/sdk-connection-provider'
import './Marketplace.css'

interface NFT {
	id: number
	name: string
	collection: string
	price: string
	image: string
	creator: string
	likes: number
}

export function Marketplace() {
	const connection = useContext(ConnectorContext)
	const [searchTerm, setSearchTerm] = useState('')
	const [selectedCategory, setSelectedCategory] = useState('all')
	const [likedNFTs, setLikedNFTs] = useState<Set<number>>(new Set())

	// Mock NFT data - in production, this would come from Rarible SDK
	const mockNFTs: NFT[] = [
		{
			id: 1,
			name: 'Cosmic Dreams #123',
			collection: 'Cosmic Collection',
			price: '2.5',
			image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=400&fit=crop',
			creator: '0x1234...5678',
			likes: 145
		},
		{
			id: 2,
			name: 'Neon City #456',
			collection: 'Cyber Punk',
			price: '1.8',
			image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop',
			creator: '0x8765...4321',
			likes: 298
		},
		{
			id: 3,
			name: 'Abstract Waves #789',
			collection: 'Digital Art',
			price: '3.2',
			image: 'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=400&h=400&fit=crop',
			creator: '0xabcd...efgh',
			likes: 421
		},
		{
			id: 4,
			name: 'Pixel Warriors #012',
			collection: 'Gaming NFTs',
			price: '4.5',
			image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop',
			creator: '0xijkl...mnop',
			likes: 567
		},
		{
			id: 5,
			name: 'Crystal Formations #345',
			collection: 'Nature Series',
			price: '2.1',
			image: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop',
			creator: '0xqrst...uvwx',
			likes: 234
		},
		{
			id: 6,
			name: 'Future Metropolis #678',
			collection: 'Sci-Fi World',
			price: '5.0',
			image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop',
			creator: '0xyzab...cdef',
			likes: 789
		}
	]

	const categories = ['all', 'art', 'gaming', 'collectibles', 'photography', 'music']

	const toggleLike = (nftId: number) => {
		const newLiked = new Set(likedNFTs)
		if (newLiked.has(nftId)) {
			newLiked.delete(nftId)
		} else {
			newLiked.add(nftId)
		}
		setLikedNFTs(newLiked)
	}

	const filteredNFTs = mockNFTs.filter(nft =>
		nft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
		nft.collection.toLowerCase().includes(searchTerm.toLowerCase())
	)

	const isConnected = connection?.state?.status === 'connected'

	return (
		<div className="marketplace">
			<div className="marketplace-header">
				<h1 className="page-title">NFT Marketplace</h1>
				<p className="page-subtitle">Discover, collect, and sell extraordinary NFTs</p>
			</div>

			{/* Search and Filter Bar */}
			<div className="marketplace-controls">
				<div className="search-bar">
					<FaSearch className="search-icon" />
					<input
						type="text"
						placeholder="Search NFTs, collections, or creators..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="search-input"
					/>
				</div>

				<div className="filter-bar">
					<FaFilter className="filter-icon" />
					<select 
						value={selectedCategory}
						onChange={(e) => setSelectedCategory(e.target.value)}
						className="filter-select"
					>
						{categories.map(cat => (
							<option key={cat} value={cat}>
								{cat.charAt(0).toUpperCase() + cat.slice(1)}
							</option>
						))}
					</select>
				</div>
			</div>

			{/* Category Pills */}
			<div className="category-pills">
				{categories.map(cat => (
					<button
						key={cat}
						className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
						onClick={() => setSelectedCategory(cat)}
					>
						{cat.charAt(0).toUpperCase() + cat.slice(1)}
					</button>
				))}
			</div>

			{/* NFT Grid */}
			<div className="nft-grid">
				{filteredNFTs.map(nft => (
					<div key={nft.id} className="nft-card">
						<div className="nft-image-container">
							<img src={nft.image} alt={nft.name} className="nft-image" />
							<button
								className={`like-button ${likedNFTs.has(nft.id) ? 'liked' : ''}`}
								onClick={() => toggleLike(nft.id)}
							>
								<FaHeart />
							</button>
						</div>
						<div className="nft-info">
							<div className="nft-collection">{nft.collection}</div>
							<h3 className="nft-name">{nft.name}</h3>
							<div className="nft-creator">by {nft.creator}</div>
							<div className="nft-footer">
								<div className="nft-price">
									<FaEthereum className="eth-icon" />
									<span className="price-value">{nft.price} ETH</span>
								</div>
								<div className="nft-likes">
									<FaHeart className="likes-icon" />
									<span>{nft.likes}</span>
								</div>
							</div>
							<button 
								className="buy-button"
								disabled={!isConnected}
								onClick={() => alert(`Buying ${nft.name}... (Integration with Rarible SDK would go here)`)}
							>
								<FaShoppingCart /> {isConnected ? 'Buy Now' : 'Connect Wallet'}
							</button>
						</div>
					</div>
				))}
			</div>

			{filteredNFTs.length === 0 && (
				<div className="no-results">
					<p>No NFTs found matching your search.</p>
				</div>
			)}

			{/* Stats Bar */}
			<div className="marketplace-stats">
				<div className="stat-item">
					<div className="stat-label">Total NFTs</div>
					<div className="stat-value">1,234,567</div>
				</div>
				<div className="stat-item">
					<div className="stat-label">Total Volume</div>
					<div className="stat-value">$2.5B</div>
				</div>
				<div className="stat-item">
					<div className="stat-label">Floor Price</div>
					<div className="stat-value">0.5 ETH</div>
				</div>
				<div className="stat-item">
					<div className="stat-label">Active Traders</div>
					<div className="stat-value">500K+</div>
				</div>
			</div>
		</div>
	)
}
