import React from 'react'
import { Link } from 'react-router-dom'
import { PawPrint, Users, Heart, DollarSign, Plus, TrendingUp } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Dashboard() {
  const { state } = useApp()

  const stats = [
    {
      name: 'Total Animals',
      value: state.animals.length,
      icon: PawPrint,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      name: 'Active Volunteers',
      value: state.volunteers.length,
      icon: Users,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      name: 'Adoptions This Month',
      value: state.animals.filter(a => a.status === 'adopted').length,
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    },
    {
      name: 'Donations This Month',
      value: `$${state.donations.reduce((sum, d) => sum + d.amount, 0)}`,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ]

  const recentAnimals = state.animals.slice(0, 3)
  const pendingTasks = state.tasks.filter(t => t.status === 'pending').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back to {state.user.name}</p>
        </div>
        <Link to="/app/animals/add" className="btn-primary mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          Add Animal
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      {pendingTasks > 0 && (
        <div className="card bg-yellow-50 border border-yellow-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-yellow-600" />
            </div>
            <div>
              <h3 className="font-medium text-yellow-800">Action Required</h3>
              <p className="text-sm text-yellow-700">
                You have {pendingTasks} pending task{pendingTasks > 1 ? 's' : ''} that need attention.
              </p>
            </div>
            <Link to="/app/volunteers" className="ml-auto btn-primary">
              View Tasks
            </Link>
          </div>
        </div>
      )}

      {/* Recent Animals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Animals</h2>
            <Link to="/app/animals" className="text-primary hover:underline text-sm">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentAnimals.map((animal) => (
              <div key={animal.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <img
                  src={animal.photos[0]}
                  alt={animal.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{animal.name}</p>
                  <p className="text-sm text-gray-500">{animal.breed} • {animal.age}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  animal.status === 'available' 
                    ? 'bg-green-100 text-green-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {animal.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium">New volunteer registered</p>
                <p className="text-xs text-gray-500">Sarah Johnson joined 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium">Adoption application received</p>
                <p className="text-xs text-gray-500">For Buddy • 4 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium">Task completed</p>
                <p className="text-xs text-gray-500">Dog walking • 6 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}