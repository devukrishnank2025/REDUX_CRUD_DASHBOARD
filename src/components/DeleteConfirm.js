import React from 'react'
import './DeleteConfirm.css'
import { useDispatch } from 'react-redux'
import { deleteUser } from '../Redux/features/UserDetailSlice'

function DeleteConfirm({ onConfirm,Id,user, onCancel }) {
    const dispatch =useDispatch()


  if (!user) return null

  

  return (
    <div className='del-overlay' onClick={onCancel}>
      <div className='del-box' onClick={e => e.stopPropagation()}>

        <div className='del-icon'>🗑</div>
        <h2 className='del-title'>Delete User?</h2>
        <p className='del-msg'>Are you sure you want to delete <strong>{user}</strong>? This action cannot be undone.</p>

        <div className='del-actions'>
          <button className='del-cancel' onClick={onCancel}>Cancel</button>
          <button className='del-confirm' onClick={onConfirm}>Delete</button>
        </div>

      </div>
    </div>
  )
}

export default DeleteConfirm