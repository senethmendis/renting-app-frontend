import axios from "axios";

const BASE_URL = "http://localhost:3000";
const ITEM_API_URL = "/api/items";

export const getListOfItemsService = async () => {
   try {
      const response = await axios.get(BASE_URL + ITEM_API_URL);
      return response;
   } catch (error) {
      console.error("Error fetching items:", error);
      throw error;
   }
};

export const addItemService = async (itemData) => {
   try {
      const response = await axios.post(BASE_URL + ITEM_API_URL, itemData);
      return response;
   } catch (error) {
      console.error("Error adding item:", error);
      throw error;
   }
};

export const getRentItemByIdService = async (itemId) => {
   try {
      const response = await axios.get(`${BASE_URL + ITEM_API_URL}/${itemId}`);
      return response;
   } catch (error) {
      console.error("Error fetching item by ID:", error);
      throw error;
   }
};

export const editItemService = async (itemId, itemData) => {
   try {
      const response = await axios.put(
         `${BASE_URL + ITEM_API_URL}/${itemId}`,
         itemData
      );
      return response;
   } catch (error) {
      console.error("Error editing item:", error);
      throw error;
   }
};

export const deleteItemService = async (itemId) => {
   try {
      const response = await axios.delete(`${BASE_URL + ITEM_API_URL}/${itemId}`);
      return response;
   } catch (error) {
      console.error("Error deleting item:", error);
      throw error;
   }
};
