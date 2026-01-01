import axios from "axios";

export default axios.create({
  baseURL: "http://backend:3000",
  headers: {
    "Content-type": "application/json"
  }
});
