import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Camera, Loader, Check, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function AddAnimal() {
  const navigate = useNavigate()
  const { dispatch } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    age: '',
    bio: '',
    temperament: '',
    photos: []
  })
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return

    setAnalyzing(true)
    
    // Simulate AI analysis delay
    setTimeout(() => {
      // Mock Google Vision API response
      const mockAnalysis = {
        breed: formData.species === 'Dog' ? 'Golden Retriever Mix' : 'Domestic Shorthair',
        age: '2-3 years',
        confidence: 87
      }
      
      setAnalysis(mockAnalysis)
      setFormData(prev => ({
        ...prev,
        breed: mockAnalysis.breed,
        age: mockAnalysis.age,
        photos: files.map(file => URL.createObjectURL(file))
      }))
      setAnalyzing(false)
    }, 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newAnimal = {
      id: Date.now().toString(),
      ...formData,
      status: 'available',
      photos: formData.photos.length > 0 ? formData.photos : ['https://images.unsplash.com/photo-1552053831-71594a27632d?w=400']
    }

    dispatch({ type: 'ADD_ANIMAL', payload: newAnimal })
    navigate('/app/animals')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Add New Animal</h1>
        <p className="text-gray-600 mt-1">Create a profile for a new animal in your care</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Upload */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Photos</h2>
          
          {formData.photos.length === 0 ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <input
                type="file"
                id="photo-upload"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <label htmlFor="photo-upload" className="cursor-pointer">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-lg font-medium text-gray-900 mb-2">Upload Photos</p>
                <p className="text-gray-600">
                  Our AI will analyze the photos to help estimate breed and age
                </p>
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {formData.photos.map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt={`Animal photo ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                ))}
              </div>
              <label htmlFor="photo-upload" className="btn-secondary cursor-pointer inline-block">
                <Upload className="w-4 h-4 mr-2" />
                Add More Photos
              </label>
              <input
                type="file"
                id="photo-upload"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>
          )}

          {/* AI Analysis Status */}
          {analyzing && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-3">
                <Loader className="w-5 h-5 text-blue-600 animate-spin" />
                <div>
                  <p className="font-medium text-blue-900">Analyzing photos...</p>
                  <p className="text-sm text-blue-700">Our AI is estimating breed and age</p>
                </div>
              </div>
            </div>
          )}

          {analysis && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-green-900">Analysis Complete</p>
                  <p className="text-sm text-green-700 mt-1">
                    Estimated breed: <strong>{analysis.breed}</strong>
                  </p>
                  <p className="text-sm text-green-700">
                    Estimated age: <strong>{analysis.age}</strong>
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Confidence: {analysis.confidence}%
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Basic Information */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Animal's name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Species *
              </label>
              <select
                name="species"
                required
                value={formData.species}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Bird">Bird</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Breed
              </label>
              <input
                type="text"
                name="breed"
                value={formData.breed}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Breed (AI estimated)"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>
              <input
                type="text"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Age (AI estimated)"
              />
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Detailed Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bio / Description
              </label>
              <textarea
                name="bio"
                rows={4}
                value={formData.bio}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Tell potential adopters about this animal's personality and needs..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Temperament
              </label>
              <input
                type="text"
                name="temperament"
                value={formData.temperament}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="e.g., Playful, Gentle, Social (comma separated)"
              />
              <p className="text-xs text-gray-500 mt-1">
                Separate traits with commas
              </p>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
          <button
            type="button"
            onClick={() => navigate('/app/animals')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
          >
            Add Animal
          </button>
        </div>
      </form>
    </div>
  )
}