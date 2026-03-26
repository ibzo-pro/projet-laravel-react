import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function GestionEmprunts() {
    const [emprunts, setEmprunts] = useState([])
    const [reservationsConfirmees, setReservationsConfirmees] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [showRetourForm, setShowRetourForm] = useState(false)
    const [selectedEmprunt, setSelectedEmprunt] = useState(null)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [formData, setFormData] = useState({
        reservation_id: '',
        date_retour_prevue: '',
    })
    const [retourData, setRetourData] = useState({
        etat_retour: 'BON',
        commentaire_retour: '',
    })

    useEffect(() => {
        fetchEmprunts()
        fetchReservationsConfirmees()
    }, [])

    const fetchEmprunts = async () => {
        try {
            const res = await api.get('/emprunts')
            setEmprunts(res.data.data || res.data)
        } catch (err) {
            setError('Erreur lors du chargement')
        } finally {
            setLoading(false)
        }
    }

    const fetchReservationsConfirmees = async () => {
        try {
            const res = await api.get('/reservations')
            const confirmees = (res.data.data || res.data).filter(
                r => r.statut === 'CONFIRMEE'
            )
            setReservationsConfirmees(confirmees)
        } catch (err) {}
    }

    const handleCreerEmprunt = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')
        try {
            await api.post('/emprunts', formData)
            setMessage('Emprunt créé avec succès !')
            setShowForm(false)
            setFormData({ reservation_id: '', date_retour_prevue: '' })
            fetchEmprunts()
            fetchReservationsConfirmees()
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur')
        }
    }

    const handleRetour = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')
        try {
            const res = await api.put(`/emprunts/${selectedEmprunt.id}/retour`, retourData)
            setMessage(`Retour enregistré ! Pénalité : ${res.data.penalite} FCFA`)
            setShowRetourForm(false)
            setSelectedEmprunt(null)
            fetchEmprunts()
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur')
        }
    }

    const formatDate = (date) => {
        if (!date) return '-'
        return new Date(date).toLocaleDateString('fr-FR', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        })
    }

    const isEnRetard = (emprunt) => {
        if (emprunt.date_retour_reelle) return false
        return new Date() > new Date(emprunt.date_retour_prevue)
    }

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <p className="text-gray-500 text-lg">Chargement...</p>
        </div>
    )

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        📦 Gestion des Emprunts
                    </h1>
                    <button
                        onClick={() => setShowForm(true)}
                        disabled={reservationsConfirmees.length === 0}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50">
                        + Nouvel emprunt
                    </button>
                </div>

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

                {reservationsConfirmees.length > 0 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 mb-4">
                        <p className="text-yellow-700 text-sm">
                            ⏳ {reservationsConfirmees.length} réservation(s) confirmée(s) en attente d'emprunt
                        </p>
                    </div>
                )}

                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Membre</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Équipement</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Date emprunt</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Retour prévu</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Statut</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {emprunts.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                        Aucun emprunt
                                    </td>
                                </tr>
                            ) : (
                                emprunts.map(emp => (
                                    <tr key={emp.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-gray-800">
                                                {emp.reservation?.membre?.user?.name}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-gray-700">
                                            {emp.equipement?.nom}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {formatDate(emp.date_emprunt)}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            <span className={isEnRetard(emp) ? 'text-red-600 font-medium' : ''}>
                                                {formatDate(emp.date_retour_prevue)}
                                                {isEnRetard(emp) && ' ⚠️ RETARD'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {emp.date_retour_reelle ? (
                                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                                                    Retourné — {emp.etat_retour}
                                                </span>
                                            ) : (
                                                <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs">
                                                    En cours
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {!emp.date_retour_reelle && (
                                                <button
                                                    onClick={() => {
                                                        setSelectedEmprunt(emp)
                                                        setShowRetourForm(true)
                                                    }}
                                                    className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm hover:bg-green-200 transition">
                                                    Retour
                                                </button>
                                            )}
                                            {emp.penalite > 0 && (
                                                <span className="ml-2 text-red-600 text-sm font-medium">
                                                    -{emp.penalite} FCFA
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Modal Nouvel Emprunt */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                Créer un emprunt
                            </h2>
                            <form onSubmit={handleCreerEmprunt} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Réservation confirmée
                                    </label>
                                    <select
                                        value={formData.reservation_id}
                                        onChange={(e) => setFormData({...formData, reservation_id: e.target.value})}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                        <option value="">Sélectionner...</option>
                                        {reservationsConfirmees.map(r => (
                                            <option key={r.id} value={r.id}>
                                                {r.membre?.user?.name} — {r.equipement?.nom}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Date retour prévue
                                    </label>
                                    <input
                                        type="datetime-local"
                                        value={formData.date_retour_prevue}
                                        onChange={(e) => setFormData({...formData, date_retour_prevue: e.target.value})}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex gap-3">
                                    <button type="button" onClick={() => setShowForm(false)}
                                        className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50">
                                        Annuler
                                    </button>
                                    <button type="submit"
                                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
                                        Créer
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Modal Retour */}
                {showRetourForm && selectedEmprunt && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                Enregistrer le retour
                            </h2>
                            <p className="text-gray-600 mb-4">
                                Équipement : <strong>{selectedEmprunt.equipement?.nom}</strong>
                            </p>
                            <form onSubmit={handleRetour} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        État de retour
                                    </label>
                                    <select
                                        value={retourData.etat_retour}
                                        onChange={(e) => setRetourData({...retourData, etat_retour: e.target.value})}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                        <option value="BON">BON</option>
                                        <option value="ABIME">ABIMÉ</option>
                                        <option value="PERDU">PERDU</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Commentaire
                                    </label>
                                    <textarea
                                        value={retourData.commentaire_retour}
                                        onChange={(e) => setRetourData({...retourData, commentaire_retour: e.target.value})}
                                        rows={3}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Observations..."
                                    />
                                </div>
                                <div className="flex gap-3">
                                    <button type="button"
                                        onClick={() => { setShowRetourForm(false); setSelectedEmprunt(null) }}
                                        className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50">
                                        Annuler
                                    </button>
                                    <button type="submit"
                                        className="flex-1 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700">
                                        Valider retour
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}