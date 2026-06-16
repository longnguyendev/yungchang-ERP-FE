import { useState, useCallback, useRef, useEffect } from 'react';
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
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Shield,
  Ruler,
  Palette,
  Tag,
  Boxes,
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
  icon?: LucideIcon;
  collapsible?: boolean;
  basePath?: string;
  items: NavItem[];
}

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

// ── Collapsible section ────────────────────────────────────────────

function CollapsibleSection({
  section,
  pathname,
  onClose,
  collapsed,
}: {
  section: NavSection;
  pathname: string;
  onClose: () => void;
  collapsed: boolean;
}) {
  const isChildActive =
    section.basePath
      ? pathname === section.basePath ||
        pathname.startsWith(section.basePath + '/')
      : section.items.some((item) => pathname === item.path);

  const [manuallyExpanded, setManuallyExpanded] = useState(false);
  const [flyoutOpen, setFlyoutOpen] = useState(false);
  const flyoutRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const expanded = isChildActive || manuallyExpanded;

  // Close flyout on click outside
  useEffect(() => {
    if (!flyoutOpen) return;
    function handleClick(e: MouseEvent) {
      if (
        flyoutRef.current &&
        !flyoutRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setFlyoutOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [flyoutOpen]);

  const SectionIcon = section.icon;

  // ── Collapsed: icon-only with flyout ──
  if (collapsed) {
    return (
      <div className="relative mb-1 flex justify-center">
        <button
          ref={buttonRef}
          type="button"
          title={section.title}
          onClick={() => setFlyoutOpen((prev) => !prev)}
          className={cn(
            'rounded-md p-2 transition-colors',
            isChildActive
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          )}
        >
          {SectionIcon && <SectionIcon className="h-5 w-5" />}
        </button>

        {/* Flyout popover */}
        {flyoutOpen && (
          <div
            ref={flyoutRef}
            className="absolute left-full top-0 z-50 ml-2 min-w-44 rounded-md border border-sidebar-border bg-sidebar py-1 shadow-lg"
          >
            <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60">
              {section.title}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    setFlyoutOpen(false);
                    onClose();
                  }}
                  className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.title}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ── Expanded: inline dropdown ──
  return (
    <div className="mb-4">
      <button
        type="button"
        onClick={() => setManuallyExpanded((prev) => !prev)}
        className={cn(
          'flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
          isChildActive
            ? 'bg-sidebar-accent text-sidebar-accent-foreground'
            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        )}
      >
        {SectionIcon && <SectionIcon className="h-4 w-4 shrink-0" />}
        <span className="flex-1 truncate text-left text-xs font-semibold uppercase tracking-wider">
          {section.title}
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 transition-transform duration-200',
            expanded && 'rotate-180',
          )}
        />
      </button>

      <ul
        className={cn(
          'ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-200',
          expanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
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
  );
}

// ── Sidebar ────────────────────────────────────────────────────────

export function Sidebar({ open, onClose }: SidebarProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // Persisted collapse state
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('sidebar-collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('sidebar-collapsed', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const navSections: NavSection[] = [
    {
      title: t('nav.admin.title'),
      icon: Shield,
      collapsible: true,
      basePath: '/admin',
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
        {
          title: t('nav.admin.addBrand'),
          path: '/admin/brand',
          icon: Tag,
        },
        {
          title: t('nav.admin.addProductType'),
          path: '/admin/product-type',
          icon: Boxes,
        },
      ],
    },
    {
      title: t('nav.departments.thietKe'),
      icon: PenTool,
      collapsible: true,
      basePath: '/departments/thiet-ke',
      items: [
        {
          title: t('nav.departments.productSpec'),
          path: '/departments/thiet-ke/product-spec',
          icon: Ruler,
        },
      ],
    },
    {
      title: t('nav.departments.mau'),
      icon: Paintbrush,
      collapsible: true,
      basePath: '/departments/mau',
      items: [
        {
          title: t('nav.departments.productVariant'),
          path: '/departments/mau/product-variant',
          icon: Palette,
        },
      ],
    },
    {
      title: t('nav.departments.otherTitle'),
      items: [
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
          'fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar transition-all duration-300 ease-in-out lg:static lg:translate-x-0',
          collapsed ? 'w-16' : 'w-64',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            'flex h-16 items-center border-b border-sidebar-border transition-all duration-300',
            collapsed ? 'justify-center px-2' : 'gap-2 px-6',
          )}
        >
          <Building2 className="h-6 w-6 shrink-0 text-sidebar-primary" />
          {!collapsed && (
            <span className="truncate text-lg font-semibold text-sidebar-primary-foreground">
              {t('common.appName')}
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav
          className={cn(
            'flex-1 overflow-y-auto py-4 transition-all duration-300',
            collapsed ? 'px-2' : 'px-3',
          )}
        >
          {navSections.map((section) => {
            // ── Collapsible section ──
            if (section.collapsible) {
              return (
                <CollapsibleSection
                  key={section.title}
                  section={section}
                  pathname={pathname}
                  onClose={onClose}
                  collapsed={collapsed}
                />
              );
            }

            // ── Non-collapsible section ──
            return (
              <div key={section.title} className="mb-6">
                {/* Section header — hidden when collapsed */}
                {!collapsed && (
                  <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60">
                    {section.title}
                  </h3>
                )}
                <ul className="space-y-1">
                  {section.items.map((item) => {
                    const isActive = pathname === item.path;
                    const Icon = item.icon;

                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={onClose}
                          title={collapsed ? item.title : undefined}
                          className={cn(
                            'flex items-center gap-3 rounded-md text-sm font-medium transition-colors',
                            collapsed
                              ? 'justify-center px-0 py-2'
                              : 'px-3 py-2',
                            isActive
                              ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                              : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                          )}
                        >
                          <Icon className="h-5 w-5 shrink-0" />
                          {!collapsed && (
                            <span className="truncate">{item.title}</span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div
          className={cn(
            'border-t border-sidebar-border transition-all duration-300',
            collapsed ? 'px-2 py-4' : 'px-6 py-4',
          )}
        >
          {/* Toggle collapse button */}
          <button
            type="button"
            onClick={toggleCollapsed}
            title={collapsed ? t('header.expandSidebar') : undefined}
            className="mb-2 flex w-full items-center justify-center rounded-md p-2 text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
            {!collapsed && (
              <span className="ml-3 text-sm font-medium">
                {t('header.collapseSidebar')}
              </span>
            )}
          </button>

          {/* Dashboard link */}
          <Link
            to="/"
            title={collapsed ? t('nav.dashboard') : undefined}
            className={cn(
              'flex items-center gap-3 rounded-md text-sm font-medium transition-colors',
              collapsed ? 'justify-center px-0 py-2' : 'px-3 py-2',
              pathname === '/'
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
            )}
          >
            <LayoutDashboard className="h-5 w-5 shrink-0" />
            {!collapsed && <span>{t('nav.dashboard')}</span>}
          </Link>
        </div>
      </aside>
    </>
  );
}
