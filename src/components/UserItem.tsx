import { Link } from 'react-router-dom'
import { deleteUser } from '../api'
import { useCurrentUser, useUsers } from '../store'
import { User } from '../interfaces'

export const UserItem = ({ id, name, email, age, job }: User) => {

    const { user } = useCurrentUser()
    const { users, setUsers } = useUsers()
    const isCurrentUser = id === user?.id

    const onDeleteUser = async () => {

        const confirmDelete = confirm('¿Estás seguro de que deseas eliminar este usuario?')

        if (!confirmDelete) return
        
        try {
            await deleteUser(id)
            const usersList = users.filter(user => user.id !== id)
            setUsers(usersList)    
        } catch {
            alert('Error al eliminar el usuario')
        }
    }

    return (
        <li className="p-2.5 border-b border-solid border-[color:#ccc] flex justify-between items-center">
            <span className="w-1/5 flex flex-wrap">
                {name} {isCurrentUser && '(Tú)'}
            </span>
            <span className="w-1/5 flex flex-wrap">{email}</span>
            <span className="w-1/5 flex flex-wrap">{age}</span>
            <span className="w-1/5 flex flex-wrap">{job}</span>
            <div className="w-1/5 flex flex-wrap gap-3 text-white">
                <Link to={`/users/edit/${id}`} className="py-1 px-2 bg-[color:#1f1f78]">Editar</Link>
                {
                    !isCurrentUser &&
                    <button onClick={onDeleteUser} className="py-1 px-2 bg-red-600">Eliminar</button>
                }
            </div>
        </li>
    )
}
