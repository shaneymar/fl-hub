import React from 'react'
import Profile from '../assets/thumbnail-pic.jpg'

const UserProfile = () => {
  return (
    <div className="px-6 py-4 border-b border-gray-200">
      <div className="flex items-center space-x-3">
        <img
          src={Profile} // Replace with your actual image URL
          alt="Profile"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="font-medium" style={{ color: '#2e3346' }}>Shankar BS</p>
          <p className="text-sm text-gray-500">Premium Member</p>
        </div>
      </div>

      
    </div>
  )
}

export default UserProfile
