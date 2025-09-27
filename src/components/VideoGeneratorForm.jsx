import React, { useState } from 'react'
import { Video, Wand2, Music, Image, FileText } from 'lucide-react'

export function VideoGeneratorForm({ onGenerate }) {
  const [formData, setFormData] = useState({
    prompt: '',
    templateId: 'modern',
    assetIds: [],
    style: 'professional',
    duration: '30',
    music: 'upbeat',
    aspectRatio: '16:9'
  })

  const [isGenerating, setIsGenerating] = useState(false)

  const templates = [
    { id: 'modern', name: 'Modern Clean', preview: 'Minimalist design with smooth transitions' },
    { id: 'dynamic', name: 'Dynamic Action', preview: 'High-energy with bold animations' },
    { id: 'elegant', name: 'Elegant Corporate', preview: 'Professional look for business content' },
    { id: 'creative', name: 'Creative Artistic', preview: 'Unique style for artistic projects' },
    { id: 'social', name: 'Social Media', preview: 'Optimized for social platforms' }
  ]

  const musicOptions = [
    { id: 'upbeat', name: 'Upbeat & Energetic' },
    { id: 'corporate', name: 'Corporate & Professional' },
    { id: 'ambient', name: 'Ambient & Atmospheric' },
    { id: 'cinematic', name: 'Cinematic & Epic' },
    { id: 'none', name: 'No Music' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.prompt.trim()) return

    setIsGenerating(true)
    
    try {
      await onGenerate(formData)
      // Reset form
      setFormData(prev => ({ ...prev, prompt: '' }))
    } catch (error) {
      console.error('Failed to generate video:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Wand2 className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-semibold text-text-primary">Generate Your Video</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Prompt Input */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-text-primary mb-2">
            <FileText className="w-4 h-4" />
            <span>Video Description</span>
          </label>
          <textarea
            value={formData.prompt}
            onChange={(e) => updateFormData('prompt', e.target.value)}
            placeholder="Describe the video you want to create. Be specific about the content, style, and message you want to convey..."
            className="w-full h-24 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            required
          />
          <p className="text-xs text-text-secondary mt-1">
            {formData.prompt.length}/500 characters
          </p>
        </div>

        {/* Template Selection */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-text-primary mb-3">
            <Video className="w-4 h-4" />
            <span>Template Style</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {templates.map((template) => (
              <label key={template.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="template"
                  value={template.id}
                  checked={formData.templateId === template.id}
                  onChange={(e) => updateFormData('templateId', e.target.value)}
                  className="sr-only"
                />
                <div className={`p-3 border rounded-lg transition-all ${
                  formData.templateId === template.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-300 hover:border-primary/50'
                }`}>
                  <div className="font-medium text-sm text-text-primary">{template.name}</div>
                  <div className="text-xs text-text-secondary mt-1">{template.preview}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Duration
            </label>
            <select
              value={formData.duration}
              onChange={(e) => updateFormData('duration', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="15">15 seconds</option>
              <option value="30">30 seconds</option>
              <option value="60">1 minute</option>
              <option value="120">2 minutes</option>
            </select>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Aspect Ratio
            </label>
            <select
              value={formData.aspectRatio}
              onChange={(e) => updateFormData('aspectRatio', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="16:9">16:9 (Landscape)</option>
              <option value="9:16">9:16 (Portrait)</option>
              <option value="1:1">1:1 (Square)</option>
              <option value="4:5">4:5 (Instagram)</option>
            </select>
          </div>
        </div>

        {/* Music Selection */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-text-primary mb-3">
            <Music className="w-4 h-4" />
            <span>Background Music</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {musicOptions.map((music) => (
              <label key={music.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="music"
                  value={music.id}
                  checked={formData.music === music.id}
                  onChange={(e) => updateFormData('music', e.target.value)}
                  className="sr-only"
                />
                <div className={`p-3 border rounded-lg text-center transition-all ${
                  formData.music === music.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-300 hover:border-primary/50'
                }`}>
                  <div className="text-sm font-medium text-text-primary">{music.name}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={!formData.prompt.trim() || isGenerating}
          className="w-full flex items-center justify-center space-x-2 bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating Video...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span>Generate Video</span>
            </>
          )}
        </button>

        {isGenerating && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-blue-800">
              <div className="w-4 h-4 border-2 border-blue-800 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm font-medium">Processing your request...</span>
            </div>
            <p className="text-blue-700 text-sm mt-2">
              Your video is being generated using AI. This typically takes 2-3 minutes. 
              You can check the progress in the Generation History tab.
            </p>
          </div>
        )}
      </form>
    </div>
  )
}