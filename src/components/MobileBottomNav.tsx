import React from 'react';
import { Home, Zap, Layers, BookOpen, User } from 'lucide-react';

interface MobileBottomNavProps {
  onNavigate: (sectionId: string) => void;
  currentView?: string;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ 
  onNavigate,
  currentView = 'home'
}) => {
  const navItems = [
    { id: 'top', label: 'Overview', icon: Home },
    { id: 'test', label: 'Assess', icon: Zap },
    { id: 'partnerships', label: 'Services', icon: Layers },
    { id: 'shop', label: 'Toolkits', icon: BookOpen },
    { id: 'about', label: 'About', icon: User },
  ];

  return (
    <nav
      aria-label="Mobile Navigation Dock"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#f8f6f0]/96 backdrop-blur-md border-t border-[#d8cebe] md:hidden shadow-[0_-4px_18px_rgba(0,0,0,0.08)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 items-center h-[58px] max-w-lg mx-auto px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            (item.id === 'top' && (currentView === 'home' || currentView === 'top')) ||
            (item.id === 'test' && currentView === 'test') ||
            (item.id === 'partnerships' && currentView === 'partnerships') ||
            (item.id === 'shop' && currentView === 'shop') ||
            (item.id === 'about' && currentView === 'about');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center h-full min-h-[48px] transition-colors relative active:scale-95 cursor-pointer px-0.5 ${
                isActive ? 'text-[#9d7b38]' : 'text-[#5b5e66] hover:text-[#17181c]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2.5px] bg-[#9d7b38] rounded-b-xs"
                />
              )}
              <Icon className={`w-[18px] h-[18px] ${isActive ? 'stroke-[2.4px]' : 'stroke-[1.75px]'}`} />
              <span className={`text-[10.5px] mt-1 font-medium leading-none truncate max-w-full ${isActive ? 'font-bold text-[#17181c]' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
