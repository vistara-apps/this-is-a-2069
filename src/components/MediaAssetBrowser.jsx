import React, { useState } from 'react'
import { Search, Filter, Play, Download, Heart, Eye } from 'lucide-react'

export function MediaAssetBrowser() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('gallery')

  const categories = [
    { id: 'all', name: 'All Assets', count: 1247 },
    { id: 'videos', name: 'Videos', count: 523 },
    { id: 'images', name: 'Images', count: 456 },
    { id: 'music', name: 'Music', count: 189 },
    { id: 'sfx', name: 'Sound Effects', count: 79 }
  ]

  const mockAssets = [
    {
      id: '1',
      type: 'video',
      title: 'Modern City Skyline',
      duration: '0:15',
      tags: ['urban', 'modern', 'architecture'],
      thumbnail: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400',
      downloads: 1245,
      likes: 89
    },
    {
      id: '2',
      type: 'video',
      title: 'Nature Forest Walk',
      duration: '0:30',
      tags: ['nature', 'forest', 'peaceful'],
      thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
      downloads: 892,
      likes: 156
    },
    {
      id: '3',
      type: 'image',
      title: 'Abstract Gradient',
      tags: ['abstract', 'colorful', 'gradient'],
      thumbnail: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400',
      downloads: 2341,
      likes: 203
    },
    {
      id: '4',
      type: 'video',
      title: 'Ocean Waves',
      duration: '0:45',
      tags: ['ocean', 'waves', 'relaxing'],
      thumbnail: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400',
      downloads: 567,
      likes: 78
    },
    {
      id: '5',
      type: 'image',
      title: 'Tech Background',
      tags: ['technology', 'digital', 'blue'],
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      downloads: 1876,
      likes: 134
    },
    {
      id: '6',
      type: 'music',
      title: 'Upbeat Corporate',
      duration: '2:30',
      tags: ['corporate', 'upbeat', 'motivation'],
      downloads: 345,
      likes: 67
    },
    {
      id: '7',
      type: 'video',
      title: 'Particle Animation',
      duration: '0:20',
      tags: ['particles', 'animation', 'modern'],
      thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
      downloads: 723,
      likes: 91
    },
    {
      id: '8',
      type: 'image',
      title: 'Minimalist Workspace',
      tags: ['minimal', 'workspace', 'clean'],
      thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',
      downloads: 1432,
      likes: 189
    }
  ]

  const filteredAssets = mockAssets.filter(asset => {
    const matchesCategory = activeCategory === 'all' || asset.type === activeCategory.slice(0, -1)
    const matchesSearch = asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const AssetCard = ({ asset }) => (
    <div className="group bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-all duration-300">
      {asset.type === 'music' || asset.type === 'sfx' ? (
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <Play className="w-8 h-8 text-primary" />
        </div>
      ) : (
        <div className="aspect-video bg-gray-200 relative overflow-hidden">
          <img 
            src={asset.thumbnail} 
            alt={asset.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {asset.type === 'video' && (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className="w-8 h-8 text-white" />
            </div>
          )}
          {asset.duration && (
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {asset.duration}
            </div>
          )}
        </div>
      )}
      
      <div className="p-4">
        <h3 className="font-medium text-text-primary mb-2 group-hover:text-primary transition-colors">
          {asset.title}
        </h3>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {asset.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-text-secondary rounded">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1">
              <Download className="w-3 h-3" />
              <span>{asset.downloads}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Heart className="w-3 h-3" />
              <span>{asset.likes}</span>
            </span>
          </div>
          
          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1 text-text-secondary hover:text-primary rounded">
              <Eye className="w-3 h-3" />
            </button>
            <button className="p-1 text-text-secondary hover:text-primary rounded">
              <Download className="w-3 h-3" />
            </button>
            <button className="p-1 text-text-secondary hover:text-red-500 rounded">
              <Heart className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Royalty-Free Media Library</h2>
          <p className="text-text-secondary text-sm mt-1">
            High-quality assets for your video projects
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode(viewMode === 'gallery' ? 'list' : 'gallery')}
            className="p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search assets by title or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            {category.name} ({category.count})
          </button>
        ))}
      </div>

      {/* Results */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <p className="text-text-secondary text-sm">
            Showing {filteredAssets.length} assets
          </p>
        </div>

        {filteredAssets.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No assets found</h3>
            <p className="text-text-secondary">Try adjusting your search terms or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAssets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}

        {/* Load More */}
        {filteredAssets.length > 0 && (
          <div className="text-center mt-8">
            <button className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors">
              Load More Assets
            </button>
          </div>
        )}
      </div>
    </div>
  )
}