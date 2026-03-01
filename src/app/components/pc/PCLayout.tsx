import React, { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard, ClipboardList, Users, Settings, Bell,
  Search, ChevronDown, Wrench, LogOut, User, Menu, X,
  Building2, BarChart2, FileText, ChevronRight
} from 'lucide-react';
import { COLORS } from '../design-tokens';

const NAV_ITEMS = [
  {
    group: '主菜单',
    items: [
      { path: '/pc/dashboard', icon: LayoutDashboard, label: '数据看板', badge: '' },
      { path: '/pc/records', icon: ClipboardList, label: '维修记录', badge: '5' },
    ],
  },
  {
    group: '管理',
    items: [
      { path: '/pc/users', icon: Users, label: '用户与权限', badge: '' },
      { path: '/pc/reports', icon: BarChart2, label: '统计报表', badge: '' },
      { path: '/pc/assets', icon: Building2, label: '资产管理', badge: '' },
    ],
  },
  {
    group: '系统',
    items: [
      { path: '/pc/docs', icon: FileText, label: '文档中心', badge: '' },
      { path: '/pc/settings', icon: Settings, label: '系统设置', badge: '' },
    ],
  },
];

const BREADCRUMB_MAP: Record<string, string[]> = {
  '/pc/dashboard': ['首页', '数据看板'],
  '/pc/records': ['首页', '维修记录管理'],
  '/pc/users': ['首页', '用户与权限管理'],
  '/pc/reports': ['首页', '统计报表'],
  '/pc/assets': ['首页', '资产管理'],
  '/pc/settings': ['首页', '系统设置'],
};

