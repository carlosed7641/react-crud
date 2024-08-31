import { create } from 'zustand'
import { User } from '../interfaces'

interface Store {
  user: User | null,
  setUser: (currentUser: User | null) => void
}

export const useCurrentUser = create<Store>((set) => ({
  user: null,
  setUser: (currentUser) => set(() => ({ user: currentUser }))
}))
