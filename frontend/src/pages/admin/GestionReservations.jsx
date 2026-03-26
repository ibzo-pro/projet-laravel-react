import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function GestionReservations() {
    const [reservations, setReservations] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        fetchReservations()
    }, [])

    const fetchReservations = async () => {
        try {
            const res = await api.get('/reservations')
            setReservations(res.data.data || res.data)
        } catch (err) {
            setError('Erreur lors du chargement')
        } finally {
            setLoading(false)
        }
    }

    const handleConfirmer = async (id) => {
        try {
            await api.put(`/reservations/${id}/confirmer`)
            setMessage('Réservation confirmée !')
            fetchReservations()
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur')
        }
    }

    const getStatutColor = (statut) => {
        switch (statut) {
            case 'EN_ATTENTE': return 'bg-yellow-100 text-yellow-700'
            case 'CONFIRMEE': return 'bg-blue-100 text-blue-700'
            case 'EMPRUNTEE': return 'bg-purple-100 text-purple-700'
            case 'TERMINEE': return 'bg-green-100 text-green-700'
            case 'ANNULEE': return 'bg-red-100 text-red-700'
            case 'EN_RETARD': return 'bg-orange-100 text-orange-700'
            default: return 'bg-gray-100 text-gray-700'
        }
    }

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('fr-FR', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        })
    }

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <p className="text-gray-500 text-lg">Chargement...</p>
        </div>
    )

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    📋 Gestion des Réservations
                </h1>

                {message && (
                    <div className="bg-green-100 text-green-700 px-4 py-3 rounded-lg mb-4">
                        {message}
                    </div>
                )}
                {error && (
                    <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Membre</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Équipement</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Dates</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Statut</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {reservations.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                        Aucune réservation
                                    </td>
                                </tr>
                            ) : (
                                reservations.map(res => (
                                    <tr key={res.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-gray-800">
                                                {res.membre?.user?.name}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {res.membre?.user?.email}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-gray-700">
                                            {res.equipement?.nom}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm text-gray-600">
                                                Du : {formatDate(res.date_debut)}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                Au : {formatDate(res.date_fin)}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatutColor(res.statut)}`}>
                                                {res.statut}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {res.statut === 'EN_ATTENTE' && (
                                                <button
                                                    onClick={() => handleConfirmer(res.id)}
                                                    className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm hover:bg-green-200 transition">
                                                    Confirmer
                                                </button>
                                            )}
                                            {res.statut === 'CONFIRMEE' && (
                                                <span className="text-blue-500 text-sm">
                                                    ✅ Confirmée
                                                </span>
                                            )}
                                            {res.statut === 'TERMINEE' && (
                                                <span className="text-green-500 text-sm">
                                                    ✅ Terminée
                                                </span>
                                            )}
                                            {res.statut === 'ANNULEE' && (
                                                <span className="text-red-500 text-sm">
                                                    ❌ Annulée
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}