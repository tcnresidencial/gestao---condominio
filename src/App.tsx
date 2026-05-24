import React, { useState } from 'react';

export default function App() {
  const [apartments, setApartments] = useState([
    { id: '101', tenant: 'João Silva', phone: '5511999999999' },
    { id: '102', tenant: 'Maria Souza', phone: '5511999999999' },
  ]);

  const addApt = () => {
    const id = prompt("Número do Apto:");
    const tenant = prompt("Nome do Inquilino:");
    if (id && tenant) {
      setApartments([...apartments, { id, tenant, phone: '5511999999999' }]);
    }
  };

  const removeApt = (id: string) => {
    setApartments(apartments.filter(apt => apt.id !== id));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Gestão de Condomínio</h1>
      <button onClick={addApt} style={{ marginBottom: '20px', padding: '10px' }}>+ Adicionar Apartamento</button>
      
      {apartments.map(apt => (
        <div key={apt.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '8px' }}>
          <h3>Apto {apt.id} - {apt.tenant}</h3>
          <button onClick={() => removeApt(apt.id)} style={{ backgroundColor: '#ffcccc', border: 'none', padding: '5px' }}>Excluir</button>
        </div>
      ))}
    </div>
  );
}