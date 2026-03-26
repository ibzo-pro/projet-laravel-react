import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function MesReservations() {
    const [reservations, setReservations] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        fetchReservations()
    }, [])

    const fetchReservations = async () => {
        try {
            const res = await api.get('/reservations/mes')
            setReservations(res.data)
        } catch (err) {
            setError('Erreur lors du chargement')
        } finally {
            setLoading(false)
        }
    }

    const handleAnnuler = async (id) => {
        if (!confirm('Voulez-vous vraiment annuler cette reservation ?')) return
        try {
            await api.put(`/reservations/${id}/annuler`)
            setMessage('Reservation annulee avec succes')
            fetchReservations()
        } catch (err) {
            setError(err.response?.data?.message || "Erreur lors de l'annulation")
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

    const calculerMontant = (res) => {
        const debut = new Date(res.date_debut)
        const fin = new Date(res.date_fin)
        const jours = Math.ceil((fin - debut) / (1000 * 60 * 60 * 24))
        return jours * (res.equipement?.prix_location_jour || 0)
    }

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <p className="text-gray-500 text-lg">Chargement...</p>
        </div>
    )

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    📋 Mes Reservations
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

                {reservations.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
                        Vous n'avez pas encore de reservations
                    </div>
                ) : (
                    <div className="space-y-4">
                        {reservations.map(res => (
                            <div key={res.id}
                                className="bg-white rounded-xl shadow p-6">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-3">
                                            <h3 className="text-xl font-bold text-gray-800">
                                                {res.equipement?.nom || 'Equipement inconnu'}
                                            </h3>
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatutColor(res.statut)}`}>
                                                {res.statut}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <span>📅</span>
                                                <span>Debut : {formatDate(res.date_debut)}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <span>📅</span>
                                                <span>Fin : {formatDate(res.date_fin)}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <span>🏷️</span>
                                                <span>Type : {res.equipement?.type || '-'}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <span>💰</span>
                                                <span>{res.equipement?.prix_location_jour || 0} FCFA/jour</span>
                                            </div>
                                        </div>
                                        {res.commentaire && (
                                            <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                                                <span>💬</span>
                                                <span>{res.commentaire}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-col items-end gap-3 min-w-fit">
                                        <div className="text-right">
                                            <p className="text-sm text-gray-500">Montant total</p>
                                            <p className="text-2xl font-bold text-blue-600">
                                                {calculerMontant(res)} FCFA
                                            </p>
                                        </div>
                                        {['EN_ATTENTE', 'CONFIRMEE'].includes(res.statut) && (
                                            <button
                                                onClick={() => handleAnnuler(res.id)}
                                                className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-200 transition">
                                                Annuler
                                            </button>
                                        )}
                                        {res.statut === 'TERMINEE' && (
                                            <span className="text-green-600 text-sm font-medium">
                                                ✅ Terminee
                                            </span>
                                        )}
                                        {res.statut === 'EMPRUNTEE' && (
                                            <span className="text-purple-600 text-sm font-medium">
                                                📦 En cours
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}