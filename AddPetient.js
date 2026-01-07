import React, { useState } from 'react';

function AddPatient({ addPatient }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addPatient({ name });
    setName('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Patient Name"
        required
      />
      <button type="submit">Add Patient</button>
    </form>
  );
}

export default AddPatient;
