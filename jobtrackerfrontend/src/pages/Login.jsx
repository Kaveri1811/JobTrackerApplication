import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response = await axios.post(
                "http://localhost:8080/api/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("id", response.data.id);
            localStorage.setItem("name", response.data.name);
            localStorage.setItem("email", response.data.email);

            navigate("/dashboard");

        } catch (error) {

            if (error.response) {

                alert(
                    error.response.data.message ||
                    "Invalid Email or Password"
                );

            } else {

                alert("Unable to connect to server.");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4">

            <div className="grid md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full">

                {/* Left Side */}

                <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-12">

                    <h1 className="text-5xl font-bold mb-6">
                        Job Tracker
                    </h1>

                    <p className="text-lg leading-8 text-blue-100">
                        Welcome back! Continue tracking your job applications,
                        interviews, and offers from one place.
                    </p>

                </div>

                {/* Right Side */}

                <div className="p-10">

                    <h2 className="text-3xl font-bold text-gray-800 text-center">
                        Welcome Back
                    </h2>

                    <p className="text-gray-500 text-center mt-2 mb-8">
                        Login to your account
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block mb-2 font-medium">
                                Email
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="Enter your email"
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 font-medium">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                placeholder="Enter your password"
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <p className="text-center text-gray-600 mt-8">

                        Don't have an account?

                        <Link
                            to="/register"
                            className="text-blue-600 font-semibold ml-2 hover:underline"
                        >
                            Register
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Login;