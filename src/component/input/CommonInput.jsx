import React from "react";
import { Input, Col } from "reactstrap";

const CommonInput = ({
  type,
  name,
  placeholder,
  value,
  onChange,
  children,
  md = "4",
  className = "mb-3"
}) => {

  if (type === "select") {
    return (
      <Col md={md} className={className}>
        <Input type="select" name={name} value={value} onChange={onChange}>
          {children}
        </Input>
      </Col>
    );
  }

  if (type === "textarea") {
    return (
      <Col md={md} className={className}>
        <Input
          type="textarea"
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </Col>
    );
  }

  return (
    <Col md={md} className={className}>
      <Input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </Col>
  );
};

export default CommonInput;
