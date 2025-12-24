import { useLoaderData } from "react-router-dom"
import { Card } from "../Component/UI/Card";

export const Movie = () => {
    const moviesData = useLoaderData();

    console.log("Movies Data:", moviesData); 
    
    return(
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-20 mb-12">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative container mx-auto px-4 text-center">
                    <div className="mb-6">
                        <span className="inline-block text-6xl animate-bounce mb-4">🎬</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
                        Discover Movies
                    </h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                        Explore our vast collection of amazing movies from different genres and eras
                    </p>
                </div>
            </div>

            {/* Movies Grid */}
            <div className="container mx-auto px-4 pb-16">
                {moviesData && moviesData.Search && moviesData.Search.length > 0 ? (
                    <>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                                Featured Movies
                            </h2>
                            <p className="text-gray-600 text-lg">
                                Found {moviesData.Search.length} amazing movies for you
                            </p>
                        </div>
                        
                        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {moviesData.Search.map((currMovie) => {
                                return <Card key={currMovie.imdbID} currMovie={currMovie} />
                            })}
                        </ul>
                    </>
                ) : (
                    <div className="text-center py-20">
                        <div className="mb-6">
                            <span className="text-6xl">🎭</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-700 mb-4">No Movies Found</h3>
                        <p className="text-gray-500 text-lg">We're loading amazing movies for you...</p>
                    </div>
                )}
            </div>
        </div>
    )


    
}