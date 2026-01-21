'use client'; 
import { useEffect, useState } from "react";
import { getUser } from "@/services/username.service";
import { User } from "@/types/user";
import { Favorite } from "@/types/favorite";
import { addFavorite, getFavorites, removeFavorite } from "@/services/favorites.service";
import Link from "next/link";

export default function Home() {
    const [username, setUsername] = useState<string>("");
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const [favorites, setFavorites] = useState<Favorite[]>([])
    const [favoritesLoading, setFavoritesLoading] = useState<boolean>(false)
    const [favoritesError, setFavoritesError] = useState<string | null>(null)


    useEffect(() => {
        const loadFavorites = async () => {
            setFavoritesLoading(true)
            try {
                const data = await getFavorites()
                setFavorites(data)
            } catch (err) {
                if (err instanceof Error) {
                    setFavoritesError(err.message)
                }
            } finally {
                setFavoritesLoading(false)
            }
        }
        loadFavorites()
    }, [])

    const handleSvaeFavorite = async () => {
        if (!user) return

        try {
            await addFavorite(user)
            const update = await getFavorites()
            setFavorites(update)
        } catch (err) {
            alert("Error al guardar favorito")
        }
    }

    const handleDeleteFavorite = async (id:string) => {
        try {
            await removeFavorite(id)
            setFavorites((prev) => prev.filter((f) => f.id !== id))
        } catch {
            alert('Error al eliminar favorito')
        }
    }

    const handleSearch = () => {
        if (username){
            setLoading(true)
            setError(null)
            console.log(username)
            getUser(username)
            .then((data) => {
                setUser(data)
                setError(null)
            })
            .catch((err) => {
                console.error(err)
                setError("Usuario no encontrado")
                setUser(null)
            })
            .finally(() => setLoading(false))
        }
    }

    const handleEnter = (key : string) => {
        if (key === "Enter"){
            handleSearch()
        }
    }

    return(
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
            <div className="container mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg"></div>
                        <span className="text-2xl font-bold text-slate-900 dark:text-white">Git Api Search</span>
                    </Link>
                </div>

                {/* Search Section */}
                <div className="max-w-4xl mx-auto mb-12">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Buscar Usuario</h2>
                        
                        <div className="flex gap-3">
                            <div className="flex-1 relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                    placeholder="Ingresa un nombre de usuario de GitHub..."
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onKeyDown={(e) => handleEnter(e.key)}
                                />
                            </div>
                            <button
                                type="button"
                                className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                onClick={handleSearch}
                                disabled={loading || !username}
                            >
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Buscando...
                                    </span>
                                ) : "Buscar"}
                            </button>
                        </div>

                        {error && (
                            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                                <p className="text-red-600 dark:text-red-400 text-sm font-medium">{error}</p>
                            </div>
                        )}
                    </div>

                    {/* User Result */}
                    {user && (
                        <div className="mt-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="flex flex-col md:flex-row gap-8">
                                <img 
                                    src={user.avatar_url} 
                                    alt={user.login}
                                    className="w-32 h-32 rounded-2xl shadow-lg"
                                />
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                        {user.name || user.login}
                                    </h3>
                                    <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-4">@{user.login}</p>
                                    {user.bio && (
                                        <p className="text-slate-600 dark:text-slate-400 mb-6">{user.bio}</p>
                                    )}
                                    
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                            </svg>
                                            <span className="text-slate-900 dark:text-white font-semibold">{user.public_repos}</span>
                                            <span className="text-slate-600 dark:text-slate-400 text-sm">repositorios</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        <a
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all duration-200 hover:scale-105"
                                            href={`https://github.com/${user.login}`}
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                            </svg>
                                            Ver perfil
                                        </a>
                                        <button
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-200 hover:scale-105"
                                            onClick={handleSvaeFavorite}
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                            </svg>
                                            Agregar a favoritos
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Favorites Section */}
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Favoritos</h2>
                    
                    {favoritesLoading && (
                        <div className="flex justify-center items-center py-12">
                            <svg className="animate-spin h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        </div>
                    )}
                    
                    {favoritesError && (
                        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                            <p className="text-red-600 dark:text-red-400 font-medium">{favoritesError}</p>
                        </div>
                    )}
                    
                    {!favoritesLoading && favorites.length === 0 && (
                        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-12 text-center">
                            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400">No tienes favoritos aún. ¡Busca usuarios y agrégalos!</p>
                        </div>
                    )}
                    
                    <div className="grid gap-4">
                        {favorites.map((fav) => (
                            <div
                                key={fav.id}
                                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-all duration-200 group"
                            >
                                <div className="flex items-center gap-6">
                                    <img
                                        src={fav.avatar_url}
                                        alt={fav.github_username}
                                        className="w-16 h-16 rounded-xl shadow-md"
                                    />

                                    <div className="flex-1">
                                        <p className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                                            {fav.github_name ?? fav.github_username}
                                        </p>
                                        <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-2">
                                            @{fav.github_username}
                                        </p>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                            </svg>
                                            <span className="text-slate-600 dark:text-slate-400 text-sm">
                                                {fav.public_repos} repositorios
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleDeleteFavorite(fav.id)}
                                        className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200"
                                        title="Eliminar de favoritos"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );

}