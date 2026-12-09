import axios from "axios";

const API = axios.create({
    baseURL:  "https://class-project-mern-p6hp.vercel.app"
});

export default API;