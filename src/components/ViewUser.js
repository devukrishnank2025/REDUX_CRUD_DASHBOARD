import React from 'react'
import './ViewUser.css'
import User from '../images/img1.png'
import { useSelector } from 'react-redux'

function ViewUser({ id,setShowPopup }) {


  const alluser = useSelector((state) => state.app.user)

  const arrayUser = alluser.filter((ele)=> ele.id ===id)
  const singleUser = arrayUser[0];


  const clickFunction = ()=>{
    setShowPopup(false)
  }
  




  

  return (
    <div className='view-overlay' >
      <div className='view-body' >

        <button onClick={()=> clickFunction()} className='back-btn' >
          <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
            <path d='M19 12H5M12 5l-7 7 7 7' />
          </svg>
          Back
        </button>

        <div className='view-card'>

          <div className='view-left'>
            <div className='view-img-wrap'>
              <div className='view-img-glow' />
              <img src={User} alt={singleUser.name} className='view-img' />
            </div>
          </div>

          <div className='view-right'>
            <p className='view-eyebrow'>✦ MEMBER PROFILE</p>
            <h1 className='view-name'>{singleUser.name}</h1>
            <div className='view-divider' />
            <div className='view-fields'>
              <div className='view-field'>
                <span className='vf-label'>Email Address</span>
                <span className='vf-value'>{singleUser.email}</span>
              </div>
              <div className='view-row'>
                <div className='view-field'>
                  <span className='vf-label'>Age</span>
                  <span className='vf-value'>{singleUser.age}</span>
                </div>
                <div className='view-field'>
                  <span className='vf-label'>Gender</span>
                  <span className='vf-value'>{singleUser.gender}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ViewUser