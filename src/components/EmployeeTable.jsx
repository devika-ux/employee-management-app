import React from "react";
import { Link } from "react-router-dom";

const EmployeeTable = ({ employees, onDelete }) => {
  return (
    <table border="1" width="100%" cellPadding="10">
      <thead>
        <tr>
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
              <button onClick={() => onDelete(emp.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
