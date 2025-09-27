import React, { useState } from 'react'
import { useApp } from '../App'
import { X, CreditCard, DollarSign, Shield, Lock } from 'lucide-react'

export function InvestmentForm({ project, onClose }) {
  const { makeInvestment } = useApp()
  const [investmentAmount, setInvestmentAmount] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState('amount') // amount, payment, confirmation

  const predefinedAmounts = [50, 100, 250, 500, 1000]

  const handleInvest = async () => {
    if (!investmentAmount || investmentAmount < 25) return

    setIsProcessing(true)
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      await makeInvestment(project.projectId, parseInt(investmentAmount))
      setStep('confirmation')
    } catch (error) {
      console.error('Investment failed:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const progressPercentage = (project.currentAmount / project.goalAmount) * 100
  const estimatedReturn = parseInt(investmentAmount) * 1.15 // 15% estimated return

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-text-primary">
            {step === 'confirmation' ? 'Investment Successful!' : 'Invest in Project'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-text-secondary hover:text-text-primary rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {step === 'amount' && (
            <div className="space-y-6">
              {/* Project Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-2">{project.title}</h3>
                <div className="text-sm text-text-secondary mb-3">
                  by {project.creator}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">
                    ${project.currentAmount.toLocaleString()} raised
                  </span>
                  <span className="text-text-secondary">
                    {Math.round(progressPercentage)}% of ${project.goalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Investment Amount */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-3">
                  Investment Amount
                </label>
                
                {/* Quick amounts */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {predefinedAmounts.map(amount => (
                    <button
                      key={amount}
                      onClick={() => setInvestmentAmount(amount.toString())}
                      className={`p-2 border rounded-lg text-sm font-medium transition-colors ${
                        investmentAmount === amount.toString()
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-gray-300 text-text-secondary hover:border-primary/50'
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>

                {/* Custom amount */}
                <div className="relative">
                  <DollarSign className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                  <input
                    type="number"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(e.target.value)}
                    placeholder="Enter custom amount"
                    min="25"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <p className="text-xs text-text-secondary mt-2">
                  Minimum investment: $25
                </p>
              </div>

              {/* Investment Summary */}
              {investmentAmount && parseInt(investmentAmount) >= 25 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Investment Summary</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-blue-700">Investment Amount:</span>
                      <span className="text-blue-900 font-medium">${parseInt(investmentAmount).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">Platform Fee (5%):</span>
                      <span className="text-blue-900 font-medium">${Math.round(parseInt(investmentAmount) * 0.05)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-700">Estimated Return:</span>
                      <span className="text-green-700 font-medium">${Math.round(estimatedReturn).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => setStep('payment')}
                disabled={!investmentAmount || parseInt(investmentAmount) < 25}
                className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              {/* Amount Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Investment Amount:</span>
                  <span className="text-xl font-bold text-primary">${parseInt(investmentAmount).toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-3">
                  Payment Method
                </label>
                
                <div className="space-y-2">
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-primary"
                    />
                    <CreditCard className="w-5 h-5 text-text-secondary" />
                    <span className="text-text-primary">Credit/Debit Card</span>
                  </label>
                  
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:border-primary/50 transition-colors opacity-50">
                    <input
                      type="radio"
                      name="payment"
                      value="crypto"
                      disabled
                      className="text-primary"
                    />
                    <div className="w-5 h-5 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"></div>
                    <span className="text-text-primary">Cryptocurrency (Coming Soon)</span>
                  </label>
                </div>
              </div>

              {/* Card Form */}
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Security Notice */}
              <div className="flex items-start space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium text-green-900">Secure Payment</div>
                  <div className="text-green-700">Your payment information is encrypted and secure.</div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep('amount')}
                  className="flex-1 py-3 border border-gray-300 text-text-secondary rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleInvest}
                  disabled={isProcessing}
                  className="flex-1 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center justify-center space-x-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Invest ${parseInt(investmentAmount).toLocaleString()}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 'confirmation' && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <div className="w-3 h-1.5 bg-white rounded-full transform rotate-45 translate-x-0.5"></div>
                  <div className="w-1.5 h-3 bg-white rounded-full transform -rotate-45 -translate-x-0.5 -translate-y-0.5"></div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Investment Successful!
                </h3>
                <p className="text-text-secondary">
                  You've successfully invested ${parseInt(investmentAmount).toLocaleString()} in {project.title}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-text-secondary mb-2">Investment Details:</div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Amount Invested:</span>
                    <span className="font-medium">${parseInt(investmentAmount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Transaction ID:</span>
                    <span className="font-medium">INV-{Date.now()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                >
                  View My Dashboard
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}