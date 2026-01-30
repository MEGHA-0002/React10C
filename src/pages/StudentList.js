import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';


export default function StudentList() {
const { user } = useSelector((state) => state.auth);
const [students, setStudents] = useState([]);
const dispatch = useDispatch();


useEffect(() => {
axios
.get('https://worksheet-student.mashupstack.com/students', {
headers: {
Authorization: `Bearer ${user.token}`,
},
})
.then((res) => setStudents(res.data));
}, [user]);
return (
<div>
<button onClick={() => dispatch(logout())}>Logout</button>
<ul>
{students.map((s) => (
<li key={s._id}>{s.name} - {s.age}</li>
))}
</ul>
</div>
);
}