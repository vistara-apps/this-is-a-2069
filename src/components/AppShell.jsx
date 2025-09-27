import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Video, DollarSign, PlusCircle, BarChart3, Home, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function AppShell({ children }) {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Generate Video', href: '/generate', icon: Video },
    { name: 'Marketplace', href: '/marketplace', icon: DollarSign },
    { name: 'Create Project', href: '/create-project', icon: PlusCircle },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  ]

  const isActive = (href) => location.pathname === href

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-white" />
              </div>
              <span className="heading1 text-primary">VideoMint</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`
                      flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150
                      ${isActive(item.href) 
                        ? 'bg-primary text-white' 
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* User Profile & Mobile Menu Button */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">CU</span>
                </div>
                <div className="hidden lg:block">
                  <div className="text-sm font-medium text-text-primary">CreatorUser</div>
                  <div className="text-xs text-text-secondary">Pro Plan</div>
                </div>
              </div>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-gray-100"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`
                        flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150
                        ${isActive(item.href) 
                          ? 'bg-primary text-white' 
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                        }
                      `}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </nav>
              
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center space-x-3 px-3">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">CU</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-text-primary">CreatorUser</div>
                  <div className="text-xs text-text-secondary">Pro Plan</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold text-primary">VideoMint</span>
              </div>
              <p className="text-text-secondary mb-4 max-w-md">
                Generate Videos, Fund Dreams: Your AI Video Studio & Creator Funding Hub
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Features</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>AI Video Generation</li>
                <li>Media Library</li>
                <li>Creator Funding</li>
                <li>Investment Dashboard</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>Help Center</li>
                <li>Community</li>
                <li>Contact Us</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-text-secondary">
            © 2024 VideoMint. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}