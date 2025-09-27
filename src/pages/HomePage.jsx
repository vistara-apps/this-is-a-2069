import React from 'react'
import { Link } from 'react-router-dom'
import { Video, DollarSign, Zap, Users, ArrowRight, Play, Star } from 'lucide-react'

export function HomePage() {
  const features = [
    {
      icon: Video,
      title: 'AI Video Generation',
      description: 'Create professional videos with AI-powered tools and customizable templates.',
      href: '/generate'
    },
    {
      icon: DollarSign,
      title: 'Creator Funding',
      description: 'Connect with investors and fund your creative projects through our marketplace.',
      href: '/marketplace'
    },
    {
      icon: Zap,
      title: 'Royalty-Free Library',
      description: 'Access thousands of high-quality assets for your video projects.',
      href: '/generate'
    },
    {
      icon: Users,
      title: 'Community-Driven',
      description: 'Join a thriving community of creators and supporters building the future.',
      href: '/marketplace'
    }
  ]

  const stats = [
    { label: 'Videos Generated', value: '12,543' },
    { label: 'Projects Funded', value: '1,247' },
    { label: 'Total Funding', value: '$2.4M' },
    { label: 'Active Creators', value: '5,832' }
  ]

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="display text-text-primary mb-6">
                Generate Videos,
                <span className="text-primary block">Fund Dreams</span>
              </h1>
              <p className="body text-text-secondary mb-8 max-w-lg">
                Your AI Video Studio & Creator Funding Hub. Create professional videos with AI, 
                access royalty-free media, and connect with investors to fund your creative projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/generate"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors group"
                >
                  Start Creating
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/marketplace"
                  className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-colors"
                >
                  Explore Projects
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-surface rounded-lg shadow-card p-6 max-w-md mx-auto animate-slide-up">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded flex items-center justify-center">
                    <Play className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex space-x-2">
                    <div className="h-3 bg-gray-200 rounded flex-1"></div>
                    <div className="h-3 bg-primary rounded w-16"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading1 text-text-primary mb-4">
              Everything You Need to Create & Fund
            </h2>
            <p className="body text-text-secondary max-w-2xl mx-auto">
              Powerful tools for creators and investors, all in one platform designed to bring creative visions to life.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link
                  key={index}
                  to={feature.href}
                  className="group p-6 bg-surface rounded-lg shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{feature.title}</h3>
                  <p className="text-text-secondary text-sm">{feature.description}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading1 text-text-primary mb-4">What Creators Say</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Content Creator",
                content: "VideoMint transformed my workflow. I can generate professional videos in minutes and the funding platform helped me raise $15K for my documentary project.",
                rating: 5
              },
              {
                name: "Marcus Johnson",
                role: "Investor",
                content: "I've funded 12 creator projects through VideoMint. The platform makes it easy to discover promising creators and track my investments.",
                rating: 5
              },
              {
                name: "Elena Rodriguez",
                role: "YouTuber",
                content: "The AI video generation is incredible. What used to take hours now takes minutes, and the quality is consistently high.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-card">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-text-secondary mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-text-primary">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Creative Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of creators and investors building the future of content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/generate"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Start Creating Videos
            </Link>
            <Link 
              to="/create-project"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Launch Your Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}