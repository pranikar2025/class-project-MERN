
/*import { useEffect, useState } from "react";
import API from "../../components/api";

function AdminDashboard() {

    const [userdata, setUserdata] = useState([]);

    useEffect(() => {

        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers");

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }

            } catch (error) {
                console.log("Error fetching users:", error);
            }
        };

        getdata();

    }, []);

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                Admin Dashboard
            </h1>

            <h2 className="text-xl font-semibold mb-4">
                User Details
            </h2>

            <table className="w-full border-collapse border border-gray-400">

                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-3">S.NO</th>
                        <th className="border p-3">USER ID</th>
                        <th className="border p-3">NAME</th>
                        <th className="border p-3">EMAIL</th>
                        <th className="border p-3">AGE</th>
                    </tr>
                </thead>

                <tbody>
                    {userdata.map((user, index) => (
                        <tr key={user._id}>
                            <td className="border p-3">{index + 1}</td>
                            <td className="border p-3">{user._id}</td>
                            <td className="border p-3">{user.name}</td>
                            <td className="border p-3">{user.email}</td>
                            <td className="border p-3">{user.age}</td>
                        </tr>
                    ))}

                    {userdata.length === 0 && (
                        <tr>
                            <td colSpan="5" className="border p-3 text-center">
                                No users found
                            </td>
                        </tr>
                    )}
                </tbody>

            </table>
        </div>
    );
}

export default AdminDashboard;*/
/*import { useEffect, useState } from "react";
import API from "../../components/api";

function Admindashboard() {
    const [userdata, setUserdata] = useState([])
    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers")

                if (response.data.success === true) {
                    setUserdata(response.data.data)
                }
            } catch (error) {
                console.log("Error fetching users:", error)
            }
        }
        getdata()
    }, [])
    return ( 
        <div>
            <h1>Admin DashBoard</h1>
            <table><thead>
   <tr>
                <th>S.NO</th>
                <th>USER</th>
                <th>NAME</th>
                <th>EMAIL_ID</th>
                <th>AGE</th>
</tr>
                </thead>

                <tbody>

                <tr key ={userdata._id}>
                    <td>{index+1}</td>
                    <td>{userdata._id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td></tr>
                    

                </tbody>
                </table>
        </div>
     );
}

export default Admindashboard;*/
function AdminDashboard() {
    return ( 
        <div className="bg-amber-200 h-screen w-full">Admin dashboard</div>
     );
}

export default AdminDashboard;