import { Heart, MapPin, TrendingUp, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function FavoritesScreen() {
  const [favorites, setFavorites] = useState([
    { id: 1, name: 'Levent', district: 'Beşiktaş', score: 82, trend: 'up', image: 'https://images.unsplash.com/photo-1578513118726-f547d13b4dd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 2, name: 'Etiler', district: 'Beşiktaş', score: 85, trend: 'up', image: 'https://images.unsplash.com/photo-1745523553470-5e2707ec5fd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 3, name: 'Moda', district: 'Kadıköy', score: 89, trend: 'stable', image: 'https://images.unsplash.com/photo-1607153084771-2c9e1562f64c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { id: 4, name: 'Nişantaşı', district: 'Şişli', score: 86, trend: 'up', image: 'https://images.unsplash.com/photo-1710763045129-0f0e84e25105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  ]);

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-green-50 text-green-700';
    if (score >= 75) return 'bg-yellow-50 text-yellow-700';
    return 'bg-orange-50 text-orange-700';
  };

  if (favorites.length === 0) {
    return (
      <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
        <div className="bg-white px-6 pt-6 pb-6 rounded-b-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
          <h1 className="text-2xl font-bold text-gray-800">Favoriler</h1>
        </div>
        <div className="flex flex-col items-center justify-center px-6 py-24">
          <div className="bg-purple-50 p-6 rounded-full mb-6">
            <Heart size={48} className="text-purple-600" />
          </div>
          <h2 className="text-[19px] font-bold text-gray-800 mb-2">Henüz favori yok</h2>
          <p className="text-[14px] text-gray-500 text-center mb-8 px-4">
            Beğendiğiniz mahalleleri favorilere ekleyerek daha sonra kolayca erişebilirsiniz.
          </p>
          <Link to="/" className="bg-purple-600 text-white px-8 py-3.5 rounded-2xl font-bold shadow-[0_8px_20px_rgb(147,51,234,0.3)] active:scale-[0.98] transition-transform">
            Mahalle Keşfet
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-6 rounded-b-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <h1 className="text-2xl font-bold mb-1 text-gray-800">Favoriler</h1>
        <p className="text-sm text-gray-500 font-medium">{favorites.length} mahalle kaydedildi</p>
      </div>

      {/* Favorites List */}
      <div className="px-6 mt-6 space-y-4">
        {favorites.map((favorite) => (
          <div key={favorite.id} className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
            <div className="flex items-start justify-between mb-4">
              <Link to={`/detail/${favorite.name.toLowerCase()}`} className="flex-1">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={favorite.image}
                      alt={favorite.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-[17px] text-gray-800">{favorite.name}</h3>
                    <p className="text-[13px] text-gray-500 mt-0.5 flex items-center gap-1">
                      <MapPin size={12} />
                      {favorite.district}, İstanbul
                    </p>
                  </div>
                </div>
              </Link>
              <button
                onClick={() => removeFavorite(favorite.id)}
                className="p-2 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                {favorite.trend === 'up' && (
                  <div className="flex items-center gap-1.5 text-green-600 text-[13px] font-bold">
                    <TrendingUp size={16} />
                    Yükselişte
                  </div>
                )}
              </div>
              <div className={`${getScoreColor(favorite.score)} text-[13px] font-bold px-3.5 py-1.5 rounded-2xl`}>
                Skor: {favorite.score}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-6">
        <Link
          to="/comparison"
          className="bg-purple-600 text-white rounded-2xl p-4 flex items-center justify-center gap-2 font-bold shadow-[0_8px_20px_rgb(147,51,234,0.3)] active:scale-[0.98] transition-transform"
        >
          Favorileri Karşılaştır
        </Link>
      </div>
    </div>
  );
}