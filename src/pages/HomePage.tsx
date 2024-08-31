import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useCurrentUser } from '../store'
import { Greetings, Header, UserList } from '../components'

export const HomePage = () => {

    const { setUser } = useCurrentUser()
    const token = localStorage.getItem('token-react')

    useEffect(() => {
        const curentUser = JSON.parse(localStorage.getItem('current-user') || '{}')
        setUser(curentUser)
    }, [])  // eslint-disable-line

    if (!token) return <Navigate to="login" replace={true} />

    return (
        <>
            <Header />
            <section className="mx-5">
                <Greetings />
                <UserList />
            </section>
        </>
    )
}


