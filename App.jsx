import { useState } from "react";

import "./App.css";

function App() {

  const [medicines, setMedicines] =
    useState([
      {
        id: 1,
        name: "Paracetamol",
        category: "Tablet",
        stock: 120,
        price: 25,
      },
      {
        id: 2,
        name: "Amoxicillin",
        category: "Capsule",
        stock: 8,
        price: 55,
      },
      {
        id: 3,
        name: "Vitamin C",
        category: "Supplement",
        stock: 60,
        price: 100,
      },
      {
        id: 4,
        name: "Dolo 650",
        category: "Tablet",
        stock: 5,
        price: 30,
      },
      {
        id: 5,
        name: "Ibuprofen",
        category: "Painkiller",
        stock: 40,
        price: 80,
      },
      {
        id: 6,
        name: "Insulin",
        category: "Injection",
        stock: 4,
        price: 500,
      },
      {
        id: 7,
        name: "ORS",
        category: "Electrolyte",
        stock: 70,
        price: 20,
      },
    ]);

  const [medicineName, setMedicineName] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [stock, setStock] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [search, setSearch] =
    useState("");

  // Add Medicine

  const addMedicine = () => {

    if (
      medicineName === "" ||
      category === "" ||
      stock === "" ||
      price === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newMedicine = {
      id: medicines.length + 1,
      name: medicineName,
      category: category,
      stock: Number(stock),
      price: Number(price),
    };

    setMedicines([
      ...medicines,
      newMedicine,
    ]);

    setMedicineName("");
    setCategory("");
    setStock("");
    setPrice("");
  };

  // Delete Medicine

  const deleteMedicine = (id) => {

    const updated = medicines.filter(
      (item) => item.id !== id
    );

    setMedicines(updated);
  };

  // Edit Medicine

  const editMedicine = (id) => {

    const medicineToEdit =
      medicines.find(
        (item) => item.id === id
      );

    const updatedName = prompt(
      "Enter Medicine Name",
      medicineToEdit.name
    );

    const updatedCategory = prompt(
      "Enter Category",
      medicineToEdit.category
    );

    const updatedStock = prompt(
      "Enter Stock",
      medicineToEdit.stock
    );

    const updatedPrice = prompt(
      "Enter Price",
      medicineToEdit.price
    );

    const updatedMedicines =
      medicines.map((item) => {

        if (item.id === id) {

          return {
            ...item,
            name: updatedName,
            category: updatedCategory,
            stock: Number(updatedStock),
            price: Number(updatedPrice),
          };
        }

        return item;
      });

    setMedicines(updatedMedicines);
  };

  // Export CSV

  const exportCSV = () => {

    let csv =
      "ID,Name,Category,Stock,Price\n";

    medicines.forEach((item) => {

      csv += `${item.id},${item.name},${item.category},${item.stock},${item.price}\n`;

    });

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    const url =
      window.URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;

    a.download = "medicines.csv";

    a.click();
  };

  // Search

  const filteredMedicines =
    medicines.filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // Stats

  const totalValue = medicines.reduce(
    (total, item) =>
      total + item.price,
    0
  );

  const lowStock =
    medicines.filter(
      (item) => item.stock < 10
    ).length;

  return (

    <div className="app-container">

      {/* Sidebar */}

      <div className="sidebar">

        <h1 className="logo">
          🏥 MedCare
        </h1>

        <ul className="menu">

          <li>📊 Dashboard</li>

          <li>💊 Medicines</li>

          <li>📦 Inventory</li>

          <li>📈 Reports</li>

          <li>⚙️ Settings</li>

        </ul>

      </div>

      {/* Main */}

      <div className="main-content">

        <div className="dashboard-container">

          {/* Header */}

          <div className="header">

            <div>

              <h1>
                Medicine Inventory Portal
              </h1>

              <p>
                Healthcare Management
                System
              </p>

            </div>

            <button
              className="export-btn"
              onClick={exportCSV}
            >
              Export CSV
            </button>

          </div>

          {/* Cards */}

          <div className="cards">

            <div className="card">

              <h2>
                {medicines.length}
              </h2>

              <p>
                Total Medicines
              </p>

            </div>

            <div className="card">

              <h2>
                {lowStock}
              </h2>

              <p>
                Low Stock
              </p>

            </div>

            <div className="card">

              <h2>
                ₹{totalValue}
              </h2>

              <p>
                Total Inventory Value
              </p>

            </div>

          </div>

          {/* Inputs */}

          <div className="input-section">

            <input
              type="text"
              placeholder="Medicine Name"
              value={medicineName}
              onChange={(e) =>
                setMedicineName(
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value
                )
              }
            />

            <input
              type="number"
              placeholder="Stock"
              value={stock}
              onChange={(e) =>
                setStock(
                  e.target.value
                )
              }
            />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) =>
                setPrice(
                  e.target.value
                )
              }
            />

            <button
              className="add-btn"
              onClick={addMedicine}
            >
              Add Medicine
            </button>

          </div>

          {/* Search */}

          <input
            className="search-box"
            type="text"
            placeholder="Search Medicine..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          {/* Table */}

          <table>

            <thead>

              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Category</th>

                <th>Stock</th>

                <th>Price</th>

                <th>Status</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredMedicines.map(
                (item) => (

                  <tr
                    key={item.id}
                    className={
                      item.stock < 10
                        ? "low-row"
                        : ""
                    }
                  >

                    <td>{item.id}</td>

                    <td>{item.name}</td>

                    <td>{item.category}</td>

                    <td>{item.stock}</td>

                    <td>
                      ₹{item.price}
                    </td>

                    <td
                      className={
                        item.stock < 10
                          ? "low"
                          : "available"
                      }
                    >
                      {item.stock < 10
                        ? "Low Stock"
                        : "Available"}
                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          editMedicine(
                            item.id
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteMedicine(
                            item.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default App;