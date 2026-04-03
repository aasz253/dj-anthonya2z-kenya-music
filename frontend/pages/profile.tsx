import React, { useEffect, useState } from 'react'
import axios from 'axios'

type UserProfile = { id: string, username: string, role: string, subscriptionExpiry?: string }

export default function Profile() {
  // In MVP, profile info is mocked; you would fetch from backend with auth token
  const [user, setUser] = useState<UserProfile | null>(null)
  useEffect(() => {
    // placeholder: user is not authenticated in this MVP
    setUser({ id: 'u1', username: 'guest', role: 'free' })
  }, [])
  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Profile</h1>
      {user ? (
        <div>
          <div>Username: {user.username}</div>
          <div>Role: {user.role}</div>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  )
}
