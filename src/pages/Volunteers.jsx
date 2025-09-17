import React, { useState } from 'react'
import { Users, Plus, Calendar, CheckCircle, Clock, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import TaskCard from '../components/TaskCard'

export default function Volunteers() {
  const { state, dispatch } = useApp()
  const [activeTab, setActiveTab] = useState('tasks')

  const handleAssignTask = (taskId, volunteerId) => {
    dispatch({ 
      type: 'ASSIGN_TASK', 
      payload: { taskId, volunteerId }
    })
  }

  const handleCompleteTask = (taskId) => {
    dispatch({ 
      type: 'COMPLETE_TASK', 
      payload: taskId
    })
  }

  const pendingTasks = state.tasks.filter(t => t.status === 'pending')
  const activeTasks = state.tasks.filter(t => t.status === 'in_progress')
  const completedTasks = state.tasks.filter(t => t.status === 'completed')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Volunteers</h1>
          <p className="text-gray-600 mt-1">Manage volunteers and tasks</p>
        </div>
        <button className="btn-primary mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Volunteers</p>
              <p className="text-2xl font-bold text-gray-900">{state.volunteers.length}</p>
            </div>
            <Users className="w-8 h-8 text-primary" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Tasks</p>
              <p className="text-2xl font-bold text-gray-900">{pendingTasks.length}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Tasks</p>
              <p className="text-2xl font-bold text-gray-900">{activeTasks.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed Today</p>
              <p className="text-2xl font-bold text-gray-900">{completedTasks.length}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('tasks')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'tasks'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Tasks
            </button>
            <button
              onClick={() => setActiveTab('volunteers')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'volunteers'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Volunteers
            </button>
          </nav>
        </div>

        <div className="mt-6">
          {activeTab === 'tasks' ? (
            <div className="space-y-6">
              {/* Pending Tasks */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Pending Tasks ({pendingTasks.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pendingTasks.map(task => (
                    <TaskCard 
                      key={task.id} 
                      task={task} 
                      volunteers={state.volunteers}
                      onAssign={handleAssignTask}
                    />
                  ))}
                </div>
              </div>

              {/* Active Tasks */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Active Tasks ({activeTasks.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeTasks.map(task => (
                    <TaskCard 
                      key={task.id} 
                      task={task} 
                      volunteers={state.volunteers}
                      onComplete={handleCompleteTask}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {state.volunteers.map(volunteer => (
                <div key={volunteer.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{volunteer.name}</h3>
                      <p className="text-sm text-gray-500">{volunteer.email}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tasks Completed</span>
                      <span className="font-medium">{volunteer.tasksCompleted}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Join Date</span>
                      <span className="font-medium">
                        {new Date(volunteer.joinDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}