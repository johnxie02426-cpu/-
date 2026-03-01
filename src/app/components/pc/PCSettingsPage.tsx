import { useState } from 'react';
import {
  Settings, Globe, Bell, Shield, Database, Palette,
  Info, Save, RefreshCw, Upload, Download, Trash2,
  Check, ChevronRight, ToggleLeft, ToggleRight,
  Lock, Mail, Clock, Server, HardDrive, AlertTriangle,
  Moon, Sun, Monitor, Smartphone
} from 'lucide-react';
import { COLORS, SHADOW } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

// ─── Types ─────────────────────────────────────────────────────────────────
type SettingTab = 'general' | 'notification' | 'security' | 'data' | 'appearance' | 'about';

// ─── Reusable Components ────────────────────────────────────────────────────
function SectionCard({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-6 mb-5" style={{ background: '#fff', boxShadow: SHADOW }}>
      {(title || desc) && (
        <div className="mb-5 pb-4" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#1d2129' }}>{title}</div>
          {desc && <div style={{ fontSize: 13, color: COLORS.hint, marginTop: 4 }}>{desc}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

function SettingRow({
  label, desc, children, noBorder,
}: { label: string; desc?: string; children: React.ReactNode; noBorder?: boolean }) {
  return (
    <div
      className="flex items-center justify-between py-4"
      style={{ borderBottom: noBorder ? 'none' : `1px solid ${COLORS.border}` }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 500, color: '#1d2129' }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: COLORS.hint, marginTop: 2 }}>{desc}</div>}
      </div>
      <div className="ml-8 shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 40, height: 22, borderRadius: 11,
        background: on ? COLORS.primary : COLORS.border,
        border: 'none', cursor: 'pointer', position: 'relative',
        transition: 'background 0.25s',
      }}
    >
      <div style={{
        position: 'absolute', top: 3, left: on ? 21 : 3,
        width: 16, height: 16, borderRadius: '50%', background: '#fff',
        transition: 'left 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }} />
    </button>
  );
}

function InputField({
  value, onChange, placeholder, type = 'text', disabled,
}: { value: string; onChange?: (v: string) => void; placeholder?: string; type?: string; disabled?: boolean }) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      className="rounded-lg outline-none"
      style={{
        height: 36, minWidth: 220, fontSize: 13,
        border: `1px solid ${COLORS.border}`, background: disabled ? COLORS.bg : '#fff',
        color: COLORS.text, padding: '0 12px', boxSizing: 'border-box',
      }}
    />
  );
}

function SelectField({
  value, onChange, options,
}: { value: string; onChange: (v: string) => void; options: { label: string; value: string }[] }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          height: 36, minWidth: 160, fontSize: 13,
          border: `1px solid ${COLORS.border}`, borderRadius: 8,
          background: '#fff', color: COLORS.text, padding: '0 28px 0 12px',
          outline: 'none', cursor: 'pointer', appearance: 'none',
        }}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronRight size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none rotate-90" style={{ color: COLORS.hint }} />
    </div>
  );
}

// ─── Tab Sections ────────────────────────────────────────────────────────────

