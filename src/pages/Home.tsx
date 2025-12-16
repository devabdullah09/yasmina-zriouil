import { useState, useEffect } from 'react'
import './Home.css'

function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const images = [
    '/assets/image/landing/_S3A9862.JPG',
    '/assets/image/landing/IMG_9765.JPG',
    '/assets/image/landing/IMG_9841.JPG'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="home">
      <div className="image-container">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Yasmina Zriouil ${index + 1}`}
            className={`main-image ${index === currentImageIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Home


