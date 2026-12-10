
import React, { useEffect, useState } from "react";
import API from "../components/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [editId, setEditId] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const initialForm = {
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        dueDate: ""
    };

    const [formData, setFormData] = useState(initialForm);

    const getToken = () => {
        return localStorage.getItem("token") ||
               localStorage.getItem("accessToken");
    };

    // GET TASKS
    const getTasks = async () => {
        try {
            setLoading(true);

            const response = await API.get("/api/tasks/mytasks", {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            setTasks(response.data.tasks || []);
            setMessage("");

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || "Unable to load tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // INPUT CHANGE
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // CREATE / UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            };

            if (editId) {
                await API.put(
                    `/api/tasks/update/${editId}`,
                    formData,
                    config
                );
                setMessage("Task updated successfully");
            } else {
                await API.post(
                    "/api/tasks/create",
                    formData,
                    config
                );
                setMessage("Task created successfully");
            }

            setFormData(initialForm);
            setEditId(null);
            setShowForm(false);
            await getTasks();

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || "Unable to save task"
            );
        }
    };

    // EDIT
    const handleEdit = (task) => {
        setEditId(task._id);

        setFormData({
            title: task.title,
            description: task.description || "",
            status: task.status,
            priority: task.priority,
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().split("T")[0]
                : ""
        });

        setShowForm(true);
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await API.delete(`/api/tasks/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            setMessage("Task deleted successfully");
            await getTasks();

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || "Unable to delete task"
            );
        }
    };

    // CLOSE FORM
    const closeForm = () => {
        setShowForm(false);
        setEditId(null);
        setFormData(initialForm);
    };

    // FILTER TASKS
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch =
            task.title.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || task.status === filter;

        return matchesSearch && matchesFilter;
    });

    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const pending = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    const stats = [
        {
            title: "Total Tasks",
            value: tasks.length,
            color: "bg-indigo-50 text-indigo-600",
            icon: "▤"
        },
        {
            title: "Pending",
            value: pending,
            color: "bg-amber-50 text-amber-600",
            icon: "◷"
        },
        {
            title: "In Progress",
            value: inProgress,
            color: "bg-blue-50 text-blue-600",
            icon: "↗"
        },
        {
            title: "Completed",
            value: completed,
            color: "bg-emerald-50 text-emerald-600",
            icon: "✓"
        }
    ];

    const getStatusStyle = (status) => {
        if (status === "Completed") {
            return "bg-emerald-50 text-emerald-700";
        }
        if (status === "In Progress") {
            return "bg-blue-50 text-blue-700";
        }
        return "bg-amber-50 text-amber-700";
    };

    const getPriorityStyle = (priority) => {
        if (priority === "High") {
            return "bg-rose-50 text-rose-700";
        }
        if (priority === "Low") {
            return "bg-slate-100 text-slate-600";
        }
        return "bg-orange-50 text-orange-700";
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

            <div className="mx-auto max-w-7xl">

                {/* HEADER */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 text-sm font-medium text-indigo-600">
                            WORKSPACE / TASKS
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Task Management
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Organize your work and keep track of your progress.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditId(null);
                            setFormData(initialForm);
                            setShowForm(true);
                        }}
                        className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
                    >
                        + Create New Task
                    </button>
                </div>

                {/* MESSAGE */}
                {message && (
                    <div className="mb-5 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-700">
                        {message}
                    </div>
                )}

                {/* STATISTICS */}
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-500">
                                    {item.title}
                                </p>

                                <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${item.color}`}>
                                    {item.icon}
                                </span>
                            </div>

                            <h2 className="mt-4 text-3xl font-bold text-slate-900">
                                {item.value}
                            </h2>
                        </div>
                    ))}
                </div>

                {/* TASK SECTION */}
                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                My Tasks
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                View and manage all your tasks.
                            </p>
                        </div>

                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 lg:w-64"
                        />
                    </div>

                    {/* FILTERS */}
                    <div className="flex flex-wrap gap-2 border-b border-slate-100 px-5 py-4 sm:px-6">
                        {["All", "Pending", "In Progress", "Completed"].map((item) => (
                            <button
                                key={item}
                                onClick={() => setFilter(item)}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                    filter === item
                                        ? "bg-indigo-600 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                                }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* TASK LIST */}
                    <div className="p-5 sm:p-6">

                        {loading ? (
                            <div className="py-16 text-center text-slate-500">
                                Loading tasks...
                            </div>
                        ) : filteredTasks.length === 0 ? (
                            <div className="py-16 text-center">
                                <div className="mb-4 text-5xl">▤</div>

                                <h3 className="text-lg font-semibold text-slate-800">
                                    No tasks found
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    Create a new task to get started.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">

                                {filteredTasks.map((task) => (
                                    <div
                                        key={task._id}
                                        className="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-200 hover:shadow-md"
                                    >

                                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(task.status)}`}>
                                                {task.status}
                                            </span>

                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(task.priority)}`}>
                                                {task.priority} Priority
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold text-slate-900">
                                            {task.title}
                                        </h3>

                                        <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
                                            {task.description || "No description provided."}
                                        </p>

                                        <div className="mt-4 space-y-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
                                            <p className="break-all">
                                                <strong>Task ID:</strong> {task._id}
                                            </p>

                                            <p className="break-all">
                                                <strong>User ID:</strong> {task.userId}
                                            </p>

                                            <p>
                                                <strong>Due Date:</strong>{" "}
                                                {task.dueDate
                                                    ? new Date(task.dueDate).toLocaleDateString()
                                                    : "Not specified"}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex gap-3 border-t border-slate-100 pt-4">
                                            <button
                                                onClick={() => handleEdit(task)}
                                                className="flex-1 rounded-lg border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(task._id)}
                                                className="flex-1 rounded-lg border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                                            >
                                                Delete
                                            </button>
                                        </div>

                                    </div>
                                ))}

                            </div>
                        )}

                    </div>
                </div>

            </div>

            {/* CREATE / UPDATE MODAL */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">

                    <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">

                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">
                                    {editId ? "Update Task" : "Create New Task"}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Enter the details of your task.
                                </p>
                            </div>

                            <button
                                onClick={closeForm}
                                className="rounded-lg px-3 py-2 text-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Task Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter task title"
                                    required
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe your task..."
                                    rows="3"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
                                    >
                                        <option>Pending</option>
                                        <option>In Progress</option>
                                        <option>Completed</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Priority
                                    </label>

                                    <select
                                        name="priority"
                                        value={formData.priority}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
                                    >
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>
                                </div>

                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={formData.dueDate}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={closeForm}
                                    className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
                                >
                                    {editId ? "Save Changes" : "Create Task"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Tasks;
