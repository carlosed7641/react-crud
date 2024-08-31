import { useCurrentUser } from '../store'

export const Greetings = () => {

const { user } = useCurrentUser()

  return (
    <h1 className="my-5 text-2xl font-bold">Bienvenido, {user?.name} </h1>
  )
}
