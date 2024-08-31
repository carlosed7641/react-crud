import { User } from '../interfaces'
import { ORDER_OPTIONS } from '../utils'

export const orderUsers = (userList: User[], order: string) => {

    const orderedUsers = [...userList]

    switch (order) {
        case ORDER_OPTIONS.NAME:
            return orderedUsers.sort((a, b) => a.name.localeCompare(b.name))
        case ORDER_OPTIONS.AGE_DESC:
            return orderedUsers.sort((a, b) => b.age - a.age)
        case ORDER_OPTIONS.AGE_ASC:
            return orderedUsers.sort((a, b) => a.age - b.age)
        default:
            return orderedUsers
    }
}