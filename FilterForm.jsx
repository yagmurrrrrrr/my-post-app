import React from 'react';

// Bu bileşen kullanıcının yazı yazarak postları filtrelemesini sağlar
const FilterForm = ({ filterText, onFilterChange }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Başlığa göre filtrele..."
        // Controlled Input: Değeri React state'inden gelir
        value={filterText}
        onChange={(e) => onFilterChange(e.target.value)}
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid #ddd',
          fontSize: '16px'
        }}
      />
    </div>
  );
};

export default FilterForm;