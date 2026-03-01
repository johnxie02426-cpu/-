import { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { COLORS } from '../data/mockData';
import { MobileLoginScreen } from './mobile/MobileLoginScreen';
import { MobileRepairListScreen } from './mobile/MobileRepairListScreen';

const screens = [
  { id: 'login', label: 'Page 1: 登录页', desc: '用户名/密码登录，327px 输入框，24px 标题，主色按钮' },
  { id: 'repairs', label: 'Page 2: 维修记录', desc: '46px 导航栏，60px 浮动新增按钮，16px 内边距卡片' },
  { id: 'form', label: 'Page 3: 新增工单', desc: '底部上滑弹出，90% 高度，含费用/图片上传/开关组件' },
];

function PhoneFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-center">
        <span className="px-4 py-1.5 rounded-full text-sm font-medium" style={{ background: COLORS.primaryLight, color: COLORS.primary }}>
          {label}
        </span>
      </div>
      <div
        className="relative"
        style={{
          width: 391,
          height: 844,
          background: '#1a1a2e',
          borderRadius: 48,
          padding: '12px 8px',
          boxShadow: '0 30px 80px rgba(0,0,0,0.4), inset 0 0 0 2px #333, 0 0 0 1px #000',
        }}
      >
        {/* Side buttons */}
        <div className="absolute rounded-full" style={{ left: -3, top: 120, width: 3, height: 36, background: '#333' }} />
        <div className="absolute rounded-full" style={{ left: -3, top: 166, width: 3, height: 64, background: '#333' }} />
        <div className="absolute rounded-full" style={{ left: -3, top: 240, width: 3, height: 64, background: '#333' }} />
        <div className="absolute rounded-full" style={{ right: -3, top: 180, width: 3, height: 80, background: '#333' }} />

        {/* Screen */}
        <div style={{ width: 375, height: 820, borderRadius: 40, overflow: 'hidden', position: 'relative', background: '#fff' }}>
          {/* Dynamic Island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-50 rounded-full" style={{ width: 120, height: 34, background: '#000' }} />
          {children}
        </div>
      </div>
    </div>
  );
}

function RepairListWithForm() {
  const [showForm, setShowForm] = useState(true);
  const { MobileRepairListScreen: RepairList } = require('./mobile/MobileRepairListScreen');

  return (
    <div style={{ width: 375, height: 820 }}>
      <MobileRepairListScreen />
    </div>
  );
}

export function MobilePage() {
  const [activeScreen, setActiveScreen] = useState('login');
  const [loginDone, setLoginDone] = useState(false);

  return (
    <div className="py-10 px-6" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex items-center justify-center rounded-xl" style={{ width: 44, height: 44, background: COLORS.primary }}>
          <Smartphone size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1d2129', marginBottom: 2 }}>移动端设计稿</h1>
          <p style={{ fontSize: 14, color: COLORS.hint }}>375×812px · PingFang SC · 3 个页面</p>
        </div>
      </div>

      {/* Screen Selector */}
      <div className="flex gap-3 mb-10">
        {screens.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveScreen(s.id)}
            className="flex-1 text-left p-4 rounded-xl transition-all"
            style={{
              background: activeScreen === s.id ? COLORS.primary : '#fff',
              boxShadow: activeScreen === s.id ? '0 4px 16px rgba(22,119,255,0.35)' : '0 2px 8px rgba(0,0,0,0.06)',
              border: 'none',
              cursor: 'pointer',
              borderRadius: 12,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 500, color: activeScreen === s.id ? '#fff' : '#1d2129', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: activeScreen === s.id ? 'rgba(255,255,255,0.75)' : COLORS.hint }}>{s.desc}</div>
          </button>
        ))}
      </div>

      {/* All 3 Phones Side by Side */}
      <div className="flex gap-12 justify-center flex-wrap">
        {/* Login Phone */}
        <PhoneFrame label="Page 1 · 登录">
          <div style={{ width: 375, height: 820, paddingTop: 44, overflow: 'hidden' }}>
            <MobileLoginScreen onLogin={() => {}} />
          </div>
        </PhoneFrame>

        {/* Repair List Phone */}
        <PhoneFrame label="Page 2 · 维修记录">
          <div style={{ width: 375, height: 820, paddingTop: 0, overflow: 'hidden' }}>
            <MobileRepairListScreen />
          </div>
        </PhoneFrame>

        {/* Form Popup Phone - shows the list with form open */}
        <PhoneFrame label="Page 3 · 新增工单弹窗">
          <div style={{ width: 375, height: 820, overflow: 'hidden', position: 'relative' }}>
            <MobileRepairListWithFormOpen />
          </div>
        </PhoneFrame>
      </div>

      {/* Spec Notes */}
      <div className="mt-12 grid grid-cols-3 gap-4">
        {[
          {
            title: '登录页规格',
            items: ['输入框宽度: 327px', '输入框高度: 48px', '标题字号: 24px', '主按钮: #1677FF', '圆角: 8px', '按钮高度: 48px'],
          },
          {
            title: '记录列表规格',
            items: ['导航栏高度: 46px', '卡片内边距: 16px', '卡片圆角: 12px', 'FAB 尺寸: 60×60px', '底部栏高度: 68px', 'Tab 高度: 46px'],
          },
          {
            title: '表单弹窗规格',
            items: ['弹出高度: 90%', '圆角: 12px 12px 0 0', '遮罩透明度: 50%', '动画: 底部上滑弹出', '包含: 开关/图片上传', '按钮高度: 48px'],
          },
        ].map((spec) => (
          <div key={spec.title} className="rounded-xl p-5" style={{ background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>{spec.title}</div>
            {spec.items.map((item) => (
              <div key={item} className="flex items-center gap-2 py-1.5" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                <div className="rounded-full shrink-0" style={{ width: 6, height: 6, background: COLORS.primary }} />
                <span style={{ fontSize: 13, color: COLORS.text }}>{item}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Separate component that starts with form open
function MobileRepairListWithFormOpen() {
  return (
    <div style={{ width: 375, height: 820, position: 'relative', overflow: 'hidden' }}>
      {/* Background list (dimmed) */}
      <div style={{ position: 'absolute', inset: 0, filter: 'brightness(0.5)' }}>
        <MobileRepairListScreen />
      </div>

      {/* Form overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 flex flex-col"
        style={{ height: '90%', background: '#fff', borderRadius: '12px 12px 0 0', zIndex: 50, fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="rounded-full" style={{ width: 36, height: 4, background: '#C9CDD4' }} />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 shrink-0" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint, padding: 4 }}>
            <span style={{ fontSize: 14, color: COLORS.hint }}>取消</span>
          </button>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>新增工单</span>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 500, color: COLORS.primary }}>
            提交
          </button>
        </div>

        {/* Form fields preview */}
        <div className="overflow-y-auto px-4 pt-4 pb-4">
          <FormFieldPreview label="工单标题" placeholder="请输入工单标题" required />
          <FormFieldPreview label="工程位置" placeholder="请输入具体位置" required />
          <FormFieldPreview label="设备类型" isSelect required />
          <div className="mb-4">
            <label style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 8 }}>
              <span style={{ color: COLORS.danger }}>*</span> 优先级
            </label>
            <div className="flex gap-2">
              {[
                { label: '高优先级', color: COLORS.danger, bg: '#FFECE8', active: false },
                { label: '中优先级', color: '#FF7D00', bg: '#FFF7E8', active: true },
                { label: '低优先级', color: COLORS.success, bg: COLORS.successLight, active: false },
              ].map((p) => (
                <div
                  key={p.label}
                  className="flex-1 py-2 rounded-lg text-center"
                  style={{ fontSize: 13, border: p.active ? `1.5px solid ${p.color}` : `1px solid ${COLORS.border}`, background: p.active ? p.bg : '#fff', color: p.active ? p.color : COLORS.hint }}
                >
                  {p.label}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <FormFieldPreview label="负责人" placeholder="请输入" compact />
            <FormFieldPreview label="维修费用 (¥)" placeholder="0.00" compact />
          </div>
          <div className="mb-4">
            <label style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 8 }}>现场图片</label>
            <div className="flex gap-2">
              {['拍照', '上传'].map((label) => (
                <div key={label} className="flex flex-col items-center justify-center rounded-lg" style={{ width: 70, height: 70, border: `1.5px dashed ${COLORS.primary}`, background: COLORS.primaryLight }}>
                  <span style={{ fontSize: 11, color: COLORS.primary }}>{label}</span>
                </div>
              ))}
              <div className="rounded-lg" style={{ width: 70, height: 70, background: '#dde3ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 10, color: COLORS.hint }}>图片1</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden mb-4" style={{ border: `1px solid ${COLORS.border}` }}>
            <SwitchPreview label="是否紧急" value={true} />
            <SwitchPreview label="已完成维修" value={false} />
          </div>
          <button
            className="w-full flex items-center justify-center"
            style={{ height: 48, background: COLORS.primary, borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 500, color: '#fff' }}
          >
            提交工单
          </button>
        </div>
      </div>
    </div>
  );
}

function FormFieldPreview({ label, placeholder, required, isSelect, compact }: { label: string; placeholder?: string; required?: boolean; isSelect?: boolean; compact?: boolean }) {
  return (
    <div className={compact ? '' : 'mb-4'}>
      <label style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 6 }}>
        {required && <span style={{ color: COLORS.danger }}>*</span>} {label}
      </label>
      <div className="relative">
        {isSelect ? (
          <>
            <div className="w-full px-3 flex items-center rounded-lg" style={{ height: 44, fontSize: 14, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.hint }}>
              请选择设备类型
            </div>
            <span className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint, fontSize: 12 }}>▾</span>
          </>
        ) : (
          <div className="w-full px-3 flex items-center rounded-lg" style={{ height: 44, fontSize: 14, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.hint }}>
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
}

function SwitchPreview({ label, value }: { label: string; value: boolean }) {
  return (
    <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
      <span style={{ fontSize: 14, color: COLORS.text }}>{label}</span>
      <div className="relative rounded-full" style={{ width: 44, height: 24, background: value ? COLORS.primary : '#C9CDD4' }}>
        <div className="absolute rounded-full bg-white shadow-sm" style={{ width: 18, height: 18, top: 3, left: value ? 23 : 3 }} />
      </div>
    </div>
  );
}
