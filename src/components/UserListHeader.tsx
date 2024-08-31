import { useOrder } from '../store'
import { ORDER_OPTIONS } from '../utils'

interface UserListHeaderProps {
    quantity: number
}

export const UserListHeader = ({ quantity }: UserListHeaderProps) => {

    const { order, setOrder } = useOrder()

    const handleOrderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setOrder(e.target.value)
        localStorage.setItem('user-order', e.target.value)
    }

    return (
        <>
            <div className="flex justify-between py-5">
                <h2 className="text-[color:#1f1f78] text-2xl font-bold">Lista de usuarios ({quantity})</h2>
                <p>
                    <b className="mr-1">Ordenar por:</b>
                    <select className="border border-solid border-black" defaultValue={order} onChange={handleOrderChange}>
                        <option value="" disabled></option>
                        {Object.values(ORDER_OPTIONS).map((option, index) => (
                            <option key={index}>{option}</option>
                        ))}
                    </select>
                </p>
            </div>
            <div>
                <div className="p-5 bg-[color:#1f1f78] text-white font-bold flex justify-between items-center">
                    <span className="w-1/5 flex flex-wrap">Nombre</span>
                    <span className="w-1/5 flex flex-wrap">Correo</span>
                    <span className="w-1/5 flex flex-wrap">Edad</span>
                    <span className="w-1/5 flex flex-wrap">Trabajo</span>
                    <span className="w-1/5 flex flex-wrap">Acciones</span>
                </div>
            </div>
        </>
    )
}
