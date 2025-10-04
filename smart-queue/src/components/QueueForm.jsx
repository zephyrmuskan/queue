import React, { useState } from "react";

const QueueForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [serviceType, setServiceType] = useState("Hospital");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name, serviceType);
    setName("");
  };

  return (
    <form className="queue-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <select
        value={serviceType}
        onChange={(e) => setServiceType(e.target.value)}
      >
        <option value="Hospital">Hospital</option>
        <option value="Salon">Salon</option>
        <option value="Bank">Bank</option>
      </select>
      <button type="submit">Join Queue</button>
    </form>
  );
};

export default QueueForm;
