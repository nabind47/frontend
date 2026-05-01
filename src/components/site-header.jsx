import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { useAuthStore } from '../store/auth-store'
import api from '../utils/api'
import { CommonButton } from './common/common-button'

const SiteHeader = () => {
    const token = useAuthStore(state => state.token)
    const clearToken = useAuthStore(state => state.clearToken)

    const [isLoading, setIsLoading] = useState(false)
    const [data, setData] = useState([])


    async function fetchProfile() {
        try {
            setIsLoading(true)
            const response = await api.get("/users/profile")
            setData(response.data)
        } catch {
            setData([])
        }
        finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchProfile()
    }, [])


    function handleLogout() {
        clearToken()
    }


    return (
        <header className="container mx-auto h-12 border-b flex items-center justify-between">
            <h1>Main Layout</h1>

            <nav className="flex items-center list-none gap-2">
                <li>
                    <NavLink to="/" className="hover:underline" className={({ isActive }) =>
                        isActive ? "text-red-500" : "text-black"
                    }>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/products" className="hover:underline" className={({ isActive }) =>
                        isActive ? "text-red-500" : "text-black"
                    }>
                        Products
                    </NavLink>
                </li>

                {!token ? (
                    <li>
                        <NavLink to="/login" className="hover:underline" className={({ isActive }) =>
                            isActive ? "text-red-500" : "text-black"
                        }>
                            Login
                        </NavLink>
                    </li>

                ) : <CommonButton title="Logout" onClick={handleLogout} />}
            </nav>
        </header>
    )
}

export default SiteHeader