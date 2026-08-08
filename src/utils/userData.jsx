// Fungsi untuk mendapatkan data pengguna tertentu dari localStorage
export const getPegawaiId = () => localStorage.getItem('pegawaiId') || '';
export const getNip = () => localStorage.getItem('nip') || '';
export const getNama = () => localStorage.getItem('nama') || '';
export const getHp = () => localStorage.getItem('hp') || '';
export const getNamaUnit = () => localStorage.getItem('namaUnit') || '';
export const getJabatan = () => localStorage.getItem('jabatan') || '';
export const getLinkFoto = () => localStorage.getItem('linkFoto') || '';

// Fungsi untuk menyimpan data pengguna ke localStorage
export const setUserData = (userData) => {
  localStorage.setItem('pegawaiId', userData.PEGAWAI_ID);
  localStorage.setItem('nip', userData.NIP);
  localStorage.setItem('nama', userData.NAMA);
  localStorage.setItem('hp', userData.HP);
  localStorage.setItem('namaUnit', userData.NAMAUNIT);
  localStorage.setItem('jabatan', userData.JABATAN);
  localStorage.setItem('linkFoto', userData.LINK);
};

// Dan fungsi untuk membersihkan data pengguna dari localStorage saat logout
export const clearUserData = () => {
  localStorage.removeItem('pegawaiId');
  localStorage.removeItem('nip');
  localStorage.removeItem('nama');
  localStorage.removeItem('hp');
  localStorage.removeItem('namaUnit');
  localStorage.removeItem('jabatan');
  localStorage.removeItem('linkFoto');
};

// Fungsi untuk memformat nama
export const getFormattedName = () => {
    const nama = getNama();
    const namaParts = nama.split(' ');
    const formattedName = namaParts.slice(0, 2).join(' ').replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
    return formattedName;
  };