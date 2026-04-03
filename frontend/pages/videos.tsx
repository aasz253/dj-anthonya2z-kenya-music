import React, { useEffect, useState } from 'react'
import axios from 'axios'

type Video = { _id: string; title: string; fileUrl: string; thumbnailUrl?: string; duration?: number; }

export default function Videos() {
  const [videos, setVideos] = useState<Video[]>([])
  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'
    axios.get(`${apiBase}/contents?type=video`)
      .then(res => setVideos(res.data))
      .catch(() => {})
  }, [])
  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Videos</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {videos.map(v => (
          <div key={v._id} className="bg-gray-800 p-2 rounded">
            <img src={v.thumbnailUrl || '/placeholder.png'} alt={v.title} className="w-full h-32 object-cover" />
            <div className="mt-2 text-sm">{v.title}</div>
            <video controls className="w-full mt-2">
              <source src={v.fileUrl} type="video/mp4" />
            </video>
          </div>
        ))}
      </div>
    </div>
  )
}
