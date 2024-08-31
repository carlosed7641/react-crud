import axios from 'axios'
import { User } from '../interfaces'

const API_URL = import.meta.env.VITE_API_URL

export const getUserByEmail = async (email: string) => {

    try {
        const { data } = await axios.get<User[]>(`${API_URL}/users`, { params: { email } })

        const [user] = data

        if (!user) return null

        return user
        
    } catch (error) {
        alert(`Ocurrió un error: ${error}`)
        console.error(error)
    }
}