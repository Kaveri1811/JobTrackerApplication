import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDashboardStats } from "../services/dashboardService";
import Navbar from "../components/Navbar";

function Dashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalApplications: 0,
        applied: 0,
        technicalRound: 0,
        hrRound: 0,
        managerialRound: 0,
        offerReceived: 0,
        selected: 0,
        rejected: 0,
        withdrawn: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboardStats();

            setStats(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load dashboard");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center text-2xl font-semibold">
                Loading Dashboard...
            </div>
        );
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-100 p-8">

                <div className="max-w-7xl mx-auto">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Welcome, {localStorage.getItem("name")} 👋
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Here's your application overview.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

                        <Card title="Total Applications" value={stats.totalApplications} color="text-blue-600" />
                        <Card title="Applied" value={stats.applied} color="text-indigo-600" />
                        <Card title="Technical Round" value={stats.technicalRound} color="text-yellow-500" />
                        <Card title="HR Round" value={stats.hrRound} color="text-cyan-600" />
                        <Card title="Managerial Round" value={stats.managerialRound} color="text-orange-500" />
                        <Card title="Offer Received" value={stats.offerReceived} color="text-purple-600" />
                        <Card title="Selected" value={stats.selected} color="text-green-600" />
                        <Card title="Rejected" value={stats.rejected} color="text-red-600" />
                        <Card title="Withdrawn" value={stats.withdrawn} color="text-gray-600" />

                    </div>

                    <div className="mt-10">

                        <button
                            onClick={() => navigate("/applications")}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
                        >
                            View Applications
                        </button>

                    </div>

                </div>

            </div>
        </>
    );
}

function Card({ title, value, color }) {

    return (

        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">

            <h2 className="text-gray-500 font-medium">
                {title}
            </h2>

            <p className={`text-4xl font-bold mt-4 ${color}`}>
                {value}
            </p>

        </div>

    );

}

export default Dashboard;