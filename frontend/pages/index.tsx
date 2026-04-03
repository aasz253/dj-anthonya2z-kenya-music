import React, { useEffect, useState } from 'react'
import axios from 'axios'

type Content = {
  _id: string
  title: string
  type: string
  fileUrl: string
  thumbnailUrl?: string
  artist?: string
  duration?: number
}

export default function Home() {
  const [contents, setContents] = useState<Content[]>([])
  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'
    axios.get(`${apiBase}/contents?limit=6`)
      .then(res => setContents(res.data))
      .catch(() => {})
  }, [])
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="p-4 bg-black/60">DJ A2Z Kenya</header>
      <main className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {contents.map(c => (
          <div key={c._id} className="rounded overflow-hidden bg-gray-800">
            <img src={c.thumbnailUrl || '/placeholder.png'} alt={c.title} className="w-full h-40 object-cover" />
            <div className="p-2">
              <h3 className="text-sm font-semibold">{c.title}</h3>
              <p className="text-xs text-gray-300">{c.artist || 'Unknown'}</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}
