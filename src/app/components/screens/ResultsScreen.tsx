import { ChevronLeft, MapPin, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const NEIGHBORHOOD_IMAGES = [
  'https://images.unsplash.com/photo-1578513118726-f547d13b4dd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJc3RhbmJ1bCUyMHN0cmVldHxlbnwxfHx8fDE3NzQ5NjM5MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1745523553470-5e2707ec5fd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJc3RhbmJ1bCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzQ5NjM5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1673122063265-f44a9bd7bf12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJc3RhbmJ1bCUyMHBhcmt8ZW58MXx8fHwxNzc0OTYzOTMyfDA&ixlib=rb-4.1.0&q=80&w=1080'
];

export function ResultsScreen() {
  const { district } = useParams();

  const neighborhoods = {
    beşiktaş: [
      { name: 'Levent', score: 82, trend: 'up' },
      { name: 'Etiler', score: 85, trend: 'up' },
      { name: 'Bebek', score: 88, trend: 'stable' },
      { name: 'Ortaköy', score: 79, trend: 'up' },
      { name: 'Arnavutköy', score: 81, trend: 'stable' },
    ],
    şişli: [
      { name: 'Nişantaşı', score: 86, trend: 'up' },
      { name: 'Osmanbey', score: 78, trend: 'stable' },
      { name: 'Mecidiyeköy', score: 75, trend: 'down' },
      { name: 'Bomonti', score: 80, trend: 'up' },
    ],
    kadıköy: [
      { name: 'Moda', score: 89, trend: 'up' },
      { name: 'Fenerbahçe', score: 85, trend: 'stable' },
      { name: 'Acıbadem', score: 83, trend: 'up' },
      { name: 'Göztepe', score: 80, trend: 'stable' },
    ],
    çankaya: [
      { name: 'Gaziosmanpaşa', score: 84, trend: 'up' },
      { name: 'Bahçelievler', score: 81, trend: 'stable' },
      { name: 'Kızılay', score: 78, trend: 'up' },
      { name: 'Ayrancı', score: 80, trend: 'stable' },
    ],
    konak: [
      { name: 'Alsancak', score: 86, trend: 'up' },
      { name: 'Göztepe', score: 82, trend: 'stable' },
      { name: 'Karataş', score: 77, trend: 'down' },
      { name: 'Kültür', score: 80, trend: 'up' },
    ],
    sarıyer: [
      { name: 'Tarabya', score: 85, trend: 'up' },
      { name: 'Yeniköy', score: 84, trend: 'stable' },
      { name: 'Maslak', score: 80, trend: 'up' },
      { name: 'İstinye', score: 83, trend: 'up' },
    ],
    yenimahalle: [
      { name: 'Batıkent', score: 79, trend: 'up' },
      { name: 'Demetevler', score: 74, trend: 'stable' },
      { name: 'Ergazi', score: 76, trend: 'up' },
      { name: 'Çakırlar', score: 77, trend: 'stable' },
    ],
    bornova: [
      { name: 'Kazımdirik', score: 81, trend: 'up' },
      { name: 'Evka 3', score: 78, trend: 'stable' },
      { name: 'Erzene', score: 80, trend: 'up' },
      { name: 'Atatürk', score: 79, trend: 'stable' },
    ],
  };

  const currentNeighborhoods = neighborhoods[district as keyof typeof neighborhoods] || neighborhoods.beşiktaş;

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-green-100/80 text-green-700';
    if (score >= 75) return 'bg-yellow-100/80 text-yellow-700';
    return 'bg-orange-100/80 text-orange-700';
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp size={16} className="text-green-500" />;
    if (trend === 'down') return <TrendingDown size={16} className="text-red-500" />;
    return <Minus size={16} className="text-gray-400" />;
  };

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-6 sticky top-0 z-10 rounded-b-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-4 mb-2">
          <Link to="/" className="p-2 -ml-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronLeft size={24} className="text-gray-800" />
          </Link>
          <h1 className="text-xl font-bold capitalize text-gray-800">{district} Mahalleleri</h1>
        </div>
        <p className="text-[13px] font-medium text-gray-500 ml-[44px]">
          {currentNeighborhoods.length} mahalle bulundu
        </p>
      </div>

      {/* Neighborhoods List */}
      <div className="px-6 mt-6 space-y-4">
        {currentNeighborhoods.map((neighborhood, index) => (
          <Link
            key={neighborhood.name}
            to={`/detail/${neighborhood.name.toLowerCase()}`}
            className="group bg-white rounded-3xl p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 flex items-center gap-4 hover:border-purple-200 transition-colors"
          >
            <div className="h-16 w-16 rounded-2xl overflow-hidden flex-shrink-0 relative">
              <ImageWithFallback
                src={NEIGHBORHOOD_IMAGES[index % NEIGHBORHOOD_IMAGES.length]}
                alt={neighborhood.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex-1 py-1">
              <h3 className="font-bold text-[16px] text-gray-800">{neighborhood.name}</h3>
              <p className="text-[12px] font-medium text-gray-500 mt-0.5">Yaşanabilirlik Skoru</p>
            </div>
            <div className="flex flex-col items-end gap-1.5 pr-1">
              {getTrendIcon(neighborhood.trend)}
              <div className={`${getScoreColor(neighborhood.score)} text-[13px] font-bold px-3 py-1 rounded-2xl`}>
                {neighborhood.score}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-6">
        <Link
          to="/comparison"
          className="bg-purple-600 text-white rounded-2xl p-4 flex items-center justify-center gap-2 font-bold shadow-[0_8px_20px_rgb(147,51,234,0.3)] active:scale-[0.98] transition-transform"
        >
          Mahalleleri Karşılaştır
        </Link>
      </div>
    </div>
  );
}