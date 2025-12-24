import { NavLink, useLoaderData, useParams } from "react-router-dom"

export const MovieDetails = () => {
    const movieData = useLoaderData();
    console.log('MovieData received:', movieData);
    console.log('MovieData type:', typeof movieData);

    if (!movieData || movieData.Error) {
        console.log('No valid movie data or error:', movieData);
        return <div className="flex items-center justify-center min-h-screen">
            <p className="text-xl">Loading movie details...</p>
        </div>
    }

    return(
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="md:flex">
                        <div className="md:w-1/3">
                            <img 
                                src={movieData.Poster !== 'N/A' ? movieData.Poster : 'https://via.placeholder.com/400x600'} 
                                alt={movieData.Title}
                                className="w-full h-96 object-cover"
                            />
                        </div>
                        <div className="md:w-2/3 p-6">
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">{movieData.Title}</h1>
                            <div className="space-y-3">
                                <p className="text-gray-700"><span className="font-semibold">Year:</span> {movieData.Year}</p>
                                <p className="text-gray-700"><span className="font-semibold">Type:</span> {movieData.Type}</p>
                                <p className="text-gray-700"><span className="font-semibold">Genre:</span> {movieData.Genre}</p>
                                <p className="text-gray-700"><span className="font-semibold">Director:</span> {movieData.Director}</p>
                                <p className="text-gray-700"><span className="font-semibold">Plot:</span> {movieData.Plot}</p>
                            </div>
                            <div className="mt-6 flex space-x-4">
                                <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors">
                                    Watch Now
                                </button>
                                <NavLink to="/movie" className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors">
                                    Back to Movies
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}