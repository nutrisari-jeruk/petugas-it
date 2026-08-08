import { axiosInstanceSecondary } from "@/utils/axiosConfig";

/**
 * Mengambil nomor perangkat dari tiket dengan ID yang diberikan.
 * @param {string} idTicket - ID tiket.
 * @returns {Promise<string>} Nomor perangkat atau string kosong jika tidak ditemukan.
 */
export const getDeviceNumber = async (idTicket) => {
  try {
    const response = await axiosInstanceSecondary.get(`/ticket/detail/${idTicket}`);
    if (response.data.status && response.data.data.length > 0) {
      return response.data.data[0].no_perangkat || "";
    }
    return "";
  } catch (error) {
    console.error("Error fetching device number:", error);
    return "";
  }
};