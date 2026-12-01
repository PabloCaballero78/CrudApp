import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:4000";
const API_URL = API_BASE + "/api/auth";

class AuthService{
    login(username,password){
        return axios
            .post(API_URL + "/signin",{
                username,
                password
            })
            .then(response =>{
                if (response.data.accessToken){
                    localStorage.setItem("user",JSON.stringify(response.data));
                }
                return response.data;
            })
    }

    register(username, email, password){
        return axios.post(API_URL + "/signup", {
            username,
            email,
            password
        });
    }

    getCurrentUser(){
        return JSON.parse(localStorage.getItem("user"));
    }

    logout() {
    localStorage.removeItem("user");
  }
}

export default new AuthService();