import { NavLink } from "react-router-dom"

export const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4">
                {/* Background Image */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/70 to-pink-900/80"></div>
                
                {/* Floating Particles */}
                {/* <div className="absolute inset-0 z-10">
                    <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                    <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-pink-400 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-purple-400 rounded-full animate-ping animation-delay-1000"></div>
                </div> */}
                
                {/* Hero Content */}
                <div className="relative z-20 text-center max-w-6xl mx-auto">
                    {/* <div className="mb-8">
                        <span className="inline-block text-9xl animate-bounce mb-4">🎬</span>
                    </div> */}
                    <h1 className="text-8xl md:text-9xl font-black mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight">
                        CinemaHub
                    </h1>
                    <p className="text-2xl md:text-3xl mb-12 text-gray-100 font-light max-w-4xl mx-auto leading-relaxed">
                        Discover epic adventures, superhero sagas, and blockbuster entertainment
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <NavLink 
                            to="/movie" 
                            className="group relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-14 py-6 rounded-full text-xl font-bold transition-all duration-500 transform hover:scale-110 shadow-2xl hover:shadow-purple-500/50"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                🚀 Explore Movies
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </NavLink>
                        <NavLink 
                            to="/about" 
                            className="group border-2 border-purple-400/70 hover:border-pink-400 bg-white/10 hover:bg-white/20 text-white px-14 py-6 rounded-full text-xl font-bold transition-all duration-500 transform hover:scale-110 backdrop-blur-sm"
                        >
                            <span className="flex items-center gap-3">
                                ✨ Learn More
                            </span>
                        </NavLink>
                    </div>
                </div>
                
                {/* Floating Movie Icons */}
                {/* <div className="absolute top-20 left-10 text-6xl animate-float text-red-400">🦸</div>
                <div className="absolute top-32 right-16 text-5xl animate-float animation-delay-1000 text-yellow-400">⚡</div>
                <div className="absolute bottom-32 left-16 text-7xl animate-float animation-delay-2000 text-orange-400">⭐</div>
                <div className="absolute bottom-20 right-20 text-4xl animate-float animation-delay-3000 text-red-400">🍿</div> */}
            </section>

            {/* Features Section */}
            <section className="relative py-32 px-4">
                {/* Background Image */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1478720568477-b0ac8ace9b92?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/95 via-purple-50/90 to-pink-50/95"></div>
                <div className="relative max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-6xl font-black mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                            ✨ Why Choose Us?
                        </h2>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                            Experience the future of movie discovery with our premium features
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Feature 1 */}
                        <div className="group relative bg-white/80 backdrop-blur-lg p-12 rounded-3xl text-center hover:bg-white transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 shadow-xl hover:shadow-2xl border border-blue-100">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative z-10">
                                <div className="text-8xl mb-6 transform group-hover:scale-110 transition-transform duration-500">🎬</div>
                                <h3 className="text-3xl font-bold mb-6 text-blue-700">Latest Movies</h3>
                                <p className="text-gray-700 text-lg leading-relaxed">Discover the newest blockbusters and trending films from around the world with instant updates.</p>
                            </div>
                        </div>
                        
                        {/* Feature 2 */}
                        <div className="group relative bg-white/80 backdrop-blur-lg p-12 rounded-3xl text-center hover:bg-white transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 shadow-xl hover:shadow-2xl border border-purple-100">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative z-10">
                                <div className="text-8xl mb-6 transform group-hover:scale-110 transition-transform duration-500">⭐</div>
                                <h3 className="text-3xl font-bold mb-6 text-purple-700">Top Rated</h3>
                                <p className="text-gray-700 text-lg leading-relaxed">Explore critically acclaimed masterpieces and award-winning films curated by experts.</p>
                            </div>
                        </div>
                        
                        {/* Feature 3 */}
                        <div className="group relative bg-white/80 backdrop-blur-lg p-12 rounded-3xl text-center hover:bg-white transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 shadow-xl hover:shadow-2xl border border-pink-100">
                            <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-yellow-50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative z-10">
                                <div className="text-8xl mb-6 transform group-hover:scale-110 transition-transform duration-500">🚀</div>
                                <h3 className="text-3xl font-bold mb-6 text-pink-700">Smart Search</h3>
                                <p className="text-gray-700 text-lg leading-relaxed">Find your perfect movie with AI-powered recommendations and advanced filtering options.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative py-24">
                {/* Background Image */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596727147705-61a532a659bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/85 to-pink-900/80"></div>
                <div className="relative max-w-6xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-black mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            🏆 Trusted Worldwide
                        </h2>
                        <p className="text-xl text-gray-200">Join millions of movie enthusiasts around the globe</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center group bg-black/40 backdrop-blur-sm rounded-2xl p-6 hover:bg-black/60 transition-all duration-300">
                            <div className="text-6xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-3 transform group-hover:scale-110 transition-transform duration-300">50K+</div>
                            <div className="text-xl text-white font-semibold">🎬 Movies</div>
                        </div>
                        <div className="text-center group bg-black/40 backdrop-blur-sm rounded-2xl p-6 hover:bg-black/60 transition-all duration-300">
                            <div className="text-6xl font-black bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent mb-3 transform group-hover:scale-110 transition-transform duration-300">2M+</div>
                            <div className="text-xl text-white font-semibold">👥 Users</div>
                        </div>
                        <div className="text-center group bg-black/40 backdrop-blur-sm rounded-2xl p-6 hover:bg-black/60 transition-all duration-300">
                            <div className="text-6xl font-black bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent mb-3 transform group-hover:scale-110 transition-transform duration-300">500K+</div>
                            <div className="text-xl text-white font-semibold">⭐ Reviews</div>
                        </div>
                        <div className="text-center group bg-black/40 backdrop-blur-sm rounded-2xl p-6 hover:bg-black/60 transition-all duration-300">
                            <div className="text-6xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-3 transform group-hover:scale-110 transition-transform duration-300">24/7</div>
                            <div className="text-xl text-white font-semibold">🚀 Support</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-32 text-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/80 to-pink-900/90"></div>
                
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full animate-pulse animation-delay-2000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-500/20 to-blue-500/20 rounded-full animate-spin-slow"></div>
                </div>
                
                <div className="relative max-w-5xl mx-auto px-4">
                    <div className="mb-12">
                        <span className="inline-block text-8xl animate-bounce mb-6">🎭</span>
                    </div>
                    <h2 className="text-7xl md:text-8xl font-black mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight">
                        Start Your Journey
                    </h2>
                    <p className="text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
                        Join millions of movie lovers and discover your next favorite film in our vast collection of entertainment
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <NavLink 
                            to="/movie" 
                            className="group relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-16 py-6 rounded-full text-2xl font-black transition-all duration-500 transform hover:scale-110 shadow-2xl hover:shadow-purple-500/50"
                        >
                            <span className="relative z-10 flex items-center gap-4">
                                🚀 Explore Now
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </NavLink>
                        <NavLink 
                            to="/contact" 
                            className="group border-2 border-purple-400/70 hover:border-pink-400 bg-white/10 hover:bg-white/20 text-white px-16 py-6 rounded-full text-2xl font-black transition-all duration-500 transform hover:scale-110 backdrop-blur-sm"
                        >
                            <span className="flex items-center gap-4">
                                💬 Contact Us
                            </span>
                        </NavLink>
                    </div>
                </div>
            </section>
        </div>
    )
}