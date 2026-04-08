import { ChevronLeft, Heart, Share2, Volume2, Shield, Coffee, Bus, ShoppingBag, Trees, Activity } from 'lucide-react';
import { useParams, useNavigate, Link } from 'react-router';
import { useState, useMemo } from 'react';

type DetailType = {
  name: string;
  city: string;
  metrics: Array<{ icon: React.ComponentType<{ size?: number; className?: string }>; label: string; value: number; status: string; color: string }>;
  insights: Array<{ type: 'success' | 'warning' | 'info'; text: string }>;
  score: number;
};

export function DetailScreen() {
  const { mahalle } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  const paramKey = (mahalle ? decodeURIComponent(mahalle) : 'levent')
    .toLocaleLowerCase('tr-TR')
    .replace(/\u0307/g, '')
    .trim();

  const cityImagePools: Record<'İstanbul' | 'Ankara' | 'İzmir', string[]> = {
    İstanbul: [
      'https://images.unsplash.com/photo-1607153084771-2c9e1562f64c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1667680278487-29a664f54b25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1710763045129-0f0e84e25105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1613395877344-013d5b814b80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    Ankara: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1518684078519-ce9595f9e6ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    İzmir: [
      'https://images.unsplash.com/photo-1527838832700-5059252407fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1526481280695-3c4692d52e52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1578513118726-f547d13b4dd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
  };

  const pickNeighborhoodImage = (city: 'İstanbul' | 'Ankara' | 'İzmir', key: string) => {
    const pool = cityImagePools[city];
    const hash = key.split('').reduce((total, char) => total + char.charCodeAt(0), 0);
    return pool[hash % pool.length];
  };

  const imageOverrides: Record<string, string> = {
    levent: 'https://images.unsplash.com/photo-1667680278487-29a664f54b25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    moda: 'https://images.unsplash.com/photo-1607153084771-2c9e1562f64c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    şişli: 'https://images.unsplash.com/photo-1710763045129-0f0e84e25105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    bornova: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
  };

  const details: Record<string, DetailType> = {
    levent: {
      name: 'Levent',
      city: 'İstanbul',
      score: 82,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 65, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 15, status: 'Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 88, status: 'Yüksek', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 90, status: 'Mükemmel', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 85, status: 'Yüksek', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 55, status: 'Orta', color: 'yellow' },
      ],
      insights: [
        { type: 'warning', text: 'Gece gürültüsü yüksek olabilir' },
        { type: 'success', text: 'Suç oranı düşük' },
        { type: 'info', text: 'Toplu taşımaya çok yakın' },
      ],
    },
    etiler: {
      name: 'Etiler',
      city: 'İstanbul',
      score: 85,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 45, status: 'Düşük', color: 'green' },
        { icon: Shield, label: 'Suç Oranı', value: 10, status: 'Çok Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 92, status: 'Mükemmel', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 75, status: 'İyi', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 95, status: 'Mükemmel', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 70, status: 'İyi', color: 'green' },
      ],
      insights: [
        { type: 'success', text: 'Çok güvenli bir mahalle' },
        { type: 'success', text: 'Lüks alışveriş seçenekleri' },
        { type: 'info', text: 'Sakin ve huzurlu ortam' },
      ],
    },
    moda: {
      name: 'Moda',
      city: 'İstanbul',
      score: 89,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 55, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 12, status: 'Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 95, status: 'Mükemmel', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 85, status: 'Yüksek', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 94, status: 'Mükemmel', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 80, status: 'İyi', color: 'green' },
      ],
      insights: [
        { type: 'success', text: 'Caddebostan sahılında çok sakin' },
        { type: 'success', text: 'Sanat ve kültür etkinlikleri zengin' },
        { type: 'info', text: 'Feryboat ile ulaşım alternatifi var' },
      ],
    },
    şişli: {
      name: 'Şişli',
      city: 'İstanbul',
      score: 82,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 62, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 18, status: 'Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 84, status: 'Yüksek', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 88, status: 'Yüksek', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 86, status: 'Yüksek', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 58, status: 'Orta', color: 'yellow' },
      ],
      insights: [
        { type: 'warning', text: 'İş yoğunluğuna bağlı trafiği yüksek' },
        { type: 'success', text: 'Metro ve otobüs ağı çok güçlü' },
        { type: 'info', text: 'Resepsiyonist ve servis kalite yüksek' },
      ],
    },
    kadıköy: {
      name: 'Kadıköy',
      city: 'İstanbul',
      score: 85,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 58, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 17, status: 'Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 90, status: 'Mükemmel', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 86, status: 'Yüksek', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 82, status: 'Yüksek', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 67, status: 'İyi', color: 'green' },
      ],
      insights: [
        { type: 'success', text: 'Liman kenarında yürüyüş imkanı' },
        { type: 'success', text: 'Kültür, sanat ve müzik etkinlikleri yoğun' },
        { type: 'info', text: 'Baklava, balık ve mezelerin cenneti' },
      ],
    },
    sarıyer: {
      name: 'Sarıyer',
      city: 'İstanbul',
      score: 84,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 70, status: 'Düşük', color: 'green' },
        { icon: Shield, label: 'Suç Oranı', value: 13, status: 'Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 85, status: 'Yüksek', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 80, status: 'İyi', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 81, status: 'Yüksek', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 78, status: 'İyi', color: 'green' },
      ],
      insights: [
        { type: 'success', text: 'Boğaz manzarası çok güzel' },
        { type: 'success', text: 'Orman mühendisliği ve yeşil alanlar bol' },
        { type: 'info', text: 'Balık ve denizhaneye yakın' },
      ],
    },
    çankaya: {
      name: 'Çankaya',
      city: 'Ankara',
      score: 81,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 60, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 16, status: 'Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 80, status: 'Yüksek', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 79, status: 'İyi', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 78, status: 'İyi', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 62, status: 'Orta', color: 'yellow' },
      ],
      insights: [
        { type: 'success', text: 'Ankara\'nın en seçkin bölgesi' },
        { type: 'success', text: 'Alışveriş ve eğlence imkanları bol' },
        { type: 'info', text: 'Cumhuriyet öncesi ve sonrası mimari harmonyası' },
      ],
    },
    yenimahalle: {
      name: 'Yenimahalle',
      city: 'Ankara',
      score: 77,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 64, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 25, status: 'Orta', color: 'yellow' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 73, status: 'İyi', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 76, status: 'İyi', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 71, status: 'İyi', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 69, status: 'İyi', color: 'green' },
      ],
      insights: [
        { type: 'info', text: 'Sosyal hayat dönemlere göre değişkenlik gösteriyor' },
        { type: 'warning', text: 'Gece güvenliğini artırmak için çalışmalar sürüyor' },
        { type: 'success', text: 'Üniversite bölgesi, öğrenci dostu' },
      ],
    },
    konak: {
      name: 'Konak',
      city: 'İzmir',
      score: 79,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 66, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 24, status: 'Orta', color: 'yellow' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 81, status: 'Yüksek', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 74, status: 'İyi', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 79, status: 'İyi', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 64, status: 'Orta', color: 'yellow' },
      ],
      insights: [
        { type: 'success', text: 'Tarihi konak ve müze alanı' },
        { type: 'success', text: 'Liman kenarı sabah yürüyüşünü çok güzel' },
        { type: 'warning', text: 'Turizm sezonunda kalabalık artar' },
      ],
    },
    bornova: {
      name: 'Bornova',
      city: 'İzmir',
      score: 80,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 59, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 22, status: 'Orta', color: 'yellow' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 79, status: 'İyi', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 77, status: 'İyi', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 80, status: 'Yüksek', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 72, status: 'İyi', color: 'green' },
      ],
      insights: [
        { type: 'success', text: 'Üniversite kampüsü çevresi genç ve dinamik' },
        { type: 'success', text: 'Yeşil alan ve parklar çok bol' },
        { type: 'info', text: 'Ege tarihi ve arkeoloji açısından zengin' },
      ],
    },
  };

  const currentDetail = useMemo(() => {
    const key = paramKey;
    if (details[key]) return details[key];

    // Fallback: parametreden gelen adı kullan, generic data sağla
    const displayName = mahalle ? `${mahalle.charAt(0).toUpperCase()}${mahalle.slice(1)}` : 'Levent';

    // Şehir tahmin et (ResultsScreen mahallelerini tam kapsar)
    let city: 'İstanbul' | 'Ankara' | 'İzmir' = 'İstanbul';
    const ankaraNeighborhoods = [
      'çankaya',
      'yenimahalle',
      'gaziosmanpaşa',
      'bahçelievler',
      'kızılay',
      'ayrancı',
      'batıkent',
      'demetevler',
      'ergazi',
      'çakırlar',
    ];
    const izmirNeighborhoods = [
      'konak',
      'bornova',
      'alsancak',
      'göztepe',
      'karataş',
      'kültür',
      'kazımdirik',
      'evka 3',
      'erzene',
      'atatürk',
    ];

    if (ankaraNeighborhoods.includes(key)) city = 'Ankara';
    if (izmirNeighborhoods.includes(key)) city = 'İzmir';

    return {
      name: displayName,
      city,
      score: 80,
      metrics: [
        { icon: Volume2, label: 'Gürültü Seviyesi', value: 60, status: 'Orta', color: 'yellow' },
        { icon: Shield, label: 'Suç Oranı', value: 18, status: 'Düşük', color: 'green' },
        { icon: Coffee, label: 'Yaşam Tarzı Uyumu', value: 82, status: 'Yüksek', color: 'green' },
        { icon: Bus, label: 'Ulaşım', value: 80, status: 'İyi', color: 'green' },
        { icon: ShoppingBag, label: 'Alışveriş', value: 78, status: 'İyi', color: 'green' },
        { icon: Trees, label: 'Yeşil Alan', value: 65, status: 'İyi', color: 'green' },
      ],
      insights: [
        { type: 'success', text: 'Bu mahalle yaşamaya uygun bir profil sunuyor.' },
        { type: 'info', text: 'Mahalledeki ziyaretçi sayısı artmakta.' },
        { type: 'warning', text: 'Belirli saatlerde trafik yoğunluğu gözlemlenebiliyor.' },
      ],
    };
  }, [mahalle, details, paramKey]);

  const headerImage = useMemo(() => {
    if (imageOverrides[paramKey]) {
      return imageOverrides[paramKey];
    }

    const city = currentDetail.city as 'İstanbul' | 'Ankara' | 'İzmir';
    if (cityImagePools[city]) {
      return pickNeighborhoodImage(city, paramKey);
    }

    return cityImagePools.İstanbul[0];
  }, [currentDetail.city, paramKey]);

  const getColorClass = (color: string) => {
    if (color === 'green') return 'bg-green-500';
    if (color === 'yellow') return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const getInsightColor = (type: string) => {
    if (type === 'success') return 'bg-green-50 text-green-700 border-green-200';
    if (type === 'warning') return 'bg-orange-50 text-orange-700 border-orange-200';
    return 'bg-blue-50 text-blue-700 border-blue-200';
  };

  const getPriceInfo = (score: number) => {
    if (score >= 85) {
      return { segment: 'Üst Segment', className: 'bg-rose-100 text-rose-700 border-rose-200' };
    }

    if (score >= 78) {
      return { segment: 'Orta Segment', className: 'bg-amber-100 text-amber-700 border-amber-200' };
    }

    return { segment: 'Alt Segment', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' };
  };

  const priceInfo = getPriceInfo(currentDetail.score);

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
      {/* Header */}
      <div
        className="px-6 pt-6 pb-8 text-white rounded-b-[32px] shadow-[0_4px_20px_-10px_rgba(147,51,234,0.5)] bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(124, 58, 237, 0.7), rgba(99, 102, 241, 0.7)), url('${headerImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <div className="flex items-center gap-3">
            <button onClick={() => setIsFavorite(!isFavorite)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors">
              <Heart size={20} fill={isFavorite ? 'white' : 'none'} className="text-white" />
            </button>
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors">
              <Share2 size={20} className="text-white" />
            </button>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-1">{currentDetail.name}</h1>
        <p className="text-purple-100 text-[14px] font-medium mb-8">{currentDetail.city}</p>

        <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl p-6 text-center">
          <div className="text-5xl font-bold mb-1">{currentDetail.score}</div>
          <div className="text-[13px] font-medium text-purple-100">Yaşanabilirlik Skoru</div>
          <div className="mt-3 flex justify-center">
            <span className={`text-[12px] font-bold px-3 py-1 rounded-full border ${priceInfo.className}`}>
              Fiyat: {priceInfo.segment}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="px-6 mt-6">
        <h2 className="text-[17px] font-bold text-gray-800 mb-4">Detaylı Metrikler</h2>
        <div className="space-y-3">
          {currentDetail.metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-50 p-2.5 rounded-2xl">
                      <Icon size={18} className="text-purple-600" />
                    </div>
                    <span className="font-bold text-[15px] text-gray-800">{metric.label}</span>
                  </div>
                  <span className="text-[13px] font-bold text-gray-600">{metric.status}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`${getColorClass(metric.color)} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Insights */}
      <div className="px-6 mt-6">
        <h2 className="text-[17px] font-bold text-gray-800 mb-4">Öne Çıkan Özellikler</h2>
        <div className="space-y-3">
          {currentDetail.insights.map((insight, index) => (
            <div
              key={index}
              className={`${getInsightColor(insight.type)} px-5 py-4 rounded-3xl border-2 text-[14px] font-bold`}
            >
              {insight.text}
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 mt-6 space-y-3">
        <Link
          to={`/insights/${currentDetail.name.toLowerCase()}`}
          className="bg-purple-600 text-white rounded-2xl p-4 flex items-center justify-center gap-2 font-bold shadow-[0_8px_20px_rgb(147,51,234,0.3)] active:scale-[0.98] transition-transform"
        >
          <Activity size={20} />
          Detaylı Analiz
        </Link>
        <Link
          to="/comparison"
          className="bg-white text-purple-600 border-2 border-purple-100 rounded-2xl p-4 flex items-center justify-center gap-2 font-bold active:scale-[0.98] transition-transform"
        >
          Karşılaştır
        </Link>
      </div>
    </div>
  );
}