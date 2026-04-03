import React, { useEffect, useState } from 'react'
import axios from 'axios'

type Song = { _id: string; title: string; fileUrl: string; artist?: string; duration?: number; type?: string; thumbnailUrl?: string }

export default function Songs() {
  const [songs, setSongs] = useState<Song[]>([])
  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'
    axios.get(`${apiBase}/contents?type=song`)
      .then(res => setSongs(res.data))
      .catch(() => {})
  }, [])
  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Songs</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {songs.map(s => (
          <div key={s._id} className="bg-gray-800 p-2 rounded">
            <img src={s.thumbnailUrl || '/placeholder.png'} alt={s.title} className="w-full h-32 object-cover" />
            <div className="mt-2 text-sm">{s.title} - {s.artist ?? 'Unknown'}</div>
            <audio controls className="w-full mt-2">
              <source src={s.fileUrl} type="audio/mpeg" />
            </audio>
          </div>
        ))}
      </div>
    </div>
  )
}
