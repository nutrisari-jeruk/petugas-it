// src/utils/checkTglRespon.js

export function checkTglRespon(taskData, navigate, id) {
    // Pastikan respon_petugas tidak kosong
    if (taskData?.respon_petugas?.length > 0) {
      const tglRespon = taskData.respon_petugas[0].tgl_respon;
      // Jika tgl_respon tidak ada / null / kosong -> redirect
      if (!tglRespon) {
        navigate(`/detail-tugas-hari-ini-label-one/${id}`);
      }
    }
  }
  