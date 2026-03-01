// ============================================================
// PROJECT ENGINEERING MAINTENANCE MANAGEMENT SYSTEM
// Global Design Tokens & Style Guide
// ============================================================

export const COLORS = {
  primary: '#1677FF',
  primaryLight: '#E8F3FF',
  primaryDark: '#0E5FD8',
  success: '#00B42A',
  successLight: '#E8FFED',
  danger: '#F53F3F',
  dangerLight: '#FFECE8',
  scrap: '#722ED1',
  scrapLight: '#F5EDFF',
  warning: '#FF7D00',
  warningLight: '#FFF3E8',
  text: '#4E5969',
  textPrimary: '#1D2129',
  hint: '#86909C',
  border: '#E5E6EB',
  borderLight: '#F2F3F5',
  background: '#F7F8FA',
  white: '#FFFFFF',
};

export const TYPOGRAPHY = {
  mobile: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '24px',
  },
  pc: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '36px',
  },
  fontFamily: "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
};

export const RADIUS = {
  button: '8px',
  card: '12px',
  popup: '12px',
  badge: '4px',
  tag: '4px',
};

export const SHADOW = {
  card: '0 2px 12px 0 rgba(0,0,0,0.08)',
  popup: '0 8px 32px 0 rgba(0,0,0,0.12)',
  header: '0 2px 8px 0 rgba(0,0,0,0.06)',
};

export const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: '待处理', color: '#FF7D00', bg: '#FFF3E8' },
  processing: { label: '处理中', color: '#1677FF', bg: '#E8F3FF' },
  completed: { label: '已完成', color: '#00B42A', bg: '#E8FFED' },
  scrapped: { label: '已报废', color: '#722ED1', bg: '#F5EDFF' },
  cancelled: { label: '已取消', color: '#86909C', bg: '#F2F3F5' },
};

export const PRIORITY_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  high: { label: '紧急', color: '#F53F3F', bg: '#FFECE8' },
  medium: { label: '一般', color: '#FF7D00', bg: '#FFF3E8' },
  low: { label: '低优先', color: '#86909C', bg: '#F2F3F5' },
};

export const TYPE_CONFIG: Record<string, string> = {
  electrical: '电气维修',
  mechanical: '机械维修',
  civil: '土建维修',
  hvac: '暖通维修',
  plumbing: '管道维修',
  other: '其他',
};

// ============================================================
// Mock Data
// ============================================================

export interface RepairRecord {
  id: string;
  title: string;
  type: string;
  location: string;
  priority: string;
  status: string;
  cost: number;
  description: string;
  handler: string;
  department: string;
  reportDate: string;
  completeDate?: string;
  images: string[];
}

export const MOCK_RECORDS: RepairRecord[] = [
  { id: 'WX-2024-001', title: '3号厂房空调系统故障维修', type: 'hvac', location: '3号厂房B区', priority: 'high', status: 'completed', cost: 12800, description: '空调主机压缩机损坏，需更换压缩机及冷媒充注', handler: '张建国', department: '设备维修部', reportDate: '2024-01-05', completeDate: '2024-01-08', images: [] },
  { id: 'WX-2024-002', title: '办公楼4F电梯异常噪音', type: 'mechanical', location: '办公楼4楼', priority: 'high', status: 'processing', cost: 5600, description: '电梯运行时出现异常噪音，需检查导轨和滚轮', handler: '李明', department: '机电维修组', reportDate: '2024-01-10', images: [] },
  { id: 'WX-2024-003', title: '生产线配电柜跳闸', type: 'electrical', location: '2号生产线', priority: 'high', status: 'processing', cost: 3200, description: '配电柜频繁跳闸，影响生产，需排查电路故障', handler: '王电工', department: '电气维修班', reportDate: '2024-01-12', images: [] },
  { id: 'WX-2024-004', title: '仓库屋顶漏水修缮', type: 'civil', location: 'A栋仓库', priority: 'medium', status: 'pending', cost: 8900, description: '雨季屋顶多处漏水，需进行防水处理', handler: '陈工', department: '土建维修班', reportDate: '2024-01-15', images: [] },
  { id: 'WX-2024-005', title: '生产车间供水管道破裂', type: 'plumbing', location: '1号生产车间', priority: 'high', status: 'completed', cost: 2100, description: '地下供水主管道破裂，影响车间正常用水', handler: '赵师傅', department: '管道维修组', reportDate: '2024-01-16', completeDate: '2024-01-17', images: [] },
  { id: 'WX-2024-006', title: '旧式注塑机报废处置', type: 'mechanical', location: '老厂房', priority: 'low', status: 'scrapped', cost: 0, description: '2008年购入的注塑机已超使用年限，申请报废', handler: '刘主任', department: '生产管理部', reportDate: '2024-01-18', images: [] },
  { id: 'WX-2024-007', title: '消防喷淋系统检修', type: 'plumbing', location: '全厂区', priority: 'medium', status: 'processing', cost: 6500, description: '年度消防检查发现部分喷淋头堵塞，需全面检修', handler: '孙安全', department: '安全环保部', reportDate: '2024-01-20', images: [] },
  { id: 'WX-2024-008', title: '厂区路灯更换LED', type: 'electrical', location: '厂区道路', priority: 'low', status: 'pending', cost: 15400, description: '将老旧钠灯全部更换为节能LED路灯', handler: '待分配', department: '基建部', reportDate: '2024-01-22', images: [] },
  { id: 'WX-2024-009', title: '空压机漏气维修', type: 'mechanical', location: '压缩机房', priority: 'medium', status: 'completed', cost: 1800, description: '空压机气缸密封圈老化导致漏气，更换密封件', handler: '张建国', department: '设备维修部', reportDate: '2024-01-25', completeDate: '2024-01-26', images: [] },
  { id: 'WX-2024-010', title: '办公楼弱电系统升级', type: 'electrical', location: '办公楼全楼', priority: 'low', status: 'pending', cost: 42000, description: '对办公楼网络综合布线及监控系统进行升级改造', handler: '待分配', department: '信息技术部', reportDate: '2024-01-28', images: [] },
];

