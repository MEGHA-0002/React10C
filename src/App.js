import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import StudentList from './pages/StudentList';
import { useSelector } from 'react-redux';


function ProtectedRoute({ children }) {
const { user } = useSelector((state) => state.auth);
return user ? children : <Navigate to="/login" />;
}


export default function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route
path="/"
element={
<ProtectedRoute>
<StudentList />
</ProtectedRoute>
}
/>
</Routes>
</BrowserRouter>
);
}