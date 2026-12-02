// // apiController.ts will handle the actual HTTP requests.


// import api from "./api";

// const postRequest = async (endpoint: string, data: URLSearchParams) => {

//     const response = await api.post(endpoint, data, {
//         headers: {
//             "Content-Type": "application/x-www-form-urlencoded",
//             // Tells FastAPI that we are sending form data (username and password), not JSON.
//         },
//     });

//     return response.data;
// };

// export default postRequest;

// This file contains all API endpoint URLs.
const apiController={
    LOGIN: "/login",
    VALIDATE_TOKEN:"/validate-token",
    LOGOUT:"/logout",

    MICROSOFT_LOGIN:"/auth/microsoft/login"
}

export default apiController