import { Link, useNavigate } from 'react-router-dom'
import { useCurrentUser } from '../store'

export const Header = () => {

    const navigate = useNavigate()
    const { setUser } = useCurrentUser()

    const onLogout = () => {
        localStorage.removeItem('token-react')
        localStorage.removeItem('current-user')
        setUser(null)
        navigate('login', { replace: true })
    }
    return (
        <header className="bg-[color:#89b4df] p-5 flex justify-between shadow-md text-white font-bold">
            <Link to="/">Empleados</Link>
            <Link to="/users/add">Agregar Empleado</Link>
            <button onClick={onLogout}>Salir</button>
        </header>
    )
}
