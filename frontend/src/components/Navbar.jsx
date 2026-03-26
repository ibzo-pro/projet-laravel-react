import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    return (
        <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
            <Link to="/" className="text-xl font-bold">
                🏅<i> NDAO EQUIPEMENT</i>
            </Link>

            {user && (
                <div className="flex items-center gap-6">
                    {user.role === 'membre' && (
                        <>
                            <Link to="/membre/equipements"
                                className="hover:text-blue-200 transition">
                                ÉQUIPEMENTS
                            </Link>
                            <Link to="/membre/reservations"
                                className="hover:text-blue-200 transition">
                                MES RESERVATIONS
                            </Link>
                        </>
                    )}

                    {user.role === 'admin' && (
                        <>
                            <Link to="/admin/equipements"
                                className="hover:text-blue-200 transition">
                                ÉQUIPEMENTS
                            </Link>
                            <Link to="/admin/reservations"
                                className="hover:text-blue-200 transition">
                                RESERVATIONS
                            </Link>
                            <Link to="/admin/emprunts"
                                className="hover:text-blue-200 transition">
                                EMPRUNTS
                            </Link>
                            <Link to="/admin/maintenances"
                                className="hover:text-blue-200 transition">
                                MAINTENANCES
                            </Link>
                        </>
                    )}

                    <div className="flex items-center gap-3">
                        <span className="text-blue-200 text-sm">
                            {user.name}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="bg-white text-blue-600 px-3 py-1 rounded-lg text-sm font-medium hover:bg-blue-50 transition">
                            Déconnexion
                        </button>
                    </div>
                </div>
            )}
        </nav>
    )
}