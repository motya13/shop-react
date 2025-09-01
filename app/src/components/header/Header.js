import logo from "../../images/IMG_20250527_174328_473.png"
import "./Header.css"
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import { Link } from "react-router-dom";
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ModalBtn from "../cart/Cart";


function HeaderBar() {

    const [modalShow, setModalShow] = useState(false);

    const [query, setQuery] = useState("")
    const navigate = useNavigate();

    function handleOnSearch(e) {
      if (e.key === "Enter") {
        e.preventDefault()
        navigate(`?search=${encodeURIComponent(query)}`)
      }
    }

    function handleOnSearchButton(e) {
        e.preventDefault()
        navigate(`?search=${encodeURIComponent(query)}`)
    }

    return (
    <Navbar sticky="top" expand="md" className="bg-dark px-5" variant="dark" style={{padding: "0"}}>
      <Container className="header-container">
        <Navbar.Brand href="/">
            <img className="img-logo" src={logo} alt="" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Link to="/profile" style={{color: '#fff', marginRight: '5px'}}>Profile</Link>
            <Link to="/products" style={{color: '#fff'}}>Products</Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Шукати товари..."
              className="me-2"
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleOnSearch}
              
            />
            <Button variant="outline-success" onClick={handleOnSearchButton}><h class="bi bi-search"></h></Button>
          </Form>
        </Navbar.Collapse>
        {/* <Link to="/cart" className="mx-5" variant="outline-success"><h class="bi bi-cart"></h></Link> */}
        <Link to="/like" className="mx-5" variant="outline-success"><h class="bi bi-cart"></h></Link>
        <Button onClick={() => setModalShow(true)}><h class="bi bi-cart"></h></Button>
        <ModalBtn
        show={modalShow}
        onHide={() => setModalShow(false)} />
      </Container>
    </Navbar>
    )
}

export default HeaderBar