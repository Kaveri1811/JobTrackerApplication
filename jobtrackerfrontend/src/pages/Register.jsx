import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {

            await axios.post(
                "http://localhost:8080/api/auth/register",
                formData
            );

            alert("Registration Successful");

            navigate("/");

        } catch (error) {

            if (error.response) {

                alert(
                    error.response.data.message ||
                    error.response.data.error ||
                    "Registration Failed"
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

                {/* Left Section */}

                <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-12">

                    <h1 className="text-5xl font-bold mb-6">
                        Job Tracker
                    </h1>

                    <p className="text-lg leading-8 text-blue-100">
                        Track every job application,
                        monitor interview progress,
                        manage offers and stay organized
                        throughout your job search.
                    </p>

                </div>

                {/* Right Section */}

                <div className="p-10">

                    <h2 className="text-3xl font-bold text-gray-800 text-center">
                        Create Account
                    </h2>

                    <p className="text-gray-500 text-center mt-2 mb-8">
                        Join Job Tracker today
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block mb-2 font-medium text-gray-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 font-medium text-gray-700">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 font-medium text-gray-700">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    <p className="text-center text-gray-600 mt-8">

                        Already have an account?

                        <Link
                            to="/"
                            className="text-blue-600 font-semibold hover:underline ml-2"
                        >
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Register;