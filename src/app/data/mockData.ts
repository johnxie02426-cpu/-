export interface RepairRecord {
  id: string;
  title: string;
  location: string;
  equipmentType: string;
  status: 'pending' | 'in_progress' | 'completed' | 'scrapped';
  priority: 'high' | 'medium' | 'low';
  cost: number;
  date: string;
  assignee: string;
  reporter: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  role: 'super_admin' | 'manager' | 'engineer' | 'viewer';
  roleName: string;
  department: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

export const COLORS = {
  primary: '#1677FF',
  primaryLight: '#E8F3FF',
  success: '#00B42A',
  successLight: '#E8FFEA',
  danger: '#F53F3F',
  dangerLight: '#FFECE8',
  scrap: '#722ED1',
  scrapLight: '#F5E8FF',
  warning: '#FF7D00',
  warningLight: '#FFF7E8',
  text: '#4E5969',
  hint: '#86909C',
  border: '#E5E6EB',
  bg: '#F5F7FA',
  bgWhite: '#FFFFFF',
  sidebarBg: '#001529',
  sidebarActive: '#1677FF',
};

export const SHADOW = '0 2px 12px 0 rgba(0,0,0,0.08)';

export const statusConfig = {
  pending: { label: '待处理', color: '#FF7D00', bg: '#FFF7E8' },
  in_progress: { label: '进行中', color: '#1677FF', bg: '#E8F3FF' },
  completed: { label: '已完成', color: '#00B42A', bg: '#E8FFEA' },
  scrapped: { label: '已报废', color: '#722ED1', bg: '#F5E8FF' },
};

export const priorityConfig = {
  high: { label: '高', color: '#F53F3F', bg: '#FFECE8' },
  medium: { label: '中', color: '#FF7D00', bg: '#FFF7E8' },
  low: { label: '低', color: '#00B42A', bg: '#E8FFEA' },
};

export const repairRecords: RepairRecord[] = [
  {
    id: 'REP-2026001',
    title: '中央空调系统故障维修',
    location: 'A栋3楼会议室',
    equipmentType: '暖通设备',
    status: 'in_progress',
    priority: 'high',
    cost: 2500,
    date: '2026-02-20',
    assignee: '张伟',
    reporter: '王芳',
    description: '空调不制冷，已停机两天，影响正常使用，需紧急处理',
  },
  {
    id: 'REP-2026002',
    title: '电梯定期保养维护',
    location: 'B栋电梯间',
    equipmentType: '电梯设备',
    status: 'completed',
    priority: 'medium',
    cost: 5000,
    date: '2026-02-18',
    assignee: '李明',
    reporter: '陈国庆',
    description: '按季度保养计划执行，检查曳引机、钢丝绳、安全回路',
  },
  {
    id: 'REP-2026003',
    title: '消防设施年检整改',
    location: '全楼各楼层',
    equipmentType: '消防系统',
    status: 'pending',
    priority: 'high',
    cost: 12000,
    date: '2026-02-15',
    assignee: '王建国',
    reporter: '张伟',
    description: '年度消防系统全面检查，包括喷淋、报警、疏散指示灯',
  },
  {
    id: 'REP-2026004',
    title: '配电室老旧设备更换',
    location: 'C栋地下一层',
    equipmentType: '电气设备',
    status: 'scrapped',
    priority: 'low',
    cost: 8500,
    date: '2026-02-10',
    assignee: '刘磊',
    reporter: '赵敏',
    description: '老旧配电柜已超过使用年限，完成报废更换手续',
  },
  {
    id: 'REP-2026005',
    title: '暖通管道堵塞疏通',
    location: 'D栋2楼办公区',
    equipmentType: '暖通设备',
    status: 'in_progress',
    priority: 'medium',
    cost: 1200,
    date: '2026-02-08',
    assignee: '张伟',
    reporter: '钱晓',
    description: '管道堵塞导致暖气效果不佳，部分房间无暖气供应',
  },
  {
    id: 'REP-2026006',
    title: '办公室照明系统改造',
    location: 'E栋5楼',
    equipmentType: '电气设备',
    status: 'completed',
    priority: 'low',
    cost: 3200,
    date: '2026-02-05',
    assignee: '李明',
    reporter: '孙亮',
    description: '将传统荧光灯更换为LED节能灯，降低能耗',
  },
  {
    id: 'REP-2026007',
    title: '给排水管道漏水维修',
    location: 'A栋1楼卫生间',
    equipmentType: '给排水设备',
    status: 'completed',
    priority: 'high',
    cost: 980,
    date: '2026-01-28',
    assignee: '王建国',
    reporter: '李明',
    description: '洗手间给水管道接头漏水，已紧急维修并测压验收',
  },
  {
    id: 'REP-2026008',
    title: '停车场道闸系统故障',
    location: '地下停车场入口',
    equipmentType: '安防设备',
    status: 'pending',
    priority: 'medium',
    cost: 4500,
    date: '2026-01-25',
    assignee: '刘磊',
    reporter: '赵敏',
    description: '道闸无法正常升降，导致车辆无法进出，需更换控制板',
  },
  {
    id: 'REP-2026009',
    title: '网络机房精密空调维修',
    location: 'B栋4楼机房',
    equipmentType: '暖通设备',
    status: 'completed',
    priority: 'high',
    cost: 6800,
    date: '2026-01-20',
    assignee: '张伟',
    reporter: '技术部',
    description: '机房精密空调故障，已紧急维修，避免服务器宕机风险',
  },
  {
    id: 'REP-2026010',
    title: '楼顶防水层修缮',
    location: 'A栋屋顶',
    equipmentType: '建筑结构',
    status: 'in_progress',
    priority: 'medium',
    cost: 35000,
    date: '2026-01-15',
    assignee: '王建国',
    reporter: '物业部',
    description: '屋顶防水层老化，雨季漏水严重，需整体翻修防水层',
  },
];

export const users: User[] = [
  {
    id: 'U001',
    name: '张伟',
    role: 'super_admin',
    roleName: '超级管理员',
    department: '工程管理部',
    phone: '138****8888',
    email: 'zhang.wei@company.com',
    status: 'active',
    lastLogin: '2026-02-28 09:30',
  },
  {
    id: 'U002',
    name: '李明',
    role: 'manager',
    roleName: '工程主管',
    department: '维修工程部',
    phone: '139****9999',
    email: 'li.ming@company.com',
    status: 'active',
    lastLogin: '2026-02-27 14:20',
  },
  {
    id: 'U003',
    name: '王建国',
    role: 'engineer',
    roleName: '维修技术员',
    department: '维修工程部',
    phone: '137****7777',
    email: 'wang.jg@company.com',
    status: 'active',
    lastLogin: '2026-02-26 11:15',
  },
  {
    id: 'U004',
    name: '刘磊',
    role: 'engineer',
    roleName: '维修技术员',
    department: '电气工程部',
    phone: '136****6666',
    email: 'liu.lei@company.com',
    status: 'active',
    lastLogin: '2026-02-25 16:45',
  },
  {
    id: 'U005',
    name: '赵敏',
    role: 'viewer',
    roleName: '只读用户',
    department: '行政部',
    phone: '135****5555',
    email: 'zhao.min@company.com',
    status: 'inactive',
    lastLogin: '2026-02-20 09:00',
  },
  {
    id: 'U006',
    name: '孙亮',
    role: 'viewer',
    roleName: '只读用户',
    department: '财务部',
    phone: '134****4444',
    email: 'sun.liang@company.com',
    status: 'active',
    lastLogin: '2026-02-22 13:30',
  },
  {
    id: 'U007',
    name: '钱晓',
    role: 'engineer',
    roleName: '维修技术员',
    department: '维修工程部',
    phone: '133****3333',
    email: 'qian.xiao@company.com',
    status: 'active',
    lastLogin: '2026-02-28 08:00',
  },
];

export const monthlyChartData = [
  { month: '3月', submitted: 15, completed: 12, scrapped: 2 },
  { month: '4月', submitted: 18, completed: 16, scrapped: 1 },
  { month: '5月', submitted: 12, completed: 10, scrapped: 3 },
  { month: '6月', submitted: 22, completed: 19, scrapped: 2 },
  { month: '7月', submitted: 28, completed: 24, scrapped: 4 },
  { month: '8月', submitted: 20, completed: 18, scrapped: 1 },
  { month: '9月', submitted: 16, completed: 14, scrapped: 2 },
  { month: '10月', submitted: 24, completed: 21, scrapped: 3 },
  { month: '11月', submitted: 19, completed: 17, scrapped: 2 },
  { month: '12月', submitted: 14, completed: 12, scrapped: 1 },
  { month: '1月', submitted: 21, completed: 18, scrapped: 2 },
  { month: '2月', submitted: 17, completed: 10, scrapped: 1 },
];

export const pieChartData = [
  { name: '已完成', value: 89, color: '#00B42A' },
  { name: '进行中', value: 23, color: '#1677FF' },
  { name: '待处理', value: 12, color: '#FF7D00' },
  { name: '已报废', value: 4, color: '#722ED1' },
];

export const permissionMatrix = {
  roles: ['超级管理员', '工程主管', '维修技术员', '只读用户'],
  groups: [
    {
      category: '工单管理',
      items: [
        { name: '查看工单', values: [true, true, true, true] },
        { name: '创建工单', values: [true, true, true, false] },
        { name: '编辑工单', values: [true, true, true, false] },
        { name: '删除工单', values: [true, true, false, false] },
        { name: '审批工单', values: [true, true, false, false] },
        { name: '导出数据', values: [true, true, false, false] },
      ],
    },
    {
      category: '用户管理',
      items: [
        { name: '查看用户', values: [true, true, false, false] },
        { name: '创建用户', values: [true, false, false, false] },
        { name: '编辑用户', values: [true, false, false, false] },
        { name: '删除用户', values: [true, false, false, false] },
        { name: '分配角色', values: [true, false, false, false] },
      ],
    },
    {
      category: '系统设置',
      items: [
        { name: '查看设置', values: [true, true, false, false] },
        { name: '修改设置', values: [true, false, false, false] },
        { name: '数据备份', values: [true, false, false, false] },
      ],
    },
  ],
};
