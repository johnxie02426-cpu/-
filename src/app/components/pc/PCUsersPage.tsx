import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus, Edit2, Trash2, Search, X, AlertCircle, Check,
  ShieldCheck, Shield, Eye, EyeOff,
  ChevronDown, RefreshCw, UserCheck, UserX, User as UserIcon
} from 'lucide-react';
import { COLORS, SHADOW, users, User, permissionMatrix } from '../../data/mockData';

// ─── Role Config ───────────────────────────────────────────────────────────
const roleConfig: Record<string, { label: string; color: string; bg: string; icon: React.ComponentType<{ size: number; style?: React.CSSProperties }> }> = {
  super_admin: { label: '超级管理员', color: '#722ED1', bg: '#F5E8FF', icon: ShieldCheck },
  manager:     { label: '工程主管',   color: '#1677FF', bg: '#E8F3FF', icon: Shield },
  engineer:    { label: '维修技术员', color: '#00B42A', bg: '#E8FFEA', icon: UserCheck },
  viewer:      { label: '只读用户',   color: '#86909C', bg: '#F5F7FA', icon: Eye },
};

// ─── Add User Modal ────────────────────────────────────────────────────────
function AddUserModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', department: '', role: 'engineer', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); onClose(); }, 800);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', height: 38, fontSize: 14, border: `1px solid ${COLORS.border}`,
    borderRadius: 8, background: COLORS.bg, color: COLORS.text, outline: 'none',
    padding: '0 12px', boxSizing: 'border-box',
  };

  const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
    <div className="mb-4">
      <label className="flex items-center gap-1 mb-1.5" style={{ fontSize: 13, fontWeight: 500, color: COLORS.text }}>
        {required && <span style={{ color: COLORS.danger }}>*</span>}{label}
      </label>
      {children}
    </div>
  );

  const rc = form.role && roleConfig[form.role] ? roleConfig[form.role] : null;
  const RcIcon = rc?.icon;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} className="fixed inset-0 z-40 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.5)' }}>
      <motion.div initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }} onClick={(e) => e.stopPropagation()}
        className="rounded-2xl overflow-hidden flex flex-col"
        style={{ width: 520, background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>

        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>新增用户</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint }}>
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-x-4">
            <Field label="姓名" required>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="请输入姓名" style={inputStyle} />
            </Field>
            <Field label="所属部门" required>
              <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="请输入所属部门" style={inputStyle} />
            </Field>
            <Field label="手机号码" required>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="138****8888" style={inputStyle} />
            </Field>
            <Field label="邮箱地址">
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com" style={inputStyle} />
            </Field>
            <Field label="角色权限" required>
              <div className="relative">
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: 28 }}>
                  {Object.entries(roleConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: COLORS.hint }} />
              </div>
            </Field>
            <Field label="初始密码" required>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="请设置初始密码" style={{ ...inputStyle, paddingRight: 40 }} />
                <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint }}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </Field>
          </div>

          {rc && RcIcon && (
            <div className="rounded-xl p-3 flex items-center gap-3"
              style={{ background: rc.bg, border: `1px solid ${rc.color}30` }}>
              <RcIcon size={18} style={{ color: rc.color }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: rc.color }}>{rc.label}</div>
                <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 1 }}>
                  {form.role === 'super_admin' ? '拥有全部权限，可管理所有数据和用户' :
                    form.role === 'manager' ? '可管理工单，审批和分配任务' :
                      form.role === 'engineer' ? '可创建和处理维修工单' : '仅可查看数据，无法修改'}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 px-6 pb-6">
          <button onClick={onClose} className="px-6 py-2 rounded-lg"
            style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 14, color: COLORS.text }}>
            取消
          </button>
          <button onClick={handleSubmit} disabled={submitting}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg"
            style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500 }}>
            {submitting
              ? <><div className="animate-spin rounded-full border-2 border-white/30 border-t-white" style={{ width: 16, height: 16 }} /> 保存中...</>
              : '确认添加'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Permission Matrix Tab ─────────────────────────────────────────────────
function PermissionMatrixTab() {
  const [matrix, setMatrix] = useState<Record<string, boolean[]>>(() => {
    const state: Record<string, boolean[]> = {};
    permissionMatrix.groups.forEach((g) => g.items.forEach((item) => { state[item.name] = [...item.values]; }));
    return state;
  });

  const togglePerm = (itemName: string, ri: number) => {
    setMatrix((prev) => {
      const arr = [...(prev[itemName] ?? [])];
      arr[ri] = !arr[ri];
      return { ...prev, [itemName]: arr };
    });
  };

  const roles = permissionMatrix.roles;
  const roleColors = [
    { color: '#722ED1', bg: '#F5E8FF' },
    { color: '#1677FF', bg: '#E8F3FF' },
    { color: '#00B42A', bg: '#E8FFEA' },
    { color: '#86909C', bg: '#F5F7FA' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>角色权限矩阵</div>
          <div style={{ fontSize: 13, color: COLORS.hint, marginTop: 2 }}>配置各角色的功能访问权限</div>
        </div>
        <button className="px-4 py-2 rounded-lg"
          style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500 }}>
          保存权限配置
        </button>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: '#fff', boxShadow: SHADOW }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: COLORS.bg }}>
              <th style={{ padding: '14px 20px', fontSize: 13, fontWeight: 500, color: COLORS.hint, textAlign: 'left', width: 180 }}>
                功能模块
              </th>
              {roles.map((role, i) => (
                <th key={role} style={{ padding: '14px 20px', textAlign: 'center', minWidth: 140 }}>
                  <span className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ color: roleColors[i].color, background: roleColors[i].bg }}>
                    {role}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissionMatrix.groups.map((group) => (
              <React.Fragment key={group.category}>
                <tr style={{ background: '#FAFAFA' }}>
                  <td colSpan={roles.length + 1}
                    style={{ padding: '8px 20px', fontSize: 12, fontWeight: 600, color: COLORS.hint, borderTop: `1px solid ${COLORS.border}`, letterSpacing: 1 }}>
                    ▸ {group.category}
                  </td>
                </tr>
                {group.items.map((item) => (
                  <tr key={item.name} style={{ borderTop: `1px solid ${COLORS.border}` }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLTableRowElement).style.background = '#F8FAFF'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'; }}>
                    <td style={{ padding: '12px 20px', fontSize: 14, color: COLORS.text }}>{item.name}</td>
                    {item.values.map((_val, ri) => {
                      const currentVal = matrix[item.name] ? matrix[item.name][ri] : _val;
                      return (
                        <td key={ri} style={{ padding: '12px 20px', textAlign: 'center' }}>
                          <button onClick={() => togglePerm(item.name, ri)}
                            className="flex items-center justify-center rounded transition-all mx-auto"
                            style={{
                              width: 22, height: 22,
                              background: currentVal ? COLORS.primary : '#fff',
                              border: `2px solid ${currentVal ? COLORS.primary : COLORS.border}`,
                              cursor: 'pointer'
                            }}
                            title={currentVal ? '点击取消权限' : '点击授予权限'}>
                            {currentVal && <Check size={14} color="#fff" strokeWidth={3} />}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="rounded flex items-center justify-center"
            style={{ width: 18, height: 18, background: COLORS.primary, border: `2px solid ${COLORS.primary}` }}>
            <Check size={12} color="#fff" strokeWidth={3} />
          </div>
          <span style={{ fontSize: 13, color: COLORS.text }}>拥有此权限</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded" style={{ width: 18, height: 18, background: '#fff', border: `2px solid ${COLORS.border}` }} />
          <span style={{ fontSize: 13, color: COLORS.hint }}>无此权限</span>
        </div>
        <div style={{ fontSize: 13, color: COLORS.hint, marginLeft: 'auto' }}>
          ⚠️ 修改权限后需点击「保存权限配置」生效
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export function PCUsersPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'permissions'>('users');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteId, setShowDeleteId] = useState<string | null>(null);
  const [userStatuses, setUserStatuses] = useState<Record<string, 'active' | 'inactive'>>({});

  const getUserStatus = (u: User): 'active' | 'inactive' => userStatuses[u.id] ?? u.status;

  const filtered = users.filter((u) => {
    const matchSearch = !search || u.name.includes(search) || u.department.includes(search) || u.email.includes(search);
    const matchRole = !roleFilter || u.role === roleFilter;
    const matchStatus = !statusFilter || getUserStatus(u) === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const toggleStatus = (id: string) => {
    setUserStatuses((prev) => {
      const current: 'active' | 'inactive' = prev[id] ?? (users.find((u) => u.id === id)?.status ?? 'active');
      return { ...prev, [id]: current === 'active' ? 'inactive' : 'active' };
    });
  };

  const selStyle: React.CSSProperties = {
    height: 36, fontSize: 13, border: `1px solid ${COLORS.border}`, borderRadius: 8,
    background: '#fff', color: COLORS.text, outline: 'none',
    padding: '0 28px 0 10px', cursor: 'pointer', appearance: 'none',
  };

  return (
    <div className="p-6" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif", minHeight: '100%' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1d2129' }}>用户与权限</h1>
          <p style={{ fontSize: 13, color: COLORS.hint, marginTop: 3 }}>
            共 <strong style={{ color: COLORS.primary }}>{users.length}</strong> 位用户，
            <strong style={{ color: COLORS.success }}>{users.filter((u) => u.status === 'active').length}</strong> 位启用，
            <strong style={{ color: COLORS.hint }}>{users.filter((u) => u.status === 'inactive').length}</strong> 位禁用
          </p>
        </div>
        <button onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:opacity-90"
          style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500, boxShadow: '0 4px 12px rgba(22,119,255,0.35)' }}>
          <Plus size={16} /> 新增用户
        </button>
      </div>

      {/* Tabs */}
      <div className="flex mb-5" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
        {[
          { id: 'users' as const, label: '用户列表', count: users.length },
          { id: 'permissions' as const, label: '权限矩阵', count: null },
        ].map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-2 px-4 py-3"
            style={{
              background: 'none', border: 'none', cursor: 'pointer', fontSize: 14,
              fontWeight: activeTab === tab.id ? 500 : 400,
              color: activeTab === tab.id ? COLORS.primary : COLORS.hint,
              borderBottom: activeTab === tab.id ? `2px solid ${COLORS.primary}` : '2px solid transparent',
              marginBottom: -1,
            }}>
            {tab.label}
            {tab.count !== null && (
              <span className="rounded-full px-1.5 py-0.5"
                style={{ fontSize: 11, background: activeTab === tab.id ? COLORS.primaryLight : COLORS.bg, color: activeTab === tab.id ? COLORS.primary : COLORS.hint }}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {activeTab === 'users' ? (
        <>
          {/* Filter Bar */}
          <div className="rounded-xl p-4 mb-5 flex flex-wrap gap-3 items-center" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="relative" style={{ flexGrow: 1, minWidth: 220 }}>
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索姓名、部门、邮箱..."
                className="w-full pl-9 pr-3 rounded-lg outline-none"
                style={{ height: 36, fontSize: 13, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text }} />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint }}>
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="relative">
              <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} style={selStyle}>
                <option value="">全部角色</option>
                {Object.entries(roleConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: COLORS.hint }} />
            </div>

            <div className="relative">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={selStyle}>
                <option value="">全部状态</option>
                <option value="active">启用</option>
                <option value="inactive">禁用</option>
              </select>
              <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: COLORS.hint }} />
            </div>

            <button onClick={() => { setSearch(''); setRoleFilter(''); setStatusFilter(''); }}
              className="flex items-center gap-1.5 px-3 rounded-lg"
              style={{ height: 36, border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.hint }}>
              <RefreshCw size={13} /> 重置
            </button>
          </div>

          {/* User Table */}
          <div className="rounded-xl overflow-hidden" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: '#1d2129' }}>
                用户列表
                <span style={{ fontSize: 12, color: COLORS.hint, fontWeight: 400, marginLeft: 8 }}>共 {filtered.length} 条</span>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: COLORS.bg }}>
                  {['用户信息', '所属部门', '角色', '联系方式', '最近登录', '账号状态', '操作'].map((h) => (
                    <th key={h} style={{ padding: '12px 16px', fontSize: 13, fontWeight: 500, color: COLORS.hint, textAlign: 'left', whiteSpace: 'nowrap' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => {
                  const rCfg = roleConfig[user.role];
                  const RoleIcon = rCfg?.icon ?? UserIcon;
                  const currentStatus = getUserStatus(user);
                  const avatarColors = ['#1677FF', '#722ED1', '#00B42A', '#FF7D00', '#F53F3F'];
                  const avatarColor = avatarColors[user.id.charCodeAt(user.id.length - 1) % avatarColors.length];

                  return (
                    <tr key={user.id} style={{ borderTop: `1px solid ${COLORS.border}` }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLTableRowElement).style.background = '#F8FAFF'; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'; }}>
                      <td style={{ padding: '14px 16px' }}>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center rounded-full shrink-0"
                            style={{ width: 40, height: 40, background: `linear-gradient(135deg, ${avatarColor}, ${avatarColor}cc)` }}>
                            <span style={{ fontSize: 16, color: '#fff', fontWeight: 600 }}>{user.name[0]}</span>
                          </div>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 500, color: '#1d2129' }}>{user.name}</div>
                            <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 1 }}>{user.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: 13, color: COLORS.text }}>{user.department}</td>
                      <td style={{ padding: '14px 16px' }}>
                        {rCfg ? (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                            style={{ fontSize: 12, color: rCfg.color, background: rCfg.bg, fontWeight: 500, width: 'fit-content', display: 'inline-flex' }}>
                            <RoleIcon size={12} style={{ color: rCfg.color }} />
                            {rCfg.label}
                          </span>
                        ) : (
                          <span style={{ fontSize: 13, color: COLORS.hint }}>{user.roleName}</span>
                        )}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontSize: 13, color: COLORS.text }}>{user.phone}</div>
                        <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 2 }}>{user.email}</div>
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: 13, color: COLORS.hint }}>{user.lastLogin}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <button onClick={() => toggleStatus(user.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full hover:opacity-80"
                          style={{
                            fontSize: 12, fontWeight: 500, cursor: 'pointer', border: 'none',
                            color: currentStatus === 'active' ? COLORS.success : COLORS.hint,
                            background: currentStatus === 'active' ? '#E8FFEA' : '#F5F7FA',
                          }}
                          title={currentStatus === 'active' ? '点击禁用' : '点击启用'}>
                          {currentStatus === 'active'
                            ? <><UserCheck size={12} /> 启用</>
                            : <><UserX size={12} /> 禁用</>}
                        </button>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div className="flex items-center gap-1">
                          <button className="flex items-center justify-center rounded-lg hover:bg-blue-50"
                            style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer' }} title="编辑">
                            <Edit2 size={15} style={{ color: COLORS.primary }} />
                          </button>
                          <button onClick={() => toggleStatus(user.id)}
                            className="flex items-center justify-center rounded-lg hover:bg-gray-100"
                            style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer' }}
                            title={currentStatus === 'active' ? '禁用账号' : '启用账号'}>
                            {currentStatus === 'active'
                              ? <UserX size={15} style={{ color: COLORS.hint }} />
                              : <UserCheck size={15} style={{ color: COLORS.success }} />}
                          </button>
                          <button onClick={() => setShowDeleteId(user.id)}
                            className="flex items-center justify-center rounded-lg hover:bg-red-50"
                            style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer' }} title="删除用户">
                            <Trash2 size={15} style={{ color: COLORS.danger }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center py-16">
                <div style={{ fontSize: 40, marginBottom: 12 }}>👤</div>
                <div style={{ fontSize: 14, color: COLORS.hint }}>暂无符合条件的用户</div>
              </div>
            )}
          </div>

          {/* Role Stats Cards */}
          <div className="grid grid-cols-4 gap-4 mt-5">
            {Object.entries(roleConfig).map(([key, cfg]) => {
              const RoleIc = cfg.icon;
              const count = users.filter((u) => u.role === key).length;
              return (
                <div key={key} className="rounded-xl p-4 flex items-center gap-3" style={{ background: '#fff', boxShadow: SHADOW }}>
                  <div className="flex items-center justify-center rounded-xl shrink-0"
                    style={{ width: 44, height: 44, background: cfg.bg }}>
                    <RoleIc size={22} style={{ color: cfg.color }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#1d2129', lineHeight: 1 }}>{count}</div>
                    <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 4 }}>{cfg.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <PermissionMatrixTab />
      )}

      {/* Add User Modal */}
      <AnimatePresence>
        {showAddModal && <AddUserModal onClose={() => setShowAddModal(false)} />}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {showDeleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.5)' }}>
            <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              className="rounded-2xl p-6" style={{ width: 380, background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center rounded-full" style={{ width: 44, height: 44, background: '#FFECE8' }}>
                  <AlertCircle size={22} style={{ color: COLORS.danger }} />
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>确认删除用户</div>
                  <div style={{ fontSize: 13, color: COLORS.hint, marginTop: 1 }}>此操作不可恢复</div>
                </div>
              </div>
              <div style={{ fontSize: 14, color: COLORS.text, lineHeight: 1.6, marginBottom: 20 }}>
                确定要删除用户 <strong style={{ color: '#1d2129' }}>{users.find((u) => u.id === showDeleteId)?.name}</strong> 吗？
                删除后该用户将无法登录系统，相关数据不会被删除。
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteId(null)} className="flex-1 py-2 rounded-lg"
                  style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 14, color: COLORS.text }}>
                  取消
                </button>
                <button onClick={() => setShowDeleteId(null)} className="flex-1 py-2 rounded-lg"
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
