import axios from 'axios';

const reporterOptions = async (inputValue) => {
  try {
    const response = await axios.get(
      `https://api.rsudrtnotopuro.co.id/rest_master/api/v1/sdm/pegawai/nama?query=${inputValue}`
    );
    // Sesuaikan response data dengan format yang dikembalikan oleh API Anda
    return response.data.data.map(user => ({
      label: user.pegawai_nama_gelar,
      value: user.pegawai_id,
    }));
  } catch (error) {
    console.error('Error fetching reporter options:', error);
    return [];
  }
};

export default reporterOptions;
