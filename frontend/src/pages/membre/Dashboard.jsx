import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'

export default function MembreDashboard() {
    const { user } = useAuth()

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Bonjour, {user?.name} 👋
                </h1>
                <p className="text-gray-500 mb-8">
                    Bienvenue sur votre espace membre
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl shadow p-6 border-l-4 border-blue-500">
                        <h2 className="text-lg font-semibold text-gray-700 mb-1">
                            Filière
                        </h2>
                        <p className="text-2xl font-bold text-blue-600">
                            {user?.membre?.filiere || '-'}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500">
                        <h2 className="text-lg font-semibold text-gray-700 mb-1">
                            N° Étudiant
                        </h2>
                        <p className="text-2xl font-bold text-green-600">
                            {user?.membre?.numero_etudiant || '-'}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6 border-l-4 border-purple-500">
                        <h2 className="text-lg font-semibold text-gray-700 mb-1">
                            Promotion
                        </h2>
                        <p className="text-2xl font-bold text-purple-600">
                            {user?.membre?.promotion || '-'}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <Link to="/membre/equipements"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-md transition flex items-center gap-4">
                        <div className="bg-blue-100 p-4 rounded-full text-3xl">🏀</div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                                Voir les équipements
                            </h3>
                            <p className="text-gray-500 text-sm">
                                Parcourez et réservez les équipements disponibles
                            </p>
                        </div>
                    </Link>

                    <Link to="/membre/reservations"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-md transition flex items-center gap-4">
                        <div className="bg-green-100 p-4 rounded-full text-3xl">📋</div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                                Mes réservations
                            </h3>
                            <p className="text-gray-500 text-sm">
                                Consultez et gérez vos réservations
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}