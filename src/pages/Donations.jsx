import React, { useState } from 'react'
import { DollarSign, TrendingUp, Calendar, User, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import DonationForm from '../components/DonationForm'

export default function Donations() {
  const { state, dispatch } = useApp()
  const [showDonationForm, setShowDonationForm] = useState(false)

  const totalDonations = state.donations.reduce((sum, d) => sum + d.amount, 0)
  const thisMonthDonations = state.donations.filter(d => {
    const donationDate = new Date(d.date)
    const now = new Date()
    return donationDate.getMonth() === now.getMonth() && 
           donationDate.getFullYear() === now.getFullYear()
  })

  const handleDonation = (donationData) => {
    const newDonation = {
      id: Date.now().toString(),
      ...donationData,
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    }
    dispatch({ type: 'ADD_DONATION', payload: newDonation })
    setShowDonationForm(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Donations</h1>
          <p className="text-gray-600 mt-1">Manage fundraising and donations</p>
        </div>
        <button 
          onClick={() => setShowDonationForm(true)}
          className="btn-primary mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Donation
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Raised</p>
              <p className="text-2xl font-bold text-gray-900">${totalDonations}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">
                ${thisMonthDonations.reduce((sum, d) => sum + d.amount, 0)}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Donors</p>
              <p className="text-2xl font-bold text-gray-900">{state.donations.length}</p>
            </div>
            <User className="w-8 h-8 text-purple-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Donation</p>
              <p className="text-2xl font-bold text-gray-900">
                ${Math.round(totalDonations / state.donations.length)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Recent Donations */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Recent Donations</h2>
          <button className="text-primary hover:underline text-sm">
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Donor</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Date</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
              </tr>
            </thead>
            <tbody>
              {state.donations.map((donation) => (
                <tr key={donation.id} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <DollarSign className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-gray-900">{donation.donor}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">
                    ${donation.amount}
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(donation.date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      donation.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {donation.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Donation Campaigns */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Active Campaigns</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">Emergency Medical Fund</h3>
            <p className="text-sm text-gray-600 mb-3">
              Help cover unexpected veterinary costs for our rescued animals.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>$750 / $2,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '37.5%' }}></div>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">New Shelter Equipment</h3>
            <p className="text-sm text-gray-600 mb-3">
              Upgrade kennel facilities and purchase new cleaning equipment.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>$1,200 / $5,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-accent h-2 rounded-full" style={{ width: '24%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Donation Form Modal */}
      {showDonationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <DonationForm 
              onSubmit={handleDonation}
              onCancel={() => setShowDonationForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}