import { axiosInstanceSecondary } from "@/utils/axiosConfig";

/**
 * Mengambil data opsi SKP dari API
 * @returns {Promise<Array>} Array berisi opsi-opsi SKP
 */
const fetchSkpOptions = async () => {
  try {
    const response = await axiosInstanceSecondary.get("/skp-options");
    if (response.data.status) {
      return response.data.data.map(item => ({
        value: item.value.toString(), // Convert to string to maintain compatibility
        label: item.label,
        parent_id: item.parent_id
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching SKP options:", error);
    return [];
  }
};

export default fetchSkpOptions;