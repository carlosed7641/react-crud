
import axios from 'axios'
import { User } from '../interfaces'
// import { getSuspender } from '../helpers'

const API_URL = import.meta.env.VITE_API_URL

// export const getAllUsers = () => {

//     const promise = fetch(`${API_URL}/users`)
//         .then((res) => res.json())
//         .then((data) => data as User[])

//     return getSuspender(promise)
// }

export const getAllUsers = async () => {

    try {
        const { data } = await axios.get<User[]>(`${API_URL}/users`)

        return data

    } catch {
        return null
    }
}


export const getUserById = async (id: string) => {

    try {
        const { data } = await axios.get<User>(`${API_URL}/users/${id}`)

        return data

    } catch {
        return null
    }
}

export const updateUser = (user: User) => {
    return axios.put(`${API_URL}/users/${user.id}`, user)
}

export const deleteUser = (id: string) => {
    return axios.delete(`${API_URL}/users/${id}`)
}

export const createUser = (user: User) => {
    return axios.post(`${API_URL}/users`, user)
}