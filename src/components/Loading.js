import React from 'react'
import './Loading.css'

function Loading() {
  return (
    <div className='loader-wrap'>

      <div className='orb orb-1' />
      <div className='orb orb-2' />
      <div className='orb orb-3' />

      <div className='loader-center'>

        {/* Logo */}
        <div className='loader-logo'>
          <span className='loader-logo-icon'>✦</span>
          <span className='loader-logo-text'>MEDUSA</span>
        </div>

        {/* Spinning ring */}
        <div className='ring-wrap'>
          <svg className='ring-svg' viewBox='0 0 120 120'>
            <circle className='ring-track' cx='60' cy='60' r='52' />
            <circle className='ring-spin'  cx='60' cy='60' r='52' />
          </svg>
          <span className='loader-logo-icon ring-center-icon'>✦</span>
        </div>

        {/* Bouncing dots */}
        <div className='dots'>
          <span className='dot' />
          <span className='dot' />
          <span className='dot' />
        </div>

      </div>
    </div>
  )
}

export default Loading