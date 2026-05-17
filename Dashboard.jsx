function Dashboard() {

  return (

    <div className="dashboard-container">

      <h1>
        Medicine Inventory Portal
      </h1>

      <table>

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Category</th>

            <th>Stock</th>

            <th>Price</th>

          </tr>

        </thead>

        <tbody>

          <tr>
            <td>1</td>
            <td>Paracetamol</td>
            <td>Tablet</td>
            <td>120</td>
            <td>₹25</td>
          </tr>

          <tr>
            <td>2</td>
            <td>Amoxicillin</td>
            <td>Capsule</td>
            <td>8</td>
            <td>₹55</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default Dashboard;