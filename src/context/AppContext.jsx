import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: '1',
    name: 'Happy Paws Shelter',
    role: 'shelter_admin',
    email: 'admin@happypaws.org'
  },
  animals: [
    {
      id: '1',
      name: 'Buddy',
      species: 'Dog',
      breed: 'Golden Retriever Mix',
      age: '3 years',
      status: 'available',
      photos: ['https://images.unsplash.com/photo-1552053831-71594a27632d?w=400'],
      bio: 'Friendly and energetic dog, great with kids',
      temperament: 'Playful, Social, Gentle'
    },
    {
      id: '2',
      name: 'Luna',
      species: 'Cat',
      breed: 'Domestic Shorthair',
      age: '2 years',
      status: 'available',
      photos: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'],
      bio: 'Calm and affectionate cat, loves to cuddle',
      temperament: 'Calm, Affectionate, Independent'
    }
  ],
  volunteers: [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@email.com',
      tasksCompleted: 15,
      joinDate: '2024-01-15'
    },
    {
      id: '2',
      name: 'Mike Chen',
      email: 'mike@email.com',
      tasksCompleted: 8,
      joinDate: '2024-02-10'
    }
  ],
  tasks: [
    {
      id: '1',
      description: 'Walk dogs in kennels 1-5',
      assignedTo: null,
      dueDate: '2024-01-20',
      status: 'pending',
      category: 'animal_care'
    },
    {
      id: '2',
      description: 'Update social media with new arrivals',
      assignedTo: '1',
      dueDate: '2024-01-22',
      status: 'in_progress',
      category: 'marketing'
    }
  ],
  adopters: [
    {
      id: '1',
      name: 'Jennifer Smith',
      email: 'jen@email.com',
      preferences: {
        species: 'Dog',
        size: 'Medium',
        energy: 'Moderate'
      },
      matchScore: 95
    }
  ],
  donations: [
    {
      id: '1',
      amount: 50,
      donor: 'Anonymous',
      date: '2024-01-18',
      status: 'completed'
    },
    {
      id: '2',
      amount: 100,
      donor: 'John Doe',
      date: '2024-01-17',
      status: 'completed'
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_ANIMAL':
      return {
        ...state,
        animals: [...state.animals, action.payload]
      }
    case 'UPDATE_ANIMAL':
      return {
        ...state,
        animals: state.animals.map(animal => 
          animal.id === action.payload.id ? action.payload : animal
        )
      }
    case 'ASSIGN_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId 
            ? { ...task, assignedTo: action.payload.volunteerId, status: 'in_progress' }
            : task
        )
      }
    case 'COMPLETE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, status: 'completed' } : task
        )
      }
    case 'ADD_DONATION':
      return {
        ...state,
        donations: [action.payload, ...state.donations]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}