export const About = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Hero Section */}
            <section className="relative py-20 px-4 overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-r from-pink-200 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
                </div>
                
                <div className="relative max-w-6xl mx-auto text-center">
                    <div className="mb-8">
                        <span className="inline-block text-8xl animate-bounce mb-4">🎭</span>
                    </div>
                    <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
                        About CinemaHub
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        Your ultimate destination for discovering amazing movies, reviews, and entertainment experiences
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-5xl font-black mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Our Mission
                            </h2>
                            <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                At CinemaHub, we believe that movies have the power to inspire, entertain, and bring people together. Our mission is to create the ultimate platform for movie enthusiasts to discover, explore, and share their passion for cinema.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We curate the best collection of films from around the world, providing detailed information, reviews, and recommendations to help you find your next favorite movie.
                            </p>
                        </div>
                        <div className="relative">
                            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 transform hover:scale-105 transition-transform duration-500">
                                <div className="text-center">
                                    <span className="text-8xl mb-4 block">🎬</span>
                                    <h3 className="text-2xl font-bold text-purple-700 mb-4">50,000+ Movies</h3>
                                    <p className="text-gray-600">Extensive collection of films from every genre and era</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            What We Offer
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Discover the features that make CinemaHub your perfect movie companion
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl text-center hover:bg-white transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-xl border border-blue-100">
                            <div className="text-6xl mb-6">🔍</div>
                            <h3 className="text-2xl font-bold mb-4 text-blue-700">Smart Search</h3>
                            <p className="text-gray-600 leading-relaxed">Advanced search and filtering options to find exactly what you're looking for.</p>
                        </div>
                        
                        {/* Feature 2 */}
                        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl text-center hover:bg-white transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-xl border border-purple-100">
                            <div className="text-6xl mb-6">⭐</div>
                            <h3 className="text-2xl font-bold mb-4 text-purple-700">Expert Reviews</h3>
                            <p className="text-gray-600 leading-relaxed">Detailed reviews and ratings from movie critics and fellow enthusiasts.</p>
                        </div>
                        
                        {/* Feature 3 */}
                        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl text-center hover:bg-white transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-xl border border-pink-100">
                            <div className="text-6xl mb-6">🎯</div>
                            <h3 className="text-2xl font-bold mb-4 text-pink-700">Personalized</h3>
                            <p className="text-gray-600 leading-relaxed">AI-powered recommendations based on your viewing preferences and history.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                            Our Story
                        </h2>
                    </div>
                    
                    <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-12 shadow-2xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-3xl font-bold mb-6 text-purple-700">Founded by Movie Lovers</h3>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    CinemaHub was born from a simple idea: to create a platform where movie enthusiasts could easily discover and explore the world of cinema. Founded in 2024 by a team of passionate film lovers and tech experts.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    We started with a vision to bridge the gap between movie discovery and entertainment, making it easier for people to find films that resonate with their tastes and preferences.
                                </p>
                                <div className="flex gap-4">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-blue-600">2M+</div>
                                        <div className="text-sm text-gray-600">Happy Users</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-purple-600">50K+</div>
                                        <div className="text-sm text-gray-600">Movies</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-pink-600">500K+</div>
                                        <div className="text-sm text-gray-600">Reviews</div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="bg-gradient-to-br from-blue-200 to-purple-200 rounded-full w-80 h-80 mx-auto flex items-center justify-center">
                                    <span className="text-9xl">🎪</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <div className="mb-8">
                        <span className="inline-block text-8xl animate-bounce mb-4">🚀</span>
                    </div>
                    <h2 className="text-5xl font-black mb-6">
                        Ready to Explore?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join millions of movie lovers and start your cinematic journey today!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/movie" className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
                            🎬 Browse Movies
                        </a>
                        <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105">
                            💬 Contact Us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}