function GeneralSettings() {
  const [sysName, setSysName] = useState('工程运维管理系统');
  const [sysShortName, setSysShortName] = useState('工程运维');
  const [lang, setLang] = useState('zh_CN');
  const [tz, setTz] = useState('Asia/Shanghai');
  const [dateFormat, setDateFormat] = useState('YYYY-MM-DD');
  const [currency, setCurrency] = useState('CNY');
  const [savedAnim, setSavedAnim] = useState(false);

  const handleSave = () => {
    setSavedAnim(true);
    setTimeout(() => setSavedAnim(false), 2000);
  };

  return (
    <>
      <SectionCard title="基本信息" desc="设置系统名称、Logo 等基本显示信息">
        <SettingRow label="系统名称" desc="显示在浏览器标题和系统顶部">
          <InputField value={sysName} onChange={setSysName} />
        </SettingRow>
        <SettingRow label="系统简称" desc="用于移动端和空间受限区域显示">
          <InputField value={sysShortName} onChange={setSysShortName} />
        </SettingRow>
        <SettingRow label="系统 Logo" desc="建议上传 PNG/SVG，推荐尺寸 200×60px" noBorder>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-lg" style={{ width: 100, height: 36, background: COLORS.bg, border: `1px solid ${COLORS.border}` }}>
              <span style={{ fontSize: 12, color: COLORS.hint }}>当前 Logo</span>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:opacity-80"
              style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.text }}>
              <Upload size={13} /> 上传图片
            </button>
          </div>
        </SettingRow>
      </SectionCard>

      <SectionCard title="地区与本地化" desc="配置系统的语言、时区和格式">
        <SettingRow label="系统语言" desc="影响界面文字显示语言">
          <SelectField value={lang} onChange={setLang} options={[
            { label: '简体中文', value: 'zh_CN' },
            { label: '繁体中文', value: 'zh_TW' },
            { label: 'English', value: 'en_US' },
          ]} />
        </SettingRow>
        <SettingRow label="时区设置" desc="影响时间记录和显示">
          <SelectField value={tz} onChange={setTz} options={[
            { label: 'Asia/Shanghai (UTC+8)', value: 'Asia/Shanghai' },
            { label: 'Asia/Tokyo (UTC+9)', value: 'Asia/Tokyo' },
            { label: 'UTC (UTC+0)', value: 'UTC' },
          ]} />
        </SettingRow>
        <SettingRow label="日期格式" desc="工单日期显示格式">
          <SelectField value={dateFormat} onChange={setDateFormat} options={[
            { label: 'YYYY-MM-DD', value: 'YYYY-MM-DD' },
            { label: 'DD/MM/YYYY', value: 'DD/MM/YYYY' },
            { label: 'MM-DD-YYYY', value: 'MM-DD-YYYY' },
          ]} />
        </SettingRow>
        <SettingRow label="货币单位" desc="费用相关字段的货币符号" noBorder>
          <SelectField value={currency} onChange={setCurrency} options={[
            { label: '人民币 (¥)', value: 'CNY' },
            { label: '美元 ($)', value: 'USD' },
            { label: '港币 (HK$)', value: 'HKD' },
          ]} />
        </SettingRow>
      </SectionCard>

      <div className="flex justify-end gap-3">
        <button className="px-5 py-2 rounded-lg hover:opacity-80"
          style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 14, color: COLORS.text }}>
          重置默认
        </button>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2 rounded-lg hover:opacity-90"
          style={{ background: savedAnim ? COLORS.success : COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 14, color: '#fff', fontWeight: 500, transition: 'background 0.3s' }}>
          {savedAnim ? <><Check size={15} /> 已保存</> : <><Save size={15} /> 保存设置</>}
        </button>
      </div>
    </>
  );
}

function NotificationSettings() {
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [newTicket, setNewTicket] = useState(true);
  const [ticketComplete, setTicketComplete] = useState(true);
  const [overdueAlert, setOverdueAlert] = useState(true);
  const [dailyReport, setDailyReport] = useState(false);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [urgentSms, setUrgentSms] = useState(true);
  const [emailAddr, setEmailAddr] = useState('admin@company.com');
  const [phone, setPhone] = useState('138****8888');

  return (
    <>
      <SectionCard title="邮件通知" desc="配置邮件通知的接收地址和触发条件">
        <SettingRow label="启用邮件通知" desc="全局开关，关闭后所有邮件通知停止发送">
          <Toggle on={emailEnabled} onChange={() => setEmailEnabled(!emailEnabled)} />
        </SettingRow>
        {emailEnabled && (
          <>
            <SettingRow label="接收邮箱" desc="通知邮件将发送到此地址">
              <InputField value={emailAddr} onChange={setEmailAddr} type="email" />
            </SettingRow>
            <SettingRow label="新工单创建" desc="有新工单提交时通知">
              <Toggle on={newTicket} onChange={() => setNewTicket(!newTicket)} />
            </SettingRow>
            <SettingRow label="工单完成" desc="工单标记为完成时通知">
              <Toggle on={ticketComplete} onChange={() => setTicketComplete(!ticketComplete)} />
            </SettingRow>
            <SettingRow label="超期预警" desc="工单超过预计完成时间时通知">
              <Toggle on={overdueAlert} onChange={() => setOverdueAlert(!overdueAlert)} />
            </SettingRow>
            <SettingRow label="每日统计报告" desc="每天 08:00 发送工单统计邮件">
              <Toggle on={dailyReport} onChange={() => setDailyReport(!dailyReport)} />
            </SettingRow>
            <SettingRow label="每周汇总报告" desc="每周一 09:00 发送上周工单汇总" noBorder>
              <Toggle on={weeklyReport} onChange={() => setWeeklyReport(!weeklyReport)} />
            </SettingRow>
          </>
        )}
      </SectionCard>

      <SectionCard title="短信通知" desc="用于紧急情况下的短信提醒">
        <SettingRow label="启用短信通知" desc="紧急工单和重大事件时发送短信提醒">
          <Toggle on={smsEnabled} onChange={() => setSmsEnabled(!smsEnabled)} />
        </SettingRow>
        {smsEnabled && (
          <>
            <SettingRow label="接收手机号" desc="短信将发送到此手机号码">
              <InputField value={phone} onChange={setPhone} />
            </SettingRow>
            <SettingRow label="仅紧急工单通知" desc="仅当高优先级工单创建时发送短信" noBorder>
              <Toggle on={urgentSms} onChange={() => setUrgentSms(!urgentSms)} />
            </SettingRow>
          </>
        )}
      </SectionCard>

      <SectionCard title="系统内通知" desc="控制系统界面内的消息提醒">
        <SettingRow label="浏览器桌面通知" desc="在浏览器中显示系统桌面推送">
          <div className="flex items-center gap-3">
            <span style={{ fontSize: 12, color: COLORS.hint }}>需授权浏览器权限</span>
            <button className="px-3 py-1.5 rounded-lg text-sm hover:opacity-80"
              style={{ border: `1px solid ${COLORS.primary}`, background: COLORS.primaryLight, cursor: 'pointer', fontSize: 13, color: COLORS.primary }}>
              请求授权
            </button>
          </div>
        </SettingRow>
        <SettingRow label="工单变更提醒" desc="工单状态变化时显示提醒角标" noBorder>
          <Toggle on={true} onChange={() => {}} />
        </SettingRow>
      </SectionCard>
    </>
  );
}

