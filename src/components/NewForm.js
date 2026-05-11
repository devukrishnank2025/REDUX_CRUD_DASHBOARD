import React, { useState } from 'react'
import './NewForm.css'
import user from '../images/img1.png'
import Header from './Header'
import Footer from './Footer'
import {useDispatch} from 'react-redux'
import { createUser } from '../Redux/features/UserDetailSlice'

function NewForm() {

    const [users,setUsers]=useState({name:'',email:'',age:'',gender:''});
    const dispatch = useDispatch();

    const getUserData =(e)=>{
        setUsers({...users,[e.target.name]:e.target.value})
    }


    const handlesubmit =(e)=>{
        e.preventDefault();
        console.log(users);
        if(users.name.trim() !== ""){
          dispatch(createUser(users))
        setUsers({name:'',email:'',age:'',gender:''});
        }
    }



  return (
    <div className='page-wrapper'>

      {/* ── MAIN BODY ── */}
      <main className='body'>
        <div className='container'>

          {/* LEFT — FORM */}
          <div className='left-section'>
            <p className='small-title'>START FOR FREE</p>
            <h1>CREATE NEW<br />ACCOUNT</h1>

            <form onSubmit={handlesubmit}>

              <div className='input-box'>
                <input onChange={getUserData} value={users.name} type='text' name='name' placeholder='Full Name' required />
              </div>

              <div className='input-box'>
                <input onChange={getUserData} value={users.age} type='number' name='age' placeholder='Age' required />
              </div>

              {/* GENDER RADIO BUTTONS */}
              <div className='input-box gender-box'>
                <p className='gender-label'>Gender</p>
                <div className='radio-group'>

                  <label className='radio-option'>
                    <input onChange={getUserData} type='radio' name='gender' value='Male' required />
                    <span className='radio-custom'></span>
                    <span className='radio-text'>Male</span>
                  </label>

                  <label className='radio-option'>
                    <input onChange={getUserData} type='radio' name='gender' value='Female' />
                    <span className='radio-custom'></span>
                    <span className='radio-text'>Female</span>
                  </label>

                  <label className='radio-option'>
                    <input onChange={getUserData} type='radio' name='gender' value='Other' />
                    <span className='radio-custom'></span>
                    <span className='radio-text'>Other</span>
                  </label>

                </div>
              </div>

              <div className='input-box'>
                <input onChange={getUserData} value={users.email} name='email' type='email' placeholder='Email Address' required />
              </div>

              <button type='submit' className='cta-btn'>
                <span>CREATE ACCOUNT</span>
                <svg className='btn-arrow' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
                  <path d='M5 12h14M12 5l7 7-7 7' />
                </svg>
              </button>

            </form>
          </div>

          {/* RIGHT — IMAGE */}
          <div className='right-section'>
            <div className='image-glow' />
            <img src={user} alt='Gaming Character' />
          </div>

        </div>
      </main>
    </div>
  )
}

export default NewForm