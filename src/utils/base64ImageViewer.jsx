import React from 'react';

/**
 * Mengembalikan elemen img untuk menampilkan tanda tangan dari string Base64.
 * @param {string} base64String - String Base64 dari tanda tangan.
 * @returns {React.Component} Elemen img yang menampilkan tanda tangan.
 */
export const renderBase64Image = (base64String) => {
  if (!base64String) {
    return <p>Tanda tangan tidak tersedia.</p>;
  }

  return (
    <img
      src={`data:image/png;base64,${base64String}`}
      alt="Tanda Tangan"
      style={{ width: '100px' }}
    />
  );
};