
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function AdminLogin() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle admin login
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await API.post("/api/users/login", formData);

            const { token, user } = response.data;

            // Allow only admin users
            if (user.role !== "admin") {
                setMessage("Access denied. Admin only.");
                return;
            }

            // Store login information
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            // Navigate to Admin Dashboard
            navigate("/admin/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#111827] p-4">

            <div className="w-full max-w-md rounded-2xl bg-[#1f2937] p-8 shadow-xl">

                <h1 className="mb-2 text-center text-3xl font-bold text-white">
                    Admin Login
                </h1>

                <p className="mb-8 text-center text-gray-400">
                    Sign in to manage your ERP Portal
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="mb-5">
                        <label className="mb-2 block text-sm text-gray-300">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter admin email"
                            required
                            className="w-full rounded-lg border border-gray-600 bg-[#374151] p-3 text-white outline-none focus:border-purple-500"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="mb-2 block text-sm text-gray-300">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            required
                            className="w-full rounded-lg border border-gray-600 bg-[#374151] p-3 text-white outline-none focus:border-purple-500"
                        />
                    </div>

                    {message && (
                        <p className="mb-4 text-center text-sm text-red-400">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-purple-600 p-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AdminLogin;
