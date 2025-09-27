import React, { useState } from 'react'
import { useApp } from '../App'
import { ProjectCard } from '../components/ProjectCard'
import { Search, Filter, TrendingUp, Clock, Target } from 'lucide-react'

export function FundingMarketplacePage() {
  const { projects } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('trending')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'Gaming', name: 'Gaming' },
    { id: 'Education', name: 'Education' },
    { id: 'Film', name: 'Film' },
    { id: 'Technology', name: 'Technology' },
    { id: 'Art', name: 'Art & Design' }
  ]

  const sortOptions = [
    { id: 'trending', name: 'Trending', icon: TrendingUp },
    { id: 'newest', name: 'Newest', icon: Clock },
    { id: 'funding', name: 'Most Funded', icon: Target }
  ]

  const filteredProjects = projects
    .filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = categoryFilter === 'all' || project.category === categoryFilter
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.creationDate) - new Date(a.creationDate)
        case 'funding':
          return (b.currentAmount / b.goalAmount) - (a.currentAmount / a.goalAmount)
        default: // trending
          return b.currentAmount - a.currentAmount
      }
    })

  const totalProjects = projects.length
  const totalFunding = projects.reduce((sum, p) => sum + p.currentAmount, 0)
  const avgFunding = totalProjects > 0 ? totalFunding / totalProjects : 0

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="heading1 text-text-primary mb-2">Creator Funding Marketplace</h1>
        <p className="body text-text-secondary">
          Discover and invest in promising creator projects. Support the next generation of content creators.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="text-2xl font-bold text-primary mb-1">{totalProjects}</div>
          <div className="text-text-secondary text-sm">Active Projects</div>
        </div>
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="text-2xl font-bold text-primary mb-1">
            ${totalFunding.toLocaleString()}
          </div>
          <div className="text-text-secondary text-sm">Total Funding Raised</div>
        </div>
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="text-2xl font-bold text-primary mb-1">
            ${Math.round(avgFunding).toLocaleString()}
          </div>
          <div className="text-text-secondary text-sm">Average Project Funding</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Search */}
          <div className="lg:col-span-1">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="lg:col-span-1">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-1">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.id} value={option.id}>
                  Sort by {option.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-6">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12 bg-surface rounded-lg shadow-card">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No projects found</h3>
            <p className="text-text-secondary mb-4">
              Try adjusting your search terms or filters.
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setCategoryFilter('all')
              }}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.projectId} project={project} variant="listing" />
            ))}
          </div>
        )}
      </div>

      {/* Load More */}
      {filteredProjects.length > 0 && (
        <div className="text-center mt-8">
          <button className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors">
            Load More Projects
          </button>
        </div>
      )}
    </div>
  )
}