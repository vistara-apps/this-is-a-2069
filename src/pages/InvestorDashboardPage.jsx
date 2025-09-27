import React, { useState } from 'react'
import { useApp } from '../App'
import { BarChart3, TrendingUp, DollarSign, Target, Eye, Calendar } from 'lucide-react'
import { ProjectCard } from '../components/ProjectCard'
import { formatDistanceToNow } from 'date-fns'

export function InvestorDashboardPage() {
  const { investments, projects, user } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  // Calculate portfolio stats
  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0)
  const totalProjects = investments.length
  const avgInvestment = totalProjects > 0 ? totalInvested / totalProjects : 0

  // Get invested projects
  const investedProjects = projects.filter(project => 
    investments.some(inv => inv.projectId === project.projectId)
  )

  // Calculate portfolio performance
  const portfolioValue = investedProjects.reduce((sum, project) => {
    const investment = investments.find(inv => inv.projectId === project.projectId)
    if (!investment) return sum
    
    // Simple calculation: if project reached goal, investment value increases
    const progressPercentage = (project.currentAmount / project.goalAmount) * 100
    const multiplier = progressPercentage >= 100 ? 1.2 : progressPercentage >= 75 ? 1.1 : 1.0
    return sum + (investment.amount * multiplier)
  }, 0)

  const portfolioGrowth = totalInvested > 0 ? ((portfolioValue - totalInvested) / totalInvested) * 100 : 0

  const stats = [
    {
      label: 'Total Invested',
      value: `$${totalInvested.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-primary'
    },
    {
      label: 'Portfolio Value',
      value: `$${Math.round(portfolioValue).toLocaleString()}`,
      icon: TrendingUp,
      color: portfolioGrowth >= 0 ? 'text-green-600' : 'text-red-600',
      change: `${portfolioGrowth >= 0 ? '+' : ''}${portfolioGrowth.toFixed(1)}%`
    },
    {
      label: 'Projects Backed',
      value: totalProjects.toString(),
      icon: Target,
      color: 'text-accent'
    },
    {
      label: 'Avg Investment',
      value: `$${Math.round(avgInvestment).toLocaleString()}`,
      icon: BarChart3,
      color: 'text-text-primary'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="heading1 text-text-primary mb-2">Investment Dashboard</h1>
        <p className="body text-text-secondary">
          Track your investment portfolio and discover new opportunities.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-surface rounded-lg shadow-card p-6">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-6 h-6 ${stat.color}`} />
                {stat.change && (
                  <span className={`text-sm font-medium ${stat.color}`}>
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-text-secondary text-sm">
                {stat.label}
              </div>
            </div>
          )
        })}
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
        {[
          { id: 'overview', name: 'Portfolio Overview' },
          { id: 'investments', name: 'My Investments' },
          { id: 'activity', name: 'Recent Activity' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {totalProjects === 0 ? (
              <div className="text-center py-12 bg-surface rounded-lg shadow-card">
                <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No investments yet</h3>
                <p className="text-text-secondary mb-4">
                  Start building your portfolio by investing in promising creator projects.
                </p>
                <a
                  href="/marketplace"
                  className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Explore Projects
                </a>
              </div>
            ) : (
              <>
                {/* Portfolio Performance Chart Placeholder */}
                <div className="bg-surface rounded-lg shadow-card p-6">
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Portfolio Performance</h3>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-text-secondary">Performance chart coming soon</p>
                    </div>
                  </div>
                </div>

                {/* Top Performing Projects */}
                <div className="bg-surface rounded-lg shadow-card p-6">
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Top Performing Investments</h3>
                  <div className="space-y-4">
                    {investedProjects
                      .sort((a, b) => (b.currentAmount / b.goalAmount) - (a.currentAmount / a.goalAmount))
                      .slice(0, 3)
                      .map(project => {
                        const investment = investments.find(inv => inv.projectId === project.projectId)
                        const progress = (project.currentAmount / project.goalAmount) * 100
                        return (
                          <div key={project.projectId} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div className="flex-1">
                              <h4 className="font-medium text-text-primary">{project.title}</h4>
                              <p className="text-text-secondary text-sm">
                                Your investment: ${investment?.amount.toLocaleString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-semibold text-primary">
                                {Math.round(progress)}%
                              </div>
                              <div className="text-text-secondary text-sm">Funded</div>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === 'investments' && (
          <div className="space-y-6">
            {investedProjects.length === 0 ? (
              <div className="text-center py-12 bg-surface rounded-lg shadow-card">
                <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No investments found</h3>
                <p className="text-text-secondary">Your investment history will appear here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {investedProjects.map(project => {
                  const investment = investments.find(inv => inv.projectId === project.projectId)
                  return (
                    <div key={project.projectId} className="relative">
                      <ProjectCard project={project} variant="listing" />
                      <div className="absolute top-4 right-4 bg-primary text-white px-2 py-1 rounded-full text-xs font-medium">
                        Invested: ${investment?.amount.toLocaleString()}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-4">
            {investments.length === 0 ? (
              <div className="text-center py-12 bg-surface rounded-lg shadow-card">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No activity yet</h3>
                <p className="text-text-secondary">Your investment activity will be tracked here.</p>
              </div>
            ) : (
              investments
                .sort((a, b) => new Date(b.investmentDate) - new Date(a.investmentDate))
                .map(investment => {
                  const project = projects.find(p => p.projectId === investment.projectId)
                  return (
                    <div key={investment.investmentId} className="bg-surface rounded-lg shadow-card p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <DollarSign className="w-4 h-4 text-green-600" />
                            <span className="font-medium text-text-primary">Investment Made</span>
                            <span className="text-text-secondary text-sm">
                              {formatDistanceToNow(investment.investmentDate)} ago
                            </span>
                          </div>
                          <h3 className="text-lg font-medium text-text-primary mb-1">
                            {project?.title || 'Project Not Found'}
                          </h3>
                          <p className="text-text-secondary text-sm">
                            Invested ${investment.amount.toLocaleString()} in this project
                          </p>
                        </div>
                        <a
                          href={`/project/${investment.projectId}`}
                          className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  )
                })
            )}
          </div>
        )}
      </div>
    </div>
  )
}