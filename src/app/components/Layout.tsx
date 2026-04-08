import { Outlet, useLocation } from 'react-router';
import { BottomNav } from './BottomNav';

export function Layout() {
  const location = useLocation();
  const isProfilePage = location.pathname === '/profile' || location.pathname.startsWith('/profile/');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
      {/* iPhone Frame */}
      <div className="relative" style={{ width: '390px', height: '844px' }}>
        {/* iPhone Outer Frame */}
        <div className="absolute inset-0 bg-black rounded-[60px] p-3 shadow-2xl">
          {/* iPhone Screen */}
          <div className="relative w-full h-full bg-white rounded-[48px] overflow-hidden">
            {/* iPhone Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50" />

            <div className={`absolute top-0 left-0 right-0 h-11 z-30 ${isProfilePage ? 'bg-purple-700' : 'bg-white'}`} />
            
            {/* Status Bar */}
            <div className={`absolute top-0 left-0 right-0 h-11 flex items-start justify-between px-8 pt-2 z-40 text-xs font-semibold ${isProfilePage ? 'text-white' : 'text-black'}`}>
              <div>9:41</div>
              <div className="flex items-center gap-1">
                <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
                  <path d="M0 2.5C0 1.67 0.67 1 1.5 1h14c.83 0 1.5.67 1.5 1.5v7c0 .83-.67 1.5-1.5 1.5h-14C.67 11 0 10.33 0 9.5v-7z" fill="currentColor"/>
                  <path d="M1.5 2.5h14v7h-14v-7z" fill={isProfilePage ? '#6d28d9' : 'white'}/>
                  <path d="M2 4h4v4H2V4zm5 0h4v4H7V4zm5 0h3v4h-3V4z" fill="currentColor"/>
                </svg>
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M14 3c.55 0 1 .45 1 1v4c0 .55-.45 1-1 1H2c-.55 0-1-.45-1-1V4c0-.55.45-1 1-1h12zm1 2.5v1c.28 0 .5-.22.5-.5s-.22-.5-.5-.5z" fill="currentColor"/>
                </svg>
              </div>
            </div>
            
            {/* App Content - Scrollable Area */}
            <div className="absolute left-0 right-0 bottom-0 top-11 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <Outlet />
            </div>
            
            {/* Bottom Nav - Fixed at bottom */}
            <BottomNav />
          </div>
        </div>
        
        {/* iPhone Side Buttons */}
        <div className="absolute left-0 top-24 w-1 h-8 bg-gray-800 rounded-r-sm" />
        <div className="absolute left-0 top-36 w-1 h-12 bg-gray-800 rounded-r-sm" />
        <div className="absolute left-0 top-52 w-1 h-12 bg-gray-800 rounded-r-sm" />
        <div className="absolute right-0 top-32 w-1 h-16 bg-gray-800 rounded-l-sm" />
      </div>
    </div>
  );
}