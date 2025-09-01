import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RegisterPage.css'

function RegisterPage() {

    const {register} = useAuth();
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    function handleRegister(e) {
        e.preventDefault()
        if (!username || !password) {
            alert("Please fill all fields")
            return;
        }
        if(register(username, password)) {
            navigate("/login")
        }
        else {
            alert("User already exist")
        }

    }

    return (
        <div>
            <div className='reg-main-container'>
                <Form onSubmit={handleRegister} className="login-container">
                    <h2>Register</h2>


                    <Form.Group className="frt-input" controlId="formBasicEmail">
                        <Form.Control type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="frt-input" controlId="formBasicPassword">
                        <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </Form.Group>

                    <Form.Group className="frt-input" controlId="formBasicPassword">
                        <Form.Control type="password" placeholder="RePassword" />
                    </Form.Group>  



                    <button className="sign-in" type="submit">SIGN UP</button>

                    <p className="text-to-reg">Вже є аккаунт?</p>

                    <Link to="/login"><button className="sign-up">SIGN IN</button></Link>
                </Form>
            </div>
        </div>
    )
}

export default RegisterPage