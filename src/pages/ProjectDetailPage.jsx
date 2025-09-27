import React, { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { useApp } from '../App'
import { ProjectCard } from '../components/ProjectCard'
import { InvestmentForm } from '../components/InvestmentForm'
import { ArrowLeft, Share2, Heart, Flag } from 'lucide-react'

export function ProjectDetailPage() {
  const { id } = useParams()
  const { projects, investments } = useApp()
  const [showInvestmentForm, setShowInvestmentForm] = useState(false)

  const project = projects.find(p => p.projectId === id)

  if (!project) {
    return <Navigate to="/marketplace" replace />
  }

  const userInvestment = investments.find(inv => inv.projectId === id)
  const daysLeft = Math.ceil((project.fundingDeadline - new Date()) / (1000 * 60 * 60 * 24))
  const isActive = daysLeft > 0

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => window.history.back()}
          className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-gray-100 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="p-2 text-text-secondary hover:text-red-500 rounded-lg hover:bg-gray-100 transition-colors">
            <Heart className="w-4 h-4" />
          </button>
          <button className="p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-gray-100 transition-colors">
            <Flag className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <ProjectCard project={project} variant="detail" />

          {/* Updates Section */}
          <div className="bg-surface rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Project Updates</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-4">
                <div className="text-sm text-text-secondary mb-1">2 days ago</div>
                <h4 className="font-medium text-text-primary mb-2">First milestone reached!</h4>
                <p className="text-text-secondary text-sm">
                  Thank you to everyone who has supported us so far. We've reached 50% of our goal and are making great progress on the project.
                </p>
              </div>
              <div className="border-l-4 border-gray-300 pl-4">
                <div className="text-sm text-text-secondary mb-1">1 week ago</div>
                <h4 className="font-medium text-text-primary mb-2">Project launched</h4>
                <p className="text-text-secondary text-sm">
                  We're excited to launch this project and can't wait to bring our vision to life with your support.
                </p>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-surface rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Community Comments</h3>
            <div className="space-y-4">
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-white">JD</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-text-primary">John Doe</span>
                    <span className="text-text-secondary text-sm">Investor</span>
                    <span className="text-text-secondary text-sm">3 days ago</span>
                  </div>
                  <p className="text-text-secondary text-sm">
                    Really excited about this project! The team has a great track record and the vision is clear.
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-white">SM</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-text-primary">Sarah Miller</span>
                    <span className="text-text-secondary text-sm">Investor</span>
                    <span className="text-text-secondary text-sm">5 days ago</span>
                  </div>
                  <p className="text-text-secondary text-sm">
                    Just invested! Looking forward to seeing this come to life. Keep up the great work!
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200">
              <textarea
                placeholder="Add a comment..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Investment Actions */}
          <div className="bg-surface rounded-lg shadow-card p-6 sticky top-8">
            {userInvestment ? (
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-green-600 fill-current" />
                </div>
                <h3 className="font-semibold text-text-primary mb-2">You're Supporting This Project!</h3>
                <p className="text-text-secondary text-sm mb-4">
                  Your investment: ${userInvestment.amount.toLocaleString()}
                </p>
                <button
                  onClick={() => setShowInvestmentForm(true)}
                  className="w-full py-2 bg-primary/10 text-primary font-medium rounded-lg hover:bg-primary/20 transition-colors"
                >
                  Invest More
                </button>
              </div>
            ) : isActive ? (
              <div>
                <h3 className="font-semibold text-text-primary mb-4">Support This Project</h3>
                <button
                  onClick={() => setShowInvestmentForm(true)}
                  className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors mb-3"
                >
                  Invest Now
                </button>
                <p className="text-text-secondary text-xs text-center">
                  Secure payments • Transparent terms • Support creators
                </p>
              </div>
            ) : (
              <div className="text-center">
                <h3 className="font-semibold text-text-primary mb-2">Campaign Ended</h3>
                <p className="text-text-secondary text-sm">
                  This funding campaign has concluded.
                </p>
              </div>
            )}
          </div>

          {/* Creator Info */}
          <div className="bg-surface rounded-lg shadow-card p-6">
            <h3 className="font-semibold text-text-primary mb-4">About the Creator</h3>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                <span className="text-lg font-medium text-white">
                  {project.creator.charAt(0)}
                </span>
              </div>
              <div>
                <div className="font-medium text-text-primary">{project.creator}</div>
                <div className="text-text-secondary text-sm">{project.category} Creator</div>
              </div>
            </div>
            <p className="text-text-secondary text-sm mb-4">
              Experienced creator with a passion for delivering high-quality content. 
              Track record of successful projects and community engagement.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Projects Created:</span>
                <span className="text-text-primary font-medium">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Raised:</span>
                <span className="text-text-primary font-medium">$45,600</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Success Rate:</span>
                <span className="text-green-600 font-medium">100%</span>
              </div>
            </div>
          </div>

          {/* Project Stats */}
          <div className="bg-surface rounded-lg shadow-card p-6">
            <h3 className="font-semibold text-text-primary mb-4">Project Stats</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Backers:</span>
                <span className="text-text-primary font-medium">127</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Avg Investment:</span>
                <span className="text-text-primary font-medium">$218</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Created:</span>
                <span className="text-text-primary font-medium">
                  {project.creationDate.toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Category:</span>
                <span className="text-text-primary font-medium">{project.category}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Investment Form Modal */}
      {showInvestmentForm && (
        <InvestmentForm
          project={project}
          onClose={() => setShowInvestmentForm(false)}
        />
      )}
    </div>
  )
}