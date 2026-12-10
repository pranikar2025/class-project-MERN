
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {
    const navigate = useNavigate();

    const [formdata, setformdata] = useState({
        email: "",
        password: ""
    });

    function handle(e) {
        setformdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    }

    async function print(e) {
        e.preventDefault();

        try {
            const response = await API.post(
                "/api/users/login",
                {
                    email: formdata.email,
                    password: formdata.password
                }
            );

            console.log("Backend response:", response.data);

            if (response.data.success === true) {
                alert("Login successful!");

                // Store token for protected routes
                localStorage.setItem("token", response.data.token);

                // Navigate to Task Management
                navigate("/tasks", {
                    state: response.data.data
                });

            } else {
                alert(response.data.message || "Login failed");
            }

        } catch (error) {
            console.log("Login error:", error);
            console.log("Backend response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#F5E6D3] via-[#F2CDBB] to-[#E8B6A1] px-4 py-10">

            <form
                onSubmit={print}
                className="w-full bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-4xl p-8 space-y-5 flex flex-col items-center"
            >

                <h1 className="font-bold text-3xl py-4">
                    LOGIN
                </h1>

                <input
                    type="email"
                    placeholder="Enter the email"
                    required
                    value={formdata.email}
                    name="email"
                    onChange={handle}
                    className="w-72 px-4 py-3 bg-white/20 backdrop-blur-md border border-white/40 rounded-3xl shadow-lg text-[#5B4636]"
                />

                <input
                    type="password"
                    placeholder="Enter the password"
                    required
                    value={formdata.password}
                    name="password"
                    onChange={handle}
                    className="w-72 px-4 py-3 bg-white/20 backdrop-blur-md border border-white/40 rounded-3xl shadow-lg text-[#5B4636]"
                />

                <button
                    type="submit"
                    className="w-25 py-3 bg-white/30 backdrop-blur-md border border-white/50 rounded-3xl text-[#5B4636] font-semibold shadow-lg"
                >
                    SUBMIT
                </button>

            </form>
        </div>
    );
}

export default Login;
