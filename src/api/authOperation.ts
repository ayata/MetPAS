// This file will contain the actual login operation.


import appConfig from "../appconfig";
import api from "./api";
import apiController from "./apiController";

// Define the structure of the login response
interface LoginResponse {
    access_token: string;
    token_type: string;
}

// Login with email and password operation
const loginOperation = async (email: string, password: string) => {

    // Create form data
    const formData = new URLSearchParams();

    formData.append("username", email);
    formData.append("password", password);

    // Call the login API
    const response= await api.post<LoginResponse>(
        apiController.LOGIN,
        formData,
        {
            headers:{
                "Content-Type": "application/x-www-form-urlencoded",
            }
        }
    );

    return response.data;
};

// Login with microsoft operation
const microsoftLoginOperation=()=>{
    window.location.assign(`${appConfig.VITE_API_BASE_URL}${apiController.MICROSOFT_LOGIN}`)
}

export default {loginOperation,microsoftLoginOperation};
