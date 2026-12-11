
import { useEffect, useState } from "react";
import API from "../components/api";

function Team() {

    const [members, setMembers] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    const emptyForm = {
        name: "",
        email: "",
        age: "",
        designation: "",
        status: "Active"
    };

    const [formData, setFormData] = useState(emptyForm);

    // GET TEAM MEMBERS
    const fetchMembers = async () => {
        try {
            setLoading(true);

            const response = await API.get("/api/team/all");
            setMembers(response.data.data || []);

        } catch (error) {
            console.log(error);
            alert("Unable to fetch team members");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // OPEN ADD FORM
    const openAddForm = () => {
        setEditId(null);
        setFormData(emptyForm);
        setShowForm(true);
    };

    // ADD OR UPDATE MEMBER
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await API.put(
                    `/api/team/update/${editId}`,
                    formData
                );
            } else {
                await API.post(
                    "/api/team/create",
                    formData
                );
            }

            setShowForm(false);
            setEditId(null);
            setFormData(emptyForm);

            await fetchMembers();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to save team member"
            );
        }
    };

    // EDIT MEMBER
    const handleEdit = (member) => {
        setEditId(member._id);

        setFormData({
            name: member.name,
            email: member.email,
            age: member.age,
            designation: member.designation,
            status: member.status
        });

        setShowForm(true);
    };

    // DELETE MEMBER
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this team member?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/api/team/delete/${id}`);
            await fetchMembers();
        } catch (error) {
            alert("Unable to delete team member");
        }
    };

    // SEARCH AND FILTER
    const filteredMembers = members.filter((member) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            member.name.toLowerCase().includes(searchText) ||
            member.email.toLowerCase().includes(searchText) ||
            member.designation.toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === "All" ||
            member.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // SUMMARY
    const totalMembers = members.length;

    const activeMembers = members.filter(
        (member) => member.status === "Active"
    ).length;

    const inactiveMembers = members.filter(
        (member) => member.status === "Inactive"
    ).length;

    // GET INITIALS
    const getInitials = (name) => {
        return name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();
    };

    return (

        <div className="min-h-screen bg-[#0b1020] p-4 text-white md:p-8">

            <div className="mx-auto max-w-7xl">

                {/* HEADER */}
                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div>
                        <p className="mb-2 text-sm font-medium tracking-widest text-violet-400">
                            WORKSPACE / MANAGEMENT
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                            Team Management
                        </h1>

                        <p className="mt-2 text-sm text-slate-400">
                            Manage your people, roles and team information.
                        </p>
                    </div>

                    <button
                        onClick={openAddForm}
                        className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 font-semibold shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:from-violet-500 hover:to-indigo-500"
                    >
                        + Add Team Member
                    </button>

                </div>


                {/* SUMMARY CARDS */}
                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/15 to-[#171d32] p-6">

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-400">
                                    Total Members
                                </p>

                                <h2 className="mt-3 text-3xl font-bold">
                                    {totalMembers}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 text-2xl">
                                👥
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-violet-300">
                            All registered team members
                        </p>

                    </div>


                    <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/15 to-[#171d32] p-6">

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-400">
                                    Active Members
                                </p>

                                <h2 className="mt-3 text-3xl font-bold">
                                    {activeMembers}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-2xl">
                                ✓
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-emerald-300">
                            Currently active in the team
                        </p>

                    </div>


                    <div className="rounded-2xl border border-rose-500/20 bg-gradient-to-br from-rose-500/15 to-[#171d32] p-6">

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-400">
                                    Inactive Members
                                </p>

                                <h2 className="mt-3 text-3xl font-bold">
                                    {inactiveMembers}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/20 text-2xl">
                                ◷
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-rose-300">
                            Currently inactive members
                        </p>

                    </div>

                </div>


                {/* TEAM DIRECTORY */}
                <div className="rounded-2xl border border-slate-700/60 bg-[#131a2c] p-5 md:p-7">

                    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">

                        <div>
                            <h2 className="text-xl font-semibold">
                                Team Directory
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                View and manage all team members.
                            </p>
                        </div>

                        <span className="w-fit rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                            {filteredMembers.length} Members
                        </span>

                    </div>


                    {/* SEARCH AND FILTER */}
                    <div className="mb-7 flex flex-col gap-3 md:flex-row">

                        <div className="flex flex-1 items-center rounded-xl border border-slate-700 bg-[#0d1424] px-4">

                            <span className="mr-3 text-lg text-slate-400">
                                ⌕
                            </span>

                            <input
                                type="text"
                                placeholder="Search name, email or designation..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
                            />

                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-xl border border-slate-700 bg-[#0d1424] px-4 py-3 text-sm text-slate-300 outline-none focus:border-violet-500"
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>

                    </div>


                    {/* MEMBER CARDS */}
                    {loading ? (

                        <div className="py-16 text-center text-slate-400">
                            Loading team members...
                        </div>

                    ) : filteredMembers.length === 0 ? (

                        <div className="rounded-xl border border-dashed border-slate-700 py-16 text-center">

                            <div className="mb-4 text-4xl">👥</div>

                            <h3 className="text-lg font-semibold">
                                No team members found
                            </h3>

                            <p className="mt-2 text-sm text-slate-400">
                                Add a new member or change your search.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                            {filteredMembers.map((member, index) => (

                                <div
                                    key={member._id}
                                    className="group rounded-2xl border border-slate-700/70 bg-[#0e1628] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/20"
                                >

                                    {/* MEMBER HEADER */}
                                    <div className="flex items-center justify-between">

                                        <div className="flex items-center gap-3">

                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-lg font-bold shadow-lg shadow-violet-900/30">
                                                {getInitials(member.name)}
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-white">
                                                    {member.name}
                                                </h3>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    Team Member #{index + 1}
                                                </p>
                                            </div>

                                        </div>

                                        <span className={
                                            member.status === "Active"
                                                ? "rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400"
                                                : "rounded-full border border-rose-500/20 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-400"
                                        }>
                                            {member.status}
                                        </span>

                                    </div>


                                    {/* MEMBER DETAILS */}
                                    <div className="my-5 space-y-4 border-y border-slate-700/60 py-5">

                                        <div>
                                            <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
                                                Email Address
                                            </p>

                                            <p className="break-all text-sm text-slate-300">
                                                {member.email}
                                            </p>
                                        </div>

                                        <div className="flex justify-between gap-3">

                                            <div>
                                                <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
                                                    Designation
                                                </p>

                                                <p className="text-sm font-medium text-violet-300">
                                                    {member.designation}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
                                                    Age
                                                </p>

                                                <p className="text-sm text-slate-300">
                                                    {member.age} years
                                                </p>
                                            </div>

                                        </div>

                                    </div>


                                    {/* ACTIONS */}
                                    <div className="flex gap-3">

                                        <button
                                            onClick={() => handleEdit(member)}
                                            className="flex-1 rounded-lg border border-violet-500/30 bg-violet-500/10 py-2.5 text-sm font-medium text-violet-300 transition hover:bg-violet-500 hover:text-white"
                                        >
                                            Edit Details
                                        </button>

                                        <button
                                            onClick={() => handleDelete(member._id)}
                                            className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm font-medium text-rose-400 transition hover:bg-rose-500 hover:text-white"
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


            {/* ADD / EDIT MODAL */}
            {showForm && (

                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">

                    <div className="my-auto w-full max-w-lg rounded-2xl border border-slate-700 bg-[#151d30] p-6 shadow-2xl md:p-8">

                        <div className="mb-6 flex items-center justify-between">

                            <div>
                                <h2 className="text-2xl font-bold">
                                    {editId ? "Edit Member" : "Add Team Member"}
                                </h2>

                                <p className="mt-1 text-sm text-slate-400">
                                    Enter the team member information.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowForm(false)}
                                className="rounded-lg bg-slate-800 px-3 py-2 text-slate-400 transition hover:bg-rose-500/20 hover:text-rose-400"
                            >
                                ✕
                            </button>

                        </div>


                        <form onSubmit={handleSubmit} className="space-y-4">

                            <div>
                                <label className="mb-2 block text-sm text-slate-300">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                    className="w-full rounded-xl border border-slate-700 bg-[#0c1424] px-4 py-3 text-white outline-none transition focus:border-violet-500"
                                />
                            </div>


                            <div>
                                <label className="mb-2 block text-sm text-slate-300">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    required
                                    className="w-full rounded-xl border border-slate-700 bg-[#0c1424] px-4 py-3 text-white outline-none transition focus:border-violet-500"
                                />
                            </div>


                            <div className="grid grid-cols-2 gap-4">

                                <div>
                                    <label className="mb-2 block text-sm text-slate-300">
                                        Age
                                    </label>

                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        min="18"
                                        placeholder="Age"
                                        required
                                        className="w-full rounded-xl border border-slate-700 bg-[#0c1424] px-4 py-3 text-white outline-none focus:border-violet-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-300">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-700 bg-[#0c1424] px-4 py-3 text-white outline-none focus:border-violet-500"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>

                            </div>


                            <div>
                                <label className="mb-2 block text-sm text-slate-300">
                                    Designation
                                </label>

                                <input
                                    type="text"
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    placeholder="Example: Frontend Developer"
                                    required
                                    className="w-full rounded-xl border border-slate-700 bg-[#0c1424] px-4 py-3 text-white outline-none focus:border-violet-500"
                                />
                            </div>


                            <div className="flex gap-3 pt-4">

                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="flex-1 rounded-xl border border-slate-600 py-3 font-medium text-slate-300 transition hover:bg-slate-800"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:from-violet-500 hover:to-indigo-500"
                                >
                                    {editId ? "Save Changes" : "Add Member"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Team;
