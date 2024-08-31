import { Outlet } from 'react-router-dom'
import { Header } from '../components'

export const UsersPage = () => {
    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}
