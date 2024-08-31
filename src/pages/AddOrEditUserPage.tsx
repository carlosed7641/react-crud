import { Suspense, useEffect } from 'react'
import { useForm } from '../hooks'
import { useNavigate, useParams } from 'react-router-dom'
import { createUser, getUserById, updateUser } from '../api'
import { INITIAL_USER_FORM } from '../utils'
import { User, UserForm } from '../interfaces'

interface AddOrEditUserPageProps {
    isEditMode?: boolean
}

export const AddOrEditUserPage = ({ isEditMode = false }: AddOrEditUserPageProps) => {

    const { values, setValues, handleChange } = useForm<UserForm>(INITIAL_USER_FORM)
    const { id } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (isEditMode) {
            fetchUser()
            return
        }

        setValues(INITIAL_USER_FORM)

    }, [isEditMode, id]) // eslint-disable-line

    const fetchUser = async () => {
        const user = await getUserById(id!)
        if (!user) navigate('/', { replace: true })
        setValues(user!)
    }

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!values.name || !values.email || !values.age || !values.job) return

        const age = Number(values.age)
        const user = { ...values, age } as User

        if (isEditMode) {
            await updateUser(user)
            navigate('/', { replace: true })
        } else {
            const newUser: User = {
                ...user,
                id: Math.random().toString(36).substring(2),
                password: '123456'
            }
            
            await createUser(newUser)
            navigate('/', { replace: true })
        }
    }

    return (
        <Suspense fallback={<div>Cargando...</div>}>
            <section className="bg-[color:#d1e2f5] h-screen flex items-center justify-center flex-col p-3">
                <h2 className="text-[color:#1f1f78] text-2xl font-bold my-5">{isEditMode ? 'Editar' : 'Agregar'} usuario</h2>
                <form onSubmit={onSubmit} className="flex flex-col bg-white w-full max-w-[390px] p-5 gap-4 rounded-md shadow-md">
                    <label className="flex flex-col gap-3">
                        Nombre
                        <input onChange={handleChange} value={values.name} name="name" className="rounded-md border border-solid border-[color:#ccc] p-2.5 text-sm" type="text" placeholder="Escriba su email" />
                    </label>
                    <label className="flex flex-col gap-3">
                        Correo
                        <input onChange={handleChange} value={values.email} name="email" className="rounded-md border border-solid border-[color:#ccc] p-2.5 text-sm" type="email" placeholder="Escriba su correo" />
                    </label>
                    <label className="flex flex-col gap-3">
                        Edad
                        <input onChange={handleChange} value={values.age} name="age" className="rounded-md border border-solid border-[color:#ccc] p-2.5 text-sm" type="number " placeholder="Escriba su edad" />
                    </label>
                    <label className="flex flex-col gap-3">
                        Cargo
                        <input onChange={handleChange} value={values.job} name="job" className="rounded-md border border-solid border-[color:#ccc] p-2.5 text-sm" type="text" placeholder="Escriba su cargo" />
                    </label>
                    <button className="bg-blue-600 p-2 text-white font-bold rounded uppercase">
                        {isEditMode ? 'Editar' : 'Agregar'}
                    </button>
                </form>
            </section>
        </Suspense>
    )
}
