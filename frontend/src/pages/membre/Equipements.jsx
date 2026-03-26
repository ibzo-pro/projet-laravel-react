import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axios'

export default function Equipements() {
    const [equipements, setEquipements] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [selectedEquipement, setSelectedEquipement] = useState(null)
    const [dateDebut, setDateDebut] = useState('')
    const [dateFin, setDateFin] = useState('')
    const [commentaire, setCommentaire] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        fetchEquipements()
    }, [])

    const fetchEquipements = async () => {
        try {
            const res = await api.get('/equipements')
            setEquipements(res.data.data || res.data)
        } catch (err) {
            setError('Erreur lors du chargement des équipements')
        } finally {
            setLoading(false)
        }
    }

    const handleReserver = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')
        try {
            await api.post('/reservations', {
                equipement_id: selectedEquipement.id,
                date_debut: dateDebut,
                date_fin: dateFin,
                commentaire: commentaire,
            })
            setMessage('Réservation créée avec succès !')
            setSelectedEquipement(null)
            setDateDebut('')
            setDateFin('')
            setCommentaire('')
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la réservation')
        }
    }

    const equipementsFiltres = equipements.filter(eq =>
        eq.nom.toLowerCase().includes(search.toLowerCase()) ||
        eq.type.toLowerCase().includes(search.toLowerCase())
    )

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
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    🏀 Équipements disponibles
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

                <input
                    type="text"
                    placeholder="Rechercher un équipement..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {equipementsFiltres.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
                        Aucun équipement disponible
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {equipementsFiltres.map(eq => (
                            <div key={eq.id} className="bg-white rounded-xl shadow p-6">
                                {eq.photo_url && (
                                    <img
                                        src={eq.photo_url}
                                        alt={eq.nom}
                                        className="w-full h-40 object-cover rounded-lg mb-4"
                                    />
                                )}
                                <h3 className="text-lg font-bold text-gray-800 mb-1">
                                    {eq.nom}
                                </h3>
                                <p className="text-gray-500 text-sm mb-2">{eq.description}</p>
                                <div className="flex items-center justify-between mb-3">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEtatColor(eq.etat)}`}>
                                        {eq.etat}
                                    </span>
                                    <span className="text-sm text-gray-600">
                                        Type : {eq.type}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-blue-600 font-bold">
                                        {eq.prix_location_jour} FCFA/jour
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        Dispo : {eq.quantite_disponible}/{eq.quantite_totale}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setSelectedEquipement(eq)}
                                    disabled={eq.quantite_disponible === 0 || eq.etat === 'MAINTENANCE'}
                                    className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
                                    {eq.quantite_disponible === 0 ? 'Non disponible' :
                                     eq.etat === 'MAINTENANCE' ? 'En maintenance' : 'Réserver'}
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Modal Réservation */}
                {selectedEquipement && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">
                                Réserver — {selectedEquipement.nom}
                            </h2>

                            {error && (
                                <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-4">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleReserver} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Date de début
                                    </label>
                                    <input
                                        type="datetime-local"
                                        value={dateDebut}
                                        onChange={(e) => setDateDebut(e.target.value)}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Date de fin
                                    </label>
                                    <input
                                        type="datetime-local"
                                        value={dateFin}
                                        onChange={(e) => setDateFin(e.target.value)}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Commentaire (optionnel)
                                    </label>
                                    <textarea
                                        value={commentaire}
                                        onChange={(e) => setCommentaire(e.target.value)}
                                        rows={3}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Précisez votre besoin..."
                                    />
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedEquipement(null)
                                            setError('')
                                        }}
                                        className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition">
                                        Annuler
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                                        Confirmer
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