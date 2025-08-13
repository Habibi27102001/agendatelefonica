import React, { useState } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const addContact = (e) => {
    e.preventDefault();
    if (name.trim() !== "" && phone.trim() !== "") {
      setContacts([...contacts, { name, phone }]);
      setName("");
      setPhone("");
    }
  };

  const removeContact = (index) => {
    const newContacts = contacts.filter((_, i) => i !== index);
    setContacts(newContacts);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex flex-col items-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Agenda Telefonică
        </h1>

        {/* Formular adăugare contact */}
        <form onSubmit={addContact} className="flex flex-col gap-4 mb-6">
          <input
            type="text"
            placeholder="Nume"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            placeholder="Număr de telefon"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 shadow-md transition"
          >
            Adaugă contact
          </button>
        </form>

        {/* Lista contacte */}
        <div>
          {contacts.length === 0 ? (
            <p className="text-gray-500 text-center">Nu există contacte.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {contacts.map((contact, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg shadow hover:bg-gray-100 transition"
                >
                  <div>
                    <p className="font-medium text-gray-800">{contact.name}</p>
                    <p className="text-gray-600">{contact.phone}</p>
                  </div>
                  <button
                    onClick={() => removeContact(index)}
                    className="text-red-500 font-bold hover:text-red-700 transition"
                  >
                    Șterge
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
