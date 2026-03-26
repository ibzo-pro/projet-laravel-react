import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function GestionEquipements() {
    const [equipements, setEquipements] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editEquipement, setEditEquipement] = useState(null)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        photo_url: '',
        quantite_totale: '',
        prix_location_jour: '',
        type: '',
        etat: 'BON',
    })

    useEffect(() => {
        fetchEquipements()
    }, [])

    const fetchEquipements = async () => {
        try {
            const res = await api.get('/equipements')
            setEquipements(res.data.data || res.data)
        } catch (err) {
            setError('Erreur lors du chargement')
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')
        try {
            if (editEquipement) {
                await api.put(`/equipements/${editEquipement.id}`, formData)
                setMessage('Équipement mis à jour avec succès !')
            } else {
                await api.post('/equipements', formData)
                setMessage('Équipement ajouté avec succès !')
            }
            setShowForm(false)
            setEditEquipement(null)
            resetForm()
            fetchEquipements()
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la sauvegarde')
        }
    }

    const handleEdit = (eq) => {
        setEditEquipement(eq)
        setFormData({
            nom: eq.nom,
            description: eq.description || '',
            photo_url: eq.photo_url || '',
            quantite_totale: eq.quantite_totale,
            prix_location_jour: eq.prix_location_jour,
            type: eq.type,
            etat: eq.etat,
        })
        setShowForm(true)
    }

    const handleDelete = async (id) => {
        if (!confirm('Voulez-vous vraiment supprimer cet équipement ?')) return
        try {
            await api.delete(`/equipements/${id}`)
            setMessage('Équipement supprimé !')
            fetchEquipements()
        } catch (err) {
            setError('Erreur lors de la suppression')
        }
    }

    const resetForm = () => {
        setFormData({
            nom: '',
            description: '',
            photo_url: '',
            quantite_totale: '',
            prix_location_jour: '',
            type: '',
            etat: 'BON',
        })
    }

    const getEtatColor = (etat) => {
        switch (etat) {
            case 'NEUF': return 'bg-green-100 text-green-700'
            case 'BON': return 'bg-blue-100 text-blue-700'
            case 'USE': return 'bg-yellow-100 text-yellow-700'
            case 'MAINTENANCE': return 'bg-red-100 text-red-700'
            default: return 'bg-gray-100 text-gray-700'
        }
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
                        🏀 Gestion des Équipements
                    </h1>
                    <button
                        onClick={() => { setShowForm(true); setEditEquipement(null); resetForm() }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                        + Ajouter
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

                {/* Table */}
                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Nom</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Type</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">État</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Stock</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Prix/jour</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {equipements.map(eq => (
                                <tr key={eq.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <p className="font-medium text-gray-800">{eq.nom}</p>
                                        <p className="text-sm text-gray-500">{eq.description}</p>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{eq.type}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEtatColor(eq.etat)}`}>
                                            {eq.etat}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {eq.quantite_disponible}/{eq.quantite_totale}
                                    </td>
                                    <td className="px-6 py-4 text-blue-600 font-medium">
                                        {eq.prix_location_jour} FCFA
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(eq)}
                                                className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg text-sm hover:bg-yellow-200 transition">
                                                Modifier
                                            </button>
                                            <button
                                                onClick={() => handleDelete(eq.id)}
                                                className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-sm hover:bg-red-200 transition">
                                                Supprimer
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Modal Formulaire */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-lg max-h-screen overflow-y-auto">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                {editEquipement ? 'Modifier l\'équipement' : 'Ajouter un équipement'}
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                                    <input
                                        type="text"
                                        name="nom"
                                        value={formData.nom}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows={2}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                        <input
                                            type="text"
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            required
                                            placeholder="ballon, raquette..."
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">État</label>
                                        <select
                                            name="etat"
                                            value={formData.etat}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                            <option value="NEUF">NEUF</option>
                                            <option value="BON">BON</option>
                                            <option value="USE">USE</option>
                                            <option value="MAINTENANCE">MAINTENANCE</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Quantité totale</label>
                                        <input
                                            type="number"
                                            name="quantite_totale"
                                            value={formData.quantite_totale}
                                            onChange={handleChange}
                                            required
                                            min="1"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Prix/jour (FCFA)</label>
                                        <input
                                            type="number"
                                            name="prix_location_jour"
                                            value={formData.prix_location_jour}
                                            onChange={handleChange}
                                            required
                                            min="0"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">URL Photo (optionnel)</label>
                                    <input
                                        type="text"
                                        name="photo_url"
                                        value={formData.photo_url}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="https://..."
                                    />
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => { setShowForm(false); setEditEquipement(null) }}
                                        className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition">
                                        Annuler
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                                        {editEquipement ? 'Mettre à jour' : 'Ajouter'}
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