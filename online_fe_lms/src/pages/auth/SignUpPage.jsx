import React from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { signUpInputs } from '../../assets/customInputs/userSignupInputs.js';
import {CustomInput} from '../../components/a/customInput.jsx';

const SignUpPage = () => {
  return (
    <div className='d-flex justify-content-center shadow-lg'>
     <Form style={{ width: "450px"}} className='card p-5 mt-5'>
      <h1>Join Our Library Community</h1>
      <hr />
      {
        signUpInputs.map((input) => <CustomInput key={input.name} {...input}/>)
      }
      
      
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
    </div>
  )
}

export default SignUpPage
