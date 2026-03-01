import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus, Filter, Search, X, ChevronRight, MapPin, User, Calendar,
  Home, FileText, Bell, Settings, Upload, ChevronDown, Camera
} from 'lucide-react';
import { COLORS, SHADOW, repairRecords, RepairRecord, statusConfig, priorityConfig } from '../../data/mockData';

const tabs = ['全部', '待处理', '进行中', '已完成', '已报废'];
const statusMap: Record<string, string> = { '待处理': 'pending', '进行中': 'in_progress', '已完成': 'completed', '已报废': 'scrapped' };

function StatusBadge({ status }: { status: RepairRecord['status'] }) {
  const cfg = statusConfig[status];
  return (
    <span className="px-2 py-0.5 rounded-full text-xs font-medium shrink-0" style={{ color: cfg.color, background: cfg.bg }}>
      {cfg.label}
    </span>
  );
}

function PriorityDot({ priority }: { priority: RepairRecord['priority'] }) {
  const cfg = priorityConfig[priority];
  return (
    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full shrink-0" style={{ fontSize: 11, color: cfg.color, background: cfg.bg }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color, display: 'inline-block' }} />
      {cfg.label}
    </span>
  );
}

function RepairCard({ record, onClick }: { record: RepairRecord; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="mx-4 mb-3 rounded-xl cursor-pointer transition-transform active:scale-98"
      style={{ padding: 16, background: '#fff', boxShadow: SHADOW, borderRadius: 12 }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 mr-3">
          <div className="flex items-center gap-2 mb-1">
            <span style={{ fontSize: 11, color: COLORS.hint, fontFamily: 'monospace' }}>{record.id}</span>
            <PriorityDot priority={record.priority} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 500, color: '#1d2129', lineHeight: 1.4 }}>{record.title}</div>
        </div>
        <StatusBadge status={record.status} />
      </div>

      <div className="flex items-center gap-1 mb-2">
        <MapPin size={13} style={{ color: COLORS.hint }} />
        <span style={{ fontSize: 13, color: COLORS.hint }}>{record.location}</span>
        <span className="ml-1 px-2 py-0.5 rounded" style={{ fontSize: 11, color: COLORS.hint, background: COLORS.bg }}>{record.equipmentType}</span>
      </div>

      <div className="flex items-center justify-between pt-2" style={{ borderTop: `1px solid ${COLORS.border}` }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <User size={12} style={{ color: COLORS.hint }} />
            <span style={{ fontSize: 12, color: COLORS.hint }}>{record.assignee}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={12} style={{ color: COLORS.hint }} />
            <span style={{ fontSize: 12, color: COLORS.hint }}>{record.date}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>¥{record.cost.toLocaleString()}</span>
          <ChevronRight size={14} style={{ color: COLORS.hint }} />
        </div>
      </div>
    </div>
  );
}

const equipTypes = ['暖通设备', '电梯设备', '消防系统', '电气设备', '给排水设备', '安防设备', '建筑结构'];
const priorities = ['high', 'medium', 'low'];
const priorityLabels: Record<string, string> = { high: '高', medium: '中', low: '低' };

