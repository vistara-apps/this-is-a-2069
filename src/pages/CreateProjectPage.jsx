import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../App'
import { PlusCircle, Upload, Calendar, DollarSign } from 'lucide-react'

export function CreateProjectPage() {
  const navigate = useNavigate()
  const { createProject } = useApp()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    goalAmount: '',
    fundingDeadline: '',
    category: 'Gaming',
    rewards: ['']
  })

  const categories = [
    'Gaming',
    'Education', 
    'Film',
    'Technology',
    'Art',
    'Music',
    'Documentary',
    'Animation'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleRewardChange = (index, value) => {
    const newRewards = [...formData.rewards]
    newRewards[index] = value
    setFormData(prev => ({ ...prev, rewards: newRewards }))
  }

  const addReward = () => {
    setFormData(prev => ({ ...prev, rewards: [...prev.rewards, ''] }))
  }

  const removeReward = (index) => {
    const newRewards = formData.rewards.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, rewards: newRewards }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const projectData = {
        ...formData,
        goalAmount: parseInt(formData.goalAmount),
        fundingDeadline: new Date(formData.fundingDeadline),
        rewards: formData.rewards.filter(reward => reward.trim() !== '')
      }

      const newProject = createProject(projectData)
      navigate(`/project/${newProject.projectId}`)
    } catch (error) {
      console.error('Failed to create project:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const minDate = new Date()
  minDate.setDate(minDate.getDate() + 1)
  const maxDate = new Date()
  maxDate.setMonth(maxDate.getMonth() + 6)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="heading1 text-text-primary mb-2">Create Your Project</h1>
        <p className="body text-text-secondary">
          Launch your creative project and connect with investors who believe in your vision.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Project Details</h2>
          
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Project Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter a compelling title for your project"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Project Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your project in detail. What will you create? Why is it exciting? How will the funding be used?"
                rows={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                required
              />
              <p className="text-xs text-text-secondary mt-1">
                {formData.description.length}/1000 characters
              </p>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Funding Details */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Funding Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Goal Amount */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-primary mb-2">
                <DollarSign className="w-4 h-4" />
                <span>Funding Goal *</span>
              </label>
              <input
                type="number"
                value={formData.goalAmount}
                onChange={(e) => handleInputChange('goalAmount', e.target.value)}
                placeholder="10000"
                min="100"
                max="1000000"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <p className="text-xs text-text-secondary mt-1">
                Minimum $100, Maximum $1,000,000
              </p>
            </div>

            {/* Deadline */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-text-primary mb-2">
                <Calendar className="w-4 h-4" />
                <span>Funding Deadline *</span>
              </label>
              <input
                type="date"
                value={formData.fundingDeadline}
                onChange={(e) => handleInputChange('fundingDeadline', e.target.value)}
                min={minDate.toISOString().split('T')[0]}
                max={maxDate.toISOString().split('T')[0]}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <p className="text-xs text-text-secondary mt-1">
                Campaign duration: 1 day to 6 months
              </p>
            </div>
          </div>
        </div>

        {/* Investor Rewards */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Investor Rewards</h2>
          <p className="text-text-secondary text-sm mb-4">
            What will investors receive for supporting your project? Add meaningful rewards to encourage investment.
          </p>
          
          <div className="space-y-3">
            {formData.rewards.map((reward, index) => (
              <div key={index} className="flex space-x-2">
                <input
                  type="text"
                  value={reward}
                  onChange={(e) => handleRewardChange(index, e.target.value)}
                  placeholder={`Reward ${index + 1} (e.g., "Early access to content" or "Producer credit")`}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {formData.rewards.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeReward(index)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            
            {formData.rewards.length < 5 && (
              <button
                type="button"
                onClick={addReward}
                className="flex items-center space-x-2 px-3 py-2 text-primary hover:bg-primary/10 rounded-md transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Reward</span>
              </button>
            )}
          </div>
        </div>

        {/* Project Media (Future Feature) */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Project Media</h2>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-4" />
            <h3 className="text-text-primary font-medium mb-2">Upload Project Images or Videos</h3>
            <p className="text-text-secondary text-sm mb-4">
              Add images or videos that showcase your project vision (Coming Soon)
            </p>
            <button
              type="button"
              disabled
              className="px-4 py-2 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed"
            >
              Choose Files
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/marketplace')}
            className="px-6 py-3 border border-gray-300 text-text-secondary rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !formData.title || !formData.description || !formData.goalAmount || !formData.fundingDeadline}
            className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Creating Project...</span>
              </>
            ) : (
              <>
                <PlusCircle className="w-4 h-4" />
                <span>Launch Project</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}