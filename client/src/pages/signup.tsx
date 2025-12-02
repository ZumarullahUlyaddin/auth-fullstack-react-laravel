import { useEffect, useState, type FormEvent } from "react"
import { createUser, validateEmail, validateUsernane } from "../api/user"

const signup = () => {
    const [form, setForm] = useState({ username: "", email: "", password: "", rememberme: false })
    const [message, setMessage] = useState({ username: "", email: "", password: "" })
    const [isDisabled, setIsDisabled] = useState(true)
    const [ok, setOk] = useState({ username: false, email: false, password: false })
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        createUser(form).then((data) => { console.log(data) })
    }
    const isEmail = (email: string) => {
        return /^[a-zA-Z0-9]+@gmail\.com$/.test(email)
    }

    useEffect(() => {
        if (form.username !== "") {
            const delay = setTimeout(() => {
                validateUsernane(form.username).then((data) => {
                    setMessage((prev) => ({ ...prev, username: data.isUsernameAvailable }))
                    if (data.isUsernameAvailable === "Username Tersedia") {
                        setOk((prev) => ({ ...prev, username: true }))
                    } else {
                        setOk((prev) => ({ ...prev, username: false }))
                    }
                })
            }, 1000);
            return () => clearTimeout(delay)
        } else {
            setMessage((prev) => ({ ...prev, username: "" }))
            setOk((prev) => ({ ...prev, username: false }))
        }
    }, [form.username])

    useEffect(() => {
        if (form.email !== "") {
            if (isEmail(form.email)) {
                const delay = setTimeout(() => {
                    validateEmail(form.email).then((data) => {
                        setMessage((prev) => ({ ...prev, email: data.isEmailAvailable }))
                        if (data.isEmailAvailable === "Email tersedia") {
                            setOk((prev) => ({ ...prev, email: true }))
                        } else {
                            setOk((prev) => ({ ...prev, email: false }))
                        }
                    })
                }, 1000);
                return () => clearTimeout(delay)
            } else {
                setMessage((prev) => ({ ...prev, email: "Email harus @gmail.com" }))
                setOk((prev) => ({ ...prev, email: false }))
            }
        } else {
            setMessage((prev) => ({ ...prev, email: "" }))
            setOk((prev) => ({ ...prev, email: false }))
        }
    }, [form.email])    

    useEffect(() => {
        if (form.password !== "") {
            const delay = setTimeout(() => {
                if (form.password.length > 4) {
                    setMessage((prev) => ({ ...prev, password: "Password Valid" }))
                    setOk((prev) => ({ ...prev, password: true }))
                } else {
                    setMessage((prev) => ({ ...prev, password: "Password tidak boleh kurang dari 4" }))
                    setOk((prev) => ({ ...prev, password: false }))
                }
            }, 1000);
            return () => clearTimeout(delay)
        } else {
            setMessage((prev) => ({ ...prev, password: "" }))
        }
    }, [form.password])

    useEffect(() => {
        setIsDisabled(!(ok.username && ok.email && ok.password))
    }, [ok.username, ok.email, ok.password])

    return (
        <div className="grid place-items-center min-h-screen">
            <form onSubmit={handleSubmit} className="border h-100 p-20 flex flex-col gap-5 w-max">
                <div className="flex flex-row">
                    <label htmlFor="username">Username: </label>
                    <input className="border" id="username" type="text" onChange={(e) => setForm({ ...form, username: e.target.value })} />
                    {message.username}
                </div>
                <div className="flex flex-row">
                    <label htmlFor="email">Email: </label>
                    <input className="border" id="email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    {message.email}
                </div>
                <div className="flex flex-row">
                    <label htmlFor="password">Password: </label>
                    <input className="border" id="password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
                    {message.password}
                </div>
                <div>
                    <label htmlFor="rememberme">Remember me: </label>
                    <input className="border cursor-pointer" id="rememberme" type="checkbox" onChange={(e) => setForm({ ...form, rememberme: e.target.checked })} />
                </div>
                <button disabled={isDisabled} type="submit" className="disabled:cursor-not-allowed cursor-pointer w-fit self-center">Submit</button>
            </form>
        </div>
    )
}

export default signup