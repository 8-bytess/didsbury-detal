import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import { BlueSquiggle } from '../common/BlueSquiggle';

interface NavigationProps {
  currentPath?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPath = '/' }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
      {navigationItems.map((item) => {
        const isActive = currentPath === item.href;
        const hasChildren = Boolean(item.children && item.children.length > 0);
        const isEmergency = item.label.includes('Emergency');

        if (hasChildren) {
          return (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1.5 font-heading text-xs uppercase tracking-wider font-medium transition-colors py-2 group cursor-pointer ${
                  isActive ? 'text-electric font-semibold' : 'text-ink-950 hover:text-electric'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180 text-ink-400 group-hover:text-electric" />
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full text-electric">
                    <BlueSquiggle variant="underline" className="w-full h-1.5" />
                  </span>
                )}
              </button>

              {/* Minimal Dropdown Panel */}
              {openDropdown === item.label && (
                <div className="absolute top-full left-0 w-52 pt-2 z-50 animate-in fade-in-0 duration-150">
                  <div className="bg-paper-100 border border-paper-300 shadow-xl py-2 rounded-xl">
                    {item.children?.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-xs font-sans text-ink-800 hover:text-electric hover:bg-paper-200 transition-colors"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        }

        return (
          <a
            key={item.label}
            href={item.href}
            className={`relative font-heading text-xs uppercase tracking-wider font-medium transition-colors py-2 inline-flex items-center gap-1.5 ${
              isActive ? 'text-electric font-semibold' : 'text-ink-950 hover:text-electric'
            }`}
          >
            {isEmergency && (
              <span className="w-1.5 h-1.5 rounded-full bg-electric animate-ping" />
            )}
            <span>{item.label}</span>
            {isActive && (
              <span className="absolute bottom-0 left-0 w-full text-electric">
                <BlueSquiggle variant="underline" className="w-full h-1.5" />
              </span>
            )}
          </a>
        );
      })}
    </nav>
  );
};
