import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  Eye, EyeOff, Wrench, Lock, User, Shield, BarChart2,
  ClipboardList, Settings, ArrowRight
} from 'lucide-react';
import { COLORS } from '../design-tokens';

const FEATURES = [
  { icon: ClipboardList, title: '维修记录管理', desc: '全流程工单跟踪，实时掌握维修进度' },
  { icon: BarChart2, title: '数据统计分析', desc: '多维度报表，助力管理决策' },
  { icon: Shield, title: '权限分级管控', desc: '角色权限精细化，数据安全有保障' },
  { icon: Settings, title: '系统配置管理', desc: '灵活配置工作流，适配企业需求' },
];

export default function PCLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(true);

  const handleLogin = () => {
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/pc/dashboard');
    }, 1200);
  };

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        fontFamily: "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
        overflow: 'hidden',
      }}
    >
      {/* ── Left Panel ── */}
      <div
        style={{
          flex: 1,
          background: `linear-gradient(145deg, #0E5FD8 0%, ${COLORS.primary} 40%, #3B82F6 70%, #6366F1 100%)`,
          display: 'flex',
          flexDirection: 'column',
          padding: '48px 56px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decorations */}
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: 320, height: 320, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', bottom: '-100px', left: '-60px', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'absolute', top: '40%', right: '10%', width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', top: '20%', left: '20%', width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '64px', position: 'relative', zIndex: 1 }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '14px',
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <Wrench size={26} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>工程维修管理系统</div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '2px' }}>Project Maintenance Management System</div>
          </div>
        </motion.div>

        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ position: 'relative', zIndex: 1, flex: 1 }}
        >
          <h1
            style={{
              fontSize: '36px',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.3,
              margin: '0 0 16px',
            }}
          >
            专业的工程维修
            <br />
            全生命周期管理平台
          </h1>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, margin: '0 0 48px', maxWidth: '420px' }}>
            集工单管理、资源调度、数据分析于一体，助力企业提升维修效率，降低运维成本。
          </p>

          {/* Feature list */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '12px',
                  padding: '16px',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <f.icon size={18} color="rgba(255,255,255,0.9)" />
                  <span style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>{f.title}</span>
                </div>
                <p style={{ margin: 0, fontSize: '12px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{
            display: 'flex',
            gap: '40px',
            paddingTop: '32px',
            borderTop: '1px solid rgba(255,255,255,0.15)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {[
            { value: '10,000+', label: '维修工单' },
            { value: '500+', label: '企业用户' },
            { value: '99.9%', label: '系统可用率' },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: '#fff' }}>{s.value}</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Right Panel (Login Form) ── */}
      <div
        style={{
          width: '520px',
          background: COLORS.white,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px',
          boxShadow: '-8px 0 32px rgba(0,0,0,0.08)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          style={{ width: '400px' }}
        >
          {/* Form header */}
          <div style={{ marginBottom: '36px' }}>
            <h2 style={{ margin: '0 0 8px', fontSize: '28px', fontWeight: 700, color: COLORS.textPrimary }}>
              欢迎回来 👋
            </h2>
            <p style={{ margin: 0, fontSize: '15px', color: COLORS.hint }}>
              登录您的管理员账号以继续操作
            </p>
          </div>

          {/* Username */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: COLORS.text, marginBottom: '8px' }}>
              用户名
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                height: '48px',
                padding: '0 16px',
                background: '#F7F8FA',
                borderRadius: '8px',
                border: `1.5px solid ${error && !username ? COLORS.danger : COLORS.border}`,
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = COLORS.primary)}
              onBlur={(e) => (e.currentTarget.style.borderColor = COLORS.border)}
            >
              <User size={18} color={COLORS.hint} />
              <input
                placeholder="请输入用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '15px',
                  color: COLORS.textPrimary,
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: 500, color: COLORS.text }}>密码</label>
              <button style={{ fontSize: '14px', color: COLORS.primary, background: 'none', border: 'none', cursor: 'pointer' }}>
                忘记密码?
              </button>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                height: '48px',
                padding: '0 16px',
                background: '#F7F8FA',
                borderRadius: '8px',
                border: `1.5px solid ${error && !password ? COLORS.danger : COLORS.border}`,
                transition: 'border-color 0.2s',
              }}
            >
              <Lock size={18} color={COLORS.hint} />
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '15px',
                  color: COLORS.textPrimary,
                }}
              />
              <button onClick={() => setShowPwd(!showPwd)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                {showPwd ? <Eye size={18} color={COLORS.hint} /> : <EyeOff size={18} color={COLORS.hint} />}
              </button>
            </div>
          </div>

          {error && (
            <p style={{ fontSize: '13px', color: COLORS.danger, margin: '0 0 12px' }}>{error}</p>
          )}

          {/* Remember */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                style={{ accentColor: COLORS.primary, width: 16, height: 16 }}
              />
              <span style={{ fontSize: '14px', color: COLORS.text }}>保持登录状态</span>
            </label>
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: '100%',
              height: '52px',
              background: loading ? '#94BFFF' : `linear-gradient(90deg, ${COLORS.primary} 0%, #4096FF 100%)`,
              color: '#fff',
              borderRadius: '8px',
              border: 'none',
              fontSize: '16px',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              letterSpacing: '1px',
              boxShadow: '0 4px 16px rgba(22,119,255,0.35)',
              transition: 'all 0.3s',
            }}
          >
            {loading ? (
              <>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: '2px solid rgba(255,255,255,0.4)',
                    borderTopColor: '#fff',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}
                />
                登录中...
              </>
            ) : (
              <>进入管理后台 <ArrowRight size={18} /></>
            )}
          </motion.button>

          {/* Demo account */}
          <div
            style={{
              marginTop: '24px',
              padding: '16px',
              background: '#F7F8FA',
              borderRadius: '8px',
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <p style={{ margin: '0 0 8px', fontSize: '13px', color: COLORS.hint, fontWeight: 500 }}>
              🔑 演示账号
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                { role: '系统管理员', user: 'admin', pwd: '123456' },
                { role: '部门经理', user: 'manager', pwd: '123456' },
              ].map((d) => (
                <button
                  key={d.role}
                  onClick={() => { setUsername(d.user); setPassword(d.pwd); }}
                  style={{
                    padding: '8px 12px',
                    background: COLORS.white,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: '6px',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontSize: '12px', color: COLORS.primary, fontWeight: 600 }}>{d.role}</div>
                  <div style={{ fontSize: '11px', color: COLORS.hint }}>{d.user} / {d.pwd}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p style={{ textAlign: 'center', fontSize: '12px', color: COLORS.hint, marginTop: '24px' }}>
            © 2024 工程维修管理系统 v2.3.1 · 技术支持
          </p>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
