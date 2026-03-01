import { useState } from 'react';
import { Check, Eye, EyeOff, Bell, Search, ChevronDown, Upload, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { COLORS, SHADOW } from '../data/mockData';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <div className="flex items-center gap-3 mb-5">
      <div className="h-5 w-1 rounded-full" style={{ background: COLORS.primary }} />
      <h2 style={{ fontSize: 18, fontWeight: 600, color: COLORS.text }}>{title}</h2>
    </div>
    {children}
  </div>
);

const Token = ({ name, value, children }: { name: string; value: string; children?: React.ReactNode }) => (
  <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#fff', boxShadow: SHADOW }}>
    {children}
    <div>
      <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text }}>{name}</div>
      <div style={{ fontSize: 12, color: COLORS.hint, fontFamily: 'monospace' }}>{value}</div>
    </div>
  </div>
);

const ColorSwatch = ({ name, hex, textColor = '#fff' }: { name: string; hex: string; textColor?: string }) => (
  <div className="rounded-xl overflow-hidden" style={{ boxShadow: SHADOW }}>
    <div className="flex items-end p-4" style={{ background: hex, height: 80 }}>
      <span style={{ fontSize: 12, color: textColor, fontFamily: 'monospace', fontWeight: 500 }}>{hex}</span>
    </div>
    <div className="px-3 py-2" style={{ background: '#fff' }}>
      <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text }}>{name}</div>
    </div>
  </div>
);

const TypoSample = ({ size, label, weight = 400 }: { size: number; label: string; weight?: number }) => (
  <div className="flex items-baseline gap-4 py-3 border-b" style={{ borderColor: COLORS.border }}>
    <div className="w-28 shrink-0" style={{ fontSize: 12, color: COLORS.hint }}>{label}</div>
    <div style={{ fontSize: size, fontWeight: weight, color: COLORS.text, lineHeight: 1.5 }}>
      工程运维管理系统 Engineering Maintenance
    </div>
    <div className="ml-auto shrink-0" style={{ fontSize: 12, color: COLORS.hint, fontFamily: 'monospace' }}>{size}px / {weight}</div>
  </div>
);

