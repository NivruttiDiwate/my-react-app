import React from 'react'
import "./App.css"
import 'bootstrap/dist/css/bootstrap.min.css'
import { Container } from "reactstrap";
import Form from './component/form/Form';
import NewForm from './component/form/d';

const App = () => {
  return (
    <Container>
      <Form />
      <NewForm/>
      
    </Container>
  )
}

export default App
