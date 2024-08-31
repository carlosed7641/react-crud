export interface User extends UserForm {
  id: string
  password: string
}

export interface UserForm {
  name: string
  email: string
  age: number
  job: string
}