export interface User {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  lastLogin: string;
  avatar: string;
}

export const MOCK_USERS: User[] = [
  { id: 'U001', name: '管理员', role: 'admin', department: '信息技术部', email: 'admin@company.com', phone: '138-0000-0001', status: 'active', lastLogin: '2024-01-28 09:15', avatar: 'A' },
  { id: 'U002', name: '张建国', role: 'engineer', department: '设备维修部', email: 'zhang@company.com', phone: '138-0000-0002', status: 'active', lastLogin: '2024-01-28 08:30', avatar: '张' },
  { id: 'U003', name: '李明', role: 'engineer', department: '机电维修组', email: 'li@company.com', phone: '138-0000-0003', status: 'active', lastLogin: '2024-01-27 17:45', avatar: '李' },
  { id: 'U004', name: '王电工', role: 'technician', department: '电气维修班', email: 'wang@company.com', phone: '138-0000-0004', status: 'active', lastLogin: '2024-01-28 07:55', avatar: '王' },
  { id: 'U005', name: '陈工', role: 'technician', department: '土建维修班', email: 'chen@company.com', phone: '138-0000-0005', status: 'inactive', lastLogin: '2024-01-20 16:00', avatar: '陈' },
  { id: 'U006', name: '孙安全', role: 'supervisor', department: '安全环保部', email: 'sun@company.com', phone: '138-0000-0006', status: 'active', lastLogin: '2024-01-28 10:00', avatar: '孙' },
  { id: 'U007', name: '刘主任', role: 'manager', department: '生产管理部', email: 'liu@company.com', phone: '138-0000-0007', status: 'active', lastLogin: '2024-01-26 14:30', avatar: '刘' },
  { id: 'U008', name: '赵师傅', role: 'technician', department: '管道维修组', email: 'zhao@company.com', phone: '138-0000-0008', status: 'active', lastLogin: '2024-01-25 11:20', avatar: '赵' },
];

export const ROLES = [
  { key: 'admin', label: '系统管理员' },
  { key: 'manager', label: '部门经理' },
  { key: 'supervisor', label: '监督员' },
  { key: 'engineer', label: '工程师' },
  { key: 'technician', label: '技术员' },
];

export const PERMISSIONS = [
  { key: 'view_records', label: '查看维修记录' },
  { key: 'create_records', label: '创建维修记录' },
  { key: 'edit_records', label: '编辑维修记录' },
  { key: 'delete_records', label: '删除维修记录' },
  { key: 'export_records', label: '导出数据' },
  { key: 'manage_users', label: '用户管理' },
  { key: 'view_reports', label: '查看报表' },
  { key: 'approve_records', label: '审批记录' },
  { key: 'assign_tasks', label: '分配任务' },
  { key: 'system_config', label: '系统配置' },
];

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: ['view_records', 'create_records', 'edit_records', 'delete_records', 'export_records', 'manage_users', 'view_reports', 'approve_records', 'assign_tasks', 'system_config'],
  manager: ['view_records', 'create_records', 'edit_records', 'export_records', 'view_reports', 'approve_records', 'assign_tasks'],
  supervisor: ['view_records', 'create_records', 'edit_records', 'view_reports', 'approve_records'],
  engineer: ['view_records', 'create_records', 'edit_records', 'view_reports'],
  technician: ['view_records', 'create_records'],
};

export const MONTHLY_DATA = [
  { month: '8月', total: 23, completed: 18, pending: 3, processing: 2 },
  { month: '9月', total: 31, completed: 24, pending: 4, processing: 3 },
  { month: '10月', total: 28, completed: 21, pending: 5, processing: 2 },
  { month: '11月', total: 35, completed: 27, pending: 4, processing: 4 },
  { month: '12月', total: 42, completed: 33, pending: 5, processing: 4 },
  { month: '1月', total: 38, completed: 28, pending: 5, processing: 5 },
];

export const TYPE_DISTRIBUTION = [
  { name: '电气维修', value: 28, color: '#1677FF' },
  { name: '机械维修', value: 24, color: '#722ED1' },
  { name: '土建维修', value: 16, color: '#00B42A' },
  { name: '暖通维修', value: 14, color: '#FF7D00' },
  { name: '管道维修', value: 12, color: '#F53F3F' },
  { name: '其他', value: 6, color: '#86909C' },
];
