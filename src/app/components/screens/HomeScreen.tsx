import { Link } from 'react-router';
import { MapPin, TrendingUp, Sparkles, Search } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function HomeScreen() {
  const popularLocations = [
    { city: 'İstanbul', district: 'Şişli', score: 82, image: 'https://images.unsplash.com/photo-1710763045129-0f0e84e25105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJc3RhbmJ1bCUyMFNpc2xpfGVufDF8fHx8MTc3NDk2MzgxOHww&ixlib=rb-4.1.0&q=80&w=1080' },
    { city: 'İstanbul', district: 'Kadıköy', score: 85, image: 'https://images.unsplash.com/photo-1607153084771-2c9e1562f64c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJc3RhbmJ1bCUyMEthZGlrb3l8ZW58MXx8fHwxNzc0OTYzODE5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { city: 'Ankara', district: 'Çankaya', score: 81, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { city: 'İzmir', district: 'Konak', score: 79, image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  ];

  const trendingLocations = [
    { city: 'İstanbul', district: 'Sarıyer', change: '+5', image: 'https://images.unsplash.com/photo-1667680278487-29a664f54b25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJc3RhbmJ1bCUyMFNhcml5ZXJ8ZW58MXx8fHwxNzc0OTYzODE5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { city: 'Ankara', district: 'Yenimahalle', change: '+3', image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
    { city: 'İzmir', district: 'Bornova', change: '+4', image: 'https://images.unsplash.com/photo-1526481280695-3c4692d52e52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' },
  ];

  return (
    <div className="bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-6 rounded-b-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 bg-white border border-purple-100 rounded-full px-4 py-2 shadow-sm relative">
            <span className="text-3xl font-extrabold leading-none tracking-tight">
              <span className="text-purple-700">live</span>
              <span className="text-pink-500">able</span>
              <span className="text-orange-500"> ai</span>
            </span>
            <span className="absolute -top-1.5 -right-1.5 bg-pink-50 text-pink-500 rounded-full p-1">
              <Sparkles size={12} />
            </span>
          </div>
        </div>
        <Link
          to="/search"
          className="flex items-center justify-center gap-2 w-full py-3 bg-purple-50 text-purple-700 rounded-2xl text-sm font-semibold active:scale-[0.98] transition-transform"
        >
          <Search size={18} />
          Ara, Filtrele ve Sırala
        </Link>
      </div>

      {/* Popular Locations */}
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[17px] font-bold text-gray-800">Popüler Lokasyonlar</h2>
          <Link to="/search" className="text-sm font-medium text-purple-600">Tümü</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {popularLocations.map((location) => (
            <Link
              key={location.district}
              to={`/results/${location.district.toLowerCase()}`}
              className="group bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50"
            >
              <div className="relative h-28 w-full">
                <ImageWithFallback
                  src={location.image}
                  alt={location.district}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-white font-semibold shadow-sm">{location.district}</span>
                </div>
              </div>
              <div className="p-3 bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin size={14} />
                    <span className="text-[11px] font-medium">{location.city}</span>
                  </div>
                  <div className="bg-green-100/80 text-green-700 text-[11px] font-bold px-2 py-0.5 rounded-full">
                    {location.score}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending */}
      <div className="px-6 pb-8">
        <h2 className="text-[17px] font-bold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-orange-500" />
          Yükselen Mahalleler
        </h2>
        <div className="space-y-4">
          {trendingLocations.map((location) => (
            <Link
              key={location.district}
              to={`/results/${location.district.toLowerCase()}`}
              className="bg-white rounded-3xl p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 flex items-center gap-4"
            >
              <div className="h-16 w-16 rounded-2xl overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src={location.image}
                  alt={location.district}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{location.district}</h3>
                <p className="text-[13px] text-gray-500 mt-0.5">{location.city} · Bu ay popülaritesi arttı</p>
              </div>
              <div className="bg-orange-50 text-orange-600 text-sm font-bold px-3 py-1.5 rounded-2xl">
                {location.change}
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}