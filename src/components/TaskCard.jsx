import React, { useState } from 'react'
import { Calendar, User, Check, Clock } from 'lucide-react'
import { format } from 'date-fns'

export default function TaskCard({ task, volunteers, onAssign, onComplete, variant = 'default' }) {
  const [selectedVolunteer, setSelectedVolunteer] = useState('')

  const assignedVolunteer = volunteers.find(v => v.id === task.assignedTo)

  const handleAssign = () => {
    if (selectedVolunteer && onAssign) {
      onAssign(task.id, selectedVolunteer)
      setSelectedVolunteer('')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'in_progress':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'animal_care':
        return '🐕'
      case 'marketing':
        return '📱'
      case 'cleaning':
        return '🧹'
      case 'admin':
        return '📋'
      default:
        return '📝'
    }
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getCategoryIcon(task.category)}</span>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
            {task.status.replace('_', ' ')}
          </span>
        </div>
        {task.status === 'pending' && (
          <Clock className="w-4 h-4 text-yellow-600" />
        )}
        {task.status === 'in_progress' && (
          <User className="w-4 h-4 text-blue-600" />
        )}
        {task.status === 'completed' && (
          <Check className="w-4 h-4 text-green-600" />
        )}
      </div>

      <h3 className="font-medium text-gray-900 mb-2">{task.description}</h3>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
        </div>
        
        {assignedVolunteer && (
          <div className="flex items-center text-sm text-gray-600">
            <User className="w-4 h-4 mr-2" />
            Assigned to: {assignedVolunteer.name}
          </div>
        )}
      </div>

      {task.status === 'pending' && onAssign && (
        <div className="space-y-2">
          <select
            value={selectedVolunteer}
            onChange={(e) => setSelectedVolunteer(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select volunteer...</option>
            {volunteers.map(volunteer => (
              <option key={volunteer.id} value={volunteer.id}>
                {volunteer.name}
              </option>
            ))}
          </select>
          <button
            onClick={handleAssign}
            disabled={!selectedVolunteer}
            className="w-full btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Assign Task
          </button>
        </div>
      )}

      {task.status === 'in_progress' && onComplete && (
        <button
          onClick={() => onComplete(task.id)}
          className="w-full btn-primary text-sm"
        >
          Mark Complete
        </button>
      )}
    </div>
  )
}