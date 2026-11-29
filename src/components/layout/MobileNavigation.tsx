import React, { useState } from 'react';
import { X, ChevronRight, PhoneCall, Calendar } from 'lucide-react';
import { allPagesNavigation } from '../../data/navigation';
import { siteConfig } from '../../data/site';
import { Button } from '../common/Button';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath?: string;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  currentPath = '/',
}) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden bg-ink-950/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-paper-100 border-l border-paper-300 shadow-2xl flex flex-col h-full overflow-hidden">
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-paper-300">
          <div className="flex flex-col">
            <span className="font-heading text-lg text-ink-950 font-semibold">Didsbury Dental.</span>
            <span className="text-[9px] font-mono text-electric uppercase tracking-widest">
              Manchester M20
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-paper-200 text-ink-800 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {allPagesNavigation.map((item) => {
            const isActive = currentPath === item.href;
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isExpanded = expandedSection === item.label;

            return (
              <div key={item.label} className="border-b border-paper-200/60 pb-1.5">
                <div className="flex items-center justify-between">
                  <a
                    href={item.href}
                    onClick={onClose}
                    className={`text-base font-heading transition-colors py-1 ${
                      isActive ? 'text-electric font-bold' : 'text-ink-950 hover:text-electric'
                    }`}
                  >
                    {item.label}
                  </a>
                  {hasChildren && (
                    <button
                      onClick={() => setExpandedSection(isExpanded ? null : item.label)}
                      className="p-1.5 text-ink-600 hover:text-electric"
                      aria-label="Expand submenu"
                    >
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-90 text-electric' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasChildren && isExpanded && (
                  <div className="mt-1 pl-3 space-y-1.5 border-l border-electric/40 ml-1.5">
                    {item.children?.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        onClick={onClose}
                        className="block py-1 text-xs font-sans text-ink-700 hover:text-electric transition-colors"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-4">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center gap-2 p-3 rounded-xl bg-paper-200 border border-paper-300 text-ink-950 text-xs font-mono font-medium"
            >
              <PhoneCall className="w-4 h-4 text-electric" />
              <span>0161 445 0005 (24/7 Helpline)</span>
            </a>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="p-4 border-t border-paper-300 bg-paper-200 flex gap-2">
          <Button
            href="/contact"
            variant="secondary"
            size="sm"
            className="flex-1"
            icon={<Calendar className="w-3.5 h-3.5" />}
            onClick={onClose}
          >
            Book Visit
          </Button>
          <Button
            href={`tel:${siteConfig.contact.phone}`}
            variant="primary"
            size="sm"
            className="flex-1"
            icon={<PhoneCall className="w-3.5 h-3.5" />}
          >
            Call 24/7
          </Button>
        </div>
      </div>
    </div>
  );
};