export default function PCLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const [notifCount] = useState(5);

  const breadcrumbs = BREADCRUMB_MAP[location.pathname] || ['首页'];

  const NOTIFICATIONS = [
    { id: 1, text: '工单 WX-2024-003 已超期未处理', time: '5分钟前', type: 'warn' },
    { id: 2, text: '新工单 WX-2024-011 已创建，等待分配', time: '22分钟前', type: 'info' },
    { id: 3, text: '用户 陈工 账号已被停用', time: '1小时前', type: 'info' },
    { id: 4, text: '工单 WX-2024-001 已完成验收', time: '3小时前', type: 'success' },
    { id: 5, text: '系统将于今晚22:00进行维护', time: '今天', type: 'warn' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        overflow: 'hidden',
        fontFamily: "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
        background: COLORS.background,
      }}
    >
      {/* ── Sidebar (220px) ── */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 220 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          background: '#0F1629',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        {/* Sidebar Logo */}
        <div
          style={{
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            padding: collapsed ? '0 18px' : '0 20px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '8px',
              background: COLORS.primary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Wrench size={17} color="#fff" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                style={{ marginLeft: '12px', overflow: 'hidden', whiteSpace: 'nowrap' }}
              >
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>工程维修管理</div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)', marginTop: '1px' }}>Management System</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Groups */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 0', scrollbarWidth: 'none' }}>
          {NAV_ITEMS.map((group) => (
            <div key={group.group} style={{ marginBottom: '4px' }}>
              <AnimatePresence>
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      fontSize: '11px',
                      color: 'rgba(255,255,255,0.3)',
                      padding: '12px 20px 6px',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                    }}
                  >
                    {group.group}
                  </motion.div>
                )}
              </AnimatePresence>
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    title={collapsed ? item.label : ''}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: collapsed ? '11px 18px' : '11px 20px',
                      background: isActive ? 'rgba(22,119,255,0.15)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      borderLeft: `3px solid ${isActive ? COLORS.primary : 'transparent'}`,
                      transition: 'all 0.2s',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <item.icon
                      size={18}
                      color={isActive ? COLORS.primary : 'rgba(255,255,255,0.5)'}
                      strokeWidth={isActive ? 2.5 : 1.8}
                    />
                    <AnimatePresence>
                      {!collapsed && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          style={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            overflow: 'hidden',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '14px',
                              color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
                              fontWeight: isActive ? 600 : 400,
                            }}
                          >
                            {item.label}
                          </span>
                          {item.badge && (
                            <span
                              style={{
                                background: COLORS.danger,
                                color: '#fff',
                                fontSize: '10px',
                                padding: '1px 6px',
                                borderRadius: '99px',
                                lineHeight: '16px',
                              }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Bottom */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '12px 0' }}>
          <button
            onClick={() => navigate('/pc/login')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: collapsed ? '11px 18px' : '11px 20px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'rgba(255,255,255,0.5)',
              transition: 'color 0.2s',
            }}
          >
            <LogOut size={18} />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ fontSize: '14px', whiteSpace: 'nowrap' }}
                >
                  退出登录
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>

      {/* ── Main Area ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* ── Header (60px) ── */}
        <header
          style={{
            height: '60px',
            background: COLORS.white,
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            gap: '16px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            zIndex: 5,
            flexShrink: 0,
          }}
        >
          {/* Toggle Sidebar */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '6px', color: COLORS.text }}
          >
            <Menu size={20} />
          </button>

          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={crumb}>
                {i > 0 && <ChevronRight size={14} color={COLORS.hint} />}
                <span
                  style={{
                    fontSize: '14px',
                    color: i === breadcrumbs.length - 1 ? COLORS.textPrimary : COLORS.hint,
                    fontWeight: i === breadcrumbs.length - 1 ? 600 : 400,
                    cursor: i === 0 ? 'pointer' : 'default',
                  }}
                >
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* Search bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              height: '36px',
              padding: '0 12px',
              background: '#F7F8FA',
              borderRadius: '8px',
              border: `1px solid ${COLORS.border}`,
              width: '220px',
            }}
          >
            <Search size={15} color={COLORS.hint} />
            <input
              placeholder="搜索工单、位置..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '13px',
                color: COLORS.text,
              }}
            />
            <kbd style={{ fontSize: '10px', color: COLORS.hint, background: COLORS.border, padding: '1px 5px', borderRadius: '3px' }}>⌘K</kbd>
          </div>

          {/* Notification Bell */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setShowNotif(!showNotif); setShowUser(false); }}
              style={{
                width: 36,
                height: 36,
                borderRadius: '8px',
                background: 'none',
                border: `1px solid ${COLORS.border}`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <Bell size={17} color={COLORS.text} />
              {notifCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -4,
                    background: COLORS.danger,
                    color: '#fff',
                    fontSize: '9px',
                    borderRadius: '99px',
                    padding: '1px 5px',
                    lineHeight: '14px',
                  }}
                >
                  {notifCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotif && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '44px',
                    width: '320px',
                    background: COLORS.white,
                    borderRadius: '12px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                    border: `1px solid ${COLORS.border}`,
                    zIndex: 99,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      padding: '14px 16px',
                      borderBottom: `1px solid ${COLORS.borderLight}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontSize: '14px', fontWeight: 600, color: COLORS.textPrimary }}>通知消息</span>
                    <button style={{ fontSize: '12px', color: COLORS.primary, background: 'none', border: 'none', cursor: 'pointer' }}>
                      全部已读
                    </button>
                  </div>
                  {NOTIFICATIONS.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        padding: '12px 16px',
                        borderBottom: `1px solid ${COLORS.borderLight}`,
                        display: 'flex',
                        gap: '10px',
                        cursor: 'pointer',
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: n.type === 'warn' ? COLORS.warning : n.type === 'success' ? COLORS.success : COLORS.primary,
                          flexShrink: 0,
                          marginTop: '5px',
                        }}
                      />
                      <div>
                        <p style={{ margin: '0 0 3px', fontSize: '13px', color: COLORS.text, lineHeight: 1.4 }}>{n.text}</p>
                        <span style={{ fontSize: '11px', color: COLORS.hint }}>{n.time}</span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Avatar */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setShowUser(!showUser); setShowNotif(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 12px 4px 4px',
                background: 'none',
                border: `1px solid ${COLORS.border}`,
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: COLORS.primary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#fff',
                }}
              >
                A
              </div>
              <span style={{ fontSize: '13px', fontWeight: 500, color: COLORS.textPrimary }}>管理员</span>
              <ChevronDown size={14} color={COLORS.hint} />
            </button>

            <AnimatePresence>
              {showUser && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '44px',
                    width: '200px',
                    background: COLORS.white,
                    borderRadius: '10px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    border: `1px solid ${COLORS.border}`,
                    zIndex: 99,
                    overflow: 'hidden',
                    padding: '4px 0',
                  }}
                >
                  <div style={{ padding: '12px 16px', borderBottom: `1px solid ${COLORS.borderLight}` }}>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: COLORS.textPrimary }}>管理员</div>
                    <div style={{ fontSize: '12px', color: COLORS.hint }}>admin@company.com</div>
                  </div>
                  {['个人资料', '修改密码', '系统设置'].map((item) => (
                    <button
                      key={item}
                      style={{
                        width: '100%',
                        padding: '10px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '13px',
                        color: COLORS.text,
                      }}
                    >
                      {item}
                    </button>
                  ))}
                  <div style={{ borderTop: `1px solid ${COLORS.borderLight}` }}>
                    <button
                      onClick={() => navigate('/pc/login')}
                      style={{
                        width: '100%',
                        padding: '10px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '13px',
                        color: COLORS.danger,
                      }}
                    >
                      退出登录
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* ── Page Content ── */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          <Outlet />
        </main>
      </div>

      {/* Close dropdowns on outside click */}
      {(showNotif || showUser) && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 4 }}
          onClick={() => { setShowNotif(false); setShowUser(false); }}
        />
      )}
    </div>
  );
}
