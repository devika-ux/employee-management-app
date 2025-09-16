import React from "react";
import EmployeeForm from "../components/EmployeeForm";
import { addEmployee } from "../api";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {
  const navigate = useNavigate();

  const handleAdd = async (form) => {
    await addEmployee(form);
    navigate("/");
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <EmployeeForm onSubmit={handleAdd} />
    </div>
  );
};

export default AddEmployee;
