import { create } from 'zustand'

interface Store {
    order: string
    setOrder: (currentOrder: string) => void
}

const order = localStorage.getItem('user-order') || ''

export const useOrder = create<Store>((set) => ({
    order,
    setOrder: (currentOrder) => set(() => ({ order: currentOrder }))
}))