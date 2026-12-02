import axios from "axios";
import appConfig from "../appconfig";

const api=axios.create({
    baseURL:appConfig.VITE_API_BASE_URL,
    headers:{
        "Content-Type":"application/json",      //This tells FastAPI that we're sending JSON data
    }
})

export default api;