export function DesignSystemPage() {
  const [switchOn, setSwitchOn] = useState(true);
  const [checked, setChecked] = useState(true);
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
      {/* Hero */}
      <div className="rounded-2xl mb-10 p-8 flex items-center justify-between overflow-hidden relative" style={{ background: `linear-gradient(135deg, ${COLORS.primary} 0%, #0958d9 100%)`, minHeight: 160 }}>
        <div className="relative z-10">
          <div style={{ fontSize: 28, fontWeight: 600, color: '#fff', marginBottom: 8 }}>工程运维管理系统 · UI 设计规范</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>Project Engineering Maintenance Management System — Design System v1.0</div>
          <div className="flex items-center gap-4 mt-4">
            {['移动端 375×812', 'PC 管理端 1920×1080', '组件库', '设计令牌'].map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.2)', fontSize: 12, color: '#fff' }}>{tag}</span>
            ))}
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-64 opacity-10">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 80% 50%, #fff 0%, transparent 70%)' }} />
        </div>
      </div>

      {/* Colors */}
      <Section title="色彩系统 Color System">
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
          <ColorSwatch name="品牌主色 Primary" hex="#1677FF" />
          <ColorSwatch name="成功色 Success" hex="#00B42A" />
          <ColorSwatch name="危险色 Danger" hex="#F53F3F" />
          <ColorSwatch name="报废色 Scrap" hex="#722ED1" />
          <ColorSwatch name="警告色 Warning" hex="#FF7D00" />
          <ColorSwatch name="正文色 Text" hex="#4E5969" />
          <ColorSwatch name="提示色 Hint" hex="#86909C" />
          <ColorSwatch name="边框色 Border" hex="#E5E6EB" textColor={COLORS.text} />
          <ColorSwatch name="背景色 BG" hex="#F5F7FA" textColor={COLORS.text} />
          <ColorSwatch name="侧边栏 Sidebar" hex="#001529" />
        </div>

        <div className="mt-6 grid grid-cols-4 gap-3">
          {[
            { name: 'Primary Light', hex: '#E8F3FF', text: COLORS.primary },
            { name: 'Success Light', hex: '#E8FFEA', text: COLORS.success },
            { name: 'Danger Light', hex: '#FFECE8', text: COLORS.danger },
            { name: 'Scrap Light', hex: '#F5E8FF', text: COLORS.scrap },
          ].map((c) => (
            <div key={c.hex} className="rounded-lg p-3 text-center" style={{ background: c.hex }}>
              <div style={{ fontSize: 12, color: c.text, fontWeight: 500 }}>{c.name}</div>
              <div style={{ fontSize: 11, color: c.text, fontFamily: 'monospace' }}>{c.hex}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section title="字体排版 Typography">
        <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
          <div className="mb-4 flex items-center gap-6">
            <div style={{ fontSize: 13, color: COLORS.hint }}>字体族: PingFang SC / Microsoft YaHei / 系统无衬线</div>
            <div style={{ fontSize: 13, color: COLORS.hint }}>|</div>
            <div style={{ fontSize: 13, color: COLORS.hint }}>移动端: 12 / 14 / 16 / 18 / 24px</div>
            <div style={{ fontSize: 13, color: COLORS.hint }}>|</div>
            <div style={{ fontSize: 13, color: COLORS.hint }}>PC端: 12 / 14 / 16 / 18 / 36px</div>
          </div>
          <TypoSample size={36} label="PC 大标题" weight={600} />
          <TypoSample size={24} label="移动端大标题" weight={600} />
          <TypoSample size={18} label="页面标题" weight={500} />
          <TypoSample size={16} label="卡片标题" weight={500} />
          <TypoSample size={14} label="正文内容" weight={400} />
          <TypoSample size={12} label="辅助文字" weight={400} />
        </div>
      </Section>

      {/* Tokens */}
      <Section title="设计令牌 Design Tokens">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Token name="按钮圆角" value="border-radius: 8px">
            <div className="shrink-0 flex items-center justify-center" style={{ width: 48, height: 32, background: COLORS.primary, borderRadius: 8 }}>
              <span style={{ fontSize: 11, color: '#fff' }}>8px</span>
            </div>
          </Token>
          <Token name="卡片/弹窗圆角" value="border-radius: 12px">
            <div className="shrink-0 flex items-center justify-center" style={{ width: 48, height: 48, background: COLORS.primaryLight, borderRadius: 12 }}>
              <span style={{ fontSize: 11, color: COLORS.primary }}>12px</span>
            </div>
          </Token>
          <Token name="卡片阴影" value="0 2px 12px 0 rgba(0,0,0,0.08)">
            <div className="shrink-0" style={{ width: 40, height: 40, background: '#fff', borderRadius: 8, boxShadow: SHADOW }} />
          </Token>
          <Token name="移动端导航高度" value="height: 46px">
            <div className="shrink-0 flex items-center justify-center" style={{ width: 48, height: 46, background: COLORS.sidebarBg, borderRadius: 6 }}>
              <span style={{ fontSize: 11, color: '#fff' }}>46px</span>
            </div>
          </Token>
          <Token name="PC侧边栏宽度" value="width: 220px">
            <div className="shrink-0 flex items-center justify-center" style={{ width: 48, height: 40, background: COLORS.sidebarBg, borderRadius: 6 }}>
              <span style={{ fontSize: 10, color: '#fff' }}>220px</span>
            </div>
          </Token>
          <Token name="PC 顶部栏高度" value="height: 60px">
            <div className="shrink-0 flex items-center justify-center" style={{ width: 48, height: 60, background: '#fff', borderRadius: 6, boxShadow: SHADOW }}>
              <span style={{ fontSize: 10, color: COLORS.hint }}>60px</span>
            </div>
          </Token>
          <Token name="移动端FAB按钮" value="width/height: 60px">
            <div className="shrink-0 flex items-center justify-center rounded-full" style={{ width: 40, height: 40, background: COLORS.primary }}>
              <span style={{ fontSize: 20, color: '#fff', lineHeight: 1 }}>+</span>
            </div>
          </Token>
          <Token name="移动端输入框宽度" value="width: 327px">
            <div className="shrink-0 flex items-center justify-center" style={{ width: 48, height: 40, background: COLORS.bg, borderRadius: 8, border: `1px solid ${COLORS.border}` }}>
              <span style={{ fontSize: 10, color: COLORS.hint }}>327</span>
            </div>
          </Token>
        </div>
      </Section>

      {/* Buttons */}
      <Section title="按钮组件 Buttons">
        <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
          <div className="flex flex-wrap gap-3 mb-6">
            <button className="px-5 py-2.5 text-white transition-opacity hover:opacity-90" style={{ background: COLORS.primary, borderRadius: 8, fontSize: 14, border: 'none', cursor: 'pointer' }}>
              主要按钮
            </button>
            <button className="px-5 py-2.5 transition-opacity hover:opacity-90" style={{ background: 'transparent', borderRadius: 8, fontSize: 14, border: `1px solid ${COLORS.primary}`, color: COLORS.primary, cursor: 'pointer' }}>
              次要按钮
            </button>
            <button className="px-5 py-2.5 text-white transition-opacity hover:opacity-90" style={{ background: COLORS.success, borderRadius: 8, fontSize: 14, border: 'none', cursor: 'pointer' }}>
              成功按钮
            </button>
            <button className="px-5 py-2.5 text-white transition-opacity hover:opacity-90" style={{ background: COLORS.danger, borderRadius: 8, fontSize: 14, border: 'none', cursor: 'pointer' }}>
              危险按钮
            </button>
            <button className="px-5 py-2.5 text-white transition-opacity hover:opacity-90" style={{ background: COLORS.scrap, borderRadius: 8, fontSize: 14, border: 'none', cursor: 'pointer' }}>
              报废按钮
            </button>
            <button className="px-5 py-2.5 transition-opacity hover:opacity-70" style={{ background: COLORS.bg, borderRadius: 8, fontSize: 14, border: `1px solid ${COLORS.border}`, color: COLORS.hint, cursor: 'pointer' }}>
              禁用状态
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {['large', 'default', 'small'].map((size) => {
              const sz = size === 'large' ? { px: 24, py: 12, fs: 16 } : size === 'default' ? { px: 20, py: 10, fs: 14 } : { px: 16, py: 6, fs: 12 };
              return (
                <button key={size} style={{ background: COLORS.primary, color: '#fff', borderRadius: 8, border: 'none', cursor: 'pointer', padding: `${sz.py}px ${sz.px}px`, fontSize: sz.fs }}>
                  {size === 'large' ? '大型按钮 Large' : size === 'default' ? '默认按钮 Default' : '小型按钮 Small'}
                </button>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Form Components */}
      <Section title="表单组件 Form Components">
        <div className="grid grid-cols-2 gap-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 16 }}>输入框</div>
            <div className="space-y-4">
              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 6 }}>正常状态</label>
                <input defaultValue="工程维修标题" className="w-full px-3 py-2.5 rounded-lg outline-none transition-all" style={{ fontSize: 14, border: `1px solid ${COLORS.border}`, color: COLORS.text }} />
              </div>
              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 6 }}>带图标搜索</label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
                  <input placeholder="搜索工单..." className="w-full pl-9 pr-3 py-2.5 rounded-lg outline-none" style={{ fontSize: 14, border: `1px solid ${COLORS.border}`, color: COLORS.text, background: COLORS.bg }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 6 }}>密码框</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} defaultValue="password123" className="w-full px-3 pr-10 py-2.5 rounded-lg outline-none" style={{ fontSize: 14, border: `1px solid ${COLORS.border}`, color: COLORS.text }} />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2" onClick={() => setShowPw(!showPw)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint }}>
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 6 }}>错误状态</label>
                <input defaultValue="错误内容" className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ fontSize: 14, border: `1px solid ${COLORS.danger}`, color: COLORS.text }} />
                <div className="flex items-center gap-1 mt-1">
                  <AlertCircle size={12} style={{ color: COLORS.danger }} />
                  <span style={{ fontSize: 12, color: COLORS.danger }}>请输入正确的内容</span>
                </div>
              </div>
            </div>
          </div>

          {/* Select / Switch / Checkbox */}
          <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 16 }}>选择器 / 开关 / 复选框</div>
            <div className="space-y-6">
              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 6 }}>下拉选择</label>
                <div className="relative">
                  <select className="w-full px-3 py-2.5 rounded-lg outline-none appearance-none" style={{ fontSize: 14, border: `1px solid ${COLORS.border}`, color: COLORS.text, background: '#fff' }}>
                    <option>待处理</option>
                    <option>进行中</option>
                    <option>已完成</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: COLORS.hint }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 10 }}>开关 Toggle Switch</label>
                <div className="flex items-center gap-6">
                  {[true, false].map((val) => (
                    <div key={String(val)} className="flex items-center gap-2">
                      <button
                        onClick={() => setSwitchOn(!switchOn)}
                        className="relative rounded-full transition-colors"
                        style={{ width: 40, height: 22, background: val ? COLORS.primary : '#C9CDD4', border: 'none', cursor: 'pointer' }}
                      >
                        <div className="absolute rounded-full transition-transform bg-white" style={{ width: 16, height: 16, top: 3, left: val ? 21 : 3 }} />
                      </button>
                      <span style={{ fontSize: 13, color: COLORS.text }}>{val ? '开启' : '关闭'}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 10 }}>复选框 Checkbox</label>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 cursor-pointer" onClick={() => setChecked(!checked)}>
                    <div className="flex items-center justify-center rounded" style={{ width: 18, height: 18, background: checked ? COLORS.primary : '#fff', border: `2px solid ${checked ? COLORS.primary : COLORS.border}` }}>
                      {checked && <Check size={12} color="#fff" strokeWidth={3} />}
                    </div>
                    <span style={{ fontSize: 13, color: COLORS.text }}>已选中</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded" style={{ width: 18, height: 18, background: '#fff', border: `2px solid ${COLORS.border}` }} />
                    <span style={{ fontSize: 13, color: COLORS.text }}>未选中</span>
                  </div>
                  <div className="flex items-center gap-2 opacity-50">
                    <div className="flex items-center justify-center rounded" style={{ width: 18, height: 18, background: COLORS.bg, border: `2px solid ${COLORS.border}` }} />
                    <span style={{ fontSize: 13, color: COLORS.hint }}>禁用</span>
                  </div>
                </div>
              </div>

              <div>
                <label style={{ fontSize: 13, color: COLORS.text, display: 'block', marginBottom: 10 }}>图片上传</label>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center justify-center rounded-lg cursor-pointer transition-all hover:opacity-80" style={{ width: 80, height: 80, border: `1.5px dashed ${COLORS.primary}`, background: COLORS.primaryLight }}>
                    <Upload size={20} style={{ color: COLORS.primary }} />
                    <span style={{ fontSize: 11, color: COLORS.primary, marginTop: 4 }}>上传图片</span>
                  </div>
                  {[1, 2].map((i) => (
                    <div key={i} className="rounded-lg" style={{ width: 80, height: 80, background: COLORS.bg, border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: 11, color: COLORS.hint }}>图片 {i}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Badges & Tags */}
      <Section title="标签/徽章 Badges & Tags">
        <div className="rounded-xl p-6" style={{ background: '#fff', boxShadow: SHADOW }}>
          <div className="mb-4" style={{ fontSize: 14, fontWeight: 500, color: COLORS.text }}>工单状态标签</div>
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { label: '待处理', color: '#FF7D00', bg: '#FFF7E8' },
              { label: '进行中', color: COLORS.primary, bg: COLORS.primaryLight },
              { label: '已完成', color: COLORS.success, bg: COLORS.successLight },
              { label: '已报废', color: COLORS.scrap, bg: COLORS.scrapLight },
            ].map((s) => (
              <span key={s.label} className="px-3 py-1 rounded-full" style={{ fontSize: 13, color: s.color, background: s.bg, fontWeight: 500 }}>
                {s.label}
              </span>
            ))}
          </div>
          <div className="mb-4" style={{ fontSize: 14, fontWeight: 500, color: COLORS.text }}>优先级标签</div>
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { label: '高优先级', color: COLORS.danger, bg: '#FFECE8' },
              { label: '中优先级', color: '#FF7D00', bg: '#FFF7E8' },
              { label: '低优先级', color: COLORS.success, bg: COLORS.successLight },
            ].map((s) => (
              <span key={s.label} className="px-3 py-1 rounded-full" style={{ fontSize: 13, color: s.color, background: s.bg, fontWeight: 500 }}>
                ● {s.label}
              </span>
            ))}
          </div>
          <div className="mb-4" style={{ fontSize: 14, fontWeight: 500, color: COLORS.text }}>提示消息</div>
          <div className="flex flex-col gap-3">
            {[
              { icon: <Info size={16} />, text: '这是一条信息提示', color: COLORS.primary, bg: COLORS.primaryLight },
              { icon: <CheckCircle2 size={16} />, text: '操作成功完成', color: COLORS.success, bg: COLORS.successLight },
              { icon: <AlertCircle size={16} />, text: '该操作存在风险，请确认', color: COLORS.danger, bg: '#FFECE8' },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-lg" style={{ background: a.bg, color: a.color }}>
                {a.icon}
                <span style={{ fontSize: 14 }}>{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Cards */}
      <Section title="卡片组件 Cards">
        <div className="grid grid-cols-3 gap-4">
          {/* Stat Card */}
          <div className="rounded-xl p-5" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="flex items-center justify-between mb-3">
              <div style={{ fontSize: 13, color: COLORS.hint }}>统计数据卡片</div>
              <div className="rounded-lg p-2" style={{ background: COLORS.primaryLight }}>
                <Bell size={16} style={{ color: COLORS.primary }} />
              </div>
            </div>
            <div style={{ fontSize: 32, fontWeight: 600, color: COLORS.text, lineHeight: 1 }}>128</div>
            <div style={{ fontSize: 13, color: COLORS.hint, marginTop: 8 }}>较上月 <span style={{ color: COLORS.success }}>↑ 12%</span></div>
          </div>

          {/* Repair Card (Mobile Style) */}
          <div className="rounded-xl p-4" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="flex items-start justify-between mb-2">
              <div style={{ fontSize: 15, fontWeight: 500, color: COLORS.text }}>中央空调系统维修</div>
              <span className="px-2 py-0.5 rounded-full shrink-0 ml-2" style={{ fontSize: 12, color: COLORS.primary, background: COLORS.primaryLight }}>进行中</span>
            </div>
            <div style={{ fontSize: 13, color: COLORS.hint, marginBottom: 8 }}>📍 A栋3楼会议室</div>
            <div className="flex items-center justify-between">
              <span style={{ fontSize: 12, color: COLORS.hint }}>负责人: 张伟</span>
              <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.text }}>¥2,500</span>
            </div>
          </div>

          {/* User Card */}
          <div className="rounded-xl p-5" style={{ background: '#fff', boxShadow: SHADOW }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center rounded-full" style={{ width: 44, height: 44, background: `linear-gradient(135deg, ${COLORS.primary}, #0958d9)` }}>
                <span style={{ fontSize: 18, color: '#fff', fontWeight: 600 }}>张</span>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500, color: COLORS.text }}>张伟</div>
                <div style={{ fontSize: 12, color: COLORS.hint }}>工程管理部</div>
              </div>
              <span className="ml-auto px-2 py-0.5 rounded-full" style={{ fontSize: 12, color: COLORS.success, background: COLORS.successLight }}>启用</span>
            </div>
            <div style={{ fontSize: 13, color: COLORS.hint }}>超级管理员 · 最近登录: 今日 09:30</div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <div className="text-center py-8 mt-4" style={{ borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 13, color: COLORS.hint }}>工程运维管理系统 · UI 设计规范 v1.0 · 2026</div>
        <div style={{ fontSize: 12, color: COLORS.border, marginTop: 4 }}>Primary #1677FF · Success #00B42A · Danger #F53F3F · Scrap #722ED1</div>
      </div>
    </div>
  );
}
