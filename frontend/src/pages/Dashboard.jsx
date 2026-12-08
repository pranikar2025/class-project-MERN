import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function Dashboard() {
    const location = useLocation();
    const[userdata, setUserdata] = useState("");
    function displaydata(){
        setUserdata(location.state);
        console.log(userdata)
    }  


    const[count,setcount]=useState(0);
    useEffect(()=>{
       console.log(userdata);
    },[]) 
    const checkendpoint = async ()=>{
        const response=await API.get("\api\get");
        console.log(response.data);
    }
    return ( 
    <div>
            <button onClick={() => setcount(count + 1)}></button>
            <button onClick={checkendpoint}>click me</button>
        </div>
     );
}


export default Dashboard;