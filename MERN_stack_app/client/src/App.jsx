
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:5001/api/furniture";

function App() {
  const [furniture, setFurniture] = useState([]);

  const [name, setName] = useState("");

  const [purchasePrice, setPurchasePrice] = useState("");
  const [askingPrice, setAskingPrice] = useState("");
  const [status, setStatus] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editAskingPrice, setEditAskingPrice] = useState("");
  const [editStatus, setEditStatus] = useState("");

  // READ
  const fetchFurniture = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setFurniture(data);
  };

  useEffect(() => {
    fetchFurniture();
  }, []);

  // CREATE
  const addFurniture = async (e) => {
    e.preventDefault();

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        purchasePrice: Number(purchasePrice),
        askingPrice: Number(askingPrice),
        status
      })
    });

    setName("");
    setPurchasePrice("");
    setAskingPrice("");
    setStatus("");

    fetchFurniture();
  };

  // UPDATE
  const updateFurniture = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        askingPrice: Number(editAskingPrice),
        status: editStatus
      })
    });

    setEditingId(null);
    fetchFurniture();
  };

  // DELETE
  const deleteFurniture = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    fetchFurniture();
  };

  return (
    <div className="app">
      <header className="header">
        <h1>FlipTrack</h1>
        <p>Couch Flip Inventory Manager</p>
      </header>

      <main className="container">

        {/* ADD FURNITURE */}
        <section className="add-section">
          <h2>Add Furniture</h2>

          <form onSubmit={addFurniture}>
            <div className="form-grid">

              <div className="form-group">
                <label>Furniture Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Purchase Price ($)</label>
                <input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Asking Price ($)</label>
                <input type="number" value={askingPrice} onChange={(e) => setAskingPrice(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Status</label>
                <input value={status} onChange={(e) => setStatus(e.target.value)} />
              </div>

              <button type="submit">Add Furniture</button>

            </div>
          </form>
        </section>

        {/* FURNITURE INVENTORY */}
        <section className="inventory-section">
          <h2>Furniture Inventory</h2>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                
                <th>Purchase Price</th>
                <th>Asking Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {furniture.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  
                  <td>${item.purchasePrice}</td>

                  <td>
                    {editingId === item._id ? (
                      <input
                        value={editAskingPrice}
                        onChange={(e) => setEditAskingPrice(e.target.value)}
                      />
                    ) : (
                      `$${item.askingPrice}`
                    )}
                  </td>

                  <td>
                    {editingId === item._id ? (
                      <input
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                      />
                    ) : (
                      item.status
                    )}
                  </td>

                  <td>
                    {editingId === item._id ? (
                      <button onClick={() => updateFurniture(item._id)}>
                        Save
                      </button>
                    ) : (
                      <button onClick={() => {
                        setEditingId(item._id);
                        setEditAskingPrice(item.askingPrice);
                        setEditStatus(item.status);
                      }}>
                        Update
                      </button>
                    )}

                    <button onClick={() => deleteFurniture(item._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </section>
      </main>
    </div>
  );
}

export default App;
