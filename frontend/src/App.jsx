import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

import MembreDashboard from './pages/membre/Dashboard'
import Equipements from './pages/membre/Equipements'
import MesReservations from './pages/membre/MesReservations'

import AdminDashboard from './pages/admin/Dashboard'
import GestionEquipements from './pages/admin/GestionEquipements'
import GestionReservations from './pages/admin/GestionReservations'
import GestionEmprunts from './pages/admin/GestionEmprunts'
import GestionMaintenances from './pages/admin/GestionMaintenances'

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<Navigate to="/login" />} />

                    <Route path="/membre/dashboard" element={
                        <ProtectedRoute role="membre"><MembreDashboard /></ProtectedRoute>
                    } />
                    <Route path="/membre/equipements" element={
                        <ProtectedRoute role="membre"><Equipements /></ProtectedRoute>
                    } />
                    <Route path="/membre/reservations" element={
                        <ProtectedRoute role="membre"><MesReservations /></ProtectedRoute>
                    } />

                    <Route path="/admin/dashboard" element={
                        <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
                    } />
                    <Route path="/admin/equipements" element={
                        <ProtectedRoute role="admin"><GestionEquipements /></ProtectedRoute>
                    } />
                    <Route path="/admin/reservations" element={
                        <ProtectedRoute role="admin"><GestionReservations /></ProtectedRoute>
                    } />
                    <Route path="/admin/emprunts" element={
                        <ProtectedRoute role="admin"><GestionEmprunts /></ProtectedRoute>
                    } />
                    <Route path="/admin/maintenances" element={
                        <ProtectedRoute role="admin"><GestionMaintenances /></ProtectedRoute>
                    } />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}

export default App