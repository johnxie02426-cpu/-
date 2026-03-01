import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router';
import {
  LayoutDashboard, ClipboardList, Users, Settings, Wrench,
  Bell, Search, ChevronDown, LogOut, UserCircle, Menu, X,
  ChevronRight
} from 'lucide-react';
import { COLORS } from '../../data/mockData';

const navItems = [
  {
    group: '主菜单',
    items: [
      { path: '/pc', label: '工作台', icon: LayoutDashboard, end: true },
      { path: '/pc/repairs', label: '工单管理', icon: ClipboardList, badge: 5 },
      { path: '/pc/users', label: '用户管理', icon: Users },
    ],
  },
  {
    group: '系统',
    items: [
      { path: '/pc/settings', label: '系统设置', icon: Settings },
    ],
  },
];

export function PCAdminLayout() {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifCount] = useState(3);

  const sidebarWidth = sidebarCollapsed ? 64 : 220;

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif", minWidth: 1280 }}
    >
      {/* Sidebar */}
      <div
        className="flex flex-col shrink-0 transition-all duration-300 overflow-hidden"
        style={{ width: sidebarWidth, background: COLORS.sidebarBg, boxShadow: '2px 0 8px rgba(0,0,0,0.15)' }}
      >
        {/* Logo */}
        <div className="flex items-center px-4 shrink-0" style={{ height: 60, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center justify-center rounded-lg shrink-0" style={{ width: 32, height: 32, background: COLORS.primary }}>
            <Wrench size={18} color="#fff" />
          </div>
          {!sidebarCollapsed && (
            <div className="ml-3 overflow-hidden">
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>工程运维系统</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', whiteSpace: 'nowrap' }}>PC Admin v2.1</div>
            </div>
          )}
        </div>

        {/* Nav Groups */}
        <div className="flex-1 overflow-y-auto py-3 px-2">
          {navItems.map((group) => (
            <div key={group.group} className="mb-4">
              {!sidebarCollapsed && (
                <div className="px-3 mb-1" style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: 1 }}>
                  {group.group}
                </div>
              )}
              {group.items.map(({ path, label, icon: Icon, badge, end }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center rounded-lg mb-0.5 transition-all cursor-pointer ${isActive ? '' : 'hover:bg-white/8'}`
                  }
                  style={({ isActive }) => ({
                    padding: sidebarCollapsed ? '10px' : '10px 12px',
                    justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                    background: isActive ? 'rgba(22,119,255,0.85)' : 'transparent',
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.65)',
                  })}
                >
                  <div className="relative">
                    <Icon size={18} />
                    {badge && (
                      <div
                        className="absolute -top-1.5 -right-1.5 flex items-center justify-center rounded-full"
                        style={{ width: 16, height: 16, background: COLORS.danger, fontSize: 10, color: '#fff', fontWeight: 600 }}
                      >
                        {badge}
                      </div>
                    )}
                  </div>
                  {!sidebarCollapsed && (
                    <>
                      <span className="ml-3 flex-1 text-sm">{label}</span>
                      {badge && (
                        <span className="px-1.5 py-0.5 rounded-full text-xs" style={{ background: COLORS.danger, color: '#fff' }}>
                          {badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </div>

        {/* User */}
        {!sidebarCollapsed && (
          <div
            className="flex items-center gap-3 px-4 py-4 cursor-pointer hover:bg-white/5 transition-colors"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="flex items-center justify-center rounded-full shrink-0"
              style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${COLORS.primary}, #0958d9)` }}
            >
              <span style={{ fontSize: 16, color: '#fff', fontWeight: 600 }}>张</span>
            </div>
            <div className="flex-1 overflow-hidden">
              <div style={{ fontSize: 13, fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' }}>张伟</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', whiteSpace: 'nowrap' }}>超级管理员</div>
            </div>
            <LogOut size={16} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }} onClick={() => navigate('/pc/login')} />
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header - 60px */}
        <header
          className="flex items-center justify-between shrink-0 px-6"
          style={{ height: 60, background: '#fff', borderBottom: `1px solid ${COLORS.border}`, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}
        >
          {/* Left */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, borderRadius: 8, color: COLORS.hint }}
            >
              {sidebarCollapsed ? <Menu size={20} /> : <Menu size={20} />}
            </button>
            <Breadcrumbs />
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
              <input
                placeholder="搜索工单、用户..."
                className="pl-9 pr-4 rounded-lg outline-none transition-all"
                style={{
                  height: 36,
                  width: 220,
                  fontSize: 13,
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.bg,
                  color: COLORS.text,
                }}
              />
            </div>

            {/* Notifications */}
            <button
              className="relative flex items-center justify-center rounded-lg transition-colors hover:bg-gray-100"
              style={{ width: 36, height: 36, background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <Bell size={20} style={{ color: COLORS.hint }} />
              {notifCount > 0 && (
                <div
                  className="absolute -top-0.5 -right-0.5 flex items-center justify-center rounded-full"
                  style={{ width: 16, height: 16, background: COLORS.danger, fontSize: 10, color: '#fff', fontWeight: 600 }}
                >
                  {notifCount}
                </div>
              )}
            </button>

            {/* Divider */}
            <div className="w-px h-6" style={{ background: COLORS.border }} />

            {/* User */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors hover:bg-gray-50"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{ width: 30, height: 30, background: `linear-gradient(135deg, ${COLORS.primary}, #0958d9)` }}
                >
                  <span style={{ fontSize: 13, color: '#fff', fontWeight: 600 }}>张</span>
                </div>
                <div className="text-left">
                  <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text }}>张伟</div>
                  <div style={{ fontSize: 11, color: COLORS.hint }}>超级管理员</div>
                </div>
                <ChevronDown size={14} style={{ color: COLORS.hint, transform: showUserMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>

              {showUserMenu && (
                <div
                  className="absolute right-0 top-full mt-1 rounded-xl overflow-hidden z-50"
                  style={{ width: 180, background: '#fff', boxShadow: '0 8px 32px rgba(0,0,0,0.15)', border: `1px solid ${COLORS.border}` }}
                >
                  {[
                    { icon: UserCircle, label: '个人资料' },
                    { icon: Settings, label: '账号设置' },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      className="w-full flex items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: COLORS.text }}
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Icon size={16} style={{ color: COLORS.hint }} />
                      {label}
                    </button>
                  ))}
                  <div style={{ height: 1, background: COLORS.border, margin: '0 12px' }} />
                  <button
                    className="w-full flex items-center gap-3 px-4 py-3 transition-colors hover:bg-red-50"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: COLORS.danger }}
                    onClick={() => { setShowUserMenu(false); navigate('/pc/login'); }}
                  >
                    <LogOut size={16} style={{ color: COLORS.danger }} />
                    退出登录
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto" style={{ background: COLORS.bg }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function Breadcrumbs() {
  const crumbs = useBreadcrumbs();
  return (
    <div className="flex items-center gap-1">
      {crumbs.map((crumb, i) => (
        <div key={crumb} className="flex items-center gap-1">
          {i > 0 && <ChevronRight size={14} style={{ color: COLORS.hint }} />}
          <span style={{ fontSize: 14, color: i === crumbs.length - 1 ? COLORS.text : COLORS.hint, fontWeight: i === crumbs.length - 1 ? 500 : 400 }}>
            {crumb}
          </span>
        </div>
      ))}
    </div>
  );
}

function useBreadcrumbs() {
  const path = window.location.pathname;
  if (path === '/pc' || path === '/pc/') return ['首页', '工作台'];
  if (path.includes('/pc/repairs')) return ['首页', '工单管理'];
  if (path.includes('/pc/users')) return ['首页', '用户管理'];
  if (path.includes('/pc/settings')) return ['首页', '系统设置'];
  return ['首页'];
}