import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { getUserByEmail } from '../api'
import { useForm } from '../hooks'

enum Type { PASSWORD = 'password', TEXT = 'text' }

export const LoginPage = () => {

    const [type, setType] = useState(Type.PASSWORD)
    const [loading , setLoading] = useState(false)
    const navigate = useNavigate()
    const { values, handleChange } = useForm({ email: 'carloscastro@gmail.com', password: 'Junior11' })
    const token = localStorage.getItem('token-react')

    if (token) return <Navigate to="/" replace={true} />

    const onLogin = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault()

        setLoading(true)

        const { email, password } = values

        if (!email.length || !password.length) {
            setLoading(false)
            alert('Los campos son requeridos')
            return
        }
        
        const user = await getUserByEmail(email)

        if (user) {

            if (user.password !== password) {
                setLoading(false)
                alert('Usuario o contraseña incorrectos')
                return
            }
            
            localStorage.setItem('token-react', 'ABC123')
            localStorage.setItem('current-user', JSON.stringify(user))
            setLoading(false)
            navigate('/', { replace: true })
            return
        }

        setLoading(false)
        alert('Usuario o contraseña incorrectos')
        return

    }

    return (
        <div className="h-screen flex justify-center items-center bg-cyan-200 p-3">
            <form onSubmit={onLogin} className="w-full bg-white max-w-[400px] flex flex-col gap-4 rounded-md shadow-md p-5">
                <label className="flex flex-col gap-3">
                    Email
                    <input onChange={handleChange} name="email" value={values.email} className="rounded-md border border-solid border-[color:#ccc] p-2.5" type="email" placeholder="Escriba su email" />
                </label>
                <label className="flex flex-col gap-3 relative">
                    Contraseña
                    <input onChange={handleChange} name="password" value={values.password} className="rounded-md border border-solid border-[color:#ccc] p-2.5" type={type} placeholder="Escriba su contraseña" />
                    <span className="cursor-pointer absolute bottom-[10px] right-[10px]" onClick={() => setType(type == Type.TEXT ? Type.PASSWORD : Type.TEXT)}>Mostrar</span>
                </label>
                <button className="bg-blue-600 p-2 text-white font-bold rounded uppercase disabled:opacity-60 disabled:cursor-not-allowed" disabled={loading}>
                    Iniciar sesión
                </button>
            </form>
        </div>
    )
}
