import { useMemo, useState } from 'react';
import { ChevronLeft, MapPin, SlidersHorizontal, Search } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../figma/ImageWithFallback';

type LocationItem = {
  city: string;
  district: string;
  score: number;
  metrics: {
    safety: number;
    noise: number;
    lifestyle: number;
    transport: number;
    shopping: number;
    nature: number;
  };
  change?: string;
  image: string;
  category: 'popular' | 'trending';
};

export function SearchScreen() {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Tümü');
  const [selectedFeature, setSelectedFeature] = useState<'score' | 'safety' | 'noise' | 'lifestyle' | 'transport' | 'shopping' | 'nature'>('score');

  const districtImages = {
    levent: 'https://images.unsplash.com/photo-1667680278487-29a664f54b25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    etiler: 'https://images.unsplash.com/photo-1710763045129-0f0e84e25105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    moda: 'https://images.unsplash.com/photo-1607153084771-2c9e1562f64c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    şişli: 'https://images.unsplash.com/photo-1710763045129-0f0e84e25105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    kadıköy: 'https://images.unsplash.com/photo-1607153084771-2c9e1562f64c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    sarıyer: 'https://images.unsplash.com/photo-1667680278487-29a664f54b25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    çankaya: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    yenimahalle: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    konak: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    bornova: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  } as const;

  const allLocations: LocationItem[] = [
    { city: 'İstanbul', district: 'Levent', score: 82, metrics: { safety: 85, noise: 62, lifestyle: 88, transport: 90, shopping: 85, nature: 55 }, image: districtImages.levent, category: 'popular' },
    { city: 'İstanbul', district: 'Etiler', score: 85, metrics: { safety: 90, noise: 72, lifestyle: 92, transport: 75, shopping: 95, nature: 70 }, image: districtImages.etiler, category: 'popular' },
    { city: 'İstanbul', district: 'Moda', score: 89, metrics: { safety: 85, noise: 45, lifestyle: 95, transport: 85, shopping: 94, nature: 80 }, image: districtImages.moda, category: 'popular' },
    { city: 'İstanbul', district: 'Şişli', score: 82, metrics: { safety: 82, noise: 60, lifestyle: 84, transport: 88, shopping: 86, nature: 58 }, image: districtImages.şişli, category: 'popular' },
    { city: 'İstanbul', district: 'Kadıköy', score: 85, metrics: { safety: 83, noise: 58, lifestyle: 90, transport: 86, shopping: 82, nature: 67 }, image: districtImages.kadıköy, category: 'popular' },
    { city: 'İstanbul', district: 'Sarıyer', score: 84, metrics: { safety: 87, noise: 70, lifestyle: 85, transport: 80, shopping: 81, nature: 78 }, change: '+5', image: districtImages.sarıyer, category: 'trending' },
    { city: 'Ankara', district: 'Çankaya', score: 81, metrics: { safety: 84, noise: 60, lifestyle: 80, transport: 79, shopping: 78, nature: 62 }, image: districtImages.çankaya, category: 'popular' },
    { city: 'Ankara', district: 'Yenimahalle', score: 77, metrics: { safety: 75, noise: 64, lifestyle: 73, transport: 76, shopping: 71, nature: 69 }, change: '+3', image: districtImages.yenimahalle, category: 'trending' },
    { city: 'İzmir', district: 'Konak', score: 79, metrics: { safety: 76, noise: 66, lifestyle: 81, transport: 74, shopping: 79, nature: 64 }, image: districtImages.konak, category: 'popular' },
    { city: 'İzmir', district: 'Bornova', score: 80, metrics: { safety: 78, noise: 59, lifestyle: 79, transport: 77, shopping: 80, nature: 72 }, change: '+4', image: districtImages.bornova, category: 'trending' },
  ];

  const cityOptions = ['Tümü', ...Array.from(new Set(allLocations.map((location) => location.city)))];

  const featureOptions = [
    { key: 'score', label: 'Genel Skor' },
    { key: 'safety', label: 'Güvenlik' },
    { key: 'noise', label: 'Sessizlik Oranı' },
    { key: 'lifestyle', label: 'Yaşam Tarzı' },
    { key: 'transport', label: 'Ulaşım' },
    { key: 'shopping', label: 'Alışveriş' },
    { key: 'nature', label: 'Yeşil Alan' },
  ] as const;

  const filteredLocations = useMemo(() => {
    const filtered = allLocations.filter((location) => {
      const cityMatch = selectedCity === 'Tümü' || location.city === selectedCity;
      const queryMatch =
        query.trim().length === 0 ||
        `${location.district} ${location.city}`.toLowerCase().includes(query.toLowerCase());
      return cityMatch && queryMatch;
    });

    return [...filtered].sort((left, right) => {
      const leftValue = selectedFeature === 'score' ? left.score : left.metrics[selectedFeature];
      const rightValue = selectedFeature === 'score' ? right.score : right.metrics[selectedFeature];
      return rightValue - leftValue;
    });
  }, [allLocations, query, selectedCity, selectedFeature]);

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
      <div className="bg-white px-6 pt-6 pb-6 sticky top-0 z-10 rounded-b-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3 mb-4">
          <Link to="/" className="p-2 -ml-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronLeft size={22} className="text-gray-800" />
          </Link>
          <h1 className="text-xl font-bold text-gray-800">Ara ve Filtrele</h1>
        </div>

        <div className="relative mb-3">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="text"
            placeholder="Şehir veya ilçe ara..."
            className="w-full bg-gray-100/80 border border-gray-200 rounded-2xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value)}
            className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
          >
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <select
            value={selectedFeature}
            onChange={(event) => setSelectedFeature(event.target.value as typeof selectedFeature)}
            className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
          >
            {featureOptions.map((feature) => (
              <option key={feature.key} value={feature.key}>
                {feature.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 mt-3 text-[13px] text-gray-600 font-medium">
          <SlidersHorizontal size={14} className="text-purple-600" />
          {filteredLocations.length} lokasyon, {featureOptions.find((option) => option.key === selectedFeature)?.label} oranına göre sıralandı
        </div>
      </div>

      <div className="px-6 mt-6 space-y-4">
        {filteredLocations.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-4 text-sm text-gray-500">
            Sonuç bulunamadı. Arama veya filtreleri değiştir.
          </div>
        ) : (
          filteredLocations.map((location) => (
            <Link
              key={`${location.city}-${location.district}-${location.category}`}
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
                <p className="text-[13px] text-gray-500 mt-0.5">{location.city}</p>
              </div>
              <div className="text-right">
                <div className="bg-green-100/80 text-green-700 text-[12px] font-bold px-2.5 py-1 rounded-xl">
                  {selectedFeature === 'score' ? location.score : `${location.metrics[selectedFeature]}%`}
                </div>
                {location.change ? (
                  <div className="bg-orange-50 text-orange-600 text-[12px] font-bold px-2.5 py-1 rounded-xl">
                    {location.change}
                  </div>
                ) : null}
                <div className="flex items-center gap-1 mt-1 text-[11px] text-gray-500 justify-end">
                  <MapPin size={11} />
                  {location.category === 'popular' ? 'Popüler' : 'Yükselen'}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
