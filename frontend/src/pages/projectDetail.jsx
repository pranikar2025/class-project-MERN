
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../components/api";

function ProjectDetails() {
    const { projectId } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProjectDetails = async () => {
            try {
                const token = localStorage.getItem("token");

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                // Get selected project details
                const projectResponse = await API.get(
                    `/api/projects/${projectId}`,
                    config
                );

                setProject(projectResponse.data.data);

                // Get tasks belonging to this project
                const taskResponse = await API.get(
                    `/api/tasks/project/${projectId}`,
                    config
                );

                setTasks(taskResponse.data.data);

            } catch (error) {
                console.log(error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load project details"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProjectDetails();
    }, [projectId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-violet-50">
                <p className="text-violet-700 font-semibold">
                    Loading project details...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-violet-50">
                <p className="text-red-600 mb-4">{error}</p>

                <button
                    onClick={() => navigate("/project")}
                    className="bg-violet-600 text-white px-5 py-2 rounded-lg"
                >
                    Back to Projects
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-violet-50 p-6 md:p-10">

            <button
                onClick={() => navigate("/project")}
                className="text-violet-700 font-semibold mb-6 hover:text-violet-900"
            >
                ← Back to Projects
            </button>

            {/* Project Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100 mb-8">

                <p className="text-sm text-violet-600 font-semibold mb-2">
                    PROJECT DETAILS
                </p>

                <h1 className="text-3xl font-bold text-gray-800">
                    {project?.projectName}
                </h1>

                <p className="text-gray-500 mt-3">
                    {project?.description}
                </p>

                <div className="mt-5">
                    <span className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-medium">
                        {project?.status}
                    </span>
                </div>
            </div>

            {/* Tasks Section */}
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        Project Tasks
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                        Tasks created under this project
                    </p>
                </div>

                <span className="bg-violet-600 text-white px-4 py-2 rounded-lg text-sm">
                    {tasks.length} Tasks
                </span>
            </div>

            {tasks.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-violet-100">
                    <h3 className="text-lg font-semibold text-gray-700">
                        No tasks available
                    </h3>

                    <p className="text-gray-500 mt-2">
                        No tasks have been created for this project yet.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                    {tasks.map((task) => (
                        <div
                            key={task._id}
                            onClick={() => navigate(`/tasks/${task._id}`)}
                            className="bg-white p-6 rounded-2xl border border-violet-100 shadow-sm hover:shadow-md hover:border-violet-300 cursor-pointer transition"
                        >
                            <div className="flex justify-between items-start gap-3">

                                <h3 className="text-lg font-bold text-gray-800">
                                    {task.title}
                                </h3>

                                <span className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full">
                                    {task.status}
                                </span>
                            </div>

                            <p className="text-gray-500 text-sm mt-3">
                                {task.description || "No description available"}
                            </p>

                            <div className="mt-5 flex justify-between items-center">
                                <span className="text-sm text-gray-500">
                                    Priority: {task.priority}
                                </span>

                                <span className="text-violet-700 text-sm font-semibold">
                                    View Members →
                                </span>
                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default ProjectDetails;
