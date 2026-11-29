import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  return (
    <nav aria-label="Breadcrumb" className={`py-4 text-xs font-sans uppercase tracking-wider text-ink-600 ${className}`}>
      <ol className="flex items-center flex-wrap gap-2">
        <li className="flex items-center">
          <a
            href="/"
            className="flex items-center gap-1 hover:text-electric transition-colors duration-200"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </a>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight className="w-3 h-3 text-ink-400" />
              {isLast || !item.href ? (
                <span className="text-ink-950 font-medium">{item.label}</span>
              ) : (
                <a
                  href={item.href}
                  className="hover:text-electric transition-colors duration-200"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
