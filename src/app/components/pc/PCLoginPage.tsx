import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, User, Lock, Wrench, Shield, BarChart3, ClipboardList } from 'lucide-react';
import { COLORS } from '../../data/mockData';

export function PCLoginPage() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('Admin@2026');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/pc');
    }, 900);
  };

  const features = [
    { icon: ClipboardList, title: '工单全流程管理', desc: '从报修到完工，全程跟踪维修工单状态' },
    { icon: BarChart3, title: '数据统计分析', desc: '多维度数据可视化，辅助决策管理' },
    { icon: Shield, title: '权限精细控制', desc: '角色权限矩阵，保障数据安全访问' },
  ];

  return (
    <div
      className="flex h-screen w-screen overflow-hidden"
      style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif", minWidth: 1280 }}
    >
      {/* Left - Brand Panel */}
      <div
        className="flex flex-col justify-between p-16 relative overflow-hidden"
        style={{ width: '55%', background: `linear-gradient(145deg, #0050d0 0%, ${COLORS.primary} 40%, #36a3ff 100%)` }}
      >
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full" style={{ width: 600, height: 600, background: 'rgba(255,255,255,0.04)', top: -200, left: -200 }} />
          <div className="absolute rounded-full" style={{ width: 400, height: 400, background: 'rgba(255,255,255,0.06)', bottom: -100, right: -100 }} />
          <div className="absolute rounded-full" style={{ width: 200, height: 200, background: 'rgba(255,255,255,0.05)', top: '40%', right: '15%' }} />
          {/* Grid pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center rounded-2xl" style={{ width: 60, height: 60, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }}>
              <Wrench size={32} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: 1 }}>工程运维管理系统</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Engineering Maintenance Management</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10">
          <div style={{ fontSize: 36, fontWeight: 700, color: '#fff', lineHeight: 1.3, marginBottom: 16 }}>
            让工程维护<br />更高效、更智能
          </div>
          <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: 40 }}>
            专为项目工程运维场景设计的一站式管理平台，<br />提升团队协作效率，降低运维成本
          </div>

          <div className="flex flex-col gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="flex items-center justify-center rounded-xl shrink-0" style={{ width: 44, height: 44, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
                  <Icon size={22} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 3 }}>{title}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10">
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
            © 2026 工程运维管理系统 · 版本 v2.1.0 · 技术支持
          </div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="flex items-center justify-center flex-1" style={{ background: '#F8FAFF' }}>
        <div
          className="flex flex-col"
          style={{ width: 400, background: '#fff', borderRadius: 16, padding: 40, boxShadow: '0 8px 40px rgba(0,0,0,0.1)' }}
        >
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#1d2129', marginBottom: 8 }}>欢迎回来</div>
            <div style={{ fontSize: 14, color: COLORS.hint }}>请登录您的管理员账户以继续使用</div>
          </div>

          {error && (
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg mb-4" style={{ background: '#FFECE8', border: `1px solid ${COLORS.danger}` }}>
              <span style={{ fontSize: 13, color: COLORS.danger }}>{error}</span>
            </div>
          )}

          {/* Username */}
          <div className="mb-4">
            <label style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 8 }}>用户名 / 工号</label>
            <div className="relative">
              <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名或工号"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full pl-11 pr-4 rounded-lg outline-none transition-all"
                style={{
                  height: 46,
                  fontSize: 14,
                  border: `1px solid ${COLORS.border}`,
                  color: COLORS.text,
                  background: COLORS.bg,
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <label style={{ fontSize: 14, fontWeight: 500, color: COLORS.text }}>登录密码</label>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: COLORS.primary }}>
                忘记密码？
              </button>
            </div>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: COLORS.hint }} />
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入登录密码"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full pl-11 pr-12 rounded-lg outline-none"
                style={{
                  height: 46,
                  fontSize: 14,
                  border: `1px solid ${COLORS.border}`,
                  color: COLORS.text,
                  background: COLORS.bg,
                }}
              />
              <button
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.hint }}
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => setRemember(!remember)}>
            <div
              className="flex items-center justify-center rounded"
              style={{ width: 18, height: 18, background: remember ? COLORS.primary : '#fff', border: `2px solid ${remember ? COLORS.primary : COLORS.border}` }}
            >
              {remember && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <span style={{ fontSize: 14, color: COLORS.text, userSelect: 'none' }}>记住我，7天内免登录</span>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center transition-opacity"
            style={{
              height: 46,
              background: loading ? `rgba(22,119,255,0.65)` : COLORS.primary,
              borderRadius: 8,
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: 16,
              fontWeight: 500,
              color: '#fff',
              boxShadow: '0 4px 16px rgba(22,119,255,0.3)',
              marginBottom: 16,
            }}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="animate-spin rounded-full border-2 border-white/30 border-t-white" style={{ width: 18, height: 18 }} />
                正在登录...
              </span>
            ) : '立即登录'}
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px" style={{ background: COLORS.border }} />
            <span style={{ fontSize: 13, color: COLORS.hint }}>其他登录方式</span>
            <div className="flex-1 h-px" style={{ background: COLORS.border }} />
          </div>

          <div className="flex gap-3">
            {['企业微信 SSO', '钉钉 SSO'].map((name) => (
              <button key={name} className="flex-1 py-2.5 rounded-lg transition-all hover:opacity-80" style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.text }}>
                {name}
              </button>
            ))}
          </div>

          <div className="text-center mt-8 pt-6" style={{ borderTop: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 12, color: COLORS.hint }}>© 2026 工程运维管理系统 v2.1.0</div>
          </div>
        </div>
      </div>
    </div>
  );
}
