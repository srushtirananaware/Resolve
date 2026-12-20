import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tickets from './pages/Tickets';
import NewTicket from './pages/NewTicket';
import TicketDetail from './pages/TicketDetail';
import Users from './pages/Users';
import Analytics from './pages/Analytics';
import Activity from './pages/Activity';

export default function App(){return <Routes><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route element={<ProtectedRoute/>}><Route element={<Layout/>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/tickets" element={<Tickets/>}/><Route element={<ProtectedRoute roles={['employee']}/> }><Route path="/tickets/new" element={<NewTicket/>}/></Route><Route path="/tickets/:id" element={<TicketDetail/>}/><Route path="/assigned-tickets" element={<Tickets/>}/><Route path="/activity" element={<Activity/>}/><Route element={<ProtectedRoute roles={['admin']}/> }><Route path="/users" element={<Users/>}/><Route path="/analytics" element={<Analytics/>}/></Route></Route></Route><Route path="*" element={<Navigate to="/dashboard" replace/>}/></Routes>;}