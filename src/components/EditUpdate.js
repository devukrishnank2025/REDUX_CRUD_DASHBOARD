import React, { useEffect, useState } from 'react'
import './NewForm.css'
import User from '../images/img1.png'
import { useDispatch, useSelector } from 'react-redux'
import { readUser, updateUser } from '../Redux/features/UserDetailSlice'
import { useNavigate, useParams } from 'react-router-dom'

function EditUpdate() {

  const [updateFormData, setupdateFormData] = useState({
    name: "",
    age: "",
    gender: "",
    email: ""
  });
  const { user } = useSelector((state) => state.app);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  // The store is empty after a refresh or when opening the link directly
  useEffect(() => {
    if (user.length === 0) {
      dispatch(readUser());
    }
  }, [dispatch, user.length]);

  useEffect(() => {
    const singleUser = user.find((ele) => ele.id === id);
    if (singleUser) {
      setupdateFormData(singleUser);
    }
  }, [id, user]);

  const getData = (e) => {
    setupdateFormData({ ...updateFormData, [e.target.name]: e.target.value })
  }


  const handlesubmit = (e) => {
    e.preventDefault();
    if (updateFormData.name.trim() !== "") {
      dispatch(updateUser(updateFormData))
      navigate("/read")
    }
  }
  return (
    <div className='page-wrapper'>

      {/* ── MAIN BODY ── */}
      <main className='body'>
        <div className='container'>

          {/* LEFT — FORM */}
          <div className='left-section'>
            <p className='small-title'>ACCOUNT DETAILS ARE</p>
            <h1> EDIT <br />ACCOUNT</h1>

            <form onSubmit={handlesubmit}>

              <div className='input-box'>
                <input onChange={getData} value={updateFormData && updateFormData.name} type='text' name='name' placeholder='Full Name' required />
              </div>

              <div className='input-box'>
                <input onChange={getData} value={updateFormData && updateFormData.age} type='number' name='age' placeholder='Age' required />
              </div>

              {/* GENDER RADIO BUTTONS */}
              <div className='input-box gender-box'>
                <p className='gender-label'>Gender</p>
                <div className='radio-group'>

                  <label className='radio-option'>
                    <input onChange={getData} type='radio' checked={updateFormData.gender === "Male"} name='gender' value='Male' required />
                    <span className='radio-custom'></span>
                    <span className='radio-text'>Male</span>
                  </label>

                  <label className='radio-option'>
                    <input onChange={getData} type='radio' checked={updateFormData.gender === "Female"} name='gender' value='Female' />
                    <span className='radio-custom'></span>
                    <span className='radio-text'>Female</span>
                  </label>

                  <label className='radio-option'>
                    <input onChange={getData} type='radio' checked={updateFormData.gender === "Other"} name='gender' value='Other' />
                    <span className='radio-custom'></span>
                    <span className='radio-text'>Other</span>
                  </label>

                </div>
              </div>

              <div className='input-box'>
                <input onChange={getData} value={updateFormData && updateFormData.email} name='email' type='email' placeholder='Email Address' required />
              </div>

              <button type='submit' className='cta-btn'>
                <span>EDIT ACCOUNT</span>
                <svg className='btn-arrow' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
                  <path d='M5 12h14M12 5l7 7-7 7' />
                </svg>
              </button>

            </form>
          </div>

          {/* RIGHT — IMAGE */}
          <div className='right-section'>
            <div className='image-glow' />
            <img src={User} alt='Gaming Character' />
          </div>

        </div>
      </main>
    </div>
  )
}

export default EditUpdate 