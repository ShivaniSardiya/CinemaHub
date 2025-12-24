import { NavLink } from "react-router-dom"

export const Footer = () => {
    return (
        <footer className="relative bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 text-gray-800 py-16 mt-auto overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
            </div>
            
            <div className="relative container mx-auto px-6">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-4xl">🎬</span>
                            <h2 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                CinemaHub
                            </h2>
                        </div>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Your ultimate destination for discovering amazing movies, reviews, and entertainment experiences.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                                <span className="text-xl">📘</span>
                            </a>
                            <a href="#" className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                                <span className="text-xl">📷</span>
                            </a>
                            <a href="#" className="w-12 h-12 bg-gradient-to-r from-pink-500 to-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                                <span className="text-xl">🐦</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-blue-400">🚀 Quick Links</h3>
                        <ul className="space-y-3">
                            <li><NavLink to="/" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="w-2 h-2 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                Home
                            </NavLink></li>
                            <li><NavLink to="/about" className="text-gray-600 hover:text-purple-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="w-2 h-2 bg-purple-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                About Us
                            </NavLink></li>
                            <li><NavLink to="/movie" className="text-gray-600 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="w-2 h-2 bg-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                Movies
                            </NavLink></li>
                            <li><NavLink to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="w-2 h-2 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                Contact
                            </NavLink></li>
                        </ul>
                    </div>

                    {/* Movie Categories */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-purple-400">🎭 Categories</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="text-lg">💥</span> Action & Adventure
                            </a></li>
                            <li><a href="#" className="text-gray-600 hover:text-purple-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="text-lg">😂</span> Comedy & Romance
                            </a></li>
                            <li><a href="#" className="text-gray-600 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="text-lg">🎭</span> Drama & Thriller
                            </a></li>
                            <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 flex items-center gap-2 group">
                                <span className="text-lg">🚀</span> Sci-Fi & Fantasy
                            </a></li>
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-pink-400">📞 Get in Touch</h3>
                        <div className="space-y-4 text-gray-600">
                            <div className="flex items-center gap-3">
                                <span className="text-xl">📧</span>
                                <span>hello@cinemahub.com</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xl">📱</span>
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xl">📍</span>
                                <span>Mumbai, India</span>
                            </div>
                        </div>
                        
                        {/* Newsletter */}
                        <div className="mt-6">
                            <h4 className="text-lg font-semibold mb-3 text-yellow-400">📬 Newsletter</h4>
                            <div className="flex gap-2">
                                <input 
                                    type="email" 
                                    placeholder="Your email" 
                                    className="flex-1 px-4 py-2 bg-white/50 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                                />
                                <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                                    ✉️
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-white/20 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-gray-400">
                            <p className="text-lg">
                                © 2024 <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent font-semibold">CinemaHub</span>. All rights reserved.
                            </p>
                        </div>
                        <div className="flex gap-6">
                            <NavLink to="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Privacy Policy</NavLink>
                            <NavLink to="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">Terms of Service</NavLink>
                            <NavLink to="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">Cookie Policy</NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}