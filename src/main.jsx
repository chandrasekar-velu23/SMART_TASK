import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Initialize default users in localStorage for testing
const initializeDefaultUsers = () => {
  const existingUsers = localStorage.getItem('users')
  if (!existingUsers) {
    const defaultUsers = [
      {
        id: '1',
        name: 'Chandrasekar',
        email: 'test@example.com',
        password: 'password123',
        role: 'Learner',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chandrasekar',
        personalInfo: {
          phone: '123-456-7890',
          dob: '1995-01-01',
          city: 'Bengaluru',
          country: 'India'
        },
        stats: {
          tasksCreated: 0,
          tasksCompleted: 0,
          streak: 0,
          bookmarks: 0
        },
        settings: {
          theme: 'light',
          notifications: {
            email: true,
            push: false
          }
        },
        activityLog: [
          { id: 1, action: 'Account Created', timestamp: new Date().toISOString(), ip: 'Mock-IP' }
        ]
      },
      {
        id: '2',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'Learner',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JohnDoe',
        personalInfo: {
          phone: '987-654-3210',
          dob: '1998-05-15',
          city: 'New York',
          country: 'USA'
        },
        stats: {
          tasksCreated: 0,
          tasksCompleted: 0,
          streak: 0,
          bookmarks: 0
        },
        settings: {
          theme: 'light',
          notifications: {
            email: true,
            push: false
          }
        },
        activityLog: [
          { id: 1, action: 'Account Created', timestamp: new Date().toISOString(), ip: 'Mock-IP' }
        ]
      }
    ]
    localStorage.setItem('users', JSON.stringify(defaultUsers))
  }
}

initializeDefaultUsers()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

