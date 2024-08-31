import { Suspense, useEffect } from 'react'
import { useOrder, useUsers } from '../store'
import { getAllUsers } from '../api'
import { UserListHeader } from './UserListHeader'
import { UserItem } from './UserItem'
import { orderUsers } from '../utils/orderUsers'

// const usersData = getAllUsers()

export const UserList = () => {

    // const usersResponse = usersData.read() as User[]
    const { users, setUsers } = useUsers()
    const { order } = useOrder()

    useEffect(() => {
        const orderedUsers = orderUsers(users, order)
        setUsers(orderedUsers)
    }, [order]) // eslint-disable-line

    useEffect(() => {
        const fetchUsers = async () => {
            const users = await getAllUsers()
            if (users) {
                const orderedUsers = orderUsers(users, order)
                setUsers(orderedUsers)
            }
        }

        fetchUsers()
    }, []) // eslint-disable-line 

    return (
        <Suspense fallback={<div>Cargando...</div>}>
            <UserListHeader quantity={users.length} />
            <ul>
                {
                    users.map((user, index) => (
                        <UserItem key={index}
                            {...user}
                        />
                    ))
                }
            </ul>
        </Suspense>
    )
}
