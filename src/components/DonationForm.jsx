import React, { useState } from 'react'
import { X, CreditCard } from 'lucide-react'

export default function DonationForm({ onSubmit, onCancel, variant = 'default' }) {
  const [formData, setFormData] = useState({
    amount: '',
    donor: '',
    email: '',
    message: ''
  })

  const presetAmounts = [25, 50, 100, 250]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePresetAmount = (amount) => {
    setFormData(prev => ({ ...prev, amount: amount.toString() }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.amount && formData.donor) {
      onSubmit({
        ...formData,
        amount: parseFloat(formData.amount)
      })
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Make a Donation</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          <X className="w-6 h-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Amount Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Donation Amount
          </label>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {presetAmounts.map(amount => (
              <button
                key={amount}
                type="button"
                onClick={() => handlePresetAmount(amount)}
                className={`p-3 border rounded-md text-center font-medium transition-colors ${
                  formData.amount === amount.toString()
                    ? 'bg-primary text-white border-primary'
                    : 'border-gray-300 hover:border-primary'
                }`}
              >
                ${amount}
              </button>
            ))}
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
            <input
              type="number"
              name="amount"
              placeholder="Custom amount"
              value={formData.amount}
              onChange={handleInputChange}
              className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              min="1"
              step="0.01"
            />
          </div>
        </div>

        {/* Donor Information */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            name="donor"
            required
            value={formData.donor}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message (Optional)
          </label>
          <textarea
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Add a message with your donation"
          />
        </div>

        {/* Payment Info */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CreditCard className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-900">Secure Payment</span>
          </div>
          <p className="text-sm text-gray-600">
            Your payment will be processed securely through Stripe. We never store your payment information.
          </p>
        </div>

        {/* Submit Buttons */}
        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!formData.amount || !formData.donor}
            className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Donate ${formData.amount || '0'}
          </button>
        </div>
      </form>
    </div>
  )
}