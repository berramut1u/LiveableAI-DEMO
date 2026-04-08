import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, Lock, CheckCircle2, DollarSign, TrendingUp, AlertTriangle, Info, BarChart3 } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

type InsightType = 'success' | 'warning' | 'info';

type AreaDetail = {
  name: string;
  city: string;
  trend: string;
  summary: string;
  radar: Array<{ subject: string; value: number }>;
  breakdown: Array<{ label: string; value: number }>;
  insights: Array<{ type: InsightType; text: string }>;
};

export function InsightsScreen() {
  const { mahalle } = useParams();
  const [isUnlocked, setIsUnlocked] = useState(false);

  const areaData: Record<string, AreaDetail> = {
    levent: {
      name: 'Levent',
      city: 'İstanbul',
      trend: '+5%',
      summary: 'İş merkezlerine yakın, ulaşımı çok güçlü ve sosyal imkanları dengeli bir profil sunuyor.',
      radar: [
        { subject: 'Güvenlik', value: 85 },
        { subject: 'Sakinlik', value: 62 },
        { subject: 'Sosyal', value: 88 },
        { subject: 'Ulaşım', value: 90 },
        { subject: 'Yeşil Alan', value: 55 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 85 },
        { label: 'Sakinlik ve Gürültü', value: 62 },
        { label: 'Sosyal Hayat', value: 88 },
        { label: 'Toplu Taşıma', value: 90 },
        { label: 'Yeşil Alanlar', value: 55 },
        { label: 'Evcil Hayvan Uygunluğu', value: 71 },
        { label: 'Restoran Çeşitliliği', value: 89 },
        { label: 'Kafe Kültürü', value: 86 },
      ],
      insights: [
        { type: 'success', text: 'Metro ve metrobüs erişimi sayesinde günlük ulaşım konforu çok yüksek.' },
        { type: 'warning', text: 'Hafta içi akşam saatlerinde ana arterlerde trafik yoğunluğu artabiliyor.' },
        { type: 'success', text: 'Restoran ve kahve seçenekleri yoğun, sosyal buluşmalar için güçlü bir bölge.' },
        { type: 'info', text: 'Evcil hayvanla yürüyüş için yakın park erişimi var ancak yeşil alan yoğunluğu orta seviyede.' },
      ],
    },
    etiler: {
      name: 'Etiler',
      city: 'İstanbul',
      trend: '+4%',
      summary: 'Yüksek yaşam kalitesi ve güvenlik profili ile öne çıkan, sakinliği göreceli yüksek bir mahalle.',
      radar: [
        { subject: 'Güvenlik', value: 90 },
        { subject: 'Sakinlik', value: 72 },
        { subject: 'Sosyal', value: 92 },
        { subject: 'Ulaşım', value: 75 },
        { subject: 'Yeşil Alan', value: 70 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 90 },
        { label: 'Sakinlik ve Gürültü', value: 72 },
        { label: 'Sosyal Hayat', value: 92 },
        { label: 'Toplu Taşıma', value: 75 },
        { label: 'Yeşil Alanlar', value: 70 },
        { label: 'Evcil Hayvan Uygunluğu', value: 78 },
        { label: 'Restoran Çeşitliliği', value: 93 },
        { label: 'Kafe Kültürü', value: 91 },
      ],
      insights: [
        { type: 'success', text: 'Güvenlik ve sosyal yaşam metrikleri üst segmentte, özellikle akşam kullanımı güçlü.' },
        { type: 'success', text: 'Kafe kültürü ve restoran çeşitliliği yüksek; kısa yürüme mesafesinde alternatif çok.' },
        { type: 'info', text: 'Yeşil alan erişimi iyi seviyede, evcil hayvan sahipleri için uygun park rotaları mevcut.' },
        { type: 'warning', text: 'Toplu taşıma puanı iyi olsa da bazı noktalarda aktarma ihtiyacı süreyi uzatabiliyor.' },
      ],
    },
    moda: {
      name: 'Moda',
      city: 'İstanbul',
      trend: '+6%',
      summary: 'Sahil ve sosyal yaşam ağırlıklı, yeme-içme çeşitliliği yüksek, genç-profesyonel odaklı mahalle profili.',
      radar: [
        { subject: 'Güvenlik', value: 85 },
        { subject: 'Sakinlik', value: 45 },
        { subject: 'Sosyal', value: 95 },
        { subject: 'Ulaşım', value: 85 },
        { subject: 'Yeşil Alan', value: 80 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 85 },
        { label: 'Sakinlik ve Gürültü', value: 45 },
        { label: 'Sosyal Hayat', value: 95 },
        { label: 'Toplu Taşıma', value: 85 },
        { label: 'Yeşil Alanlar', value: 80 },
        { label: 'Evcil Hayvan Uygunluğu', value: 84 },
        { label: 'Restoran Çeşitliliği', value: 94 },
        { label: 'Kafe Kültürü', value: 97 },
      ],
      insights: [
        { type: 'success', text: 'Sahil ve park hattı sayesinde evcil hayvanla yaşam için güçlü bir çevre sunuyor.' },
        { type: 'warning', text: 'Hafta sonları ve akşamları kafe/bar kaynaklı gürültü seviyesi artabiliyor.' },
        { type: 'success', text: 'Restoran ve kafe kültürü metrikleri semtin en güçlü yönleri arasında.' },
        { type: 'info', text: 'Kira seviyesi ilçe ortalamasının üzerinde; bütçe planı yapılması önerilir.' },
      ],
    },
    şişli: {
      name: 'Şişli',
      city: 'İstanbul',
      trend: '+3%',
      summary: 'Merkezi konumu ve iş alanları ile İstanbul\'un kalbi, yoğun ancak güçlü altyapısı olan mahalle.',
      radar: [
        { subject: 'Güvenlik', value: 82 },
        { subject: 'Sakinlik', value: 60 },
        { subject: 'Sosyal', value: 84 },
        { subject: 'Ulaşım', value: 88 },
        { subject: 'Yeşil Alan', value: 58 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 82 },
        { label: 'Sakinlik ve Gürültü', value: 60 },
        { label: 'Sosyal Hayat', value: 84 },
        { label: 'Toplu Taşıma', value: 88 },
        { label: 'Yeşil Alanlar', value: 58 },
        { label: 'Evcil Hayvan Uygunluğu', value: 69 },
        { label: 'Restoran Çeşitliliği', value: 88 },
        { label: 'Kafe Kültürü', value: 83 },
      ],
      insights: [
        { type: 'success', text: 'Metroya yakın erişim ve otobüs ağı merkezi mahalleler arasında en güçlü.' },
        { type: 'warning', text: 'İş yoğunluğuna bağlı olarak gün içinde trafik dalgalanmaları belirgin.' },
        { type: 'success', text: 'Sosyal aktivite ve yeme-içme seçenekleri oldukça zengin.' },
        { type: 'info', text: 'Nokta yeşil alanlar olmakla birlikte, organize parklar nispeten sınırlı.' },
      ],
    },
    kadıköy: {
      name: 'Kadıköy',
      city: 'İstanbul',
      trend: '+4%',
      summary: 'Sahil yaşamı, kültür etkinlikleri ve genç dinamiğin kesiştiği, sosyal hayat zengin bir mahalle.',
      radar: [
        { subject: 'Güvenlik', value: 83 },
        { subject: 'Sakinlik', value: 58 },
        { subject: 'Sosyal', value: 90 },
        { subject: 'Ulaşım', value: 86 },
        { subject: 'Yeşil Alan', value: 67 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 83 },
        { label: 'Sakinlik ve Gürültü', value: 58 },
        { label: 'Sosyal Hayat', value: 90 },
        { label: 'Toplu Taşıma', value: 86 },
        { label: 'Yeşil Alanlar', value: 67 },
        { label: 'Evcil Hayvan Uygunluğu', value: 82 },
        { label: 'Restoran Çeşitliliği', value: 94 },
        { label: 'Kafe Kültürü', value: 96 },
      ],
      insights: [
        { type: 'success', text: 'Sahil kenarında sabah yürüyüşü ve evcil hayvan yaşamı için ideal profillemeler.' },
        { type: 'success', text: 'Kültür, sanat ve müzik etkinlikleri yıl boyunca aktif; bar ve kafe çeşitliliği yüksek.' },
        { type: 'info', text: 'Ferybot terminaline yakın olmak alternatif ulaşım seçeneği sunuyor.' },
        { type: 'warning', text: 'Hafta sonları turist yoğunluğu artabiliyor; rutin aktivitelerde planlama gerekebiliyor.' },
      ],
    },
    sarıyer: {
      name: 'Sarıyer',
      city: 'İstanbul',
      trend: '+5%',
      summary: 'Boğaz manzarası ve yeşil alanların bol olduğu, doğaya yakın yaşamı tercih edenlerin tercihidir.',
      radar: [
        { subject: 'Güvenlik', value: 87 },
        { subject: 'Sakinlik', value: 70 },
        { subject: 'Sosyal', value: 85 },
        { subject: 'Ulaşım', value: 80 },
        { subject: 'Yeşil Alan', value: 78 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 87 },
        { label: 'Sakinlik ve Gürültü', value: 70 },
        { label: 'Sosyal Hayat', value: 85 },
        { label: 'Toplu Taşıma', value: 80 },
        { label: 'Yeşil Alanlar', value: 78 },
        { label: 'Evcil Hayvan Uygunluğu', value: 85 },
        { label: 'Restoran Çeşitliliği', value: 82 },
        { label: 'Kafe Kültürü', value: 79 },
      ],
      insights: [
        { type: 'success', text: 'Boğaz manzarası ve açık hava aktiviteleri için ideal lokasyon.' },
        { type: 'success', text: 'Orman alanları ve doğa yürüyüş rotaları evcil hayvan sahipleri için çok uygun.' },
        { type: 'info', text: 'Balık ve deniz ürünleri resepsiyonistleri otantik deneyim sunuyor.' },
        { type: 'warning', text: 'Merkeze göre ulaşım süresi biraz daha fazla olabiliyor; planlı hareket iyi olur.' },
      ],
    },
    çankaya: {
      name: 'Çankaya',
      city: 'Ankara',
      trend: '+4%',
      summary: 'Ankara\'nın seçkin alanı, idari merkezlere yakın, güvenlik ve sosyal yaşam dengeli bir mahalle.',
      radar: [
        { subject: 'Güvenlik', value: 84 },
        { subject: 'Sakinlik', value: 60 },
        { subject: 'Sosyal', value: 80 },
        { subject: 'Ulaşım', value: 79 },
        { subject: 'Yeşil Alan', value: 62 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 84 },
        { label: 'Sakinlik ve Gürültü', value: 60 },
        { label: 'Sosyal Hayat', value: 80 },
        { label: 'Toplu Taşıma', value: 79 },
        { label: 'Yeşil Alanlar', value: 62 },
        { label: 'Evcil Hayvan Uygunluğu', value: 74 },
        { label: 'Restoran Çeşitliliği', value: 81 },
        { label: 'Kafe Kültürü', value: 78 },
      ],
      insights: [
        { type: 'success', text: 'Ankara\'nın en güvenli ve idari açıdan tercih edilen bölgesiydir.' },
        { type: 'success', text: 'Alışveriş merkezleri ve restoran çeşitliliği yüksek; sosyal yaşam alternatifli.' },
        { type: 'info', text: 'Cumhuriyet öncesi ve sonrası mimari kombinasyonu benzersiz ve ilginç.' },
        { type: 'warning', text: 'Yüksek talep nedeniyle kira seviyesi ilçe ortalamasının üzerinde.' },
      ],
    },
    yenimahalle: {
      name: 'Yenimahalle',
      city: 'Ankara',
      trend: '+3%',
      summary: 'Üniversite öğrencilerine ev sahipliği yapan, sosyal yaşam canlı, ekonomik açıdan uygun bir mahalle.',
      radar: [
        { subject: 'Güvenlik', value: 75 },
        { subject: 'Sakinlik', value: 64 },
        { subject: 'Sosyal', value: 73 },
        { subject: 'Ulaşım', value: 76 },
        { subject: 'Yeşil Alan', value: 69 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 75 },
        { label: 'Sakinlik ve Gürültü', value: 64 },
        { label: 'Sosyal Hayat', value: 73 },
        { label: 'Toplu Taşıma', value: 76 },
        { label: 'Yeşil Alanlar', value: 69 },
        { label: 'Evcil Hayvan Uygunluğu', value: 72 },
        { label: 'Restoran Çeşitliliği', value: 70 },
        { label: 'Kafe Kültürü', value: 68 },
      ],
      insights: [
        { type: 'success', text: 'Genç, dinamik bir topluluk ve canlı sosyal yaşam karakteri.' },
        { type: 'info', text: 'Üniversite çevresi etkinlikleri ve kültürel aktiviteler dönemlere göre değişkenlik gösteriyor.' },
        { type: 'warning', text: 'Gece güvenliğini artırmak için belediye tarafından aktif çalışmalar yapılıyor.' },
        { type: 'success', text: 'Ekonomik açıdan uygun fiyatlar, öğrenci ve genç profesyonellere ideal.' },
      ],
    },
    konak: {
      name: 'Konak',
      city: 'İzmir',
      trend: '+2%',
      summary: 'İzmir\'in tarihi ve ticari merkezi, liman kenarında buzlu yaşam potansiyeli yüksek bir lokasyon.',
      radar: [
        { subject: 'Güvenlik', value: 76 },
        { subject: 'Sakinlik', value: 66 },
        { subject: 'Sosyal', value: 81 },
        { subject: 'Ulaşım', value: 74 },
        { subject: 'Yeşil Alan', value: 64 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 76 },
        { label: 'Sakinlik ve Gürültü', value: 66 },
        { label: 'Sosyal Hayat', value: 81 },
        { label: 'Toplu Taşıma', value: 74 },
        { label: 'Yeşil Alanlar', value: 64 },
        { label: 'Evcil Hayvan Uygunluğu', value: 73 },
        { label: 'Restoran Çeşitliliği', value: 83 },
        { label: 'Kafe Kültürü', value: 82 },
      ],
      insights: [
        { type: 'success', text: 'Tarihi Konak Hanı ve müzelerin yakınlığı kültür meraklıları için ideal.' },
        { type: 'success', text: 'Alsancak sahılı sabah yürüyüşleri ve deniz kültürü yaşanabilirlik kalitesini artırıyor.' },
        { type: 'warning', text: 'Turizm sezonunda (haziran-ağustos) kalabalık ve gürültü seviyeleri artabiliyor.' },
        { type: 'info', text: 'Balık pazarı ve yerel yemek deneyimi turist ve yerli için vazgeçilmez.' },
      ],
    },
    bornova: {
      name: 'Bornova',
      city: 'İzmir',
      trend: '+3%',
      summary: 'Üniversite bölgesi olması nedeniyle genç ve dinamik, yeşil alanlar bol, ekonomik olarak uygun mahalle.',
      radar: [
        { subject: 'Güvenlik', value: 78 },
        { subject: 'Sakinlik', value: 59 },
        { subject: 'Sosyal', value: 79 },
        { subject: 'Ulaşım', value: 77 },
        { subject: 'Yeşil Alan', value: 72 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 78 },
        { label: 'Sakinlik ve Gürültü', value: 59 },
        { label: 'Sosyal Hayat', value: 79 },
        { label: 'Toplu Taşıma', value: 77 },
        { label: 'Yeşil Alanlar', value: 72 },
        { label: 'Evcil Hayvan Uygunluğu', value: 77 },
        { label: 'Restoran Çeşitliliği', value: 80 },
        { label: 'Kafe Kültürü', value: 84 },
      ],
      insights: [
        { type: 'success', text: 'Üniversite kampüsü yakınlığı genç, canlı ve dinamik bir topluluk demektir.' },
        { type: 'success', text: 'Yeşil park alanları ve bahçeler çoktur; evcil hayvanla yaşamı çok destekliyor.' },
        { type: 'info', text: 'Ege tarihi arkeoloji ve yerli kültürü öğrenmeye avantajlı konumdadır.' },
        { type: 'warning', text: 'Akademik dönem takvimi sosyal yaşamda seviyelendirme yaratıyor; planlı sosyal aktivite önerilir.' },
      ],
    },
  };

  const currentKey = (mahalle ? decodeURIComponent(mahalle) : 'levent')
    .toLocaleLowerCase('tr-TR')
    .replace(/\u0307/g, '')
    .trim();

  const currentArea = useMemo<AreaDetail>(() => {
    if (areaData[currentKey]) return areaData[currentKey];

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

    if (ankaraNeighborhoods.includes(currentKey)) city = 'Ankara';
    if (izmirNeighborhoods.includes(currentKey)) city = 'İzmir';

    return {
      name: displayName,
      city,
      trend: '+3%',
      summary: `${displayName} için detaylı analiz özeti. Yaşam kalitesi, güvenlik ve sosyal imkanları içeriyor.`,
      radar: [
        { subject: 'Güvenlik', value: 78 },
        { subject: 'Sakinlik', value: 60 },
        { subject: 'Sosyal', value: 79 },
        { subject: 'Ulaşım', value: 80 },
        { subject: 'Yeşil Alan', value: 68 },
      ],
      breakdown: [
        { label: 'Güvenlik', value: 78 },
        { label: 'Sakinlik ve Gürültü', value: 60 },
        { label: 'Sosyal Hayat', value: 79 },
        { label: 'Toplu Taşıma', value: 80 },
        { label: 'Yeşil Alanlar', value: 68 },
        { label: 'Evcil Hayvan Uygunluğu', value: 73 },
        { label: 'Restoran Çeşitliliği', value: 76 },
        { label: 'Kafe Kültürü', value: 74 },
      ],
      insights: [
        { type: 'success', text: 'Ulaşım ve sosyal yaşam dengeli bir seviyede.' },
        { type: 'warning', text: 'Gürültü metriği saat bazlı olarak değişkenlik gösterebilir.' },
        { type: 'info', text: 'Daha detaylı bilgi için mahalleyi farklı saatlerde ziyaret etmeniz önerilir.' },
      ],
    };
  }, [areaData, currentKey, mahalle]);

  useEffect(() => {
    setIsUnlocked(false);
  }, [currentKey]);

  const getBarColorClass = (label: string) => {
    if (label.includes('Güvenlik')) return 'bg-emerald-500';
    if (label.includes('Sakinlik')) return 'bg-sky-500';
    if (label.includes('Sosyal')) return 'bg-rose-500';
    if (label.includes('Toplu')) return 'bg-violet-500';
    if (label.includes('Yeşil')) return 'bg-lime-500';
    if (label.includes('Evcil')) return 'bg-amber-500';
    if (label.includes('Restoran')) return 'bg-fuchsia-500';
    if (label.includes('Kahve')) return 'bg-indigo-500';
    return 'bg-purple-600';
  };

  const getInsightStyle = (type: InsightType) => {
    if (type === 'success') {
      return { Icon: CheckCircle2, iconClass: 'text-emerald-500' };
    }

    if (type === 'warning') {
      return { Icon: AlertTriangle, iconClass: 'text-rose-500' };
    }

    return { Icon: Info, iconClass: 'text-blue-500' };
  };

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
      <div className="bg-white px-6 pt-6 pb-6 sticky top-0 z-10 rounded-b-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-4 mb-1">
          <Link to={`/detail/${currentArea.name.toLowerCase()}`} className="p-2 -ml-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronLeft size={24} className="text-gray-800" />
          </Link>
          <h1 className="text-xl font-bold text-gray-800">Detaylı Analiz</h1>
        </div>
        <p className="text-[13px] font-medium text-gray-500 ml-[44px]">
          {currentArea.name}, {currentArea.city} · Analiz başına 5$
        </p>
      </div>

      {!isUnlocked ? (
        <>
          <div className="px-6 mt-6">
            <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-6 text-white shadow-[0_8px_25px_rgba(99,102,241,0.35)]">
              <h2 className="text-2xl font-bold mb-2">Premium Analiz</h2>
              <p className="text-purple-100 text-sm leading-relaxed">
                {currentArea.name} için trend, metrik kırılımı ve değerlendirme bölümünü görmek için tek seferlik 5$ ödeme yap.
              </p>
            </div>
          </div>

          <div className="px-6 mt-6">
            <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Lock size={18} className="text-purple-600" />
                Ödeme sonrası açılacak özellikler
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                  Metrikler özeti ve radar görünümü
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                  Evcil hayvan, restoran ve kafe kültürü dahil detay kırılım
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                  Mahalleye özel yapay zeka içgörüleri
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 mt-6">
            <button
              onClick={() => setIsUnlocked(true)}
              className="w-full bg-purple-600 text-white rounded-2xl p-4 font-bold shadow-[0_8px_20px_rgb(147,51,234,0.3)] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
            >
              <DollarSign size={18} />
              5$ Öde ve Analizi Aç
            </button>
          </div>
        </>
      ) : (
        <div className="px-6 mt-6 space-y-5">
          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-[17px] font-bold text-gray-800">{currentArea.name} Analizi</h2>
              <div className="flex items-center gap-1 text-green-600 text-sm font-bold">
                <TrendingUp size={16} />
                {currentArea.trend}
              </div>
            </div>
            <p className="text-[13px] text-gray-500 mt-2">{currentArea.summary}</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <h3 className="font-bold text-[16px] text-gray-800 mb-4 flex items-center gap-2">
              <BarChart3 size={17} className="text-purple-500" />
              Metrikler Özeti
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={[...currentArea.radar]}>
                  <PolarGrid stroke="#d1d5db" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#334155' }} />
                  <Radar dataKey="value" stroke="#7c3aed" fill="#8b5cf6" fillOpacity={0.28} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <h3 className="text-[17px] font-bold text-gray-800 mb-3">Detaylı Kırılım</h3>
            <div className="space-y-3">
              {currentArea.breakdown.map((metric) => (
                <div key={metric.label} className="bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-[15px] text-gray-800">{metric.label}</span>
                    <span className="text-[13px] font-bold text-slate-500">{metric.value}/100</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div className={`${getBarColorClass(metric.label)} h-2.5 rounded-full`} style={{ width: `${metric.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[17px] font-bold text-gray-800 mb-3">Önemli Yapay Zeka İçgörüleri</h3>
            <div className="space-y-3">
              {currentArea.insights.map((insight, index) => {
                const { Icon, iconClass } = getInsightStyle(insight.type);
                return (
                  <div key={index} className="bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 flex items-start gap-3">
                    <Icon size={19} className={`${iconClass} mt-0.5 flex-shrink-0`} />
                    <p className="text-[15px] text-gray-800 font-medium leading-relaxed">{insight.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
