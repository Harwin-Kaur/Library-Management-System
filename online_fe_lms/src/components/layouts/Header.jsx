import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {  Link  } from 'react-router-dom';
import log from '../../assets/lms-logo.jpg';
import { RiHome4Fill } from "react-icons/ri";
import { PiSignInBold } from "react-icons/pi";
import { HiLogin } from "react-icons/hi";

export const Header = () => {
  return (
    <Navbar expand="md" className="bg-dark" variant="dark">
      <Container>
        <Link to="/"><img src={log} width="100px" alt='logo' /></Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link className='nav-link' href="/"><RiHome4Fill />Home</ Link>
            <Link className='nav-link' href="/signup"><PiSignInBold />Sign Up</ Link>
            <Link className='nav-link' href="/login"><HiLogin />LogIn</ Link >
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;