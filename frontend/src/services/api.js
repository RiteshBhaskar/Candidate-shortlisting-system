
import axios from "axios";

const API = axios.create({
  baseURL: "https://candidate-shortlisting-backend1.onrender.com",
});

export default API;
