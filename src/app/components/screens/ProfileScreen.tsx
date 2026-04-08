import { Settings, Bell, HelpCircle, Shield, LogOut, ChevronRight, MapPin, Heart } from 'lucide-react';
import { useMemo, useState } from 'react';

export function ProfileScreen() {
  const userProfiles = [
    { name: 'Deniz Arman', email: 'deniz.arman@liveable.ai' },
    { name: 'Ece Yılmaz', email: 'ece.yilmaz@liveable.ai' },
    { name: 'Mert Kaya', email: 'mert.kaya@liveable.ai' },
    { name: 'Selin Demir', email: 'selin.demir@liveable.ai' },
    { name: 'Baran Aksoy', email: 'baran.aksoy@liveable.ai' },
  ];

  const [profileIndex] = useState(() => {
    if (typeof window === 'undefined') return 0;

    const stored = window.localStorage.getItem('profile-user-index');
    const parsed = stored ? Number.parseInt(stored, 10) : Number.NaN;

    if (!Number.isNaN(parsed) && parsed >= 0 && parsed < userProfiles.length) {
      return parsed;
    }

    const randomIndex = Math.floor(Math.random() * userProfiles.length);
    window.localStorage.setItem('profile-user-index', String(randomIndex));
    return randomIndex;
  }, []);

  const [avatarId] = useState(() => {
    if (typeof window === 'undefined') return 24;

    const stored = window.localStorage.getItem('profile-avatar-id');
    const parsed = stored ? Number.parseInt(stored, 10) : Number.NaN;

    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 70) {
      return parsed;
    }

    const randomAvatarId = Math.floor(Math.random() * 70) + 1;
    window.localStorage.setItem('profile-avatar-id', String(randomAvatarId));
    return randomAvatarId;
  });

  const randomUser = useMemo(() => {
    return userProfiles[profileIndex] || userProfiles[0];
  }, [profileIndex]);

  const avatarUrl = `https://i.pravatar.cc/160?img=${avatarId}`;

  const stats = [
    { icon: MapPin, label: 'Görüntülenen Mahalle', value: '24' },
    { icon: Heart, label: 'Favori Mahalle', value: '4' },
  ];

  const menuItems = [
    { icon: Settings, label: 'Ayarlar', color: 'text-gray-700' },
    { icon: Bell, label: 'Bildirimler', color: 'text-gray-700' },
    { icon: HelpCircle, label: 'Yardım & Destek', color: 'text-gray-700' },
    { icon: Shield, label: 'Gizlilik Politikası', color: 'text-gray-700' },
    { icon: LogOut, label: 'Çıkış Yap', color: 'text-red-600' },
  ];

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-44px)] pb-28">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 px-6 pt-6 pb-8 text-white rounded-b-[32px] shadow-[0_4px_20px_-10px_rgba(147,51,234,0.5)]">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-16 w-16 rounded-[20px] overflow-hidden bg-white/20 backdrop-blur-md p-1.5 border border-white/25">
            <img src={avatarUrl} alt={randomUser.name} className="w-full h-full rounded-[14px] object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{randomUser.name}</h1>
            <p className="text-purple-100 text-[13px] font-medium mt-0.5">{randomUser.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[24px] p-4">
                <Icon size={20} className="mb-3 text-purple-100" />
                <div className="text-3xl font-bold mb-0.5">{stat.value}</div>
                <div className="text-[12px] font-medium text-purple-100">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Preferences */}
      <div className="px-6 mt-6">
        <h2 className="text-[17px] font-bold text-gray-800 mb-3">Tercihlerim</h2>
        <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
          <div className="space-y-1">
            <div className="flex items-center justify-between py-2">
              <span className="text-[14px] font-medium text-gray-600">Güvenlik</span>
              <span className="text-[14px] text-purple-600 font-bold bg-purple-50 px-3 py-1 rounded-xl">Çok Önemli</span>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-gray-50 mt-1 pt-3">
              <span className="text-[14px] font-medium text-gray-600">Gürültü Seviyesi</span>
              <span className="text-[14px] text-purple-600 font-bold bg-purple-50 px-3 py-1 rounded-xl">Düşük</span>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-gray-50 mt-1 pt-3">
              <span className="text-[14px] font-medium text-gray-600">Ulaşım</span>
              <span className="text-[14px] text-purple-600 font-bold bg-purple-50 px-3 py-1 rounded-xl">Önemli</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 mt-6">
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                className={`w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors ${
                  index !== menuItems.length - 1 ? 'border-b border-gray-50' : ''
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-2 rounded-xl ${item.color === 'text-red-600' ? 'bg-red-50' : 'bg-gray-50'}`}>
                    <Icon size={18} className={item.color === 'text-gray-700' ? 'text-gray-600' : item.color} />
                  </div>
                  <span className={`font-semibold text-[15px] ${item.color === 'text-gray-700' ? 'text-gray-700' : item.color}`}>{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            );
          })}
        </div>
      </div>

      {/* App Version */}
      <div className="px-6 mt-6 text-center">
        <p className="text-[12px] font-medium text-gray-400">Liveable AI v1.0.0</p>
      </div>
    </div>
  );
}