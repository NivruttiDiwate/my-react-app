 
import React, {useState} from 'react'
import { Row, Col, Button, Label } from 'reactstrap';
import CommonInput from '../input/CommonInput';
import CommonTable from '../table/CommonTable';
 
const NewForm = () => {
    const userData = JSON.parse(localStorage.getItem("userForm")) || [];
 
    const columns = [
        { label: "Name", key:"userName" },
        { label: "Gender", key: "userGender" },
        { label: "Email", key: "userEmailId" },
        { label: "Contact", key: "userContactNo" },
        { label: "Message", key: "userMessages" },
    ]
   
    const Empty_Form = {
        userName: "",
        userGender: "",
        userEmailId: "",
        userContactNo: "",
        userMessages: "",
    };
 
    const formFields = [
        {type: "select", name: "userGender", placeholder: "Select Gender", md: "3", options: ["Male", "Female", "Other"]},
        {type: "text", name: "userName", placeholder: "Name", md: "9", },
        {type: "email", name: "userEmailId", placeholder: "Email", md: "6", },
        {type: "text", name: "userContactNo", placeholder: "Contact No", md: "6", },
        {type: "textarea", name: "userMessages", placeholder: "Message", md: "12", },
    ];
 
    const [form, setForm] = useState(Empty_Form);
 
    const handleChange = (e) => {
        const { name, value } = e.target;
 
        setForm((prev) => ({
            ...prev,
            [name]:value
        }));
    };
 
    const handleSubmit = (e) => {
        e.preventDefault();
 
        const existingData = JSON.parse(localStorage.getItem("userForm")) || [];
 
        const updatedData = [...existingData, form];
 
        localStorage.setItem("userForm", JSON.stringify(updatedData));
 
        alert("Form Data Saved");
 
        setForm(Empty_Form);
    };
 
  return (
    <>
        <form onSubmit={handleSubmit}>
            <Row className='mt-5'>
 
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
 
                    <Col md="12" className='mt-3'>
                        <Button color="primary" type="submit">
                            Submit
                        </Button>
                    </Col>
            </Row>
        </form>
        <CommonTable columns={columns} data={userData} />
    </>
  )
}
 
export default NewForm
 

 