import axios from 'axios';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../slices/authSlice';
import { useNavigate } from 'react-router-dom';


export default function Login() {
const [form, setForm] = useState({ email: '', password: '' });
const dispatch = useDispatch();
const navigate = useNavigate();


const submit = async (e) => {
e.preventDefault();
const res = await axios.post('https://worksheet-student.mashupstack.com/login', form);
dispatch(loginSuccess(res.data));
navigate('/');
};


return (
<form onSubmit={submit}>
<input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
<input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
<button>Login</button>
</form>
);
}