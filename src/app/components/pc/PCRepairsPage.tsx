import { useState, useMemo } from 'react';
import {
  Search, Download, Trash2, Plus, Edit2, Eye, X,
  ChevronUp, ChevronDown, ChevronsUpDown, RefreshCw,
  AlertCircle, CheckCircle2, MapPin, User,
  Calendar, DollarSign, ChevronLeft, ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { COLORS, SHADOW, repairRecords, statusConfig, priorityConfig, RepairRecord } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

// ─── Types ─────────────────────────────────────────────────────────────────
type SortField = 'id' | 'date' | 'cost' | 'title';
type SortDir = 'asc' | 'desc' | null;
interface SortState { field: SortField | null; dir: SortDir }

// ─── Helpers ───────────────────────────────────────────────────────────────
const equipmentTypes = ['暖通设备', '电梯设备', '消防系统', '电气设备', '给排水设备', '安防设备', '建筑结构'];

function StatusBadge({ status }: { status: RepairRecord['status'] }) {
  const cfg = statusConfig[status];
  return (
    <span className="px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap"
      style={{ color: cfg.color, background: cfg.bg }}>
      {cfg.label}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: RepairRecord['priority'] }) {
  const cfg = priorityConfig[priority];
  return (
    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap"
      style={{ color: cfg.color, background: cfg.bg }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color, display: 'inline-block' }} />
      {cfg.label}
    </span>
  );
}

function SortIcon({ field, sort }: { field: SortField; sort: SortState }) {
  if (sort.field !== field) return <ChevronsUpDown size={14} style={{ color: COLORS.border }} />;
  if (sort.dir === 'asc') return <ChevronUp size={14} style={{ color: COLORS.primary }} />;
  return <ChevronDown size={14} style={{ color: COLORS.primary }} />;
}

