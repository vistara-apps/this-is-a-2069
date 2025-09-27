import React, { useState, createContext, useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { VideoGeneratorPage } from './pages/VideoGeneratorPage'
import { FundingMarketplacePage } from './pages/FundingMarketplacePage'
import { CreateProjectPage } from './pages/CreateProjectPage'
import { InvestorDashboardPage } from './pages/InvestorDashboardPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'

// Global App Context for user state and data management
const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

// Mock data for demonstration
const mockProjects = [
  {
    projectId: '1',
    userId: '2',
    title: 'Epic Gaming Channel Expansion',
    description: 'Looking to upgrade my setup and create premium gaming content. Will produce 3 videos per week featuring the latest games and tutorials.',
    goalAmount: 5000,
    currentAmount: 2750,
    status: 'active',
    creationDate: new Date('2024-01-15'),
    fundingDeadline: new Date('2024-03-15'),
    creator: 'GamerPro',
    category: 'Gaming',
    rewards: ['Exclusive behind-the-scenes content', 'Early access to videos', 'Creator Discord access']
  },
  {
    projectId: '2',
    userId: '3',
    title: 'Educational Science Series',
    description: 'Creating a comprehensive series explaining complex physics concepts through engaging animations and experiments.',
    goalAmount: 8000,
    currentAmount: 1200,
    status: 'active',
    creationDate: new Date('2024-01-20'),
    fundingDeadline: new Date('2024-04-20'),
    creator: 'ScienceExplainer',
    category: 'Education',
    rewards: ['Digital textbook companion', 'Live Q&A sessions', 'Lab equipment naming rights']
  },
  {
    projectId: '3',
    userId: '4',
    title: 'Indie Film Documentary',
    description: 'Documenting the journey of local artists and their creative process. This will be a 3-part series showcasing different art forms.',
    goalAmount: 12000,
    currentAmount: 8900,
    status: 'active',
    creationDate: new Date('2024-01-10'),
    fundingDeadline: new Date('2024-02-28'),
    creator: 'FilmMaker Studios',
    category: 'Film',
    rewards: ['Producer credit', 'Signed poster', 'Private screening invitation']
  }
]

const mockUser = {
  userId: '1',
  username: 'CreatorUser',
  email: 'user@example.com',
  subscriptionTier: 'pro',
  creationDate: new Date('2024-01-01')
}

function App() {
  const [user, setUser] = useState(mockUser)
  const [projects, setProjects] = useState(mockProjects)
  const [investments, setInvestments] = useState([])
  const [videoJobs, setVideoJobs] = useState([])

  // Create new project
  const createProject = (projectData) => {
    const newProject = {
      ...projectData,
      projectId: Date.now().toString(),
      userId: user.userId,
      currentAmount: 0,
      status: 'active',
      creationDate: new Date(),
      creator: user.username
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }

  // Make investment
  const makeInvestment = (projectId, amount) => {
    const investment = {
      investmentId: Date.now().toString(),
      projectId,
      investorId: user.userId,
      amount,
      investmentDate: new Date(),
      terms: 'Standard investment terms'
    }
    
    setInvestments(prev => [...prev, investment])
    
    // Update project funding
    setProjects(prev => prev.map(project => 
      project.projectId === projectId 
        ? { ...project, currentAmount: project.currentAmount + amount }
        : project
    ))
    
    return investment
  }

  // Generate video
  const generateVideo = (jobData) => {
    const videoJob = {
      jobId: Date.now().toString(),
      userId: user.userId,
      ...jobData,
      status: 'processing',
      createdAt: new Date(),
      completedAt: null,
      videoUrl: null
    }
    
    setVideoJobs(prev => [...prev, videoJob])
    
    // Simulate video generation process
    setTimeout(() => {
      setVideoJobs(prev => prev.map(job => 
        job.jobId === videoJob.jobId 
          ? { 
              ...job, 
              status: 'completed', 
              completedAt: new Date(),
              videoUrl: `/generated-videos/${videoJob.jobId}.mp4`
            }
          : job
      ))
    }, 3000)
    
    return videoJob
  }

  const contextValue = {
    user,
    setUser,
    projects,
    investments,
    videoJobs,
    createProject,
    makeInvestment,
    generateVideo
  }

  return (
    <AppContext.Provider value={contextValue}>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/generate" element={<VideoGeneratorPage />} />
          <Route path="/marketplace" element={<FundingMarketplacePage />} />
          <Route path="/create-project" element={<CreateProjectPage />} />
          <Route path="/dashboard" element={<InvestorDashboardPage />} />
          <Route path="/project/:id" element={<ProjectDetailPage />} />
        </Routes>
      </AppShell>
    </AppContext.Provider>
  )
}

export default App