
import axios from "axios";

const API = axios.create({
  baseURL: "https://candidate-shortlisting-backend-33g3.onrender.com/",
});

export default API;