function AddFormSheet({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    equipType: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    assignee: '',
    cost: '',
    description: '',
    isUrgent: false,
    isCompleted: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); onClose(); }, 800);
  };

  const SwitchRow = ({ label, value, onChange }: { label: string; value: boolean; onChange: () => void }) => (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
      <span style={{ fontSize: 14, color: COLORS.text }}>{label}</span>
      <button
        onClick={onChange}
        className="relative rounded-full transition-colors"
        style={{ width: 44, height: 24, background: value ? COLORS.primary : '#C9CDD4', border: 'none', cursor: 'pointer' }}
      >
        <div
          className="absolute rounded-full bg-white shadow-sm transition-all"
          style={{ width: 18, height: 18, top: 3, left: value ? 23 : 3 }}
        />
      </button>
    </div>
  );

  const Field = ({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) => (
    <div className="mb-4">
      <label className="flex items-center gap-1 mb-2" style={{ fontSize: 14, fontWeight: 500, color: COLORS.text }}>
        {required && <span style={{ color: COLORS.danger }}>*</span>}
        {label}
      </label>
      {children}
    </div>
  );

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 32, stiffness: 320 }}
      className="absolute bottom-0 left-0 right-0 flex flex-col"
      style={{ height: '90%', background: '#fff', borderRadius: '12px 12px 0 0', zIndex: 50 }}
    >
      {/* Handle */}
      <div className="flex justify-center pt-3 pb-1 shrink-0">
        <div className="rounded-full" style={{ width: 36, height: 4, background: '#C9CDD4' }} />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 shrink-0" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint, padding: 4 }}>
          <X size={20} />
        </button>
        <span style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>新增工单</span>
        <button onClick={handleSubmit} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 500, color: COLORS.primary }}>
          提交
        </button>
      </div>

      {/* Form Body */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <Field label="工单标题" required>
          <input
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="请输入工单标题"
            className="w-full px-3 rounded-lg outline-none"
            style={{ height: 44, fontSize: 16, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text }}
          />
        </Field>

        <Field label="工程位置" required>
          <div className="relative">
            <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
            <input
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="请输入具体位置"
              className="w-full pl-9 pr-3 rounded-lg outline-none"
              style={{ height: 44, fontSize: 16, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text }}
            />
          </div>
        </Field>

        <Field label="设备类型" required>
          <div className="relative">
            <select
              value={formData.equipType}
              onChange={(e) => setFormData({ ...formData, equipType: e.target.value })}
              className="w-full px-3 rounded-lg outline-none appearance-none"
              style={{ height: 44, fontSize: 16, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: formData.equipType ? COLORS.text : COLORS.hint }}
            >
              <option value="">请选择设备类型</option>
              {equipTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: COLORS.hint }} />
          </div>
        </Field>

        <Field label="优先级" required>
          <div className="flex gap-2">
            {priorities.map((p) => {
              const cfg = priorityConfig[p as keyof typeof priorityConfig];
              const active = formData.priority === p;
              return (
                <button
                  key={p}
                  onClick={() => setFormData({ ...formData, priority: p as 'high' | 'medium' | 'low' })}
                  className="flex-1 py-2 rounded-lg transition-all"
                  style={{
                    fontSize: 14,
                    border: active ? `1.5px solid ${cfg.color}` : `1px solid ${COLORS.border}`,
                    background: active ? cfg.bg : '#fff',
                    color: active ? cfg.color : COLORS.hint,
                    cursor: 'pointer',
                  }}
                >
                  {priorityLabels[p]}优先级
                </button>
              );
            })}
          </div>
        </Field>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <Field label="负责人">
            <div className="relative">
              <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
              <input
                value={formData.assignee}
                onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                placeholder="请输入负责人"
                className="w-full pl-8 pr-2 rounded-lg outline-none"
                style={{ height: 44, fontSize: 14, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text }}
              />
            </div>
          </Field>
          <Field label="维修费用 (¥)">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ fontSize: 14, color: COLORS.hint }}>¥</span>
              <input
                type="number"
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                placeholder="0.00"
                className="w-full pl-7 pr-2 rounded-lg outline-none"
                style={{ height: 44, fontSize: 14, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text }}
              />
            </div>
          </Field>
        </div>

        <Field label="问题描述">
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="请描述故障现象和维修要求..."
            rows={3}
            className="w-full px-3 py-2.5 rounded-lg outline-none resize-none"
            style={{ fontSize: 14, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text, lineHeight: 1.6 }}
          />
        </Field>

        {/* Image Upload */}
        <div className="mb-5">
          <label style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 10 }}>现场图片</label>
          <div className="flex gap-3 flex-wrap">
            <div className="flex flex-col items-center justify-center rounded-lg cursor-pointer" style={{ width: 80, height: 80, border: `1.5px dashed ${COLORS.primary}`, background: COLORS.primaryLight }}>
              <Camera size={22} style={{ color: COLORS.primary }} />
              <span style={{ fontSize: 11, color: COLORS.primary, marginTop: 4 }}>拍照</span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg cursor-pointer" style={{ width: 80, height: 80, border: `1.5px dashed ${COLORS.border}`, background: COLORS.bg }}>
              <Upload size={22} style={{ color: COLORS.hint }} />
              <span style={{ fontSize: 11, color: COLORS.hint, marginTop: 4 }}>上传</span>
            </div>
            {/* Placeholder uploaded images */}
            {[1].map((i) => (
              <div key={i} className="relative rounded-lg overflow-hidden" style={{ width: 80, height: 80, background: '#dde3ee' }}>
                <div className="w-full h-full flex items-center justify-center" style={{ fontSize: 11, color: COLORS.hint }}>图片 {i}</div>
                <button className="absolute top-1 right-1 rounded-full flex items-center justify-center" style={{ width: 16, height: 16, background: 'rgba(0,0,0,0.5)', border: 'none', cursor: 'pointer' }}>
                  <X size={10} color="#fff" />
                </button>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 6 }}>最多上传 6 张图片，支持 JPG/PNG 格式</div>
        </div>

        {/* Switches */}
        <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${COLORS.border}` }}>
          <SwitchRow label="是否紧急" value={formData.isUrgent} onChange={() => setFormData({ ...formData, isUrgent: !formData.isUrgent })} />
          <SwitchRow label="已完成维修" value={formData.isCompleted} onChange={() => setFormData({ ...formData, isCompleted: !formData.isCompleted })} />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full flex items-center justify-center mt-6"
          style={{
            height: 48,
            background: submitting ? 'rgba(22,119,255,0.6)' : COLORS.primary,
            borderRadius: 8,
            border: 'none',
            cursor: submitting ? 'not-allowed' : 'pointer',
            fontSize: 16,
            fontWeight: 500,
            color: '#fff',
          }}
        >
          {submitting ? '提交中...' : '提交工单'}
        </button>
      </div>
    </motion.div>
  );
}

export function MobileRepairListScreen() {
  const [activeTab, setActiveTab] = useState('全部');
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const filtered = repairRecords.filter((r) => {
    const matchStatus = activeTab === '全部' || r.status === statusMap[activeTab];
    const matchSearch = !searchQuery || r.title.includes(searchQuery) || r.location.includes(searchQuery);
    return matchStatus && matchSearch;
  });

  return (
    <div className="flex flex-col h-full relative overflow-hidden" style={{ background: COLORS.bg, fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
      {/* Status Bar */}
      <div className="flex items-center justify-between px-5 pt-3 pb-1 shrink-0" style={{ height: 44, background: COLORS.sidebarBg }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>9:41</span>
        <div className="flex items-center gap-1.5">
          {[3, 5, 7, 9].map((h, i) => (
            <div key={i} className="rounded-sm" style={{ width: 3, height: h, background: i < 3 ? '#fff' : 'rgba(255,255,255,0.3)' }} />
          ))}
        </div>
      </div>

      {/* Navigation Bar - 46px */}
      <div className="flex items-center justify-between px-4 shrink-0" style={{ height: 46, background: COLORS.sidebarBg }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#fff' }}>维修记录</div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSearch(!showSearch)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6 }}
          >
            <Search size={20} color={showSearch ? COLORS.primary : '#fff'} />
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6 }}>
            <Filter size={20} color="#fff" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 54, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden shrink-0"
            style={{ background: COLORS.sidebarBg }}
          >
            <div className="px-4 pb-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索工单标题、位置..."
                  autoFocus
                  className="w-full pl-9 pr-3 rounded-lg outline-none"
                  style={{ height: 36, fontSize: 14, border: 'none', background: 'rgba(255,255,255,0.15)', color: '#fff' }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Bar */}
      <div className="flex overflow-x-auto shrink-0 px-2" style={{ background: '#fff', borderBottom: `1px solid ${COLORS.border}` }}>
        {tabs.map((tab) => {
          const active = activeTab === tab;
          const statusKey = statusMap[tab];
          const count = tab === '全部' ? repairRecords.length : repairRecords.filter((r) => r.status === statusKey).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="shrink-0 flex items-center gap-1 px-4 py-3 transition-colors"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: active ? 500 : 400,
                color: active ? COLORS.primary : COLORS.hint,
                borderBottom: active ? `2px solid ${COLORS.primary}` : '2px solid transparent',
              }}
            >
              {tab}
              <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 11, background: active ? COLORS.primaryLight : COLORS.bg, color: active ? COLORS.primary : COLORS.hint }}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto pt-3 pb-24">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40">
            <div style={{ fontSize: 40 }}>📋</div>
            <div style={{ fontSize: 14, color: COLORS.hint, marginTop: 8 }}>暂无相关工单</div>
          </div>
        ) : (
          filtered.map((record) => (
            <RepairCard key={record.id} record={record} onClick={() => setShowForm(true)} />
          ))
        )}
      </div>

      {/* FAB - Floating Add Button 60px */}
      <button
        onClick={() => setShowForm(true)}
        className="absolute flex items-center justify-center"
        style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: COLORS.primary,
          border: 'none',
          cursor: 'pointer',
          bottom: 80,
          right: 20,
          boxShadow: '0 4px 20px rgba(22,119,255,0.5)',
          zIndex: 10,
        }}
      >
        <Plus size={28} color="#fff" strokeWidth={2.5} />
      </button>

      {/* Bottom Tab Bar */}
      <div className="absolute bottom-0 left-0 right-0 flex shrink-0" style={{ height: 68, background: '#fff', borderTop: `1px solid ${COLORS.border}`, paddingBottom: 8 }}>
        {[
          { icon: Home, label: '工作台', active: false },
          { icon: FileText, label: '维修记录', active: true },
          { icon: Bell, label: '通知', active: false },
          { icon: Settings, label: '设置', active: false },
        ].map(({ icon: Icon, label, active }) => (
          <div key={label} className="flex-1 flex flex-col items-center justify-center cursor-pointer pt-2" style={{ gap: 3 }}>
            <Icon size={22} style={{ color: active ? COLORS.primary : COLORS.hint }} />
            <span style={{ fontSize: 10, color: active ? COLORS.primary : COLORS.hint, fontWeight: active ? 500 : 400 }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Form Popup Overlay */}
      <AnimatePresence>
        {showForm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForm(false)}
              className="absolute inset-0"
              style={{ background: 'rgba(0,0,0,0.5)', zIndex: 40 }}
            />
            <AddFormSheet onClose={() => setShowForm(false)} />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
