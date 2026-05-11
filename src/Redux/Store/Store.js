import { configureStore} from '@reduxjs/toolkit'
import  userDetail  from '../features/UserDetailSlice'

export default configureStore({
    reducer:{
        app:userDetail

    }
})