import React, { useState } from 'react'
import { VideoGeneratorForm } from '../components/VideoGeneratorForm'
import { MediaAssetBrowser } from '../components/MediaAssetBrowser'
import { useApp } from '../App'
import { Video, Clock, CheckCircle, Download } from 'lucide-react'

export function VideoGeneratorPage() {
  const { videoJobs, generateVideo } = useApp()
  const [activeTab, setActiveTab] = useState('create')

  const handleGenerateVideo = (formData) => {
    generateVideo(formData)
    setActiveTab('history')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'processing': return 'text-yellow-600'
      case 'failed': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return CheckCircle
      case 'processing': return Clock
      default: return Video
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="heading1 text-text-primary mb-2">AI Video Generator</h1>
        <p className="body text-text-secondary">
          Create professional videos with AI-powered tools and our extensive media library.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('create')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'create'
              ? 'bg-white text-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Create Video
        </button>
        <button
          onClick={() => setActiveTab('library')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'library'
              ? 'bg-white text-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Media Library
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'history'
              ? 'bg-white text-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Generation History ({videoJobs.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'create' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <VideoGeneratorForm onGenerate={handleGenerateVideo} />
            </div>
            <div>
              <div className="bg-surface rounded-lg shadow-card p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Tips</h3>
                <ul className="space-y-3 text-sm text-text-secondary">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Be specific in your prompts for better results
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Choose templates that match your content style
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Select appropriate music to enhance your message
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    Pro tip: Include emotional keywords for better engagement
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'library' && (
          <MediaAssetBrowser />
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            {videoJobs.length === 0 ? (
              <div className="text-center py-12">
                <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No videos generated yet</h3>
                <p className="text-text-secondary mb-4">Create your first AI-generated video to see it here.</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Start Creating
                </button>
              </div>
            ) : (
              videoJobs.map((job) => {
                const StatusIcon = getStatusIcon(job.status)
                return (
                  <div key={job.jobId} className="bg-surface rounded-lg shadow-card p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <StatusIcon className={`w-5 h-5 ${getStatusColor(job.status)}`} />
                          <h3 className="text-lg font-medium text-text-primary">
                            {job.prompt.substring(0, 50)}...
                          </h3>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            job.status === 'completed' ? 'bg-green-100 text-green-800' :
                            job.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {job.status}
                          </span>
                        </div>
                        <p className="text-text-secondary text-sm mb-2">
                          Template: {job.templateId} | Created: {job.createdAt.toLocaleDateString()}
                        </p>
                        <p className="text-text-secondary text-sm">
                          Full prompt: {job.prompt}
                        </p>
                      </div>
                      
                      {job.status === 'completed' && (
                        <div className="flex space-x-2 ml-4">
                          <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                    
                    {job.status === 'processing' && (
                      <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
                        </div>
                        <p className="text-sm text-text-secondary mt-2">Generating video... This usually takes 2-3 minutes.</p>
                      </div>
                    )}
                    
                    {job.status === 'completed' && job.videoUrl && (
                      <div className="mt-4 bg-gray-100 rounded-lg p-4 text-center">
                        <Video className="w-8 h-8 text-primary mx-auto mb-2" />
                        <p className="text-sm text-text-secondary">Video ready for download</p>
                        <p className="text-xs text-text-secondary mt-1">File: {job.videoUrl}</p>
                      </div>
                    )}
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