function SecuritySettings() {
  const [minPwdLen, setMinPwdLen] = useState('8');
  const [requireComplex, setRequireComplex] = useState(true);
  const [pwdExpireDays, setPwdExpireDays] = useState('90');
  const [maxLoginFail, setMaxLoginFail] = useState('5');
  const [sessionTimeout, setSessionTimeout] = useState('480');
  const [twoFactor, setTwoFactor] = useState(false);
  const [loginLog, setLoginLog] = useState(true);
  const [ipWhitelist, setIpWhitelist] = useState(false);
  const [changingPwd, setChangingPwd] = useState(false);

  return (
    <>
      <SectionCard title="密码策略" desc="设置系统用户的密码复杂度和有效期要求">
        <SettingRow label="最小密码长度" desc="用户密码必须达到的最少字符数">
          <SelectField value={minPwdLen} onChange={setMinPwdLen} options={[
            { label: '6 位', value: '6' },
            { label: '8 位', value: '8' },
            { label: '10 位', value: '10' },
            { label: '12 位', value: '12' },
          ]} />
        </SettingRow>
        <SettingRow label="强密码要求" desc="密码必须包含大小写字母、数字和特殊字符">
          <Toggle on={requireComplex} onChange={() => setRequireComplex(!requireComplex)} />
        </SettingRow>
        <SettingRow label="密码有效期（天）" desc="超过有效期须重新设置密码">
          <SelectField value={pwdExpireDays} onChange={setPwdExpireDays} options={[
            { label: '30 天', value: '30' },
            { label: '60 天', value: '60' },
            { label: '90 天', value: '90' },
            { label: '180 天', value: '180' },
            { label: '永不过期', value: '0' },
          ]} />
        </SettingRow>
        <SettingRow label="最大连续登录失败次数" desc="超过次数后账号将被锁定" noBorder>
          <SelectField value={maxLoginFail} onChange={setMaxLoginFail} options={[
            { label: '3 次', value: '3' },
            { label: '5 次', value: '5' },
            { label: '10 次', value: '10' },
          ]} />
        </SettingRow>
      </SectionCard>

      <SectionCard title="会话与访问控制" desc="控制用户登录会话和访问安全">
        <SettingRow label="会话超时时间（分钟）" desc="用户无操作后自动注销登录">
          <SelectField value={sessionTimeout} onChange={setSessionTimeout} options={[
            { label: '30 分钟', value: '30' },
            { label: '1 小时', value: '60' },
            { label: '2 小时', value: '120' },
            { label: '8 小时', value: '480' },
            { label: '不限制', value: '0' },
          ]} />
        </SettingRow>
        <SettingRow label="双因素认证（2FA）" desc="登录时需要额外验证码，增强账户安全">
          <Toggle on={twoFactor} onChange={() => setTwoFactor(!twoFactor)} />
        </SettingRow>
        <SettingRow label="登录日志记录" desc="记录所有用户的登录行为，便于审计">
          <Toggle on={loginLog} onChange={() => setLoginLog(!loginLog)} />
        </SettingRow>
        <SettingRow label="IP 白名单" desc="仅允许指定 IP 地址段访问系统" noBorder>
          <Toggle on={ipWhitelist} onChange={() => setIpWhitelist(!ipWhitelist)} />
        </SettingRow>
      </SectionCard>

      <SectionCard title="账户全操作" desc="修改当前管理员账户密码">
        {!changingPwd ? (
          <SettingRow label="修改管理员密码" desc="建议定期更换密码以保证账户安全" noBorder>
            <button onClick={() => setChangingPwd(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80"
              style={{ border: `1px solid ${COLORS.primary}`, background: COLORS.primaryLight, cursor: 'pointer', fontSize: 13, color: COLORS.primary }}>
              <Lock size={14} /> 修改密码
            </button>
          </SettingRow>
        ) : (
          <div className="py-2">
            <div className="grid grid-cols-3 gap-4">
              {['当前密码', '新密码', '确认新密码'].map((label) => (
                <div key={label}>
                  <label style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, display: 'block', marginBottom: 6 }}>{label}</label>
                  <input type="password" placeholder={`请输入${label}`} className="w-full rounded-lg outline-none"
                    style={{ height: 36, fontSize: 13, border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text, padding: '0 12px', boxSizing: 'border-box' }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={() => setChangingPwd(false)} className="px-4 py-2 rounded-lg"
                style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.text }}>
                取消
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg"
                style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 13, color: '#fff' }}>
                <Check size={14} /> 确认修改
              </button>
            </div>
          </div>
        )}
      </SectionCard>
    </>
  );
}

