import React, { useEffect, useState } from 'react'
import './Read.css'
import User from '../images/img1.png'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, readUser } from '../Redux/features/UserDetailSlice'
import Loading from './Loading'
import ViewUser from './ViewUser'
import DeleteConfirm from './DeleteConfirm'
import { Link } from 'react-router-dom'



function Read() {


    const dispatch = useDispatch();
    const [Id, setId] = useState("");
    const [showPopup, setShowPopup] = useState(false);
    const [searchData,setSearchData]=useState("");
    const [deleteUsershow, setDeleteUsershow] = useState(false)
    const [deleteData, setDeleteData]=useState([])


    const newid = (id, e) => {
        setId(id);
        setShowPopup(true);
    }
    const deleteFunc = (id,name)=>{
        setDeleteUsershow(true);
        setDeleteData([id,name])     
    }

   const confirmDelete =  () => {
    dispatch(deleteUser(deleteData[0]));
    setDeleteUsershow(false);
    setDeleteData([])
}


    useEffect(() => {
        dispatch(readUser())

    }, [])


    const { user, loading } = useSelector((state) => state.app)



    if (loading) {
        return <Loading />
    }


    return (
        <div className='page-wrapper'>
            {showPopup && <ViewUser id={Id} setShowPopup={setShowPopup} />}
            {deleteUsershow && deleteData.length>0 && <DeleteConfirm Id={deleteData[0]} user={deleteData[1]} onConfirm={confirmDelete} onCancel={() => setDeleteUsershow(false)} />}

            <main className='read-body'>
                <section className='read-hero'>
                    <div className='hero-text'>
                        <p className='hero-eyebrow'>✦ REGISTERED MEMBERS</p>
                        <h1 className='hero-title'>User<br />Directory</h1>
                        <p className='hero-sub'>Browse and manage all registered accounts in one place.</p>
                    </div>
                    <div className='hero-image-wrap'>
                        <div className='hero-glow' />
                        <img src={User} alt='Medusa mascot' className='hero-img' />
                    </div>
                </section>
                <section className='controls-bar'>
                    <div className='search-wrap'>
                        <svg className='search-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                            <circle cx='11' cy='11' r='8' /><path d='m21 21-4.35-4.35' />
                        </svg>
                        <input
                            className='search-input'
                            type='text'
                            placeholder='Search by name or email…'
                            onChange={(e)=>{setSearchData(e.target.value)}}
                        />
                    </div>
                    <div className='count-tag'>
                        <span>{user.length} users total</span>
                    </div>
                </section>
                <section className='user-grid'>
                    {user && user.filter((ele)=>{
                        if(searchData===""){
                            return ele
                        }else{
                            return ele.name.toLowerCase().includes(searchData.toLowerCase()) || ele.email.toLowerCase().includes(searchData.toLowerCase())
                        }
                    }

                    ).map((ele, i) => (
                        <div className='user-card' key={i}>

                            <div className='card-stripe' />

                            <div className='avatar-ring'>
                                <img src={User} className='avatar-img' alt={ele.name} />
                            </div>

                            <div className='card-info'>
                                <h3 className='card-name'>{ele.name}</h3>
                                <p className='card-email'>{ele.email}</p>
                                <div className='card-meta'>
                                    <span className='meta-age'>
                                        <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                            <circle cx='12' cy='8' r='4' />
                                            <path d='M4 20c0-4 3.6-7 8-7s8 3 8 7' />
                                        </svg>
                                        Age: {ele.age}
                                    </span>
                                    <span className='gender-badge'>{ele.gender}</span>
                                </div>
                            </div>

                            <div className='card-actions'>
                                <button onClick={(e) => newid(ele.id, e)} className='action-btn view-btn' title='View'>
                                    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                        <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                                        <circle cx='12' cy='12' r='3' />
                                    </svg>
                                </button>
                                <Link to={`/edit/${ele.id}`}>
                                    <button className='action-btn edit-btn' title='Edit'>
                                        <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                            <path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
                                            <path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
                                        </svg>
                                    </button>
                                </Link>
                                


                                <button onClick={(e) => deleteFunc(ele.id,ele.name)} className='action-btn delete-btn' title='Delete'>
                                    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                                        <polyline points='3 6 5 6 21 6' />
                                        <path d='M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' />
                                        <path d='M10 11v6M14 11v6' />
                                        <path d='M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' />
                                    </svg>
                                </button>
                            </div>

                        </div>
                    ))}
                </section>
            </main>
        </div>
    )



}

export default Read







