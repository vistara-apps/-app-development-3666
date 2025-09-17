import React, { useState } from 'react'
import { Heart, Search, Filter, Star, Mail, Phone } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Adopters() {
  const { state } = useApp()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredAdopters = state.adopters.filter(adopter =>
    adopter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    adopter.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getMatchedAnimals = (adopter) => {
    return state.animals.filter(animal => {
      if (adopter.preferences.species && animal.species !== adopter.preferences.species) {
        return false
      }
      return animal.status === 'available'
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Adopters</h1>
          <p className="text-gray-600 mt-1">Potential adopters and their preferences</p>
        </div>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search adopters..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Adopters List */}
      <div className="space-y-4">
        {filteredAdopters.map((adopter) => {
          const matchedAnimals = getMatchedAnimals(adopter)
          return (
            <div key={adopter.id} className="card">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{adopter.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-1" />
                          {adopter.email}
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 mr-1 text-yellow-500" />
                          {adopter.matchScore}% match
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Preferred Species</p>
                      <p className="font-medium">{adopter.preferences.species}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Size Preference</p>
                      <p className="font-medium">{adopter.preferences.size}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Energy Level</p>
                      <p className="font-medium">{adopter.preferences.energy}</p>
                    </div>
                  </div>

                  {matchedAnimals.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-2">
                        Potential Matches ({matchedAnimals.length})
                      </p>
                      <div className="flex space-x-2">
                        {matchedAnimals.slice(0, 3).map((animal) => (
                          <div key={animal.id} className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
                            <img
                              src={animal.photos[0]}
                              alt={animal.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <span className="text-sm font-medium">{animal.name}</span>
                          </div>
                        ))}
                        {matchedAnimals.length > 3 && (
                          <div className="flex items-center justify-center bg-gray-100 rounded-lg p-2 text-sm text-gray-600">
                            +{matchedAnimals.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col space-y-2 sm:space-y-0 sm:space-x-3 lg:space-x-0 lg:space-y-2">
                  <button className="btn-primary">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </button>
                  <button className="btn-secondary">
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredAdopters.length === 0 && (
        <div className="text-center py-12">
          <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No adopters found</h3>
          <p className="text-gray-500">
            {searchTerm 
              ? 'Try adjusting your search terms'
              : 'No potential adopters have registered yet'
            }
          </p>
        </div>
      )}
    </div>
  )
}