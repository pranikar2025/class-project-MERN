
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Projects() {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        projectName: "",
        description: "",
        status: "Pending"
    });

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    // GET ALL PROJECTS
    const fetchProjects = async () => {
        try {
            const response = await API.get(
                "/api/projects/myprojects",
                getConfig()
            );

            setProjects(response.data.data);
        } catch (error) {
            console.log(error);
            alert("Unable to fetch projects");
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    // HANDLE FORM INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // CREATE OR UPDATE PROJECT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await API.put(
                    `/api/projects/update/${editId}`,
                    formData,
                    getConfig()
                );

                alert("Project updated successfully");
            } else {
                await API.post(
                    "/api/projects/create",
                    formData,
                    getConfig()
                );

                alert("Project created successfully");
            }

            setFormData({
                projectName: "",
                description: "",
                status: "Pending"
            });

            setEditId(null);
            setShowForm(false);

            fetchProjects();

        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    };

    // EDIT PROJECT
    const handleEdit = (project) => {
        setFormData({
            projectName: project.projectName,
            description: project.description,
            status: project.status
        });

        setEditId(project._id);
        setShowForm(true);
    };

    // DELETE PROJECT
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(
                `/api/projects/delete/${id}`,
                getConfig()
            );

            alert("Project deleted successfully");
            fetchProjects();

        } catch (error) {
            console.log(error);
            alert("Unable to delete project");
        }
    };

    // OPEN SELECTED PROJECT
    const handleProjectClick = (projectId) => {
        navigate(`/project/${projectId}`);
    };

    // SEARCH PROJECTS
    const filteredProjects = projects.filter((project) =>
        project.projectName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#f5f1fa] p-6 md:p-10">

            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-8">

                    <h1 className="text-3xl font-bold text-[#35264a]">
                        Projects
                    </h1>

                    <button
                        onClick={() => {
                            setFormData({
                                projectName: "",
                                description: "",
                                status: "Pending"
                            });

                            setEditId(null);
                            setShowForm(true);
                        }}
                        className="bg-[#7546d8] hover:bg-[#6035bd] text-white px-6 py-3 rounded-xl font-semibold shadow-md transition"
                    >
                        + Add Project
                    </button>

                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm mb-8">

                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full border border-[#e4d9f2] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#a88be8]"
                    />

                </div>

                {filteredProjects.length === 0 ? (

                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm">

                        <h2 className="text-xl font-semibold text-[#49375f]">
                            No Projects Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Add a project to get started.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {filteredProjects.map((project) => (

                            <div
                                key={project._id}
                                onClick={() => handleProjectClick(project._id)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleProjectClick(project._id);
                                    }
                                }}
                                role="button"
                                tabIndex={0}
                                className="bg-white rounded-2xl p-6 shadow-sm border border-[#eee7f6] hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
                            >

                                <div className="flex justify-between items-start gap-3 mb-4">

                                    <h2 className="text-xl font-bold text-[#35264a] break-words">
                                        {project.projectName}
                                    </h2>

                                    <span className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                                        project.status === "Completed"
                                            ? "bg-[#d9f5e8] text-[#18794e]"
                                            : project.status === "In Progress"
                                            ? "bg-[#fff0d9] text-[#a65c12]"
                                            : "bg-[#eee6fb] text-[#7546d8]"
                                    }`}>
                                        {project.status}
                                    </span>

                                </div>

                                <p className="text-gray-600 min-h-16 mb-4">
                                    {project.description}
                                </p>

                                <p className="text-sm text-[#7546d8] font-semibold mb-5">
                                    View project tasks →
                                </p>

                                <div className="flex justify-end gap-3 border-t border-[#eee7f6] pt-4">

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleEdit(project);
                                        }}
                                        className="text-[#7546d8] hover:text-[#5030a0] font-semibold"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(project._id);
                                        }}
                                        className="text-[#e45e67] hover:text-[#bd3540] font-semibold"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

            {showForm && (

                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

                    <div className="bg-white w-full max-w-lg rounded-2xl p-7 shadow-xl">

                        <div className="flex justify-between items-center mb-6">

                            <h2 className="text-2xl font-bold text-[#35264a]">
                                {editId ? "Edit Project" : "Add Project"}
                            </h2>

                            <button
                                onClick={() => setShowForm(false)}
                                className="text-gray-500 hover:text-red-500 text-2xl"
                            >
                                ×
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Project Name
                            </label>

                            <input
                                type="text"
                                name="projectName"
                                value={formData.projectName}
                                onChange={handleChange}
                                required
                                placeholder="Enter project name"
                                className="w-full border border-[#e4d9f2] rounded-xl px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-[#a88be8]"
                            />

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                placeholder="Enter project description"
                                rows="4"
                                className="w-full border border-[#e4d9f2] rounded-xl px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-[#a88be8]"
                            />

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full border border-[#e4d9f2] rounded-xl px-4 py-3 mb-6 outline-none focus:ring-2 focus:ring-[#a88be8]"
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>

                            <div className="flex justify-end gap-3">

                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="px-5 py-3 rounded-xl bg-gray-100 text-gray-700 font-semibold"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="px-5 py-3 rounded-xl bg-[#7546d8] hover:bg-[#6035bd] text-white font-semibold"
                                >
                                    {editId ? "Update Project" : "Save Project"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Projects;
