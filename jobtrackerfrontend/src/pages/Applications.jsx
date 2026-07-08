import { useEffect, useState } from "react";
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  searchByCompany,
  filterByStatus
} from "../services/applicationService";
import Navbar from "../components/Navbar";

function Applications() {
  const emptyForm = {
    companyName: "",
    position: "",
    location: "",
    jobLink: "",
    recruiterName: "",
    recruiterEmail: "", 
    salaryOffered: "",
    status: "APPLIED",
    appliedDate: "",
    notes: "",
  };

  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const size = 5;

  useEffect(() => {
    loadApplications();
  }, [page]);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const response = await getApplications(page, size);
      setApplications(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error(error);
      alert("Unable to fetch applications");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateApplication(editingId, formData);
        alert("Application Updated Successfully");
      } else {
        await createApplication(formData);
        alert("Application Added Successfully");
      }

      setFormData(emptyForm);
      setEditingId(null);
      loadApplications();
    } catch (error) {
      console.error(error);
      alert("Operation Failed");
    }
  };

  const handleEdit = (application) => {
    setFormData(application);
    setEditingId(application.id);
    window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await deleteApplication(id);
      alert("Application Deleted");
      loadApplications();
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSearch = async () => {

        if (search.trim() === "") {

            loadApplications();

            return;

        }

        try {

            const response = await searchByCompany(search);

            setApplications(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const handleFilter = async (status) => {

        setStatusFilter(status);

        if (status === "") {

            loadApplications();

            return;

        }

        try {

            const response = await filterByStatus(status);

            setApplications(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const previousPage = () => {

        if (page > 0)
            setPage(page - 1);

    };

    const nextPage = () => {

        if (page < totalPages - 1)
            setPage(page + 1);

    };
    const getStatusColor = (status) => {

    switch (status) {

        case "APPLIED":
            return "bg-blue-100 text-blue-700";

        case "TECHNICAL_ROUND":
            return "bg-yellow-100 text-yellow-700";

        case "HR_ROUND":
            return "bg-cyan-100 text-cyan-700";

        case "MANAGERIAL_ROUND":
            return "bg-orange-100 text-orange-700";

        case "OFFER_RECEIVED":
            return "bg-purple-100 text-purple-700";

        case "SELECTED":
            return "bg-green-100 text-green-700";

        case "REJECTED":
            return "bg-red-100 text-red-700";

        case "WITHDRAWN":
            return "bg-gray-200 text-gray-700";

        default:
            return "bg-gray-100 text-gray-700";

    }

};
if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
                Loading Applications...
            </div>
        );
    }


    return (
    <>
        <Navbar />

    <div className="min-h-screen bg-slate-100">

        <div className="max-w-7xl mx-auto px-8 py-8">

            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold text-gray-800">
                        Applications
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage all your job applications in one place.
                    </p>

                </div>

            </div>

            {/* Search & Filter */}

            <div className="bg-white rounded-2xl shadow-md p-6 mb-8">

                <div className="grid md:grid-cols-3 gap-4">

                <input
                    type="text"
                    placeholder="Search Company..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <button
                    onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                    >
                Search
                </button>

                <select
                value={statusFilter}
                onChange={(e) => handleFilter(e.target.value)}
                className="border rounded-xl px-4 py-3"
                >
                <option value="">All Status</option>
                <option value="APPLIED">Applied</option>
                <option value="TECHNICAL_ROUND">Technical Round</option>
                <option value="HR_ROUND">HR Round</option>
                <option value="MANAGERIAL_ROUND">Managerial Round</option>
                <option value="OFFER_RECEIVED">Offer Received</option>
                <option value="SELECTED">Selected</option>
                <option value="REJECTED">Rejected</option>
                <option value="WITHDRAWN">Withdrawn</option>

                </select>
                </div>
            </div>
        
        
            

            
            {/* Form */}

            <div className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h2 className="text-2xl font-bold mb-6">
        {editingId ? "Update Application" : "Add Application"}
            </h2>

                <form
                onSubmit={handleSubmit}
                className="grid md:grid-cols-2 gap-5"
                >

        <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
            required
        />

        <input
            type="text"
            name="position"
            placeholder="Position"
            value={formData.position}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
            required
        />

        <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
        />

        <input
            type="url"
            name="jobLink"
            placeholder="Job Link"
            value={formData.jobLink}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
        />

        <input
            type="text"
            name="recruiterName"
            placeholder="Recruiter Name"
            value={formData.recruiterName}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
        />

        <input
            type="email"
            name="recruiterEmail"
            placeholder="Recruiter Email"
            value={formData.recruiterEmail}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
        />

        <input
            type="number"
            name="salaryOffered"
            placeholder="Salary Offered"
            value={formData.salaryOffered}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
        />

        <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
        >
            <option value="APPLIED">Applied</option>
            <option value="TECHNICAL_ROUND">Technical Round</option>
            <option value="HR_ROUND">HR Round</option>
            <option value="MANAGERIAL_ROUND">Managerial Round</option>
            <option value="OFFER_RECEIVED">Offer Received</option>
            <option value="SELECTED">Selected</option>
            <option value="REJECTED">Rejected</option>
            <option value="WITHDRAWN">Withdrawn</option>
        </select>

        <input
            type="date"
            name="appliedDate"
            value={formData.appliedDate}
            onChange={handleChange}
            className="border rounded-xl px-4 py-3"
        />

        <textarea
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            rows="4"
            className="border rounded-xl px-4 py-3 md:col-span-2"
        />

                <div className="md:col-span-2 flex gap-4">

                           <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
            >
                        {editingId ? "Update Application" : "Add Application"}
                    </button>

                    <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl"
                    >
                Cancel
                    </button>

                </div>

            </form>

        </div>

        {/* Applications Table */}

<div className="bg-white rounded-2xl shadow-md overflow-hidden">

    <div className="overflow-x-auto">

        <table className="min-w-full">

            <thead className="bg-gray-100">

                <tr>

                    <th className="px-6 py-4 text-left">Company</th>
                    <th className="px-6 py-4 text-left">Position</th>
                    <th className="px-6 py-4 text-left">Location</th>
                    <th className="px-6 py-4 text-left">Status</th>
                    <th className="px-6 py-4 text-left">Applied Date</th>
                    <th className="px-6 py-4 text-center">Actions</th>

                </tr>

            </thead>

            <tbody>

                {applications.length === 0 ? (

                    <tr>

                        <td
                            colSpan="6"
                            className="text-center py-10 text-gray-500"
                        >
                            No Applications Found
                        </td>

                    </tr>

                ) : (

                    applications.map((application) => (

                        <tr
                            key={application.id}
                            className="border-t hover:bg-gray-50 transition"
                        >

                            <td className="px-6 py-4 font-semibold">
                                {application.companyName}
                            </td>

                            <td className="px-6 py-4">
                                {application.position}
                            </td>

                            <td className="px-6 py-4">
                                {application.location}
                            </td>

                            <td className="px-6 py-4">

                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}
                                >
                                    {application.status.replaceAll("_", " ")}
                                </span>

                            </td>

                            <td className="px-6 py-4">
                                {application.appliedDate}
                            </td>

                            <td className="px-6 py-4">

                                <div className="flex justify-center gap-2">

                                    <button
                                        onClick={() => handleEdit(application)}
                                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(application.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </td>

                        </tr>

                    ))

                )}

            </tbody>

        </table>

    </div>

</div>

        {/* Pagination */}

        <div className="flex justify-between items-center mt-8">

        <button
        onClick={previousPage}
        disabled={page === 0}
        className={`px-5 py-2 rounded-lg text-white ${
            page === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
        }`}
        >
        Previous
        </button>

        <p className="font-semibold text-gray-700">
        Page {page + 1} of {totalPages}
        </p>

        <button
        onClick={nextPage}
        disabled={page >= totalPages - 1}
        className={`px-5 py-2 rounded-lg text-white ${
            page >= totalPages - 1
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
        }`}
        >
        Next
        </button>

</div>
    </div>
</div>

        </>
    )  
}

export default Applications;