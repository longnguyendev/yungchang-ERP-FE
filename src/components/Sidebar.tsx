import {
  Building2,
  LayoutDashboard,
  Paintbrush,
  PenTool,
  ClipboardList,
  ShoppingCart,
  Factory,
  Calculator,
  UserPlus,
  UserCog,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/utils';

interface NavItem {
  title: string;
  path: string;
  icon: LucideIcon;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  const navSections: NavSection[] = [
    {
      title: t('nav.admin.title'),
      items: [
        {
          title: t('nav.admin.addEmployee'),
          path: '/admin/employee',
          icon: UserPlus,
        },
        {
          title: t('nav.admin.addUserAccount'),
          path: '/admin/user-account',
          icon: UserCog,
        },
        {
          title: t('nav.admin.addEmployeeGroup'),
          path: '/admin/employee-group',
          icon: Users,
        },
      ],
    },
    {
      title: t('nav.departments.title'),
      items: [
        {
          title: t('nav.departments.thietKe'),
          path: '/departments/thiet-ke',
          icon: PenTool,
        },
        {
          title: t('nav.departments.mau'),
          path: '/departments/mau',
          icon: Paintbrush,
        },
        {
          title: t('nav.departments.nghiepVu'),
          path: '/departments/nghiep-vu',
          icon: ClipboardList,
        },
        {
          title: t('nav.departments.donHang'),
          path: '/departments/don-hang',
          icon: ShoppingCart,
        },
        {
          title: t('nav.departments.sinhQuan'),
          path: '/departments/sinh-quan',
          icon: Factory,
        },
        {
          title: t('nav.departments.keToan'),
          path: '/departments/ke-toan',
          icon: Calculator,
        },
      ],
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar transition-transform duration-300 ease-in-out lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <Building2 className="h-6 w-6 text-sidebar-primary" />
          <span className="text-lg font-semibold text-sidebar-primary-foreground">
            {t('common.appName')}
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navSections.map((section) => (
            <div key={section.title} className="mb-6">
              <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60">
                {section.title}
              </h3>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.path;
                  const Icon = item.icon;

                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={onClose}
                        className={cn(
                          'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border px-6 py-4">
          <Link
            to="/"
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              pathname === '/'
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
            )}
          >
            <LayoutDashboard className="h-4 w-4 shrink-0" />
            <span>{t('nav.dashboard')}</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
