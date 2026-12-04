import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUser } from '../redux/features/user/user.slice'

const FetchUser = () => {
    const { user, loading, error } = useSelector(state => state.userReducer)
    console.log(user,loading,error)
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchUser())
    }, [])

    return (
        <div>FetchUser</div>
    )
}

export default FetchUser