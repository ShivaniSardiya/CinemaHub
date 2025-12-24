import { NavLink } from "react-router-dom"

export const Header = () => {
    return(
        <>
          <header>

            <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 py-4 px-20 shadow-lg rounded-lg backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <span className="text-3xl">🎬</span>
                    <NavLink to="/" className="text-2xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
                        CinemaHub
                    </NavLink>
                </div>
                
                <nav>
                  <ul className="flex gap-8">
                    <li><NavLink to="/" className="font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-300 relative group">
                        HOME
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                    </NavLink></li>
                    <li><NavLink to="/about" className="font-semibold text-gray-700 hover:text-purple-600 transition-colors duration-300 relative group">
                        ABOUT
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
                    </NavLink></li>
                    <li><NavLink to="/movie" className="font-semibold text-gray-700 hover:text-pink-600 transition-colors duration-300 relative group">
                        MOVIES
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-600 to-blue-600 group-hover:w-full transition-all duration-300"></span>
                    </NavLink></li>
                    <li><NavLink to="/contact" className="font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-300 relative group">
                        CONTACT
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                    </NavLink></li>
                  </ul>
                </nav>
            </div>
          </header>
        </>
    )
}