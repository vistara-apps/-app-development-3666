import React from 'react'
import { Heart, Eye, Edit, Calendar } from 'lucide-react'

export default function AnimalCard({ animal, variant = 'default' }) {
  const isCompact = variant === 'compact'

  return (
    <div className={`card hover:shadow-lg transition-shadow ${isCompact ? 'p-4' : ''}`}>
      <div className="relative">
        <img
          src={animal.photos[0]}
          alt={animal.name}
          className={`w-full object-cover rounded-lg ${isCompact ? 'h-32' : 'h-48'}`}
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            animal.status === 'available' 
              ? 'bg-green-100 text-green-800'
              : animal.status === 'adopted'
              ? 'bg-blue-100 text-blue-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {animal.status}
          </span>
        </div>
      </div>
      
      <div className={`${isCompact ? 'mt-3' : 'mt-4'}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className={`font-semibold text-gray-900 ${isCompact ? 'text-base' : 'text-lg'}`}>
              {animal.name}
            </h3>
            <p className={`text-gray-600 ${isCompact ? 'text-sm' : ''}`}>
              {animal.breed} • {animal.age}
            </p>
          </div>
          <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        
        {!isCompact && (
          <>
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">{animal.bio}</p>
            
            <div className="mt-3">
              <p className="text-xs text-gray-500 mb-1">Temperament</p>
              <div className="flex flex-wrap gap-1">
                {animal.temperament.split(', ').map((trait, index) => (
                  <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
        
        <div className={`flex items-center justify-between ${isCompact ? 'mt-2' : 'mt-4'}`}>
          <button className="flex items-center text-sm text-primary hover:text-primary/80">
            <Eye className="w-4 h-4 mr-1" />
            View Details
          </button>
          <button className="flex items-center text-sm text-gray-600 hover:text-gray-800">
            <Edit className="w-4 h-4 mr-1" />
            Edit
          </button>
        </div>
      </div>
    </div>
  )
}