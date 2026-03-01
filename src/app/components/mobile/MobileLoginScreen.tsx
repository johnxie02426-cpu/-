import { useState } from 'react';
import { Eye, EyeOff, Lock, User, Wrench } from 'lucide-react';
import { COLORS } from '../../data/mockData';

export function MobileLoginScreen({ onLogin }: { onLogin?: () => void }) {
  const [showPw, setShowPw] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin?.();
    }, 800);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: '#fff', fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
      {/* Status Bar */}
      <div className="flex items-center justify-between px-5 pt-3 pb-1 shrink-0" style={{ height: 44 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#000' }}>9:41</span>
        <div className="flex items-center gap-1.5">
          <div style={{ width: 16, height: 11, position: 'relative' }}>
            {[3, 5, 7, 9].map((h, i) => (
              <div key={i} className="absolute bottom-0 rounded-sm" style={{ width: 3, height: h, background: i < 3 ? '#000' : 'rgba(0,0,0,0.3)', left: i * 4 }} />
            ))}
          </div>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 2.4C5.6 2.4 3.5 3.4 2 5L0.5 3.5C2.5 1.3 5.1 0 8 0C10.9 0 13.5 1.3 15.5 3.5L14 5C12.5 3.4 10.4 2.4 8 2.4Z" fill="black" />
            <path d="M8 5.5C6.5 5.5 5.2 6.1 4.2 7.1L2.7 5.6C4.1 4.2 6 3.4 8 3.4C10 3.4 11.9 4.2 13.3 5.6L11.8 7.1C10.8 6.1 9.5 5.5 8 5.5Z" fill="black" />
            <circle cx="8" cy="10" r="2" fill="black" />
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12">
            <rect x="0" y="1" width="22" height="10" rx="3.5" stroke="black" strokeOpacity="0.35" strokeWidth="1" fill="none" />
            <rect x="1.5" y="2.5" width="17" height="7" rx="2" fill="black" />
            <path d="M23 4.5V7.5C23.8 7.2 24.5 6.5 24.5 6C24.5 5.5 23.8 4.8 23 4.5Z" fill="black" fillOpacity="0.4" />
          </svg>
        </div>
      </div>

      {/* Hero Area */}
      <div className="flex flex-col items-center pt-10 pb-8 shrink-0">
        <div className="flex items-center justify-center rounded-2xl mb-4" style={{ width: 72, height: 72, background: `linear-gradient(135deg, ${COLORS.primary} 0%, #0958d9 100%)`, boxShadow: `0 8px 24px rgba(22,119,255,0.35)` }}>
          <Wrench size={36} color="#fff" />
        </div>
        <div style={{ fontSize: 24, fontWeight: 600, color: '#1d2129', marginBottom: 4 }}>工程运维管理系统</div>
        <div style={{ fontSize: 14, color: COLORS.hint }}>Engineering Maintenance System</div>
      </div>

      {/* Form */}
      <div className="flex flex-col items-center px-6 flex-1">
        <div style={{ width: 327 }}>
          {/* Username */}
          <div className="mb-4">
            <label style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 8 }}>用户名</label>
            <div className="relative">
              <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名"
                className="w-full pl-10 pr-4 rounded-lg outline-none transition-all"
                style={{
                  height: 48,
                  fontSize: 16,
                  border: `1px solid ${COLORS.border}`,
                  color: COLORS.text,
                  background: COLORS.bg,
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-2">
            <label style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 8 }}>密码</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                className="w-full pl-10 pr-12 rounded-lg outline-none"
                style={{
                  height: 48,
                  fontSize: 16,
                  border: `1px solid ${COLORS.border}`,
                  color: COLORS.text,
                  background: COLORS.bg,
                }}
              />
              <button
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint, padding: 4 }}
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end mb-6">
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: COLORS.primary }}>
              忘记密码？
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center transition-opacity"
            style={{
              height: 48,
              background: loading ? 'rgba(22,119,255,0.6)' : COLORS.primary,
              borderRadius: 8,
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: 16,
              fontWeight: 500,
              color: '#fff',
              boxShadow: '0 4px 16px rgba(22,119,255,0.4)',
            }}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full border-2 border-white/30 border-t-white" style={{ width: 18, height: 18 }} />
                登录中...
              </div>
            ) : '登 录'}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mt-6 mb-4">
            <div className="flex-1 h-px" style={{ background: COLORS.border }} />
            <span style={{ fontSize: 12, color: COLORS.hint }}>其他登录方式</span>
            <div className="flex-1 h-px" style={{ background: COLORS.border }} />
          </div>

          {/* Third Party */}
          <div className="flex gap-3 justify-center">
            {['企业微信', '钉钉'].map((name) => (
              <button key={name} className="flex-1 py-2.5 rounded-lg transition-all hover:opacity-80" style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.text }}>
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 shrink-0">
        <div style={{ fontSize: 12, color: COLORS.hint }}>© 2026 工程运维管理系统</div>
      </div>
    </div>
  );
}
