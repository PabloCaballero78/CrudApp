import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:4000";
const API_URL = API_BASE + "/";

class AddPost{

    addpost(title,content, createdBy, img){

        return axios.post(API_URL + "post", {
            title,
            content,
            createdBy,
            img
        })
            .then(response => {
                return response.data;
            })

    }
}

export default new AddPost();