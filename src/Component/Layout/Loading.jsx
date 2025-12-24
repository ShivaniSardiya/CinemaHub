export const Loading = () => {
    return(
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-800 via-pink-700 to-rose-900">
            <div className="text-center">
                {/* Popcorn Animation */}
                <div className="relative mb-8">
                    <div className="text-8xl animate-bounce">🍿</div>
                    
                    {/* Floating kernels */}
                    <div className="absolute -top-4 -left-4 text-2xl animate-ping">🍿</div>
                    <div className="absolute -top-2 -right-6 text-xl animate-ping" style={{animationDelay: '0.5s'}}>🍿</div>
                    <div className="absolute -bottom-2 -left-6 text-lg animate-ping" style={{animationDelay: '1s'}}>🍿</div>
                </div>
                
                {/* Movie Tickets */}
                <div className="flex justify-center space-x-4 mb-6">
                    <div className="w-12 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded transform rotate-12 animate-pulse shadow-lg">
                        <div className="text-xs text-center mt-1 font-bold text-red-800">🎬</div>
                    </div>
                    <div className="w-12 h-8 bg-gradient-to-r from-pink-400 to-red-500 rounded transform -rotate-12 animate-pulse shadow-lg" style={{animationDelay: '0.3s'}}>
                        <div className="text-xs text-center mt-1 font-bold text-white">🎬</div>
                    </div>
                    <div className="w-12 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded transform rotate-6 animate-pulse shadow-lg" style={{animationDelay: '0.6s'}}>
                        <div className="text-xs text-center mt-1 font-bold text-white">🎬</div>
                    </div>
                </div>
                
                {/* Loading Dots */}
                <div className="flex justify-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                </div>
                
                {/* Loading Text */}
                <h2 className="text-white text-2xl font-bold animate-pulse">
                    🎬 Get Ready for Movies! 🎬
                </h2>
            </div>
        </div>
    )
}