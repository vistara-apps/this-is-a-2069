import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Target, Users, TrendingUp } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export function ProjectCard({ project, variant = 'listing' }) {
  const progressPercentage = (project.currentAmount / project.goalAmount) * 100
  const daysLeft = Math.ceil((project.fundingDeadline - new Date()) / (1000 * 60 * 60 * 24))
  
  const getStatusColor = () => {
    if (daysLeft < 7) return 'text-red-600'
    if (daysLeft < 30) return 'text-yellow-600'
    return 'text-green-600'
  }

  const getProgressColor = () => {
    if (progressPercentage >= 100) return 'bg-green-500'
    if (progressPercentage >= 75) return 'bg-primary'
    if (progressPercentage >= 50) return 'bg-accent'
    return 'bg-gray-400'
  }

  if (variant === 'detail') {
    return (
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">{project.title}</h1>
            <div className="flex items-center space-x-4 text-text-secondary text-sm">
              <span>by {project.creator}</span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Created {formatDistanceToNow(project.creationDate)} ago</span>
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                project.category === 'Gaming' ? 'bg-purple-100 text-purple-800' :
                project.category === 'Education' ? 'bg-blue-100 text-blue-800' :
                project.category === 'Film' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {project.category}
              </span>
            </div>
          </div>
        </div>

        <p className="text-text-secondary mb-6 leading-relaxed">{project.description}</p>

        {/* Funding Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-text-secondary text-sm">Funding Progress</span>
            <span className="text-text-secondary text-sm">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
            <div 
              className={`h-3 rounded-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xl font-bold text-primary">
                ${project.currentAmount.toLocaleString()}
              </div>
              <div className="text-text-secondary text-sm">Raised</div>
            </div>
            <div>
              <div className="text-xl font-bold text-text-primary">
                ${project.goalAmount.toLocaleString()}
              </div>
              <div className="text-text-secondary text-sm">Goal</div>
            </div>
            <div>
              <div className={`text-xl font-bold ${getStatusColor()}`}>
                {daysLeft > 0 ? `${daysLeft} days` : 'Ended'}
              </div>
              <div className="text-text-secondary text-sm">Left</div>
            </div>
          </div>
        </div>

        {/* Rewards */}
        {project.rewards && project.rewards.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-3">Investor Rewards</h3>
            <ul className="space-y-2">
              {project.rewards.map((reward, index) => (
                <li key={index} className="flex items-center space-x-2 text-text-secondary">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>{reward}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  return (
    <Link 
      to={`/project/${project.projectId}`}
      className="block bg-surface rounded-lg shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-colors mb-1">
              {project.title}
            </h3>
            <div className="flex items-center space-x-3 text-text-secondary text-sm">
              <span>by {project.creator}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                project.category === 'Gaming' ? 'bg-purple-100 text-purple-800' :
                project.category === 'Education' ? 'bg-blue-100 text-blue-800' :
                project.category === 'Film' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {project.category}
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`text-sm font-medium ${getStatusColor()}`}>
              {daysLeft > 0 ? `${daysLeft} days left` : 'Ended'}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-text-secondary text-xs">Progress</span>
            <span className="text-text-secondary text-xs">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-lg font-bold text-primary">
              ${project.currentAmount.toLocaleString()}
            </div>
            <div className="text-text-secondary text-xs">
              of ${project.goalAmount.toLocaleString()} goal
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end space-x-1 text-text-secondary text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>Trending</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}