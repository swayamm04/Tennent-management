"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Wrench,
  Home,
  ClipboardList,
  DollarSign,
  FileText,
  BarChart3,
  Phone,
  Megaphone,
  Settings,
  ChevronRight,
  ChevronDown,
  Menu,
  Building2,
  Accessibility,
  UserCircle,
  UsersRound,
  X,
  History,
  ShieldCheck,
} from "lucide-react";

interface SubItem {
  label: string;
  href: string;
}

interface MenuItem {
  label: string;
  icon: React.ElementType;
  href: string;
  hasSubmenu?: boolean;
  subItems?: SubItem[];
}

interface MenuSection {
  section: string;
  items: MenuItem[];
}

const menuItems: MenuSection[] = [
  {
    section: "Home",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
      {
        label: "Staff Management",
        icon: UsersRound,
        href: "#",
        hasSubmenu: true,
        subItems: [
          { label: "Users", href: "/staff/users" },
          { label: "Roles", href: "/staff/roles" },
          { label: "Logged History", href: "/staff/logged-history" },
        ],
      },
    ],
  },
  {
    section: "Business Management",
    items: [
      { label: "Tenants", icon: Users, href: "/tenants" },
      { label: "Maintainers", icon: UserCheck, href: "/maintainers" },
      {
        label: "Real Estate",
        icon: Home,
        href: "#",
        hasSubmenu: true,
        subItems: [
          { label: "Properties", href: "/real-estate/properties" },
          { label: "Units", href: "/real-estate/units" },
        ],
      },
      {
        label: "Maintenance",
        icon: Wrench,
        href: "#",
        hasSubmenu: true,
        subItems: [
          { label: "Requests", href: "/maintenance/requests" },
          { label: "Work Orders", href: "/maintenance/work-orders" },
        ],
      },
      {
        label: "Finance",
        icon: DollarSign,
        href: "#",
        hasSubmenu: true,
        subItems: [
          { label: "Invoices", href: "/finance/invoices" },
          { label: "Expenses", href: "/finance/expenses" },
        ],
      },
      { label: "Agreement", icon: FileText, href: "/agreement" },
      {
        label: "Reports",
        icon: BarChart3,
        href: "#",
        hasSubmenu: true,
        subItems: [
          { label: "Income Report", href: "/reports/income" },
          { label: "Expense Report", href: "/reports/expense" },
        ],
      },
      { label: "Contact Diary", icon: Phone, href: "/contact-diary" },
      { label: "Notice Board", icon: Megaphone, href: "/notice-board" },
      { label: "N8N", icon: Settings, href: "/n8n" },
    ],
  },
  {
    section: "System Configuration",
    items: [
      { label: "Types", icon: ClipboardList, href: "/types" },
      { label: "Email Notification", icon: FileText, href: "/email-notification" },
      { label: "Settings", icon: Settings, href: "/settings" },
    ],
  },
];

const DashboardSidebar = ({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) => {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>(() => {
    // Auto-open submenu if current path matches a sub-item
    const initial: Record<string, boolean> = {};
    menuItems.forEach((section) => {
      section.items.forEach((item) => {
        if (item.subItems?.some((sub) => pathname === sub.href)) {
          initial[item.label] = true;
        }
      });
    });
    return initial;
  });

  const toggleSubmenu = (label: string) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-foreground/20 z-40 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 overflow-y-auto transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2 text-primary font-bold text-lg">
            <Building2 className="w-6 h-6" />
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide">SMART TENANT</span>
              <span className="block text-[10px] text-muted-foreground font-normal tracking-widest">
                PROPERTY MANAGEMENT SYSTEM
              </span>
            </div>
          </Link>
          <button className="lg:hidden text-muted-foreground" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-6">
          {menuItems.map((section) => (
            <div key={section.section}>
              <p className="text-xs font-bold text-foreground mb-3 uppercase tracking-wider">
                {section.section}
              </p>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  const isSubmenuOpen = openMenus[item.label];
                  const hasActiveChild = item.subItems?.some((sub) => pathname === sub.href);

                  return (
                    <li key={item.label}>
                      {item.hasSubmenu ? (
                        <>
                          <button
                            onClick={() => toggleSubmenu(item.label)}
                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                              hasActiveChild
                                ? "text-primary bg-accent"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <item.icon className="w-4 h-4" />
                              {item.label}
                            </span>
                            {isSubmenuOpen ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </button>
                          {isSubmenuOpen && item.subItems && (
                            <ul className="ml-7 mt-1 space-y-1">
                              {item.subItems.map((sub) => {
                                const isSubActive = pathname === sub.href;
                                return (
                                  <li key={sub.href}>
                                    <Link
                                      href={sub.href}
                                      onClick={onClose}
                                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                                        isSubActive
                                          ? "text-primary font-medium"
                                          : "text-muted-foreground hover:text-foreground"
                                      }`}
                                    >
                                      <span
                                        className={`w-1.5 h-1.5 rounded-full ${
                                          isSubActive ? "bg-primary" : "bg-muted-foreground/40"
                                        }`}
                                      />
                                      {sub.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                            isActive
                              ? "text-primary bg-accent"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <item.icon className="w-4 h-4" />
                            {item.label}
                          </span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

const DashboardTopbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-card border-b border-border z-30 flex items-center justify-between px-4">
      <button
        className="lg:hidden w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center"
        onClick={onMenuClick}
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="lg:hidden" />

      <div className="flex items-center gap-3">
        <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
          <Accessibility className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold">
          <UserCircle className="w-6 h-6" />
        </div>
        <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
          <UsersRound className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <DashboardTopbar onMenuClick={() => setMobileOpen(true)} />
      <main className="lg:ml-64 pt-24 p-6">{children}</main>
    </div>
  );
};

export default DashboardLayout;
