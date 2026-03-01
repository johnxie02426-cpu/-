import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Eye, EyeOff, Wrench, Lock, User, ChevronRight } from 'lucide-react';
import { COLORS } from '../design-tokens';

export default function MobileLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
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
      navigate('/mobile/records');
    }, 1200);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(160deg, #EBF3FF 0%, #F7F8FA 50%, #FFFFFF 100%)',
        fontFamily: "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
      }}
    >
      {/* Top decorative area */}
      <div className="relative overflow-hidden pt-16 pb-10 px-6 flex flex-col items-center">
        {/* Background circles */}
        <div
          className="absolute top-[-60px] right-[-60px] w-48 h-48 rounded-full opacity-10"
          style={{ background: COLORS.primary }}
        />
        <div
          className="absolute top-[20px] left-[-30px] w-32 h-32 rounded-full opacity-8"
          style={{ background: COLORS.primary }}
        />

        {/* Logo */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5 shadow-lg"
          style={{ background: `linear-gradient(135deg, ${COLORS.primary} 0%, #4096FF 100%)` }}
        >
          <Wrench size={38} color="#fff" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: '24px', color: COLORS.textPrimary, fontWeight: 600, margin: 0, letterSpacing: '0.5px' }}
        >
          工程维修管理系统
        </motion.h1>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ fontSize: '13px', color: COLORS.hint, marginTop: '6px' }}
        >
          Project Engineering Maintenance System
        </motion.p>
      </div>

      {/* Login Form Card */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="flex-1 flex flex-col items-center px-6"
      >
        <div
          className="w-full p-6"
          style={{
            background: COLORS.white,
            borderRadius: '16px',
            boxShadow: '0 4px 24px 0 rgba(0,0,0,0.10)',
            maxWidth: '375px',
          }}
        >
          <h2 style={{ fontSize: '18px', color: COLORS.textPrimary, fontWeight: 600, marginBottom: '24px' }}>
            账号登录
          </h2>

          {/* Username Field */}
          <div className="mb-4">
            <label style={{ fontSize: '14px', color: COLORS.text, display: 'block', marginBottom: '8px', fontWeight: 500 }}>
              用户名
            </label>
            <div
              className="flex items-center gap-3 px-4"
              style={{
                width: '327px',
                maxWidth: '100%',
                height: '48px',
                background: '#F7F8FA',
                borderRadius: '8px',
                border: `1.5px solid ${error && !username ? COLORS.danger : COLORS.border}`,
                transition: 'border-color 0.2s',
              }}
            >
              <User size={18} color={COLORS.hint} />
              <input
                type="text"
                placeholder="请输入用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '16px',
                  color: COLORS.textPrimary,
                }}
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <label style={{ fontSize: '14px', color: COLORS.text, display: 'block', marginBottom: '8px', fontWeight: 500 }}>
              密码
            </label>
            <div
              className="flex items-center gap-3 px-4"
              style={{
                width: '327px',
                maxWidth: '100%',
                height: '48px',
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
                  fontSize: '16px',
                  color: COLORS.textPrimary,
                }}
              />
              <button onClick={() => setShowPwd(!showPwd)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                {showPwd ? <Eye size={18} color={COLORS.hint} /> : <EyeOff size={18} color={COLORS.hint} />}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: '13px', color: COLORS.danger, marginBottom: '12px' }}
            >
              {error}
            </motion.p>
          )}

          {/* Remember / Forgot */}
          <div className="flex items-center justify-between mb-6" style={{ marginTop: '4px' }}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" style={{ accentColor: COLORS.primary }} defaultChecked />
              <span style={{ fontSize: '14px', color: COLORS.text }}>记住我</span>
            </label>
            <button style={{ fontSize: '14px', color: COLORS.primary, background: 'none', border: 'none', cursor: 'pointer' }}>
              忘记密码?
            </button>
          </div>

          {/* Login Button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: '327px',
              maxWidth: '100%',
              height: '48px',
              background: loading ? '#94BFFF' : `linear-gradient(90deg, ${COLORS.primary} 0%, #4096FF 100%)`,
              color: COLORS.white,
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
              transition: 'background 0.3s',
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
              '立即登录'
            )}
          </motion.button>

          {/* Quick demo hint */}
          <p style={{ fontSize: '12px', color: COLORS.hint, textAlign: 'center', marginTop: '16px' }}>
            演示账号：admin / 123456
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 mb-6 flex flex-col items-center gap-2">
          <div className="flex items-center gap-4">
            <button style={{ fontSize: '12px', color: COLORS.hint, background: 'none', border: 'none', cursor: 'pointer' }}>
              使用说明
            </button>
            <span style={{ color: COLORS.border }}>|</span>
            <button style={{ fontSize: '12px', color: COLORS.hint, background: 'none', border: 'none', cursor: 'pointer' }}>
              联系支持
            </button>
          </div>
          <p style={{ fontSize: '11px', color: '#C9CDD4' }}>© 2024 工程管理系统 v2.3.1</p>
        </div>
      </motion.div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
