import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X, ChevronDown, Camera, ImagePlus, Trash2, AlertTriangle,
  MapPin, Type, Tag, DollarSign, FileText, User, Check
} from 'lucide-react';
import { COLORS } from '../design-tokens';

interface Props {
  open: boolean;
  onClose: () => void;
  editData?: Record<string, unknown>;
}

const TYPES = ['电气维修', '机械维修', '土建维修', '暖通维修', '管道维修', '其他'];
const PRIORITIES = [
  { value: 'high', label: '紧急', color: '#F53F3F' },
  { value: 'medium', label: '一般', color: '#FF7D00' },
  { value: 'low', label: '低优先', color: '#86909C' },
];

interface FieldProps {
  label: string;
  icon: React.ElementType;
  required?: boolean;
  children: React.ReactNode;
}
function Field({ label, icon: Icon, required, children }: FieldProps) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <div className="flex items-center gap-1 mb-2">
        <Icon size={14} color={COLORS.hint} />
        <label style={{ fontSize: '14px', color: COLORS.text, fontWeight: 500 }}>
          {label}
          {required && <span style={{ color: COLORS.danger, marginLeft: '3px' }}>*</span>}
        </label>
      </div>
      {children}
    </div>
  );
}

export default function MobileAddRecord({ open, onClose }: Props) {
  const [form, setForm] = useState({
    title: '',
    type: '',
    location: '',
    priority: 'medium',
    cost: '',
    description: '',
    handler: '',
    urgent: false,
    needApproval: true,
    notifyHandler: true,
  });
  const [images, setImages] = useState<string[]>([]);
  const [showTypeSheet, setShowTypeSheet] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 1000);
    }, 1500);
  };

  const addMockImage = () => {
    if (images.length < 6) {
      setImages([...images, `img-${images.length + 1}`]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 200,
            }}
          />

          {/* Bottom Sheet (90% height, slide-in) */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            style={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              height: '90vh',
              background: COLORS.white,
              borderRadius: '20px 20px 0 0',
              zIndex: 201,
              display: 'flex',
              flexDirection: 'column',
              fontFamily: "'Noto Sans SC', 'PingFang SC', sans-serif",
            }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div style={{ width: 36, height: 4, background: '#E5E6EB', borderRadius: '2px' }} />
            </div>

            {/* Header */}
            <div
              className="flex items-center justify-between px-4 pb-3"
              style={{ borderBottom: `1px solid ${COLORS.borderLight}` }}
            >
              <button
                onClick={onClose}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: COLORS.text, fontSize: '15px' }}
              >
                取消
              </button>
              <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 600, color: COLORS.textPrimary }}>
                新建维修工单
              </h3>
              <button
                onClick={handleSave}
                style={{
                  background: COLORS.primary,
                  border: 'none',
                  cursor: 'pointer',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: 600,
                  padding: '6px 14px',
                  borderRadius: '8px',
                }}
              >
                {saving ? '提交中...' : saved ? '✓ 已提交' : '提交'}
              </button>
            </div>

            {/* Form Scroll Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>

              {/* Urgent Banner */}
              <div
                className="flex items-center justify-between p-3 mb-4"
                style={{
                  background: form.urgent ? '#FFF3E8' : '#F7F8FA',
                  borderRadius: '10px',
                  border: `1px solid ${form.urgent ? '#FF7D00' : COLORS.border}`,
                  transition: 'all 0.3s',
                }}
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle size={18} color={form.urgent ? '#FF7D00' : COLORS.hint} />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: form.urgent ? '#FF7D00' : COLORS.text }}>
                      标记为紧急工单
                    </div>
                    <div style={{ fontSize: '12px', color: COLORS.hint }}>开启后将立即通知相关负责人</div>
                  </div>
                </div>
                {/* Custom Switch */}
                <div
                  onClick={() => setForm({ ...form, urgent: !form.urgent })}
                  style={{
                    width: 44,
                    height: 24,
                    borderRadius: '12px',
                    background: form.urgent ? '#FF7D00' : '#C9CDD4',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'background 0.3s',
                    flexShrink: 0,
                  }}
                >
                  <motion.div
                    animate={{ x: form.urgent ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    style={{
                      position: 'absolute',
                      top: 2,
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: '#fff',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                    }}
                  />
                </div>
              </div>

              {/* Title */}
              <Field label="维修标题" icon={Type} required>
                <input
                  placeholder="请输入维修工单标题"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  style={{
                    width: '100%',
                    height: '44px',
                    background: '#F7F8FA',
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: '8px',
                    padding: '0 12px',
                    fontSize: '15px',
                    color: COLORS.textPrimary,
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </Field>

              {/* Type + Priority Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <Tag size={14} color={COLORS.hint} />
                    <label style={{ fontSize: '14px', color: COLORS.text, fontWeight: 500 }}>
                      维修类型 <span style={{ color: COLORS.danger }}>*</span>
                    </label>
                  </div>
                  <button
                    onClick={() => setShowTypeSheet(true)}
                    style={{
                      width: '100%',
                      height: '44px',
                      background: '#F7F8FA',
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: '8px',
                      padding: '0 12px',
                      fontSize: '14px',
                      color: form.type ? COLORS.textPrimary : COLORS.hint,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                    }}
                  >
                    <span>{form.type || '选择类型'}</span>
                    <ChevronDown size={16} color={COLORS.hint} />
                  </button>
                </div>

                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <AlertTriangle size={14} color={COLORS.hint} />
                    <label style={{ fontSize: '14px', color: COLORS.text, fontWeight: 500 }}>优先级</label>
                  </div>
                  <div className="flex gap-1">
                    {PRIORITIES.map((p) => (
                      <button
                        key={p.value}
                        onClick={() => setForm({ ...form, priority: p.value })}
                        style={{
                          flex: 1,
                          height: '44px',
                          borderRadius: '8px',
                          border: `1.5px solid ${form.priority === p.value ? p.color : COLORS.border}`,
                          background: form.priority === p.value ? p.color + '15' : '#F7F8FA',
                          color: form.priority === p.value ? p.color : COLORS.hint,
                          fontSize: '12px',
                          fontWeight: form.priority === p.value ? 600 : 400,
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Location */}
              <Field label="故障位置" icon={MapPin} required>
                <input
                  placeholder="请输入具体位置（如：3号厂房B区）"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  style={{
                    width: '100%',
                    height: '44px',
                    background: '#F7F8FA',
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: '8px',
                    padding: '0 12px',
                    fontSize: '15px',
                    color: COLORS.textPrimary,
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </Field>

              {/* Description */}
              <Field label="故障描述" icon={FileText}>
                <textarea
                  placeholder="请详细描述故障现象及维修需求..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  style={{
                    width: '100%',
                    background: '#F7F8FA',
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: '8px',
                    padding: '10px 12px',
                    fontSize: '14px',
                    color: COLORS.textPrimary,
                    outline: 'none',
                    resize: 'none',
                    boxSizing: 'border-box',
                    lineHeight: 1.6,
                  }}
                />
              </Field>

              {/* Handler + Cost Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                <Field label="负责人" icon={User}>
                  <input
                    placeholder="指派负责人"
                    value={form.handler}
                    onChange={(e) => setForm({ ...form, handler: e.target.value })}
                    style={{
                      width: '100%',
                      height: '44px',
                      background: '#F7F8FA',
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: '8px',
                      padding: '0 12px',
                      fontSize: '14px',
                      color: COLORS.textPrimary,
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </Field>
                <Field label="预估费用(元)" icon={DollarSign}>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={form.cost}
                    onChange={(e) => setForm({ ...form, cost: e.target.value })}
                    style={{
                      width: '100%',
                      height: '44px',
                      background: '#F7F8FA',
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: '8px',
                      padding: '0 12px',
                      fontSize: '15px',
                      color: COLORS.textPrimary,
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </Field>
              </div>

              {/* Image Upload */}
              <div style={{ marginBottom: '16px' }}>
                <div className="flex items-center gap-1 mb-2">
                  <Camera size={14} color={COLORS.hint} />
                  <label style={{ fontSize: '14px', color: COLORS.text, fontWeight: 500 }}>
                    现场照片
                    <span style={{ fontSize: '12px', color: COLORS.hint, fontWeight: 400, marginLeft: '6px' }}>
                      最多6张
                    </span>
                  </label>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                  {images.map((img, i) => (
                    <div
                      key={img}
                      style={{
                        aspectRatio: '1',
                        background: `hsl(${i * 40}, 60%, 88%)`,
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        cursor: 'pointer',
                      }}
                    >
                      <Camera size={20} color="rgba(255,255,255,0.8)" />
                      <button
                        onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                        style={{
                          position: 'absolute',
                          top: -6,
                          right: -6,
                          width: 18,
                          height: 18,
                          borderRadius: '50%',
                          background: COLORS.danger,
                          border: 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <X size={10} color="#fff" />
                      </button>
                    </div>
                  ))}
                  {images.length < 6 && (
                    <button
                      onClick={addMockImage}
                      style={{
                        aspectRatio: '1',
                        background: '#F7F8FA',
                        border: `2px dashed ${COLORS.border}`,
                        borderRadius: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                        color: COLORS.hint,
                      }}
                    >
                      <ImagePlus size={20} color={COLORS.hint} />
                      <span style={{ fontSize: '10px' }}>添加</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Switches */}
              <div
                style={{
                  background: '#F7F8FA',
                  borderRadius: '12px',
                  padding: '4px 0',
                  marginBottom: '16px',
                }}
              >
                {[
                  { key: 'needApproval', label: '需要审批', desc: '工单提交后需上级审批' },
                  { key: 'notifyHandler', label: '通知负责人', desc: '创建后发送消息通知' },
                ].map((item, idx) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between px-4 py-3"
                    style={{
                      borderBottom: idx === 0 ? `1px solid ${COLORS.border}` : 'none',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: COLORS.textPrimary }}>{item.label}</div>
                      <div style={{ fontSize: '12px', color: COLORS.hint }}>{item.desc}</div>
                    </div>
                    <div
                      onClick={() => setForm({ ...form, [item.key]: !(form as Record<string, unknown>)[item.key] })}
                      style={{
                        width: 44,
                        height: 24,
                        borderRadius: '12px',
                        background: (form as Record<string, unknown>)[item.key] ? COLORS.primary : '#C9CDD4',
                        cursor: 'pointer',
                        position: 'relative',
                        transition: 'background 0.3s',
                        flexShrink: 0,
                      }}
                    >
                      <motion.div
                        animate={{ x: (form as Record<string, unknown>)[item.key] ? 22 : 2 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        style={{
                          position: 'absolute',
                          top: 2,
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          background: '#fff',
                          boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ height: '20px' }} />
            </div>

            {/* Bottom Buttons */}
            <div
              className="flex gap-3 px-4 py-4"
              style={{ borderTop: `1px solid ${COLORS.borderLight}`, background: COLORS.white }}
            >
              <button
                onClick={onClose}
                style={{
                  flex: 1,
                  height: '48px',
                  borderRadius: '8px',
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.white,
                  color: COLORS.text,
                  fontSize: '16px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                取消
              </button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleSave}
                disabled={saving}
                style={{
                  flex: 2,
                  height: '48px',
                  borderRadius: '8px',
                  border: 'none',
                  background: saving || saved ? (saved ? COLORS.success : '#94BFFF') : COLORS.primary,
                  color: '#fff',
                  fontSize: '16px',
                  fontWeight: 600,
                  cursor: saving ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'background 0.3s',
                }}
              >
                {saved ? (
                  <><Check size={18} /> 提交成功</>
                ) : saving ? (
                  <>
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        border: '2px solid rgba(255,255,255,0.4)',
                        borderTopColor: '#fff',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite',
                      }}
                    />
                    提交中...
                  </>
                ) : (
                  '提交工单'
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Type Picker Bottom Sheet */}
          <AnimatePresence>
            {showTypeSheet && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowTypeSheet(false)}
                  style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 300 }}
                />
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 350 }}
                  style={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: COLORS.white,
                    borderRadius: '16px 16px 0 0',
                    zIndex: 301,
                    padding: '16px',
                  }}
                >
                  <div className="flex justify-center mb-4">
                    <div style={{ width: 36, height: 4, background: '#E5E6EB', borderRadius: '2px' }} />
                  </div>
                  <h4 style={{ margin: '0 0 16px', fontSize: '16px', fontWeight: 600, color: COLORS.textPrimary, textAlign: 'center' }}>
                    选择维修类型
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {TYPES.map((t) => (
                      <button
                        key={t}
                        onClick={() => { setForm({ ...form, type: t }); setShowTypeSheet(false); }}
                        style={{
                          height: '48px',
                          borderRadius: '8px',
                          border: `1.5px solid ${form.type === t ? COLORS.primary : COLORS.border}`,
                          background: form.type === t ? COLORS.primaryLight : COLORS.white,
                          color: form.type === t ? COLORS.primary : COLORS.text,
                          fontSize: '15px',
                          fontWeight: form.type === t ? 600 : 400,
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div style={{ height: '20px' }} />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
