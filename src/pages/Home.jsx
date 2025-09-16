import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../api";
import { Link } from "react-router-dom";

const Home = () => {
  const [employees, setEmployees] = useState([]);

  const fetchData = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    fetchData();
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Employee Management
      </h1>

      {/* Employee Table */}
      <table
        border="1"
        cellPadding="10"
        style={{ margin: "0 auto", marginTop: "20px", width: "80%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ backgroundColor: "#cdbabaff" }}>
            <th>ID</th>
            <th>User Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.username}</td>
              <td>{emp.email}</td>
              <td>{emp.status}</td>
              <td>
                <Link to={`/edit/${emp.id}`}>Edit</Link> |{" "}
                <button onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Add Employee button BELOW the table */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <Link to="/add">
          <button
            style={{
              backgroundColor: "#4CAF50",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            ➕ Add Employee
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