function DataSettings() {
  const [autoBackup, setAutoBackup] = useState(true);
  const [backupFreq, setBackupFreq] = useState('daily');
  const [retentionDays, setRetentionDays] = useState('90');
  const [exporting, setExporting] = useState(false);
  const [backuping, setBackuping] = useState(false);

  const backupHistory = [
    { name: 'backup_2026_02_28_030000.zip', size: '2.4 MB', date: '2026-02-28 03:00', status: 'success' },
    { name: 'backup_2026_02_27_030000.zip', size: '2.3 MB', date: '2026-02-27 03:00', status: 'success' },
    { name: 'backup_2026_02_26_030000.zip', size: '2.2 MB', date: '2026-02-26 03:00', status: 'success' },
    { name: 'backup_2026_02_25_030000.zip', size: '2.1 MB', date: '2026-02-25 03:00', status: 'success' },
  ];

  return (
    <>
      <SectionCard title="数据备份" desc="配置自动备份策略，保障数据安全">
        <SettingRow label="启用自动备份" desc="按设定频率自动将数据备份到本地">
          <Toggle on={autoBackup} onChange={() => setAutoBackup(!autoBackup)} />
        </SettingRow>
        <SettingRow label="备份频率" desc="自动备份的执行周期">
          <SelectField value={backupFreq} onChange={setBackupFreq} options={[
            { label: '每天 03:00', value: 'daily' },
            { label: '每周一', value: 'weekly' },
            { label: '每月 1 日', value: 'monthly' },
          ]} />
        </SettingRow>
        <SettingRow label="备份保留天数" desc="超过保留期的旧备份将自动删除" noBorder>
          <SelectField value={retentionDays} onChange={setRetentionDays} options={[
            { label: '7 天', value: '7' },
            { label: '30 天', value: '30' },
            { label: '90 天', value: '90' },
            { label: '永久保留', value: '0' },
          ]} />
        </SettingRow>
      </SectionCard>

      <SectionCard title="立即操作" desc="手动执行数据导出或备份操作">
        <div className="flex flex-wrap gap-3 py-2">
          <button
            onClick={() => { setBackuping(true); setTimeout(() => setBackuping(false), 2000); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:opacity-90"
            style={{ background: COLORS.primary, border: 'none', cursor: 'pointer', fontSize: 13, color: '#fff', fontWeight: 500 }}>
            {backuping ? <><RefreshCw size={14} className="animate-spin" /> 备份中...</> : <><HardDrive size={14} /> 立即备份</>}
          </button>
          <button
            onClick={() => { setExporting(true); setTimeout(() => setExporting(false), 1500); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:opacity-80"
            style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.text }}>
            {exporting ? <><RefreshCw size={14} className="animate-spin" /> 导出中...</> : <><Download size={14} /> 导出全部数据</>}
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:opacity-80"
            style={{ border: `1px solid ${COLORS.border}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.text }}>
            <Upload size={14} /> 导入数据
          </button>
        </div>
      </SectionCard>

      <SectionCard title="备份历史记录" desc="最近的数据备份记录">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: COLORS.bg }}>
              {['备份文件', '文件大小', '备份时间', '状态', '操作'].map((h) => (
                <th key={h} style={{ padding: '10px 14px', fontSize: 12, fontWeight: 500, color: COLORS.hint, textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {backupHistory.map((b) => (
              <tr key={b.name} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                <td style={{ padding: '12px 14px', fontSize: 13, color: COLORS.text }}>{b.name}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: COLORS.hint }}>{b.size}</td>
                <td style={{ padding: '12px 14px', fontSize: 13, color: COLORS.hint }}>{b.date}</td>
                <td style={{ padding: '12px 14px' }}>
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full w-fit"
                    style={{ fontSize: 12, color: COLORS.success, background: '#E8FFEA', fontWeight: 500 }}>
                    <Check size={11} strokeWidth={2.5} /> 成功
                  </span>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <div className="flex items-center gap-1">
                    <button className="flex items-center justify-center rounded-lg hover:bg-blue-50"
                      style={{ width: 28, height: 28, background: 'none', border: 'none', cursor: 'pointer' }} title="下载">
                      <Download size={14} style={{ color: COLORS.primary }} />
                    </button>
                    <button className="flex items-center justify-center rounded-lg hover:bg-red-50"
                      style={{ width: 28, height: 28, background: 'none', border: 'none', cursor: 'pointer' }} title="删除">
                      <Trash2 size={14} style={{ color: COLORS.danger }} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      <SectionCard title="危险操作" desc="以下操作不可撤销，请谨慎执行">
        <div className="rounded-xl p-4" style={{ background: '#FFECE8', border: `1px solid ${COLORS.danger}30` }}>
          <div className="flex items-start gap-3">
            <AlertTriangle size={18} style={{ color: COLORS.danger, marginTop: 1, flexShrink: 0 }} />
            <div className="flex-1">
              <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.danger, marginBottom: 4 }}>清空历史数据</div>
              <div style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.6, marginBottom: 12 }}>
                此操作将删除所有已完成和已报废的历史工单数据，正在进行中的工单不受影响。删除后数据无法恢复，请先确认已备份。
              </div>
              <button className="px-4 py-2 rounded-lg hover:opacity-80"
                style={{ border: `1px solid ${COLORS.danger}`, background: '#fff', cursor: 'pointer', fontSize: 13, color: COLORS.danger, fontWeight: 500 }}>
                清空历史数据
              </button>
            </div>
          </div>
        </div>
      </SectionCard>
    </>
  );
}

function AppearanceSettings() {
  const [themeMode, setThemeMode] = useState('light');
  const [primaryColor, setPrimaryColor] = useState('#1677FF');
  const [compactMode, setCompactMode] = useState(false);
  const [sidebarStyle, setSidebarStyle] = useState('dark');
  const [animation, setAnimation] = useState(true);

  const presetColors = [
    { color: '#1677FF', label: '默认蓝' },
    { color: '#722ED1', label: '紫色' },
    { color: '#00B42A', label: '绿色' },
    { color: '#FF7D00', label: '橙色' },
    { color: '#F53F3F', label: '红色' },
    { color: '#0E4C96', label: '深蓝' },
  ];

  return (
    <>
      <SectionCard title="主题设置" desc="调整系统的视觉外观和显示风格">
        <SettingRow label="显示模式" desc="选择系统整体色调">
          <div className="flex gap-2">
            {[
              { value: 'light', icon: Sun, label: '亮色' },
              { value: 'dark', icon: Moon, label: '暗色' },
              { value: 'auto', icon: Monitor, label: '自动' },
            ].map(({ value, icon: Icon, label }) => (
              <button key={value} onClick={() => setThemeMode(value)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
                style={{
                  border: themeMode === value ? `1.5px solid ${COLORS.primary}` : `1px solid ${COLORS.border}`,
                  background: themeMode === value ? COLORS.primaryLight : '#fff',
                  cursor: 'pointer', fontSize: 13,
                  color: themeMode === value ? COLORS.primary : COLORS.hint,
                }}>
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>
        </SettingRow>
        <SettingRow label="侧边栏风格" desc="选择导航侧边栏的背景颜色">
          <div className="flex gap-2">
            {[
              { value: 'dark', label: '深色' },
              { value: 'light', label: '浅色' },
            ].map(({ value, label }) => (
              <button key={value} onClick={() => setSidebarStyle(value)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg"
                style={{
                  border: sidebarStyle === value ? `1.5px solid ${COLORS.primary}` : `1px solid ${COLORS.border}`,
                  background: sidebarStyle === value ? COLORS.primaryLight : '#fff',
                  cursor: 'pointer', fontSize: 13,
                  color: sidebarStyle === value ? COLORS.primary : COLORS.hint,
                }}>
                {label}
              </button>
            ))}
          </div>
        </SettingRow>
        <SettingRow label="紧凑模式" desc="减少界面间距，在较小屏幕显示更多内容">
          <Toggle on={compactMode} onChange={() => setCompactMode(!compactMode)} />
        </SettingRow>
        <SettingRow label="动画效果" desc="关闭后界面切换、弹窗等动画将禁用" noBorder>
          <Toggle on={animation} onChange={() => setAnimation(!animation)} />
        </SettingRow>
      </SectionCard>

      <SectionCard title="主题颜色" desc="自定义系统主色调，影响按钮、标签、链接等元素">
        <div className="flex flex-wrap gap-3 py-2">
          {presetColors.map(({ color, label }) => (
            <button key={color} onClick={() => setPrimaryColor(color)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all"
              style={{
                border: primaryColor === color ? `2px solid ${color}` : `1px solid ${COLORS.border}`,
                background: primaryColor === color ? `${color}10` : '#fff',
                cursor: 'pointer', minWidth: 64,
              }}>
              <div className="rounded-full flex items-center justify-center"
                style={{ width: 32, height: 32, background: color }}>
                {primaryColor === color && <Check size={16} color="#fff" strokeWidth={2.5} />}
              </div>
              <span style={{ fontSize: 12, color: COLORS.hint }}>{label}</span>
            </button>
          ))}
        </div>
      </SectionCard>
    </>
  );
}

function AboutSettings() {
  const sysInfo = [
    { label: '系统版本', value: 'v2.1.0' },
    { label: '发布日期', value: '2026-01-15' },
    { label: '运行环境', value: 'Node.js 20 / React 18' },
    { label: '数据库版本', value: 'PostgreSQL 16.1' },
    { label: '服务器状态', value: '运行正常', isStatus: true },
    { label: '最后更新', value: '2026-02-28 03:00:00' },
  ];

  const serverStats = [
    { icon: Server, label: 'CPU 使用率', value: '12%', color: COLORS.success },
    { icon: HardDrive, label: '磁盘使用', value: '34.2 GB / 100 GB', color: COLORS.primary },
    { icon: Clock, label: '系统运行时长', value: '47 天 12 小时', color: '#FF7D00' },
    { icon: Database, label: '数据库大小', value: '2.4 GB', color: COLORS.scrap },
  ];

  return (
    <>
      <SectionCard title="系统信息" desc="当前系统版本及环境信息">
        {sysInfo.map(({ label, value, isStatus }, i) => (
          <div key={label} className="flex items-center justify-between py-3.5"
            style={{ borderBottom: i < sysInfo.length - 1 ? `1px solid ${COLORS.border}` : 'none' }}>
            <span style={{ fontSize: 14, color: COLORS.hint }}>{label}</span>
            {isStatus ? (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ fontSize: 12, color: COLORS.success, background: '#E8FFEA', fontWeight: 500 }}>
                <Check size={11} strokeWidth={2.5} /> {value}
              </span>
            ) : (
              <span style={{ fontSize: 14, fontWeight: 500, color: '#1d2129' }}>{value}</span>
            )}
          </div>
        ))}
      </SectionCard>

      <SectionCard title="服务器状态" desc="实时系统资源使用情况">
        <div className="grid grid-cols-2 gap-4 py-1">
          {serverStats.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: COLORS.bg }}>
              <div className="flex items-center justify-center rounded-xl shrink-0"
                style={{ width: 44, height: 44, background: `${color}18` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: COLORS.hint, marginBottom: 3 }}>{label}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#1d2129' }}>{value}</div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="更新日志" desc="最近几个版本的功能更新记录">
        {[
          {
            version: 'v2.1.0',
            date: '2026-01-15',
            changes: ['新增批量导出工单功能', '优化工单列表筛选性能', '修复用户权限矩阵显示问题', '新增图表交互切换功能'],
          },
          {
            version: 'v2.0.0',
            date: '2025-11-01',
            changes: ['全新 PC 管理端重构上线', '新增数据可视化仪表盘', '角色权限矩阵精细化控制', '移动端全面适配优化'],
          },
        ].map(({ version, date, changes }, i) => (
          <div key={version} className="py-4" style={{ borderBottom: i === 0 ? `1px solid ${COLORS.border}` : 'none' }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-2.5 py-1 rounded-full"
                style={{ fontSize: 12, fontWeight: 600, color: COLORS.primary, background: COLORS.primaryLight }}>{version}</span>
              <span style={{ fontSize: 13, color: COLORS.hint }}>{date}</span>
            </div>
            <ul className="pl-4" style={{ margin: 0 }}>
              {changes.map((c) => (
                <li key={c} style={{ fontSize: 13, color: COLORS.text, lineHeight: 2, listStyleType: 'disc' }}>{c}</li>
              ))}
            </ul>
          </div>
        ))}
      </SectionCard>
    </>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
const tabs: { id: SettingTab; label: string; icon: React.ComponentType<{ size: number; style?: React.CSSProperties }> }[] = [
  { id: 'general', label: '基本设置', icon: Globe },
  { id: 'notification', label: '通知设置', icon: Bell },
  { id: 'security', label: '安全设置', icon: Shield },
  { id: 'data', label: '数据管理', icon: Database },
  { id: 'appearance', label: '外观设置', icon: Palette },
  { id: 'about', label: '关于系统', icon: Info },
];

export function PCSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingTab>('general');

  const renderContent = () => {
    switch (activeTab) {
      case 'general': return <GeneralSettings />;
      case 'notification': return <NotificationSettings />;
      case 'security': return <SecuritySettings />;
      case 'data': return <DataSettings />;
      case 'appearance': return <AppearanceSettings />;
      case 'about': return <AboutSettings />;
    }
  };

  return (
    <div className="flex" style={{ fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif", minHeight: '100%' }}>
      {/* Left nav */}
      <div
        className="shrink-0 py-5"
        style={{ width: 200, background: '#fff', borderRight: `1px solid ${COLORS.border}`, minHeight: '100%' }}
      >
        <div className="px-4 mb-3" style={{ fontSize: 11, fontWeight: 600, color: COLORS.hint, letterSpacing: 1 }}>
          系统设置
        </div>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className="w-full flex items-center gap-3 px-4 py-3 transition-all"
            style={{
              background: activeTab === id ? COLORS.primaryLight : 'transparent',
              border: 'none',
              borderLeft: `3px solid ${activeTab === id ? COLORS.primary : 'transparent'}`,
              cursor: 'pointer',
              fontSize: 14,
              fontWeight: activeTab === id ? 500 : 400,
              color: activeTab === id ? COLORS.primary : COLORS.text,
              textAlign: 'left',
            }}
          >
            <Icon size={16} style={{ color: activeTab === id ? COLORS.primary : COLORS.hint }} />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1d2129' }}>
              {tabs.find((t) => t.id === activeTab)?.label}
            </h1>
            <p style={{ fontSize: 13, color: COLORS.hint, marginTop: 4 }}>
              {activeTab === 'general' && '配置系统基础信息和地区化参数'}
              {activeTab === 'notification' && '管理系统通知方式和触发条件'}
              {activeTab === 'security' && '设置账户安全策略和访问控制'}
              {activeTab === 'data' && '管理数据备份、导入导出和存储策略'}
              {activeTab === 'appearance' && '自定义系统视觉风格和主题色彩'}
              {activeTab === 'about' && '查看系统版本和运行状态信息'}
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}