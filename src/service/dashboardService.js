import axios from "axios";

const BASE_URL = "http://localhost:3000";
const ITEM_API_URL = "/api/dashboard";

export const getDashboardStates = async () => {
   try {
      const response = await axios.get(BASE_URL + ITEM_API_URL + "/counts");
      return response;
   } catch (error) {
      console.error("Error fetching items:", error);
      throw error;
   }
};