import { useState, useRef, useEffect } from 'react'
import './App.css'
import radarVideo from './hf_20260214_054841_4d1c88c1-7139-4d5e-a0ea-0663b6ac53e9.mp4'
import { FallingStars } from './FallingStars'

function App() {
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [detected, setDetected] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const processImage = (url: string) => {
    setPreview(url)
    setLoading(true)
    setDetected(false)
  }

  useEffect(() => {
    if (!loading || !preview) return
    const timer = setTimeout(() => {
      setLoading(false)
      setDetected(true)
    }, 2500)
    return () => clearTimeout(timer)
  }, [loading, preview])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      processImage(url)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      processImage(url)
    }
  }

  const handleDragOver = (e: React.DragEvent) => e.preventDefault()

  const resetScan = () => {
    if (preview) URL.revokeObjectURL(preview)
    setPreview(null)
    setLoading(false)
    setDetected(false)
  }

  const TOKEN_CA = 'Ex4BNojVckby9xXbsHhmu2weEQyAFwGMza48U4aipump'

  const copyTokenAddress = () => {
    navigator.clipboard.writeText(TOKEN_CA)
  }

  return (
    <div className="container">
      <FallingStars />
      <h1 className="title">Goyim Scanner</h1>
      <video src={radarVideo} autoPlay loop muted playsInline />
      <div className="upload-section">
        <div
          className="upload-zone"
          onClick={() => !loading && fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="upload-input"
          />
          {loading ? (
            <div className="scanning">
              <div className="scanning-spinner" />
              <span className="scanning-text">Scanning...</span>
            </div>
          ) : preview ? (
            <img src={preview} alt="Preview" className="upload-preview" />
          ) : (
            <span className="upload-text">Upload Image</span>
          )}
        </div>
        <p className="how-it-works">Upload A Image Of A Person And Let It Scan</p>
        <a
          href="https://x.com/GoyimScan"
          target="_blank"
          rel="noopener noreferrer"
          className="twitter-btn"
          aria-label="Follow on X (Twitter)"
        >
          <svg viewBox="0 0 24 24" className="twitter-icon" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Follow on X
        </a>
        <div className="token-ca">
          <span className="token-ca-label">Token CA:</span>
          <code className="token-ca-value">{TOKEN_CA}</code>
          <button type="button" onClick={copyTokenAddress} className="copy-btn">
            Copy
          </button>
        </div>
      </div>
      {detected && (
        <div className="detection-overlay" onClick={resetScan}>
          <div className="detection-warning">
            <h2 className="detection-text">GOYIM DETECTED!!</h2>
            <p className="detection-subtext">Click anywhere to scan again</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
