import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell, Search, Filter, Plus, ChevronRight, MapPin, Calendar,
  DollarSign, Clock, CheckCircle2, AlertCircle, Wrench, User,
  Home, ClipboardList, BarChart2, Settings, LogOut, X, SlidersHorizontal
} from 'lucide-react';
import { COLORS, STATUS_CONFIG, PRIORITY_CONFIG, TYPE_CONFIG, MOCK_RECORDS } from '../design-tokens';
import MobileAddRecord from './MobileAddRecord';

const NAV_ITEMS = [
  { icon: Home, label: '首页' },
  { icon: ClipboardList, label: '维修记录', active: true },
  { icon: BarChart2, label: '统计' },
  { icon: Settings, label: '设置' },
];

const FILTER_TABS = ['全部', '待处理', '处理中', '已完成', '已报废'];

export default function MobileRecordList() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('全部');
  const [searchText, setSearchText] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [notifCount] = useState(3);

  const filtered = MOCK_RECORDS.filter((r) => {
    const matchTab =
      activeTab === '全部' ||
      (activeTab === '待处理' && r.status === 'pending') ||
      (activeTab === '处理中' && r.status === 'processing') ||
      (activeTab === '已完成' && r.status === 'completed') ||
      (activeTab === '已报废' && r.status === 'scrapped');
    const matchSearch =
      !searchText ||
      r.title.includes(searchText) ||
      r.location.includes(searchText) ||
      r.id.includes(searchText);
    return matchTab && matchSearch;
  });

  const stats = {
    total: MOCK_RECORDS.length,
    pending: MOCK_RECORDS.filter((r) => r.status === 'pending').length,
    processing: MOCK_RECORDS.filter((r) => r.status === 'processing').length,
    completed: MOCK_RECORDS.filter((r) => r.status === 'completed').length,
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F8FA',
        fontFamily: "'Noto Sans SC', 'PingFang SC', sans-serif",
        position: 'relative',
        paddingBottom: '80px',
      }}
    >
      {/* ── Navigation Bar ── */}
      <div
        style={{
          height: '46px',
          background: COLORS.white,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: COLORS.primary }}
          >
            <Wrench size={15} color="#fff" />
          </div>
          <span style={{ fontSize: '16px', fontWeight: 600, color: COLORS.textPrimary }}>维修记录</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSearch(!showSearch)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            {showSearch ? <X size={20} color={COLORS.primary} /> : <Search size={20} color={COLORS.text} />}
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', position: 'relative' }}>
            <Bell size={20} color={COLORS.text} />
            {notifCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  background: COLORS.danger,
                  color: '#fff',
                  fontSize: '9px',
                  borderRadius: '99px',
                  padding: '1px 4px',
                  lineHeight: '14px',
                }}
              >
                {notifCount}
              </span>
            )}
          </button>
          <button
            onClick={() => navigate('/mobile/login')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: COLORS.primaryLight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <User size={15} color={COLORS.primary} />
            </div>
          </button>
        </div>
      </div>

      {/* ── Search Bar (animated) ── */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 52, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', background: COLORS.white, padding: '0 16px' }}
          >
            <div
              className="flex items-center gap-2 px-3"
              style={{
                height: 40,
                marginTop: 6,
                background: '#F7F8FA',
                borderRadius: '8px',
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <Search size={16} color={COLORS.hint} />
              <input
                autoFocus
                placeholder="搜索维修单号、标题、位置..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '14px',
                  color: COLORS.textPrimary,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Stats Cards ── */}
      <div className="px-4 pt-4 pb-2 grid grid-cols-4 gap-2">
        {[
          { label: '全部', value: stats.total, color: COLORS.primary, bg: COLORS.primaryLight },
          { label: '待处理', value: stats.pending, color: '#FF7D00', bg: '#FFF3E8' },
          { label: '处理中', value: stats.processing, color: COLORS.primary, bg: COLORS.primaryLight },
          { label: '已完成', value: stats.completed, color: COLORS.success, bg: COLORS.successLight },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              background: COLORS.white,
              borderRadius: '10px',
              padding: '10px 6px',
              textAlign: 'center',
              boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
            }}
          >
            <div style={{ fontSize: '20px', fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '11px', color: COLORS.hint, marginTop: '2px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Filter Tabs ── */}
      <div
        style={{
          display: 'flex',
          overflowX: 'auto',
          padding: '8px 16px',
          gap: '8px',
          scrollbarWidth: 'none',
          background: COLORS.white,
          marginTop: '8px',
        }}
      >
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flexShrink: 0,
              padding: '6px 14px',
              borderRadius: '99px',
              border: 'none',
              fontSize: '13px',
              fontWeight: activeTab === tab ? 600 : 400,
              background: activeTab === tab ? COLORS.primary : '#F2F3F5',
              color: activeTab === tab ? '#fff' : COLORS.text,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {tab}
            {tab !== '全部' && (
              <span style={{ marginLeft: '4px', fontSize: '11px', opacity: 0.8 }}>
                ({MOCK_RECORDS.filter(r =>
                  (tab === '待处理' && r.status === 'pending') ||
                  (tab === '处理中' && r.status === 'processing') ||
                  (tab === '已完成' && r.status === 'completed') ||
                  (tab === '已报废' && r.status === 'scrapped')
                ).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Sort/Filter bar ── */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ background: COLORS.white, borderTop: `1px solid ${COLORS.borderLight}` }}
      >
        <span style={{ fontSize: '13px', color: COLORS.hint }}>共 {filtered.length} 条记录</span>
        <button
          className="flex items-center gap-1"
          style={{
            background: 'none',
            border: `1px solid ${COLORS.border}`,
            borderRadius: '6px',
            padding: '4px 10px',
            fontSize: '13px',
            color: COLORS.text,
            cursor: 'pointer',
          }}
        >
          <SlidersHorizontal size={13} />
          筛选排序
        </button>
      </div>

      {/* ── Record Cards ── */}
      <div className="px-4 pt-3 flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <ClipboardList size={48} color={COLORS.border} />
            <p style={{ fontSize: '14px', color: COLORS.hint }}>暂无维修记录</p>
          </div>
        ) : (
          filtered.map((record, i) => {
            const status = STATUS_CONFIG[record.status];
            const priority = PRIORITY_CONFIG[record.priority];
            return (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                style={{
                  background: COLORS.white,
                  borderRadius: '12px',
                  padding: '16px',
                  boxShadow: '0 2px 12px 0 rgba(0,0,0,0.08)',
                  cursor: 'pointer',
                }}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 pr-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        style={{
                          fontSize: '10px',
                          background: priority.bg,
                          color: priority.color,
                          padding: '1px 6px',
                          borderRadius: '4px',
                          fontWeight: 600,
                          flexShrink: 0,
                        }}
                      >
                        {priority.label}
                      </span>
                      <span style={{ fontSize: '11px', color: COLORS.hint }}>{record.id}</span>
                    </div>
                    <h3
                      style={{
                        fontSize: '15px',
                        fontWeight: 600,
                        color: COLORS.textPrimary,
                        lineHeight: 1.4,
                        margin: 0,
                      }}
                    >
                      {record.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      flexShrink: 0,
                      fontSize: '11px',
                      background: status.bg,
                      color: status.color,
                      padding: '3px 8px',
                      borderRadius: '4px',
                      fontWeight: 600,
                    }}
                  >
                    {status.label}
                  </span>
                </div>

                {/* Card Meta */}
                <div className="flex flex-col gap-1 mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} color={COLORS.hint} />
                    <span style={{ fontSize: '13px', color: COLORS.text }}>{record.location}</span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        fontSize: '11px',
                        background: '#F2F3F5',
                        color: COLORS.text,
                        padding: '1px 6px',
                        borderRadius: '4px',
                      }}
                    >
                      {TYPE_CONFIG[record.type]}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} color={COLORS.hint} />
                      <span style={{ fontSize: '12px', color: COLORS.hint }}>{record.reportDate}</span>
                    </div>
                    {record.cost > 0 && (
                      <div className="flex items-center gap-1">
                        <DollarSign size={12} color={COLORS.hint} />
                        <span style={{ fontSize: '12px', color: COLORS.hint }}>¥{record.cost.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div
                  className="flex items-center justify-between pt-2"
                  style={{ borderTop: `1px solid ${COLORS.borderLight}` }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: COLORS.primaryLight,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <User size={12} color={COLORS.primary} />
                    </div>
                    <span style={{ fontSize: '12px', color: COLORS.text }}>
                      {record.handler === '待分配' ? (
                        <span style={{ color: COLORS.hint }}>待分配</span>
                      ) : (
                        record.handler
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-1" style={{ color: COLORS.primary }}>
                    <span style={{ fontSize: '12px' }}>查看详情</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* ── Floating Add Button (60px) ── */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => setShowAdd(true)}
        style={{
          position: 'fixed',
          right: '20px',
          bottom: '90px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${COLORS.primary} 0%, #4096FF 100%)`,
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(22,119,255,0.5)',
          zIndex: 99,
        }}
      >
        <Plus size={28} color="#fff" strokeWidth={2.5} />
      </motion.button>

      {/* ── Bottom Tab Bar ── */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '68px',
          background: COLORS.white,
          borderTop: `1px solid ${COLORS.border}`,
          display: 'flex',
          alignItems: 'flex-start',
          paddingTop: '8px',
          zIndex: 100,
        }}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <item.icon
              size={22}
              color={item.active ? COLORS.primary : COLORS.hint}
              strokeWidth={item.active ? 2.5 : 1.8}
            />
            <span
              style={{
                fontSize: '10px',
                color: item.active ? COLORS.primary : COLORS.hint,
                fontWeight: item.active ? 600 : 400,
              }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* ── Add/Edit Form Popup ── */}
      <MobileAddRecord open={showAdd} onClose={() => setShowAdd(false)} />
    </div>
  );
}
