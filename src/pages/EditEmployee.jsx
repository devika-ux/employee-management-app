import React, { useEffect, useState } from "react";
import { getEmployeeById, updateEmployee } from "../api";
import EmployeeForm from "../components/EmployeeForm";
import { useNavigate, useParams } from "react-router-dom";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    getEmployeeById(id).then((res) => setData(res.data));
  }, [id]);

  const handleUpdate = async (form) => {
    await updateEmployee(id, form);
    navigate("/");
  };

  return (
    <div>
      <h2>Edit Employee</h2>
      {data && <EmployeeForm initialData={data} onSubmit={handleUpdate} />}
    </div>
  );
};

export default EditEmployee;