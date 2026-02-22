import { ChevronRight, Home } from 'lucide-react';
import { Page } from '../types';

interface BreadcrumbItem {
  label: string;
  page?: Page;
  bookId?: string;
}

interface Props {
  items: BreadcrumbItem[];
  navigateTo: (page: Page, bookId?: string) => void;
}

export function Breadcrumb({ items, navigateTo }: Props) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 animate-[fadeIn_0.3s_ease-out]">
      <ol className="flex items-center flex-wrap gap-1 text-sm">
        <li>
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-1 text-slate-500 hover:text-violet-400 transition-colors"
            aria-label="Página inicial"
          >
            <Home size={14} />
          </button>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight size={14} className="text-slate-600" />
            {item.page && i < items.length - 1 ? (
              <button
                onClick={() => navigateTo(item.page!, item.bookId)}
                className="text-slate-500 hover:text-violet-400 transition-colors"
              >
                {item.label}
              </button>
            ) : (
              <span className="text-slate-300 font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