// ─── Detail Drawer ──────────────────────────────────────────────────────────
function RecordDetailDrawer({ record, onClose }: { record: RepairRecord | null; onClose: () => void }) {
  if (!record) return null;
  const cfg = statusConfig[record.status];
  const pcfg = priorityConfig[record.priority];

  return (
    <AnimatePresence>
      {record && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 z-40"
            style={{ background: 'rgba(0,0,0,0.4)' }} />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex flex-col overflow-hidden"
            style={{ width: 480, background: '#fff', boxShadow: '-4px 0 32px rgba(0,0,0,0.12)' }}
          >
            <div className="flex items-center justify-between px-6 py-4 shrink-0"
              style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>工单详情</div>
                <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 2, fontFamily: 'monospace' }}>{record.id}</div>
              </div>
              <button onClick={onClose} className="flex items-center justify-center rounded-lg hover:bg-gray-100"
                style={{ width: 32, height: 32, background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={18} style={{ color: COLORS.hint }} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-6">
                <div style={{ fontSize: 18, fontWeight: 600, color: '#1d2129', marginBottom: 12, lineHeight: 1.4 }}>
                  {record.title}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{ color: cfg.color, background: cfg.bg }}>{cfg.label}</span>
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ color: pcfg.color, background: pcfg.bg }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: pcfg.color, display: 'inline-block' }} />
                    {pcfg.label}优先级
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs"
                    style={{ color: COLORS.hint, background: COLORS.bg, border: `1px solid ${COLORS.border}` }}>
                    {record.equipmentType}
                  </span>
                </div>
              </div>

              <div className="rounded-xl p-4 mb-5" style={{ background: COLORS.bg }}>
                {[
                  { icon: MapPin, label: '工程位置', value: record.location },
                  { icon: User, label: '负责人', value: record.assignee },
                  { icon: User, label: '报修人', value: record.reporter },
                  { icon: Calendar, label: '报修日期', value: record.date },
                  { icon: DollarSign, label: '维修费用', value: `¥${record.cost.toLocaleString()}` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 py-2.5"
                    style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                    <Icon size={15} style={{ color: COLORS.hint }} />
                    <span style={{ fontSize: 13, color: COLORS.hint, width: 72 }}>{label}</span>
                    <span style={{ fontSize: 14, color: '#1d2129', fontWeight: 500 }}>{value}</span>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 8 }}>问题描述</div>
                <div className="rounded-xl p-4"
                  style={{ background: COLORS.bg, fontSize: 14, color: COLORS.text, lineHeight: 1.7 }}>
                  {record.description}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 8 }}>现场图片</div>
                <div className="flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="rounded-lg flex items-center justify-center"
                      style={{ width: 88, height: 88, background: COLORS.bg, border: `1px solid ${COLORS.border}` }}>
                      <span style={{ fontSize: 11, color: COLORS.hint }}>图片 {i}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 px-6 py-4 shrink-0"
              style={{ borderTop: `1px solid ${COLORS.border}` }}>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80"
                style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 14, color: COLORS.text }}>
                <Edit2 size={14} /> 编辑工单
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80"
                style={{ border: `1px solid ${COLORS.danger}`, background: '#FFECE8', cursor: 'pointer', fontSize: 14, color: COLORS.danger }}>
                <Trash2 size={14} /> 删除
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:opacity-90"
                style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500 }}>
                <CheckCircle2 size={14} /> 标记为已完成
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Add/Edit Modal ─────────────────────────────────────────────────────────
function AddEditModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    title: '', location: '', equipType: '', priority: 'medium',
    assignee: '', cost: '', description: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); onClose(); }, 900);
  };

  const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
    <div className="mb-4">
      <label className="flex items-center gap-1 mb-1.5" style={{ fontSize: 13, fontWeight: 500, color: COLORS.text }}>
        {required && <span style={{ color: COLORS.danger }}>*</span>}
        {label}
      </label>
      {children}
    </div>
  );

  const inputStyle: React.CSSProperties = {
    width: '100%', height: 38, fontSize: 14, border: `1px solid ${COLORS.border}`,
    borderRadius: 8, background: COLORS.bg, color: COLORS.text, outline: 'none', padding: '0 12px',
    boxSizing: 'border-box',
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.5)' }}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="rounded-2xl overflow-hidden flex flex-col"
          style={{ width: 600, maxHeight: '85vh', background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}
        >
          <div className="flex items-center justify-between px-6 py-4 shrink-0"
            style={{ borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>新增工单</div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint }}>
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-2 gap-x-4">
              <div className="col-span-2">
                <Field label="工单标题" required>
                  <input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="请输入工单标题" style={inputStyle} />
                </Field>
              </div>
              <Field label="工程位置" required>
                <input value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="具体楼栋/楼层/房间" style={inputStyle} />
              </Field>
              <Field label="设备类型" required>
                <div className="relative">
                  <select value={formData.equipType}
                    onChange={(e) => setFormData({ ...formData, equipType: e.target.value })}
                    style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: 32 }}>
                    <option value="">请选择设备类型</option>
                    {equipmentTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: COLORS.hint }} />
                </div>
              </Field>
              <Field label="优先级" required>
                <div className="flex gap-2" style={{ height: 38 }}>
                  {['high', 'medium', 'low'].map((p) => {
                    const cfg = priorityConfig[p as keyof typeof priorityConfig];
                    const active = formData.priority === p;
                    return (
                      <button key={p} onClick={() => setFormData({ ...formData, priority: p })}
                        className="flex-1 rounded-lg transition-all"
                        style={{
                          fontSize: 13, border: active ? `1.5px solid ${cfg.color}` : `1px solid ${COLORS.border}`,
                          background: active ? cfg.bg : '#fff', color: active ? cfg.color : COLORS.hint, cursor: 'pointer'
                        }}>
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </Field>
              <Field label="负责人" required>
                <input value={formData.assignee} onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                  placeholder="请输入负责人姓名" style={inputStyle} />
              </Field>
              <Field label="维修费用 (¥)">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ fontSize: 14, color: COLORS.hint }}>¥</span>
                  <input type="number" value={formData.cost}
                    onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                    placeholder="0.00" style={{ ...inputStyle, paddingLeft: 28 }} />
                </div>
              </Field>
              <div className="col-span-2">
                <Field label="问题描述">
                  <textarea value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="请详细描述故障现象和维修要求..." rows={3}
                    className="w-full rounded-lg outline-none resize-none p-3"
                    style={{ fontSize: 14, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text, lineHeight: 1.6 }} />
                </Field>
              </div>
              <div className="col-span-2">
                <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, marginBottom: 8 }}>现场图片上传</div>
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
                    style={{ width: 80, height: 80, border: `1.5px dashed ${COLORS.primary}`, background: COLORS.primaryLight }}>
                    <Plus size={20} style={{ color: COLORS.primary }} />
                    <span style={{ fontSize: 11, color: COLORS.primary, marginTop: 4 }}>上传图片</span>
                  </div>
                  <span style={{ fontSize: 12, color: COLORS.hint }}>
                    支持 JPG、PNG，最多 6 张，单张 ≤ 5MB
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-6 py-4 shrink-0"
            style={{ borderTop: `1px solid ${COLORS.border}` }}>
            <button onClick={onClose} className="px-6 py-2 rounded-lg hover:opacity-80"
              style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 14, color: COLORS.text }}>
              取消
            </button>
            <button onClick={handleSubmit} disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg hover:opacity-90"
              style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500 }}>
              {submitting ? (
                <><div className="animate-spin rounded-full border-2 border-white/30 border-t-white" style={{ width: 16, height: 16 }} /> 提交中...</>
              ) : '确认提交'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────
export function PCRepairsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [equipFilter, setEquipFilter] = useState('');
  const [sort, setSort] = useState<SortState>({ field: null, dir: null });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [detailRecord, setDetailRecord] = useState<RepairRecord | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const pageSize = 7;

  const filtered = useMemo(() => repairRecords.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = !search || r.title.includes(search) || r.location.includes(search) || r.id.toLowerCase().includes(q) || r.assignee.includes(search);
    const matchStatus = !statusFilter || r.status === statusFilter;
    const matchPriority = !priorityFilter || r.priority === priorityFilter;
    const matchEquip = !equipFilter || r.equipmentType === equipFilter;
    return matchSearch && matchStatus && matchPriority && matchEquip;
  }), [search, statusFilter, priorityFilter, equipFilter]);

  const sorted = useMemo(() => {
    if (!sort.field || !sort.dir) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sort.field as keyof RepairRecord] as string | number;
      const bv = b[sort.field as keyof RepairRecord] as string | number;
      return sort.dir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSort = (field: SortField) => {
    setSort((prev) => {
      if (prev.field !== field) return { field, dir: 'asc' };
      if (prev.dir === 'asc') return { field, dir: 'desc' };
      return { field: null, dir: null };
    });
  };

  const toggleSelect = (id: string) =>
    setSelected((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const allPageSelected = paginated.length > 0 && paginated.every((r) => selected.has(r.id));
  const someSelected = selected.size > 0;

  const toggleSelectAll = () => {
    if (allPageSelected) {
      setSelected((prev) => { const n = new Set(prev); paginated.forEach((r) => n.delete(r.id)); return n; });
    } else {
      setSelected((prev) => { const n = new Set(prev); paginated.forEach((r) => n.add(r.id)); return n; });
    }
  };

  const resetFilters = () => { setSearch(''); setStatusFilter(''); setPriorityFilter(''); setEquipFilter(''); setCurrentPage(1); };

  const selStyle: React.CSSProperties = {
    height: 36, fontSize: 13, border: `1px solid ${COLORS.border}`, borderRadius: 8,
    background: '#fff', color: COLORS.text, outline: 'none', padding: '0 28px 0 10px',
    cursor: 'pointer', appearance: 'none',
  };

  const thBase: React.CSSProperties = {
    padding: '12px 16px', fontSize: 13, fontWeight: 500, color: COLORS.hint,
    whiteSpace: 'nowrap', textAlign: 'left', background: COLORS.bg, userSelect: 'none',
  };

  const tdBase: React.CSSProperties = {
    padding: '12px 16px', fontSize: 14, color: '#1d2129',
    borderBottom: `1px solid ${COLORS.border}`, whiteSpace: 'nowrap',
  };

  return (
    <div className="p-6" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif", minHeight: '100%' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1d2129' }}>工单管理</h1>
          <p style={{ fontSize: 13, color: COLORS.hint, marginTop: 3 }}>
            共 <strong style={{ color: COLORS.primary }}>{filtered.length}</strong> 条工单记录
          </p>
        </div>
        <button onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:opacity-90"
          style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500, boxShadow: '0 4px 12px rgba(22,119,255,0.35)' }}>
          <Plus size={16} /> 新增工单
        </button>
      </div>

      {/* Filter Bar */}
      <div className="rounded-xl p-4 mb-5 flex flex-wrap gap-3 items-center"
        style={{ background: '#fff', boxShadow: SHADOW }}>
        <div className="relative" style={{ flexGrow: 1, minWidth: 220 }}>
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            placeholder="搜索工单编号、标题、位置、负责人..."
            className="w-full pl-9 pr-8 rounded-lg outline-none"
            style={{ height: 36, fontSize: 13, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text }} />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint, padding: 2 }}>
              <X size={14} />
            </button>
          )}
        </div>

        {/* Status filter */}
        <div className="relative">
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} style={selStyle}>
            <option value="">全部状态</option>
            {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: COLORS.hint }} />
        </div>

        {/* Priority filter */}
        <div className="relative">
          <select value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }} style={selStyle}>
            <option value="">全部优先级</option>
            {Object.entries(priorityConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: COLORS.hint }} />
        </div>

        {/* Equipment filter */}
        <div className="relative">
          <select value={equipFilter} onChange={(e) => { setEquipFilter(e.target.value); setCurrentPage(1); }} style={selStyle}>
            <option value="">全部设备</option>
            {equipmentTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: COLORS.hint }} />
        </div>

        <button onClick={resetFilters} className="flex items-center gap-1.5 px-3 rounded-lg hover:opacity-80"
          style={{ height: 36, border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.hint }}>
          <RefreshCw size={13} /> 重置
        </button>
      </div>

      {/* Batch Actions */}
      <AnimatePresence>
        {someSelected && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl mb-4"
            style={{ background: COLORS.primaryLight, border: `1px solid rgba(22,119,255,0.2)` }}>
            <AlertCircle size={16} style={{ color: COLORS.primary }} />
            <span style={{ fontSize: 13, color: COLORS.primary, flex: 1 }}>
              已选择 <strong>{selected.size}</strong> 条记录
            </span>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:opacity-80"
              style={{ border: `1px solid ${COLORS.primary}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.primary }}>
              <Download size={14} /> 批量导出
            </button>
            <button onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:opacity-80"
              style={{ border: `1px solid ${COLORS.danger}`, background: '#FFECE8', cursor: 'pointer', fontSize: 13, color: COLORS.danger }}>
              <Trash2 size={14} /> 批量删除
            </button>
            <button onClick={() => setSelected(new Set())}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint, padding: 4 }}>
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: '#fff', boxShadow: SHADOW }}>
        <div className="flex items-center justify-between px-5 py-3"
          style={{ borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: '#1d2129' }}>
            工单列表
            <span style={{ fontSize: 12, color: COLORS.hint, fontWeight: 400, marginLeft: 8 }}>
              第 {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sorted.length)} 条，共 {sorted.length} 条
            </span>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:opacity-80"
            style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.text }}>
            <Download size={13} /> 导出全部
          </button>
        </div>

        <div className="overflow-x-auto">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ ...thBase, width: 44, padding: '12px 0 12px 16px' }}>
                  <div onClick={toggleSelectAll}
                    className="flex items-center justify-center rounded cursor-pointer"
                    style={{ width: 18, height: 18, background: allPageSelected ? COLORS.primary : '#fff', border: `2px solid ${allPageSelected ? COLORS.primary : COLORS.border}` }}>
                    {allPageSelected && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    {someSelected && !allPageSelected && <div style={{ width: 8, height: 2, background: COLORS.primary, borderRadius: 1 }} />}
                  </div>
                </th>
                {(['id', 'title'] as SortField[]).map((f, idx) => (
                  <th key={f} style={thBase}>
                    <button onClick={() => toggleSort(f)} className="flex items-center gap-1"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: COLORS.hint }}>
                      {idx === 0 ? '工单编号' : '工单标题'} <SortIcon field={f} sort={sort} />
                    </button>
                  </th>
                ))}
                {['位置', '设备类型', '负责人', '优先级', '状态'].map((h) => (
                  <th key={h} style={thBase}>{h}</th>
                ))}
                {(['cost', 'date'] as SortField[]).map((f, idx) => (
                  <th key={f} style={thBase}>
                    <button onClick={() => toggleSort(f)} className="flex items-center gap-1"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: COLORS.hint }}>
                      {idx === 0 ? '费用' : '日期'} <SortIcon field={f} sort={sort} />
                    </button>
                  </th>
                ))}
                <th style={{ ...thBase, textAlign: 'center' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={11} style={{ padding: '60px 0', textAlign: 'center' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
                    <div style={{ fontSize: 14, color: COLORS.hint }}>暂无符合条件的工单记录</div>
                    <button onClick={resetFilters} style={{ marginTop: 12, fontSize: 13, color: COLORS.primary, background: 'none', border: 'none', cursor: 'pointer' }}>
                      清除筛选条件
                    </button>
                  </td>
                </tr>
              ) : paginated.map((r) => {
                const isSel = selected.has(r.id);
                return (
                  <tr key={r.id} className="transition-colors"
                    style={{ background: isSel ? COLORS.primaryLight : 'transparent' }}
                    onMouseEnter={(e) => { if (!isSel) (e.currentTarget as HTMLTableRowElement).style.background = '#F8FAFF'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLTableRowElement).style.background = isSel ? COLORS.primaryLight : 'transparent'; }}>
                    {/* Checkbox */}
                    <td style={{ ...tdBase, width: 44, padding: '12px 0 12px 16px' }}>
                      <div onClick={() => toggleSelect(r.id)} className="flex items-center justify-center rounded cursor-pointer"
                        style={{ width: 18, height: 18, background: isSel ? COLORS.primary : '#fff', border: `2px solid ${isSel ? COLORS.primary : COLORS.border}` }}>
                        {isSel && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                      </div>
                    </td>
                    <td style={tdBase}><span style={{ fontFamily: 'monospace', fontSize: 12, color: COLORS.hint }}>{r.id}</span></td>
                    <td style={{ ...tdBase, maxWidth: 220 }}>
                      <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500 }}>{r.title}</span>
                    </td>
                    <td style={tdBase}><span style={{ color: COLORS.hint, fontSize: 13 }}>{r.location}</span></td>
                    <td style={tdBase}>
                      <span className="px-2 py-0.5 rounded text-xs" style={{ color: COLORS.text, background: COLORS.bg, border: `1px solid ${COLORS.border}` }}>
                        {r.equipmentType}
                      </span>
                    </td>
                    <td style={tdBase}>
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center justify-center rounded-full"
                          style={{ width: 24, height: 24, background: `linear-gradient(135deg, ${COLORS.primary}, #0958d9)`, flexShrink: 0 }}>
                          <span style={{ fontSize: 10, color: '#fff', fontWeight: 600 }}>{r.assignee[0]}</span>
                        </div>
                        <span style={{ fontSize: 13, color: COLORS.text }}>{r.assignee}</span>
                      </div>
                    </td>
                    <td style={tdBase}><PriorityBadge priority={r.priority} /></td>
                    <td style={tdBase}><StatusBadge status={r.status} /></td>
                    <td style={tdBase}><span style={{ fontWeight: 600 }}>¥{r.cost.toLocaleString()}</span></td>
                    <td style={tdBase}><span style={{ color: COLORS.hint, fontSize: 13 }}>{r.date}</span></td>
                    <td style={{ ...tdBase, textAlign: 'center' }}>
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => setDetailRecord(r)}
                          className="flex items-center justify-center rounded-lg hover:bg-blue-50"
                          style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer' }} title="查看详情">
                          <Eye size={15} style={{ color: COLORS.primary }} />
                        </button>
                        <button className="flex items-center justify-center rounded-lg hover:bg-gray-100"
                          style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer' }} title="编辑">
                          <Edit2 size={15} style={{ color: COLORS.hint }} />
                        </button>
                        <button onClick={() => { setSelected(new Set([r.id])); setShowDeleteConfirm(true); }}
                          className="flex items-center justify-center rounded-lg hover:bg-red-50"
                          style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer' }} title="删除">
                          <Trash2 size={15} style={{ color: COLORS.danger }} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3"
            style={{ borderTop: `1px solid ${COLORS.border}` }}>
            <span style={{ fontSize: 13, color: COLORS.hint }}>共 {sorted.length} 条，每页 {pageSize} 条</span>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1}
                className="flex items-center justify-center rounded-lg"
                style={{ width: 32, height: 32, border: `1px solid ${COLORS.border}`, background: '#fff', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', opacity: currentPage === 1 ? 0.4 : 1 }}>
                <ChevronLeft size={14} style={{ color: COLORS.text }} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => setCurrentPage(p)}
                  className="flex items-center justify-center rounded-lg"
                  style={{ width: 32, height: 32, fontSize: 13, fontWeight: p === currentPage ? 500 : 400, border: `1px solid ${p === currentPage ? COLORS.primary : COLORS.border}`, background: p === currentPage ? COLORS.primary : '#fff', color: p === currentPage ? '#fff' : COLORS.text, cursor: 'pointer' }}>
                  {p}
                </button>
              ))}
              <button onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}
                className="flex items-center justify-center rounded-lg"
                style={{ width: 32, height: 32, border: `1px solid ${COLORS.border}`, background: '#fff', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', opacity: currentPage === totalPages ? 0.4 : 1 }}>
                <ChevronRightIcon size={14} style={{ color: COLORS.text }} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showAddModal && <AddEditModal onClose={() => setShowAddModal(false)} />}
      <RecordDetailDrawer record={detailRecord} onClose={() => setDetailRecord(null)} />

      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.5)' }}>
            <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              className="rounded-2xl p-6 flex flex-col"
              style={{ width: 400, background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center rounded-full"
                  style={{ width: 44, height: 44, background: '#FFECE8', flexShrink: 0 }}>
                  <AlertCircle size={22} style={{ color: COLORS.danger }} />
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>确认删除</div>
                  <div style={{ fontSize: 13, color: COLORS.hint, marginTop: 2 }}>此操作不可恢复</div>
                </div>
              </div>
              <div style={{ fontSize: 14, color: COLORS.text, lineHeight: 1.6, marginBottom: 20 }}>
                确定要删除选中的 <strong style={{ color: COLORS.danger }}>{selected.size}</strong> 条工单记录吗？
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2 rounded-lg"
                  style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 14, color: COLORS.text }}>
                  取消
                </button>
                <button onClick={() => { setSelected(new Set()); setShowDeleteConfirm(false); }}
                  className="flex-1 py-2 rounded-lg"
                  style={{ background: COLORS.danger, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500 }}>
                  确认删除
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
