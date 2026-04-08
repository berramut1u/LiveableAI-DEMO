import { Home, Heart, Search, User } from 'lucide-react';
import { Link, useLocation } from 'react-router';

export function BottomNav() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 z-50 rounded-b-[48px] pb-6">
      <div className="mx-auto px-6 py-3 flex justify-around items-center">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 ${
            isActive('/') ? 'text-purple-600' : 'text-gray-500'
          }`}
        >
          <Home size={24} strokeWidth={isActive('/') ? 2.5 : 2} />
          <span className="text-xs font-medium">Ana Sayfa</span>
        </Link>
        <Link
          to="/search"
          className={`flex flex-col items-center gap-1 ${
            isActive('/search') ? 'text-purple-600' : 'text-gray-500'
          }`}
        >
          <Search size={24} strokeWidth={isActive('/search') ? 2.5 : 2} />
          <span className="text-xs font-medium">Ara</span>
        </Link>
        <Link
          to="/favorites"
          className={`flex flex-col items-center gap-1 ${
            isActive('/favorites') ? 'text-purple-600' : 'text-gray-500'
          }`}
        >
          <Heart size={24} strokeWidth={isActive('/favorites') ? 2.5 : 2} />
          <span className="text-xs font-medium">Favoriler</span>
        </Link>
        <Link
          to="/profile"
          className={`flex flex-col items-center gap-1 ${
            isActive('/profile') ? 'text-purple-600' : 'text-gray-500'
          }`}
        >
          <User size={24} strokeWidth={isActive('/profile') ? 2.5 : 2} />
          <span className="text-xs font-medium">Profil</span>
        </Link>
      </div>
    </nav>
  );
}
