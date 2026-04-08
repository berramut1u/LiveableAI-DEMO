import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  Shield,
  Volume2,
  Users,
  Bus,
  Trees,
  PawPrint,
  Utensils,
  Coffee,
  Lock,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { useNavigate } from 'react-router';

type MetricKey =
  | 'safety'
  | 'quiet'
  | 'social'
  | 'transport'
  | 'green'
  | 'pet'
  | 'restaurants'
  | 'coffee';

type AreaMetrics = Record<MetricKey, number>;

type DistrictData = {
  score: number;
  metrics: AreaMetrics;
};

export function ComparisonScreen() {
  const navigate = useNavigate();
  const areas = {
    İstanbul: {
      Levent: {
        score: 82,
        metrics: { safety: 85, quiet: 62, social: 88, transport: 90, green: 55, pet: 71, restaurants: 89, coffee: 86 },
      },
      Etiler: {
        score: 85,
        metrics: { safety: 90, quiet: 72, social: 92, transport: 75, green: 70, pet: 78, restaurants: 93, coffee: 91 },
      },
      Şişli: {
        score: 82,
        metrics: { safety: 82, quiet: 60, social: 84, transport: 87, green: 58, pet: 69, restaurants: 88, coffee: 83 },
      },
      Kadıköy: {
        score: 85,
        metrics: { safety: 83, quiet: 58, social: 90, transport: 86, green: 67, pet: 82, restaurants: 94, coffee: 96 },
      },
      Sarıyer: {
        score: 84,
        metrics: { safety: 87, quiet: 70, social: 85, transport: 80, green: 78, pet: 85, restaurants: 82, coffee: 79 },
      },
      Moda: {
        score: 89,
        metrics: { safety: 85, quiet: 45, social: 95, transport: 85, green: 80, pet: 84, restaurants: 94, coffee: 97 },
      },
    },
    Ankara: {
      Çankaya: {
        score: 81,
        metrics: { safety: 84, quiet: 60, social: 80, transport: 79, green: 62, pet: 74, restaurants: 81, coffee: 78 },
      },
      Yenimahalle: {
        score: 77,
        metrics: { safety: 75, quiet: 64, social: 73, transport: 76, green: 69, pet: 72, restaurants: 70, coffee: 68 },
      },
    },
    İzmir: {
      Konak: {
        score: 79,
        metrics: { safety: 76, quiet: 66, social: 81, transport: 74, green: 64, pet: 73, restaurants: 83, coffee: 82 },
      },
      Bornova: {
        score: 80,
        metrics: { safety: 78, quiet: 59, social: 79, transport: 77, green: 72, pet: 77, restaurants: 80, coffee: 84 },
      },
    },
  } as const;

  const metricDefs: Array<{ key: MetricKey; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }> = [
    { key: 'safety', label: 'Güvenlik', icon: Shield },
    { key: 'quiet', label: 'Sakinlik ve Gürültü', icon: Volume2 },
    { key: 'social', label: 'Sosyal Hayat', icon: Users },
    { key: 'transport', label: 'Toplu Taşıma', icon: Bus },
    { key: 'green', label: 'Yeşil Alanlar', icon: Trees },
    { key: 'pet', label: 'Evcil Hayvan Uygunluğu', icon: PawPrint },
    { key: 'restaurants', label: 'Restoran Çeşitliliği', icon: Utensils },
    { key: 'coffee', label: 'Kafe Kültürü', icon: Coffee },
  ];

  const cities = Object.keys(areas) as Array<keyof typeof areas>;
  const [leftCity, setLeftCity] = useState<keyof typeof areas>('İstanbul');
  const [leftDistrict, setLeftDistrict] = useState('Levent');
  const [rightDistrict, setRightDistrict] = useState('Etiler');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const leftDistrictOptions = Object.keys(areas[leftCity]);
  const rightDistrictOptions = leftDistrictOptions.filter((district) => district !== leftDistrict);

  const safeRightDistrict = rightDistrictOptions.includes(rightDistrict)
    ? rightDistrict
    : rightDistrictOptions[0] ?? leftDistrictOptions[0];

  const comparisonKey = useMemo(() => {
    const ordered = [leftDistrict, safeRightDistrict].sort((left, right) => left.localeCompare(right, 'tr'));
    return `${leftCity}:${ordered.join('|')}`;
  }, [leftCity, leftDistrict, safeRightDistrict]);

  useEffect(() => {
    setIsUnlocked(false);
  }, [comparisonKey]);

  const comparison = useMemo(() => {
    const left = areas[leftCity][leftDistrict as keyof (typeof areas)[typeof leftCity]] as DistrictData;
    const right = areas[leftCity][safeRightDistrict as keyof (typeof areas)[typeof leftCity]] as DistrictData;

    return {
      left: {
        name: leftDistrict,
        score: left.score,
        metrics: left.metrics,
      },
      right: {
        name: safeRightDistrict,
        score: right.score,
        metrics: right.metrics,
      },
    };
  }, [areas, leftCity, leftDistrict, safeRightDistrict]);



  const onCityChange = (city: keyof typeof areas) => {
    const districts = Object.keys(areas[city]);
    const nextLeft = districts[0];
    const nextRight = districts[1] ?? districts[0];
    setLeftCity(city);
    setLeftDistrict(nextLeft);
    setRightDistrict(nextRight);
  };

  const onLeftDistrictChange = (district: string) => {
    setLeftDistrict(district);
    if (district === rightDistrict) {
      const fallback = Object.keys(areas[leftCity]).find((item) => item !== district);
      if (fallback) {
        setRightDistrict(fallback);
      }
    }
  };

  const getTopMetric = (metrics: AreaMetrics) => {
    const top = metricDefs.reduce(
      (best, metric) => (metrics[metric.key] > best.value ? { label: metric.label, value: metrics[metric.key] } : best),
      { label: metricDefs[0].label, value: metrics[metricDefs[0].key] }
    );
    return top;
  };

  const leftTop = getTopMetric(comparison.left.metrics);
  const rightTop = getTopMetric(comparison.right.metrics);

  const aiInsights = [
    {
      type: 'success' as const,
      text: `${comparison.left.metrics.pet > comparison.right.metrics.pet ? comparison.left.name : comparison.right.name} evcil hayvan sahipleri için daha uygun park/yürüyüş profili sunuyor.`,
    },
    {
      type: 'info' as const,
      text: `${comparison.left.metrics.coffee > comparison.right.metrics.coffee ? comparison.left.name : comparison.right.name} kafe kültürü açısından önde, üçüncü nesil kahve erişimi daha güçlü.`,
    },
    {
      type: 'warning' as const,
      text: `${comparison.left.metrics.quiet < comparison.right.metrics.quiet ? comparison.left.name : comparison.right.name} tarafında akşam saatlerinde gürültü düzeyi daha yüksek olabilir.`,
    },
  ];

  const getInsightStyle = (type: 'success' | 'warning' | 'info') => {
    if (type === 'success') return { Icon: CheckCircle2, iconClass: 'text-emerald-500' };
    if (type === 'warning') return { Icon: AlertTriangle, iconClass: 'text-rose-500' };
    return { Icon: Info, iconClass: 'text-blue-500' };
  };

  const getBarColorClass = (leftValue: number, rightValue: number) => {
    if (leftValue > rightValue) return { left: 'bg-purple-600', right: 'bg-pink-200' };
    if (rightValue > leftValue) return { left: 'bg-purple-200', right: 'bg-pink-600' };
    return { left: 'bg-purple-400', right: 'bg-pink-400' };
  };

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
      <div className="bg-white px-6 pt-6 pb-6 sticky top-0 z-10 rounded-b-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronLeft size={24} className="text-gray-800" />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Karşılaştırma</h1>
        </div>
        <p className="text-[13px] font-medium text-gray-500 mt-2 ml-[44px]">Aynı şehirde iki semti seç ve karşılaştır</p>
      </div>

      <div className="px-6 mt-6">
        <div className="bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 grid grid-cols-1 gap-2">
          <select
            value={leftCity}
            onChange={(event) => onCityChange(event.target.value as keyof typeof areas)}
            className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={leftDistrict}
              onChange={(event) => onLeftDistrictChange(event.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            >
              {leftDistrictOptions.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
            <select
              value={safeRightDistrict}
              onChange={(event) => setRightDistrict(event.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
            >
              {rightDistrictOptions.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6">
        <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
          <div className="flex items-center justify-between mb-2">
            <div className="text-center flex-1">
              <div className="text-4xl font-black text-purple-600 mb-1">{comparison.left.score}</div>
              <div className="text-[14px] font-bold text-gray-800">{comparison.left.name}</div>
            </div>
            <div className="text-2xl font-black text-gray-200 px-4">VS</div>
            <div className="text-center flex-1">
              <div className="text-4xl font-black text-pink-600 mb-1">{comparison.right.score}</div>
              <div className="text-[14px] font-bold text-gray-800">{comparison.right.name}</div>
            </div>
          </div>
        </div>
      </div>

      {!isUnlocked ? (
        <div className="px-6 mt-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center mb-3">
              <Lock size={22} className="text-purple-600" />
            </div>
            <h2 className="text-[17px] font-bold text-gray-800 mb-1">Premium Karşılaştırma</h2>
            <p className="text-[13px] text-gray-500 font-medium mb-4">Bu iki semtin detay karşılaştırmasını açmak için analiz başına 5$ ödeme gerekli.</p>
            <button
              onClick={() => setIsUnlocked(true)}
              className="w-full bg-purple-600 text-white rounded-2xl p-4 flex items-center justify-center gap-2 font-bold shadow-[0_8px_20px_rgb(147,51,234,0.3)] active:scale-[0.98] transition-transform"
            >
              <DollarSign size={18} />
              5$ Öde ve Karşılaştırmayı Aç
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="px-6 mt-6 grid grid-cols-2 gap-3">
            <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <p className="text-xs font-semibold text-gray-500">{comparison.left.name} güçlü yön</p>
              <p className="text-[14px] font-bold text-gray-800 mt-1">{leftTop.label}</p>
              <p className="text-[12px] text-purple-600 font-bold mt-1">{leftTop.value}/100</p>
            </div>
            <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <p className="text-xs font-semibold text-gray-500">{comparison.right.name} güçlü yön</p>
              <p className="text-[14px] font-bold text-gray-800 mt-1">{rightTop.label}</p>
              <p className="text-[12px] text-pink-600 font-bold mt-1">{rightTop.value}/100</p>
            </div>
          </div>

          <div className="px-6 mt-6">
            <h2 className="text-[17px] font-bold text-gray-800 mb-4">Detaylı Karşılaştırma</h2>
            <div className="space-y-4">
              {metricDefs.map((metric) => {
                const Icon = metric.icon;
                const leftValue = comparison.left.metrics[metric.key];
                const rightValue = comparison.right.metrics[metric.key];
                const colors = getBarColorClass(leftValue, rightValue);
                const total = leftValue + rightValue;

                return (
                  <div key={metric.key} className="bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <div className="bg-purple-50 p-2 rounded-xl">
                        <Icon size={16} className="text-purple-600" />
                      </div>
                      <span className="text-[14px] font-bold text-gray-800">{metric.label}</span>
                    </div>

                    <div className="flex items-center gap-3 mb-1">
                      <div className="text-[13px] font-bold text-purple-600 w-12 text-right">{leftValue}/100</div>
                      <div className="flex-1 flex items-center gap-1.5">
                        <div className={`h-2.5 rounded-l-full transition-all duration-500 ${colors.left}`} style={{ width: `${(leftValue / total) * 100}%` }} />
                        <div className={`h-2.5 rounded-r-full transition-all duration-500 ${colors.right}`} style={{ width: `${(rightValue / total) * 100}%` }} />
                      </div>
                      <div className="text-[13px] font-bold text-pink-600 w-12">{rightValue}/100</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="px-6 mt-6">
            <h2 className="text-[17px] font-bold text-gray-800 mb-4">Yapay Zeka İçgörüleri</h2>
            <div className="space-y-3">
              {aiInsights.map((insight, index) => {
                const { Icon, iconClass } = getInsightStyle(insight.type);
                return (
                  <div key={index} className="bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 flex items-start gap-3">
                    <Icon size={18} className={`${iconClass} mt-0.5 flex-shrink-0`} />
                    <p className="text-[14px] text-gray-800 font-medium leading-relaxed">{insight.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
