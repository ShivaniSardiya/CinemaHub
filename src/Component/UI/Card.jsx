import { NavLink } from "react-router-dom";

export const Card = ({currMovie}) => {
    const {Poster, Title, imdbID} = currMovie;

    return(
        <li className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 relative transform hover:scale-105 hover:-translate-y-2">
            <div className="p-4">
                <div className="w-full rounded-lg overflow-hidden shadow-sm mb-4">
                    <img 
                        src={Poster !== 'N/A' ? Poster : 'https://via.placeholder.com/300x400?text=No+Image'} 
                        alt={Title}
                        className="w-full h-80 object-contain rounded-md transition-transform duration-300 hover:scale-102"
                    />
                </div>
                <div className="text-center">
                  <NavLink to={`/movie/${imdbID}`}>
                    <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:scale-105">
                       Watch Now
                    </button>
                 </NavLink>
                </div>
            </div>

        </li>
    )
}