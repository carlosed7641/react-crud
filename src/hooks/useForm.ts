import { useState } from 'react'

interface IUseForm<T> {
    values: T
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    setValues: React.Dispatch<React.SetStateAction<T>>
}

export const useForm = <T>(initialValues: T) : IUseForm<T> => {
    
  const [values, setValues] = useState(initialValues)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setValues({ ...values, [name]: value })
  }

  return { values, handleChange, setValues }
}