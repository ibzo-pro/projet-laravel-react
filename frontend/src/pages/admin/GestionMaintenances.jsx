import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function GestionMaintenances() {
    const [maintenances, setMaintenances] = useState([])
    const [equipements, setEquipements] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [formData, setFormData] = useState({
        equipement_id: '',
        date_debut: '',
        date_fin_prevue: '',
        description: '',
        cout: '',
    })

    useEffect(() => {
        fetchMaintenances()
        fetchEquipements()
    }, [])

    const fetchMaintenances = async () => {
        try {
            const res = await api.get('/maintenances')
            setMaintenances(res.data.data || res.data)
        } catch (err) {
            setError('Erreur lors du chargement')
        } finally {
            setLoading(false)
        }
    }

    const fetchEquipements = async () => {
        try {
            const res = await api.get('/equipements')
            setEquipements(res.data.data || res.data)
        } catch (err) {}
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')
        try {
            await api.post('/maintenances', formData)
            setMessage('Maintenance créée avec succès !')
            setShowForm(false)
            setFormData({
                equipement_id: '',
                date_debut: '',
                date_fin_prevue: '',
                description: '',
                cout: '',
            })
            fetchMaintenances()
            fetchEquipements()
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur')
        }
    }

    const handleTerminer = async (id) => {
        if (!confirm('Marquer cette maintenance comme terminée ?')) return
        try {
            await api.put(`/maintenances/${id}`, { statut: 'TERMINEE' })
            setMessage('Maintenance terminée !')
            fetchMaintenances()
            fetchEquipements()
        } catch (err) {
            setError('Erreur lors de la mise à jour')
        }
    }

    const formatDate = (date) => {
        if (!date) return '-'
        return new Date(date).toLocaleDateString('fr-FR', {
            day: '2-digit', month: '2-digit', year: 'numeric'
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
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        🔧 Gestion des Maintenances
                    </h1>
                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                        + Nouvelle maintenance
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

                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Équipement</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Description</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Dates</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Coût</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Statut</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {maintenances.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                        Aucune maintenance
                                    </td>
                                </tr>
                            ) : (
                                maintenances.map(m => (
                                    <tr key={m.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {m.equipement?.nom}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 max-w-xs">
                                            <p className="truncate">{m.description}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm text-gray-600">
                                                Début : {formatDate(m.date_debut)}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                Fin prévue : {formatDate(m.date_fin_prevue)}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-blue-600 font-medium">
                                            {m.cout} FCFA
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                m.statut === 'EN_COURS'
                                                    ? 'bg-orange-100 text-orange-700'
                                                    : 'bg-green-100 text-green-700'
                                            }`}>
                                                {m.statut}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {m.statut === 'EN_COURS' && (
                                                <button
                                                    onClick={() => handleTerminer(m.id)}
                                                    className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm hover:bg-green-200 transition">
                                                    Terminer
                                                </button>
                                            )}
                                            {m.statut === 'TERMINEE' && (
                                                <span className="text-green-500 text-sm">✅ Terminée</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Modal Nouvelle Maintenance */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-lg">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                Nouvelle maintenance
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Équipement
                                    </label>
                                    <select
                                        value={formData.equipement_id}
                                        onChange={(e) => setFormData({...formData, equipement_id: e.target.value})}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                        <option value="">Sélectionner...</option>
                                        {equipements.map(eq => (
                                            <option key={eq.id} value={eq.id}>
                                                {eq.nom}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Description
                                    </label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                                        required
                                        rows={3}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Décrivez la maintenance..."
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Date début
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.date_debut}
                                            onChange={(e) => setFormData({...formData, date_debut: e.target.value})}
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Date fin prévue
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.date_fin_prevue}
                                            onChange={(e) => setFormData({...formData, date_fin_prevue: e.target.value})}
                                            required
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Coût estimé (FCFA)
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.cout}
                                        onChange={(e) => setFormData({...formData, cout: e.target.value})}
                                        min="0"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="0"
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                        className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50">
                                        Annuler
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
                                        Créer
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