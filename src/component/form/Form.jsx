import React, { useState } from "react";
import { Col, Row, Button } from "reactstrap";
import CommonInput from "../input/CommonInput";
import CommonTable from "../table/CommonTable";

const Form = () => {

      const columns = [
        { label: "Name", key: "userName" },
        { label: "Gender", key: "userGender" },
        { label: "Email", key: "userEmailId" },
        { label: "Contact", key: "userContactNo" },
        { label: "Message", key: "userMassages" },
        {
            label: "Action",
            key: "action",
            render: (row, index) => (
                <>
                    <Button
                        color="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(index)}
                    >
                        Edit
                    </Button>

                    <Button
                        color="danger"
                        size="sm"
                        onClick={() => handleDelete(index)}
                    >
                        Delete
                    </Button>
                </>
            )
        }
    ];

  const EMPTY_FORM = {
    userName: "",
    userGender: "",
    userEmailId: "",
    userContactNo: "",
    userMassages: "",
  };

  const formFields = [
    { type: "select", name: "userGender", placeholder: "Select Gender", md: "3", options: ["Male", "Female", "Other"] },
    { type: "text", name: "userName", placeholder: "Name", md: "9" },
    { type: "email", name: "userEmailId", placeholder: "Email", md: "6" },
    { type: "text", name: "userContactNo", placeholder: "Contact No", md: "6" },
    { type: "textarea", name: "userMassages", placeholder: "Message", md: "12" },
  ];

  const [form, setForm] = useState(EMPTY_FORM);
  const [userData, setUserData] = useState( JSON.parse(localStorage.getItem("userForm")) || []);

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let updatedData;

    if (editIndex !== null) {
      updatedData = [...userData];
      updatedData[editIndex] = form;
      setEditIndex(null);
    } else {
      updatedData = [...userData, form];
    }

    setUserData(updatedData);
    localStorage.setItem("userForm", JSON.stringify(updatedData));

    setForm(EMPTY_FORM);
  };

  const handleDelete = (index) => {
    const updatedData = userData.filter((_, i) => i !== index);

    setUserData(updatedData);
    localStorage.setItem("userForm", JSON.stringify(updatedData));
  };

  const handleEdit = (index) => {
    setForm(userData[index]);
    setEditIndex(index);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Row className="mt-5">
          {formFields.map((field, index) => (
            <CommonInput
              key={index}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              md={field.md}
            >
              {field.type === "select" && (
                <>
                  <option value="">Select Gender</option>
                  {field.options.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </>
              )}
            </CommonInput>
          ))}

          <Col md="12" className="mt-3">
            <Button color="primary" type="submit">
              {editIndex !== null ? "Update" : "Submit"}
            </Button>
          </Col>
        </Row>
      </form>

      <CommonTable
        columns={columns}
        data={userData}
      />
    </>
  );
};

export default Form;