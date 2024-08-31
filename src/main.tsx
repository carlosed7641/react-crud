import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AddOrEditUserPage, HomePage, LoginPage, UsersPage } from './pages'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path: 'login',
    element: <LoginPage />
  },
  {
    path: 'users',
    element: <UsersPage />,
    children: [
      {
        path: 'add',
        element: <AddOrEditUserPage />
      },
      {
        path: 'edit/:id',
        element: <AddOrEditUserPage isEditMode />
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/" replace={true} />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
