import { Outlet } from "react-router"

const AuthLayout = () => {
    return (
        <div className="container mx-auto flex-1 py-20">
            <Outlet />
        </div>
    )
}

export default AuthLayout