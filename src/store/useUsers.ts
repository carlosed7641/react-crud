import { create } from 'zustand'
import { User } from '../interfaces'

interface Store {
    users: User[]
    setUsers: (users: User[]) => void
}

export const useUsers = create<Store>((set) => ({
    users: [],
    setUsers: (users) => set(() => ({ users }))
}))