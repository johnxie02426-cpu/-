import { Outlet, NavLink } from 'react-router';
import { Palette, Smartphone, Monitor, Wrench } from 'lucide-react';
import { COLORS } from '../data/mockData';

export function Root() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: COLORS.bg, fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center" style={{ height: 64, background: COLORS.sidebarBg, boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
        <div className="flex items-center gap-3 px-6">
          <div className="flex items-center justify-center rounded-lg" style={{ width: 36, height: 36, background: COLORS.primary }}>
            <Wrench size={20} color="#fff" />
          </div>
          <div>
            <div style={{ color: '#fff', fontSize: 16, fontWeight: 600, lineHeight: 1.2 }}>工程运维管理系统</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, lineHeight: 1.2 }}>UI 设计规范</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex items-center gap-1 ml-8">
          <NavLink
            to="/design"
            end
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${isActive ? 'text-white bg-white/15' : 'text-white/60 hover:text-white hover:bg-white/10'}`
            }
            style={{ fontSize: 14 }}
          >
            {({ isActive }) => (
              <>
                <Palette size={16} color={isActive ? '#fff' : 'rgba(255,255,255,0.6)'} />
                设计规范
              </>
            )}
          </NavLink>

          <NavLink
            to="/mobile"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${isActive ? 'text-white bg-white/15' : 'text-white/60 hover:text-white hover:bg-white/10'}`
            }
            style={{ fontSize: 14 }}
          >
            {({ isActive }) => (
              <>
                <Smartphone size={16} color={isActive ? '#fff' : 'rgba(255,255,255,0.6)'} />
                移动端预览
              </>
            )}
          </NavLink>

          <a
            href="/pc"
            className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-white/60 hover:text-white hover:bg-white/10"
            style={{ fontSize: 14 }}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Monitor size={16} />
            PC 管理端
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-3 px-6">
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>PingFang SC / Microsoft YaHei</span>
          <div className="w-px h-4" style={{ background: 'rgba(255,255,255,0.15)' }} />
          <div className="flex items-center gap-1.5">
            {[COLORS.primary, COLORS.success, COLORS.danger, COLORS.scrap].map((c) => (
              <div key={c} className="rounded-full" style={{ width: 12, height: 12, background: c }} />
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
