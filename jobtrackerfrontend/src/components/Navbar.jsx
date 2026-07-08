import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const name = localStorage.getItem("name");

    const handleLogout = () => {

        localStorage.clear();

        navigate("/");

    };

    return (

        <nav className="bg-white shadow-md">

            <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

                <Link
                    to="/dashboard"
                    className="text-2xl font-bold text-blue-600"
                >
                    💼 Job Tracker
                </Link>

                <div className="flex items-center gap-8">

                    <Link
                        to="/dashboard"
                        className="text-gray-700 hover:text-blue-600 font-medium"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/applications"
                        className="text-gray-700 hover:text-blue-600 font-medium"
                    >
                        Applications
                    </Link>

                    <span className="font-semibold text-gray-600">
                        👋 {name}
                    </span>

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;