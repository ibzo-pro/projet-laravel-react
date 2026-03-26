import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        equipements: 0,
        reservations: 0,
        emprunts: 0,
        maintenances: 0,
    })

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            const [eq, res, emp, maint] = await Promise.all([
                api.get('/equipements'),
                api.get('/reservations'),
                api.get('/emprunts'),
                api.get('/maintenances'),
            ])
            setStats({
                equipements: eq.data.total || eq.data.data?.length || 0,
                reservations: res.data.total || res.data.data?.length || 0,
                emprunts: emp.data.total || emp.data.data?.length || 0,
                maintenances: maint.data.total || maint.data.data?.length || 0,
            })
        } catch (err) {
            console.error(err)
        }
    }

    const cards = [
        {
            title: 'Équipements',
            value: stats.equipements,
            icon: '🏀',
            color: 'border-blue-500',
            textColor: 'text-blue-600',
            link: '/admin/equipements',
        },
        {
            title: 'Réservations',
            value: stats.reservations,
            icon: '📋',
            color: 'border-green-500',
            textColor: 'text-green-600',
            link: '/admin/reservations',
        },
        {
            title: 'Emprunts',
            value: stats.emprunts,
            icon: '📦',
            color: 'border-purple-500',
            textColor: 'text-purple-600',
            link: '/admin/emprunts',
        },
        {
            title: 'Maintenances',
            value: stats.maintenances,
            icon: '🔧',
            color: 'border-orange-500',
            textColor: 'text-orange-600',
            link: '/admin/maintenances',
        },
    ]

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Dashboard Admin 🛠️
                </h1>
                <p className="text-gray-500 mb-8">
                    Vue d'ensemble du système
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {cards.map(card => (
                        <Link key={card.title} to={card.link}
                            className={`bg-white rounded-xl shadow p-6 border-l-4 ${card.color} hover:shadow-md transition`}>
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-gray-600 font-medium">{card.title}</h2>
                                <span className="text-2xl">{card.icon}</span>
                            </div>
                            <p className={`text-3xl font-bold ${card.textColor}`}>
                                {card.value}
                            </p>
                        </Link>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Link to="/admin/reservations"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-md transition flex items-center gap-4">
                        <div className="bg-yellow-100 p-4 rounded-full text-3xl">⏳</div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                                Réservations en attente
                            </h3>
                            <p className="text-gray-500 text-sm">
                                Confirmer ou rejeter les demandes
                            </p>
                        </div>
                    </Link>

                    <Link to="/admin/emprunts"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-md transition flex items-center gap-4">
                        <div className="bg-purple-100 p-4 rounded-full text-3xl">🔄</div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                                Gérer les emprunts
                            </h3>
                            <p className="text-gray-500 text-sm">
                                Créer et valider les retours
                            </p>
                        </div>
                    </Link>

                    <Link to="/admin/equipements"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-md transition flex items-center gap-4">
                        <div className="bg-blue-100 p-4 rounded-full text-3xl">➕</div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                                Ajouter un équipement
                            </h3>
                            <p className="text-gray-500 text-sm">
                                Gérer le stock d'équipements
                            </p>
                        </div>
                    </Link>

                    <Link to="/admin/maintenances"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-md transition flex items-center gap-4">
                        <div className="bg-orange-100 p-4 rounded-full text-3xl">🔧</div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                                Signaler une maintenance
                            </h3>
                            <p className="text-gray-500 text-sm">
                                Suivre les réparations
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}