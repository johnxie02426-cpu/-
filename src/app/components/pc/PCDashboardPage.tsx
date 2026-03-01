import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip as PieTooltip,
  BarChart, Bar
} from 'recharts';
import { ClipboardList, Clock, CheckCircle2, Trash2, TrendingUp, TrendingDown, ArrowRight, Users, DollarSign, Zap } from 'lucide-react';
import { COLORS, SHADOW, monthlyChartData, pieChartData, repairRecords, statusConfig, priorityConfig } from '../../data/mockData';

const StatCard = ({
  icon: Icon,
  title,
  value,
  unit,
  change,
  trend,
  color,
  bgColor,
}: {
  icon: React.ComponentType<{ size: number; color: string }>;
  title: string;
  value: number;
  unit?: string;
  change: string;
  trend: 'up' | 'down';
  color: string;
  bgColor: string;
}) => (
  <div className="rounded-xl p-6 flex flex-col" style={{ background: '#fff', boxShadow: SHADOW }}>
    <div className="flex items-center justify-between mb-4">
      <div style={{ fontSize: 14, color: COLORS.hint }}>{title}</div>
      <div className="flex items-center justify-center rounded-xl" style={{ width: 44, height: 44, background: bgColor }}>
        <Icon size={22} color={color} />
      </div>
    </div>
    <div className="flex items-end gap-2 mb-3">
      <div style={{ fontSize: 36, fontWeight: 700, color: '#1d2129', lineHeight: 1 }}>{value.toLocaleString()}</div>
      {unit && <div style={{ fontSize: 14, color: COLORS.hint, paddingBottom: 2 }}>{unit}</div>}
    </div>
    <div className="flex items-center gap-1.5">
      {trend === 'up' ? (
        <TrendingUp size={14} style={{ color: COLORS.success }} />
      ) : (
        <TrendingDown size={14} style={{ color: COLORS.danger }} />
      )}
      <span style={{ fontSize: 13, color: trend === 'up' ? COLORS.success : COLORS.danger }}>{change}</span>
      <span style={{ fontSize: 13, color: COLORS.hint }}>较上月</span>
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl px-4 py-3" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, marginBottom: 8 }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2 mb-1">
            <div className="rounded-full" style={{ width: 8, height: 8, background: p.color }} />
            <span style={{ fontSize: 12, color: COLORS.hint }}>{p.name}:</span>
            <span style={{ fontSize: 12, fontWeight: 500, color: COLORS.text }}>{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0];
    return (
      <div className="rounded-xl px-3 py-2" style={{ background: '#fff', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', border: `1px solid ${COLORS.border}` }}>
        <div className="flex items-center gap-2">
          <div className="rounded-full" style={{ width: 8, height: 8, background: d.payload.color }} />
          <span style={{ fontSize: 13, color: COLORS.text }}>{d.name}: <strong>{d.value}</strong> 件</span>
        </div>
      </div>
    );
  }
  return null;
};

export function PCDashboardPage() {
  const [activeLineKeys, setActiveLineKeys] = useState({ submitted: true, completed: true, scrapped: true });

  const stats = [
    { icon: ClipboardList, title: '总工单数', value: 128, change: '+12.5%', trend: 'up' as const, color: COLORS.primary, bgColor: COLORS.primaryLight },
    { icon: Clock, title: '进行中', value: 23, change: '+5.2%', trend: 'up' as const, color: '#FF7D00', bgColor: '#FFF7E8' },
    { icon: CheckCircle2, title: '已完成', value: 89, change: '+18.3%', trend: 'up' as const, color: COLORS.success, bgColor: COLORS.successLight },
    { icon: Trash2, title: '已报废', value: 16, change: '-3.1%', trend: 'down' as const, color: COLORS.scrap, bgColor: COLORS.scrapLight },
  ];

  // Equipment type breakdown data
  const equipmentData = [
    { name: '暖通设备', count: 3, color: COLORS.primary },
    { name: '电气设备', count: 2, color: '#722ED1' },
    { name: '电梯设备', count: 1, color: COLORS.success },
    { name: '消防系统', count: 1, color: '#FF7D00' },
    { name: '给排水', count: 1, color: '#F53F3F' },
    { name: '安防设备', count: 1, color: '#86909C' },
    { name: '建筑结构', count: 1, color: '#00B42A' },
  ];

  // Assignee workload
  const assigneeData = repairRecords.reduce<Record<string, number>>((acc, r) => {
    acc[r.assignee] = (acc[r.assignee] || 0) + 1;
    return acc;
  }, {});
  const assigneeChartData = Object.entries(assigneeData)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const recentRecords = repairRecords.slice(0, 6);
  const totalCost = repairRecords.reduce((sum, r) => sum + r.cost, 0);

  return (
    <div className="p-6" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
      {/* Page Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1d2129' }}>工作台</h1>
          <p style={{ fontSize: 13, color: COLORS.hint, marginTop: 4 }}>今日 2026-02-28 · 欢迎回来，张伟</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="px-3 py-2 rounded-lg outline-none"
            style={{ fontSize: 13, border: `1px solid ${COLORS.border}`, background: '#fff', color: COLORS.text }}
          >
            <option>本月</option>
            <option>本季度</option>
            <option>本年</option>
          </select>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        {stats.map((s) => <StatCard key={s.title} {...s} />)}
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-5 mb-6" style={{ gridTemplateColumns: '1fr 380px' }}>
        {/* Line Chart */}
        <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>月度工单趋势</div>
              <div style={{ fontSize: 13, color: COLORS.hint }}>近 12 个月工单数据统计</div>
            </div>
            <div className="flex items-center gap-4">
              {[
                { key: 'submitted', label: '提交', color: COLORS.primary },
                { key: 'completed', label: '完成', color: COLORS.success },
                { key: 'scrapped', label: '报废', color: COLORS.scrap },
              ].map(({ key, label, color }) => (
                <button
                  key={key}
                  onClick={() => setActiveLineKeys((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all"
                  style={{
                    border: `1px solid ${activeLineKeys[key as keyof typeof activeLineKeys] ? color : COLORS.border}`,
                    background: activeLineKeys[key as keyof typeof activeLineKeys] ? `${color}15` : '#fff',
                    cursor: 'pointer',
                    fontSize: 13,
                    color: activeLineKeys[key as keyof typeof activeLineKeys] ? color : COLORS.hint,
                  }}
                >
                  <div className="rounded-full" style={{ width: 8, height: 8, background: activeLineKeys[key as keyof typeof activeLineKeys] ? color : COLORS.border }} />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyChartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: COLORS.hint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: COLORS.hint }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              {activeLineKeys.submitted && (
                <Line type="monotone" dataKey="submitted" name="提交" stroke={COLORS.primary} strokeWidth={2.5} dot={{ fill: COLORS.primary, strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
              )}
              {activeLineKeys.completed && (
                <Line type="monotone" dataKey="completed" name="完成" stroke={COLORS.success} strokeWidth={2.5} dot={{ fill: COLORS.success, strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
              )}
              {activeLineKeys.scrapped && (
                <Line type="monotone" dataKey="scrapped" name="报废" stroke={COLORS.scrap} strokeWidth={2.5} dot={{ fill: COLORS.scrap, strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
          <div className="mb-4">
            <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>工单状态分布</div>
            <div style={{ fontSize: 13, color: COLORS.hint }}>当前工单状态占比</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <PieTooltip content={<CustomPieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {pieChartData.map((item) => {
              const total = pieChartData.reduce((a, b) => a + b.value, 0);
              const pct = Math.round((item.value / total) * 100);
              return (
                <div key={item.name} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: COLORS.bg }}>
                  <div className="rounded-full shrink-0" style={{ width: 10, height: 10, background: item.color }} />
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 12, color: COLORS.hint }}>{item.name}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#1d2129' }}>{item.value} <span style={{ fontSize: 11, color: COLORS.hint, fontWeight: 400 }}>({pct}%)</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Charts Row 2 - Bar chart + Quick Stats */}
      <div className="grid gap-5 mb-6" style={{ gridTemplateColumns: '1fr 340px' }}>
        {/* Equipment Type Bar Chart */}
        <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
          <div className="mb-5">
            <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>设备类型工单分布</div>
            <div style={{ fontSize: 13, color: COLORS.hint }}>各类设备工单数量统计</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={equipmentData} margin={{ top: 0, right: 10, left: -25, bottom: 0 }} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: COLORS.hint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: COLORS.hint }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: `1px solid ${COLORS.border}`, boxShadow: '0 4px 20px rgba(0,0,0,0.12)', fontSize: 13 }}
                formatter={(value) => [`${value} 件`, '工单数量']}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {equipmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick stats cards */}
        <div className="flex flex-col gap-4">
          <div className="rounded-xl p-5 flex items-center gap-4" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="flex items-center justify-center rounded-xl shrink-0" style={{ width: 48, height: 48, background: COLORS.primaryLight }}>
              <DollarSign size={22} style={{ color: COLORS.primary }} />
            </div>
            <div>
              <div style={{ fontSize: 13, color: COLORS.hint }}>本月总维修费用</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#1d2129', lineHeight: 1.2, marginTop: 4 }}>
                ¥{totalCost.toLocaleString()}
              </div>
              <div style={{ fontSize: 12, color: COLORS.success, marginTop: 4 }}>↑ 较上月 +8.2%</div>
            </div>
          </div>
          <div className="rounded-xl p-5 flex items-center gap-4" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="flex items-center justify-center rounded-xl shrink-0" style={{ width: 48, height: 48, background: '#E8FFEA' }}>
              <Zap size={22} style={{ color: COLORS.success }} />
            </div>
            <div>
              <div style={{ fontSize: 13, color: COLORS.hint }}>平均处理时长</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#1d2129', lineHeight: 1.2, marginTop: 4 }}>
                2.4 <span style={{ fontSize: 15, fontWeight: 400, color: COLORS.hint }}>天</span>
              </div>
              <div style={{ fontSize: 12, color: COLORS.danger, marginTop: 4 }}>↑ 较上月 +0.3 天</div>
            </div>
          </div>
          <div className="rounded-xl p-5 flex items-center gap-4" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="flex items-center justify-center rounded-xl shrink-0" style={{ width: 48, height: 48, background: '#FFF7E8' }}>
              <Users size={22} style={{ color: '#FF7D00' }} />
            </div>
            <div>
              <div style={{ fontSize: 13, color: COLORS.hint }}>在职维修技术员</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#1d2129', lineHeight: 1.2, marginTop: 4 }}>
                3 <span style={{ fontSize: 15, fontWeight: 400, color: COLORS.hint }}>人</span>
              </div>
              <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 4 }}>平均承接 2.3 工单/人</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Records */}
      <div className="rounded-xl" style={{ background: '#fff', boxShadow: SHADOW }}>
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>最近工单</div>
          <a href="/pc/repairs" style={{ fontSize: 13, color: COLORS.primary, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
            查看全部 <ArrowRight size={14} />
          </a>
        </div>
        <div className="overflow-x-auto">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: COLORS.bg }}>
                {['工单编号', '工单标题', '位置', '负责人', '优先级', '状态', '费用', '日期'].map((h) => (
                  <th key={h} className="text-left px-5 py-3" style={{ fontSize: 13, fontWeight: 500, color: COLORS.hint, whiteSpace: 'nowrap' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentRecords.map((r) => (
                <tr
                  key={r.id}
                  className="transition-colors hover:bg-blue-50/50 cursor-pointer"
                  style={{ borderTop: `1px solid ${COLORS.border}` }}
                >
                  <td className="px-5 py-3.5">
                    <span style={{ fontSize: 13, color: COLORS.hint, fontFamily: 'monospace' }}>{r.id}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span style={{ fontSize: 14, color: '#1d2129', fontWeight: 500 }}>{r.title}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span style={{ fontSize: 13, color: COLORS.hint }}>{r.location}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex items-center justify-center rounded-full"
                        style={{ width: 26, height: 26, background: `linear-gradient(135deg, ${COLORS.primary}, #0958d9)` }}
                      >
                        <span style={{ fontSize: 11, color: '#fff', fontWeight: 600 }}>{r.assignee[0]}</span>
                      </div>
                      <span style={{ fontSize: 13, color: COLORS.text }}>{r.assignee}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ color: priorityConfig[r.priority].color, background: priorityConfig[r.priority].bg }}
                    >
                      {priorityConfig[r.priority].label}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{ color: statusConfig[r.status].color, background: statusConfig[r.status].bg }}
                    >
                      {statusConfig[r.status].label}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#1d2129' }}>¥{r.cost.toLocaleString()}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span style={{ fontSize: 13, color: COLORS.hint }}>{r.date}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}