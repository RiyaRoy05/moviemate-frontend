import { Link, useLocation } from "react-router-dom"

export default function Header() {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <header className="bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
              🎬
            </span>
            <h1 className="text-2xl font-bold tracking-tight group-hover:text-gray-300 transition-colors">
              MovieMate
            </h1>
          </Link>
          <nav className="flex gap-2">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive('/') 
                  ? 'bg-red-600 text-white font-semibold shadow-md' 
                  : 'hover:bg-gray-700 hover:shadow-md'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/add" 
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive('/add') 
                  ? 'bg-red-600 text-white font-semibold shadow-md' 
                  : 'hover:bg-gray-700 hover:shadow-md'
              }`}
            >
              Add Movie/Show
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}