import { useState } from "react"
import { useNavigate } from "react-router"
import { CommonButton } from "../../components/common/common-button"
import { useAuthStore } from "../../store/auth-store"
import api from "../../utils/api"

const LoginPage = () => {
    const navigate = useNavigate()
    const setToken = useAuthStore(state => state.setToken)

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const [emailError, setEmailError] = useState("")
    const [passwordError, setPasswordError] = useState("")


    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)


    function handleSubmit(e) {
        e.preventDefault()

        if (!email || !password) {
            setEmailError(!email ? "Email is required" : "")
            setPasswordError(!password ? "Password is required" : "")
            return
        }


        if (password.length < 5) {
            setPasswordError("Password must be at least 5 characters long")
        }
        handleLogin(email, password)
    }



    async function handleLogin(email, password) {
        try {
            setIsLoading(true)
            const response = await api.post("/users/login", { email, password })
            setToken(response.data?.accessToken)
            navigate("/", { replace: true })
        } catch (error) {
            setError(error.response?.data?.message || "An error occurred while logging in")
        }
        finally {
            setIsLoading(false)
            setEmailError("")
            setPasswordError("")
        }
    }
    // useEffect(() => {
    //     const intervalId = setInterval(() => {
    //         setEmailError("")
    //         setPasswordError("")
    //     }, 3000);

    //     return () => {
    //         clearInterval(intervalId)
    //     }
    // }, [])


    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border rounded-sm py-2 px-2" />
                {emailError && <span className="text-red-500 text-sm">{emailError}</span>}
            </div>
            <div className="flex flex-col">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} className="border rounded-sm py-2 px-2" />
                {passwordError && <span className="text-red-500 text-sm">{passwordError}</span>}
            </div>

            {error && <div className="text-red-500 text-sm">{error}</div>}

            <CommonButton type="submit" title="Login" disabled={isLoading} />
        </form>
    )
}

export default LoginPage