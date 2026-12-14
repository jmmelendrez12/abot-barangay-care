import React, { useEffect, useMemo, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Activity, ArrowDownToLine, ArrowRight, BadgeCheck, Banknote, Bell, Camera,
  CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  ClipboardList, FileCheck2, FileImage, Filter, GraduationCap, HeartHandshake,
  Home, ImagePlus, Info, LayoutDashboard, LogOut, Mail, MapPin, Menu, Plus, QrCode, Search,
  ShieldCheck, Smartphone, Sparkles, Trash2, UserRound, Users, X, ScanLine, KeyRound
} from 'lucide-react';

const STORAGE_KEY = 'abot-ayuda-demo-v1';
const ACCOUNTS_KEY = 'abot-local-accounts-v1';
const SESSION_KEY = 'abot-local-session-v1';
const BARANGAY_NAME = 'San Isidro';
const DEMO_OFFICIAL = { role: 'official', name: 'Demo Barangay Official', email: 'official@sanisidro.demo', password: 'DemoOfficial123!', barangay: BARANGAY_NAME };
const PROGRAMS = [
  { id: 'cash-q4-2026', name: 'Cash Assistance', category: 'General', cycle: 'Q4 2026', amount: '₱2,000', icon: Banknote, color: 'mint', recipients: 86 },
  { id: 'school-q4-2026', name: 'School Allowance', category: 'Students', cycle: 'Q4 2026', amount: '₱1,500', icon: GraduationCap, color: 'lavender', recipients: 42 },
  { id: 'senior-q4-2026', name: 'Senior Allowance', category: 'Senior citizens', cycle: 'Q4 2026', amount: '₱1,000', icon: HeartHandshake, color: 'peach', recipients: 58 },
];
const BASE_RESIDENTS = [
  { id: 'BRG-001024', name: 'Maria Santos', purok: 'Purok 1', age: 67, group: 'Senior citizen', phone: '09•• ••• 1824', transactions: [{ id: 'TX-1008', programId: 'senior-q4-2026', date: '2026-11-18', photo: '', recordedAt: '2026-11-18T09:12:00' }, { id: 'TX-1001', programId: 'cash-q4-2026', date: '2026-10-06', photo: '', recordedAt: '2026-10-06T10:30:00' }] },
  { id: 'BRG-001025', name: 'Juan Dela Cruz', purok: 'Purok 2', age: 42, group: 'General', phone: '09•• ••• 3402', transactions: [{ id: 'TX-1007', programId: 'cash-q4-2026', date: '2026-11-16', photo: '', recordedAt: '2026-11-16T14:03:00' }] },
  { id: 'BRG-001026', name: 'Ana Reyes', purok: 'Purok 3', age: 16, group: 'Student', phone: '09•• ••• 7731', transactions: [{ id: 'TX-1006', programId: 'school-q4-2026', date: '2026-11-15', photo: '', recordedAt: '2026-11-15T11:42:00' }] },
  { id: 'BRG-001027', name: 'Roberto Garcia', purok: 'Purok 1', age: 71, group: 'Senior citizen', phone: '09•• ••• 0068', transactions: [] },
  { id: 'BRG-001028', name: 'Liza Mendoza', purok: 'Purok 4', age: 38, group: 'General', phone: '09•• ••• 3941', transactions: [{ id: 'TX-1005', programId: 'cash-q4-2026', date: '2026-11-12', photo: '', recordedAt: '2026-11-12T09:40:00' }] },
  { id: 'BRG-001029', name: 'Carlo Bautista', purok: 'Purok 2', age: 20, group: 'Student', phone: '09•• ••• 6409', transactions: [] },
  { id: 'BRG-001030', name: 'Elena Flores', purok: 'Purok 5', age: 69, group: 'Senior citizen', phone: '09•• ••• 3155', transactions: [{ id: 'TX-1004', programId: 'senior-q4-2026', date: '2026-11-09', photo: '', recordedAt: '2026-11-09T08:55:00' }] },
  { id: 'BRG-001031', name: 'Miguel Ramos', purok: 'Purok 3', age: 45, group: 'General', phone: '09•• ••• 2994', transactions: [] },
  { id: 'BRG-001032', name: 'Sofia Navarro', purok: 'Purok 4', age: 14, group: 'Student', phone: '09•• ••• 1118', transactions: [{ id: 'TX-1003', programId: 'school-q4-2026', date: '2026-11-05', photo: '', recordedAt: '2026-11-05T13:27:00' }] },
  { id: 'BRG-001033', name: 'Teresa Lim', purok: 'Purok 5', age: 73, group: 'Senior citizen', phone: '09•• ••• 5820', transactions: [] },
  { id: 'BRG-001034', name: 'Patrick Cruz', purok: 'Purok 1', age: 19, group: 'Student', phone: '09•• ••• 8790', transactions: [] },
  { id: 'BRG-001035', name: 'Rosa Villanueva', purok: 'Purok 2', age: 64, group: 'General', phone: '09•• ••• 9288', transactions: [{ id: 'TX-1002', programId: 'cash-q4-2026', date: '2026-11-03', photo: '', recordedAt: '2026-11-03T10:05:00' }] },
];
const NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'residents', label: 'Residents', icon: Users },
  { id: 'programs', label: 'Ayuda programs', icon: HeartHandshake },
  { id: 'transactions', label: 'Transactions', icon: ClipboardList },
];
const initials = (name) => name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase();
const dateLabel = (value) => value ? new Date(`${value}T12:00:00`).toLocaleDateString('en-PH', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const programFor = (id) => PROGRAMS.find(program => program.id === id);
const loadResidents = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const rows = stored ? JSON.parse(stored) : BASE_RESIDENTS;
    return rows.map(person => ({ ...person, barangay: BARANGAY_NAME }));
  } catch { return BASE_RESIDENTS.map(person => ({ ...person, barangay: BARANGAY_NAME })); }
};
const loadAccounts = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
    const accounts = Array.isArray(saved) ? saved : [];
    return accounts.some(item => item?.email?.toLowerCase() === DEMO_OFFICIAL.email) ? accounts : [DEMO_OFFICIAL, ...accounts];
  } catch { return [DEMO_OFFICIAL]; }
};
const loadSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } };
const getAge = (birthday) => {
  if (!birthday) return '';
  const birth = new Date(`${birthday}T12:00:00`); const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
  return age;
};
const nextResidentId = (residents) => `BRG-${String(Math.max(1023, ...residents.map(person => Number(person.id.slice(4)) || 0)) + 1).padStart(6, '0')}`;
const readSquarePhoto = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onerror = () => reject(new Error('Could not read this image.'));
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => reject(new Error('Could not open this image.'));
    image.onload = () => {
      const side = Math.min(image.width, image.height); const left = (image.width - side) / 2; const top = (image.height - side) / 2;
      const canvas = document.createElement('canvas'); canvas.width = 360; canvas.height = 360;
      canvas.getContext('2d').drawImage(image, left, top, side, side, 0, 0, 360, 360);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
});

function App() {
  const [residents, setResidents] = useState(loadResidents);
  const [accounts, setAccounts] = useState(loadAccounts);
  const [account, setAccount] = useState(loadSession);
  const [page, setPage] = useState('overview');
  const [search, setSearch] = useState('');
  const [scanOpen, setScanOpen] = useState(false);
  const [newResidentOpen, setNewResidentOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [recordOpen, setRecordOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(residents)); }, [residents]);
  useEffect(() => { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)); }, [accounts]);
  useEffect(() => { if (!notice) return; const timeout = setTimeout(() => setNotice(''), 3500); return () => clearTimeout(timeout); }, [notice]);
  const transactionList = useMemo(() => residents.flatMap(resident => resident.transactions.map(transaction => ({ ...transaction, resident }))).sort((a, b) => b.date.localeCompare(a.date)), [residents]);
  const receivedCount = useMemo(() => PROGRAMS.reduce((count, program) => count + residents.filter(resident => resident.transactions.some(item => item.programId === program.id)).length, 0), [residents]);

  const openResident = (resident) => { setSelected(resident); setScanOpen(false); };
  const setSignedIn = (user) => {
    const session = { role: user.role, name: user.name, email: user.email, residentId: user.residentId || '', barangay: user.barangay || '' };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setAccount(session);
  };
  const signIn = ({ email, password, role }) => {
    const user = accounts.find(item => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password && item.role === role);
    if (!user) return 'We could not find a matching account for those details and account type.';
    setSignedIn(user);
    return '';
  };
  const registerResident = (details) => {
    if (accounts.some(item => item.email.toLowerCase() === details.email.trim().toLowerCase())) return 'An account already uses that email address.';
    const { password, ...profile } = details;
    const resident = { ...profile, barangay: BARANGAY_NAME, id: nextResidentId(residents), age: getAge(details.birthday), transactions: [] };
    const user = { role: 'resident', name: resident.name, email: resident.email.trim().toLowerCase(), password, residentId: resident.id };
    const nextAccounts = [...accounts, user];
    setResidents(current => [...current, resident]); setAccounts(nextAccounts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...residents, resident])); localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(nextAccounts));
    setSignedIn(user);
    return '';
  };
  const signOut = () => { localStorage.removeItem(SESSION_KEY); setAccount(null); setSelected(null); setRecordOpen(false); };
  const addResident = (details) => {
    const resident = { ...details, barangay: BARANGAY_NAME, id: nextResidentId(residents), transactions: [] };
    setResidents(current => [...current, resident]);
    setNewResidentOpen(false);
    setSelected(resident);
    setNotice('Resident added. Their QR ID is ready to view.');
  };
  const lookup = (value) => {
    const id = value.trim().toUpperCase().replace(/^AYUDA:/, '');
    const match = residents.find(resident => resident.id.toUpperCase() === id || resident.name.toUpperCase() === id);
    if (match) openResident(match);
    else setNotice(`No resident found for “${value}”. Check the QR or enter a resident ID.`);
  };
  const addTransaction = (residentId, transaction) => {
    setResidents(current => current.map(resident => resident.id === residentId ? { ...resident, transactions: [transaction, ...resident.transactions] } : resident));
    const updated = residents.find(resident => resident.id === residentId);
    if (updated) setSelected({ ...updated, transactions: [transaction, ...updated.transactions] });
    setRecordOpen(false);
    setNotice('Ayuda distribution recorded with photo proof.');
  };
  const resetDemo = () => {
    if (window.confirm('Reset all local changes and restore the sample barangay records?')) {
      setResidents(BASE_RESIDENTS.map(person => ({ ...person, barangay: BARANGAY_NAME })));
      setAccounts([DEMO_OFFICIAL]); localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([DEMO_OFFICIAL]));
      localStorage.removeItem(SESSION_KEY); setAccount(null);
      setSearch('');
      setNotice('Sample records restored.');
    }
  };

  const currentResident = account?.role === 'resident' ? residents.find(person => person.id === account.residentId) : null;
  const officeName = BARANGAY_NAME;
  if (!account) return <AuthPage onSignIn={signIn} onRegisterResident={registerResident} />;
  if (account.role === 'resident') return currentResident ? <ResidentPortal resident={currentResident} onSignOut={signOut} /> : <AuthPage onSignIn={signIn} onRegisterResident={registerResident} message="Your local resident profile is unavailable. Please sign in again or register a new profile." />;

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><HeartHandshake size={21} strokeWidth={2.2} /></div><div><strong>abot</strong><span>BARANGAY CARE</span></div><button className="mobile-close icon-button" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18} /></button></div>
      <div className="barangay-switch"><div className="barangay-avatar">{initials(officeName)}</div><div className="barangay-name"><strong>{officeName}</strong><span>Barangay office</span></div><ChevronDown size={15} /></div>
      <div className="nav-label">WORKSPACE</div>
      <nav className="side-nav">{NAV.map(item => <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => { setPage(item.id); setMobileNav(false); }}><item.icon size={18} /><span>{item.label}</span>{item.id === 'transactions' && <span className="nav-count">{transactionList.length}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="privacy-card"><div className="privacy-icon"><ShieldCheck size={16} /></div><div><strong>Keep records private</strong><p>Local demo only; do not store real sensitive data.</p></div></div><div className="profile-row"><div className="profile-avatar">{initials(account.name || 'Official')}</div><div><strong>{account.name}</strong><span>{`${officeName} official`}</span></div><button className="sign-out-icon" onClick={signOut} title="Sign out" aria-label="Sign out"><LogOut size={15} /></button></div><button className="reset-link" onClick={resetDemo}><Trash2 size={13} /> Reset sample data</button></div>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={20} /></button><div className="breadcrumb">{officeName} <ChevronRight size={14} /> <strong>{NAV.find(item => item.id === page)?.label || 'Overview'}</strong></div></div><div className="topbar-actions"><div className="top-date"><span className="online-dot" /> Local workspace</div><button className="notification icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><button className="top-avatar">{initials(account.name || 'Official')}</button></div></header>
      <div className="page-content">
        {page === 'overview' && <Overview residents={residents} transactions={transactionList} receivedCount={receivedCount} onSelect={openResident} onScan={() => setScanOpen(true)} onNavigate={setPage} search={search} setSearch={setSearch} />}
        {page === 'residents' && <ResidentsPage residents={residents} search={search} setSearch={setSearch} onSelect={openResident} onScan={() => setScanOpen(true)} onAdd={() => setNewResidentOpen(true)} />}
        {page === 'programs' && <ProgramsPage residents={residents} onSelect={openResident} />}
        {page === 'transactions' && <TransactionsPage transactions={transactionList} search={search} setSearch={setSearch} />}
      </div>
      <footer className="app-footer"><span>Abot <b>·</b> Barangay assistance tracker</span><span><span className="local-indicator" /> Data stays in this browser</span></footer>
    </main>

    {scanOpen && <ScanModal onClose={() => setScanOpen(false)} onLookup={lookup} />}
    {newResidentOpen && <NewResidentModal onClose={() => setNewResidentOpen(false)} onSave={addResident} />}
    {selected && <ResidentModal resident={selected} onClose={() => { setSelected(null); setRecordOpen(false); }} onRecord={() => setRecordOpen(true)} />}
    {recordOpen && selected && <RecordModal resident={selected} onClose={() => setRecordOpen(false)} onSave={addTransaction} />}
    {notice && <div className="toast"><CheckCircle2 size={17} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
  </div>;
}

function AuthPage({ onSignIn, onRegisterResident, message = '' }) {
  const [mode, setMode] = useState('signin'); const [role, setRole] = useState('resident');
  const [name, setName] = useState(''); const [birthday, setBirthday] = useState(''); const [gender, setGender] = useState(''); const [group, setGroup] = useState('General');
  const [address, setAddress] = useState(''); const [purok, setPurok] = useState('Purok 1'); const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [confirm, setConfirm] = useState('');
  const [photo, setPhoto] = useState(''); const [photoError, setPhotoError] = useState(''); const [error, setError] = useState(message);
  const today = new Date().toISOString().slice(0, 10);
  const choosePhoto = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setPhotoError('Choose an image file.'); return; }
    if (file.size > 10 * 1024 * 1024) { setPhotoError('Choose a photo under 10 MB.'); return; }
    try { setPhoto(await readSquarePhoto(file)); setPhotoError(''); } catch { setPhotoError('Could not open that image. Try another photo.'); }
  };
  const submit = (event) => {
    event.preventDefault(); setError('');
    if (mode === 'signin') { setError(onSignIn({ email, password, role })); return; }
    if (password.length < 8) { setError('Use a password with at least 8 characters.'); return; }
    if (password !== confirm) { setError('The passwords do not match.'); return; }
    if (role !== 'resident') { setError('Official accounts are issued by the barangay administrator.'); return; }
    if (!photo) { setError('Upload a square profile photo to finish resident registration.'); return; }
    if (!birthday || getAge(birthday) < 0) { setError('Enter a valid birthday.'); return; }
    setError(onRegisterResident({ name: name.trim(), birthday, gender, address: address.trim(), purok, phone: phone.trim(), group: getAge(birthday) >= 60 ? 'Senior citizen' : group, email: email.trim().toLowerCase(), password, photo }));
  };
  return <div className="auth-page"><section className="auth-brand-side"><div className="auth-brand"><div className="brand-mark"><HeartHandshake size={22} /></div><div><strong>abot</strong><span>BARANGAY CARE</span></div></div><div className="auth-story"><div className="banner-chip"><Sparkles size={13} /> COMMUNITY SUPPORT, MADE CLEAR</div><h1>Help that reaches<br /><em>every home.</em></h1><p>One simple place for residents to keep their profile and for barangay teams to manage every ayuda record.</p><div className="auth-benefits"><div><span><QrCode size={16} /></span><p><strong>Your own QR ID</strong><small>Easy resident verification</small></p></div><div><span><BadgeCheck size={16} /></span><p><strong>Clear assistance status</strong><small>See what you have received</small></p></div></div></div><div className="auth-side-footer"><ShieldCheck size={14} /> Local prototype · Your data is saved in this browser</div><div className="auth-decor decor-a"/><div className="auth-decor decor-b"/></section>
    <section className="auth-form-side"><div className="auth-card"><div className="auth-mobile-brand"><div className="brand-mark"><HeartHandshake size={20} /></div><div><strong>abot</strong><span>BARANGAY CARE</span></div></div><div className="auth-heading"><span className="eyebrow">SAN ISIDRO BARANGAY</span><h2>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h2><p>{mode === 'signin' ? 'Sign in to continue to your account.' : 'Create a resident account. Official access is issued by the barangay.'}</p></div><div className="auth-mode-tabs"><button className={mode === 'signin' ? 'selected' : ''} onClick={() => { setMode('signin'); setError(''); }}>Sign in</button><button className={mode === 'signup' ? 'selected' : ''} onClick={() => { setMode('signup'); setRole('resident'); setError(''); }}>Sign up</button></div>{mode === 'signin' ? <div className="role-toggle" aria-label="Account type"><button className={role === 'resident' ? 'selected' : ''} onClick={() => { setRole('resident'); setError(''); }}><UserRound size={15} /> Resident</button><button className={role === 'official' ? 'selected' : ''} onClick={() => { setRole('official'); setError(''); }}><ShieldCheck size={15} /> Barangay official</button></div> : <div className="auth-staff-note"><ShieldCheck size={15} /><span><strong>Barangay officials:</strong> accounts are issued by the barangay administrator. Public staff sign-up is disabled.</span></div>}{mode === 'signin' && role === 'official' && <div className="auth-demo-access"><div className="auth-demo-heading"><span>PROTOTYPE STAFF DEMO</span><strong>Fictional demo account</strong><small>For presentation only; not an issued staff credential.</small></div><div className="auth-demo-credentials"><code>{DEMO_OFFICIAL.email}</code><code>{DEMO_OFFICIAL.password}</code></div><button type="button" onClick={() => { setEmail(DEMO_OFFICIAL.email); setPassword(DEMO_OFFICIAL.password); setError(''); }}>Fill demo login</button></div>}<form className="auth-form" onSubmit={submit}>
      {mode === 'signup' && <>
        <label className="auth-label">Full name<input required autoComplete="name" value={name} onChange={event => setName(event.target.value)} placeholder="Enter your full name" /></label>
        {role === 'resident' && <>
          <div className="auth-fields-two"><label className="auth-label">Birthday<input required type="date" max={today} value={birthday} onChange={event => setBirthday(event.target.value)} /></label><label className="auth-label">Gender<select required value={gender} onChange={event => setGender(event.target.value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label></div>
          <label className="auth-label">Home address<input required autoComplete="street-address" value={address} onChange={event => setAddress(event.target.value)} placeholder="House no. and street" /></label><div className="auth-fixed-barangay"><MapPin size={14} /><span>Registration is limited to <strong>Barangay {BARANGAY_NAME}</strong>.</span></div>
          <div className="auth-fields-two"><label className="auth-label">Purok<select required value={purok} onChange={event => setPurok(event.target.value)}>{[1, 2, 3, 4, 5].map(n => <option key={n}>Purok {n}</option>)}</select></label><label className="auth-label">Resident category<select required value={group} onChange={event => setGroup(event.target.value)}><option>General</option><option>Student</option><option>Senior citizen</option></select></label></div>
          <label className="auth-label">Phone number<input required type="tel" autoComplete="tel" value={phone} onChange={event => setPhone(event.target.value)} placeholder="09xx xxx xxxx" /></label>
          <div className="auth-label photo-label">1 × 1 profile photo <span className="required-tag">REQUIRED</span><small>Center-cropped to a square for your resident profile.</small><input className="hidden-input" type="file" accept="image/*" capture="user" id="resident-photo" onChange={event => choosePhoto(event.target.files?.[0])} /><label htmlFor="resident-photo" className={`photo-picker ${photo ? 'photo-picked' : ''}`}>{photo ? <><img src={photo} alt="Your square profile preview" /><span><CheckCircle2 size={15} /> Photo ready<small>Tap to change photo</small></span></> : <><span className="photo-picker-icon"><Camera size={19} /></span><span><strong>Take or choose a photo</strong><small>Square 1 × 1 profile image · max 10 MB</small></span><Plus size={16} /></>}</label>{photoError && <small className="auth-error-text">{photoError}</small>}</div>
        </>}
      </>}
      <label className="auth-label">Email address<input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" /></label>
      <label className="auth-label">Password<input required type="password" minLength={8} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} value={password} onChange={event => setPassword(event.target.value)} placeholder={mode === 'signin' ? 'Enter your password' : 'At least 8 characters'} /></label>
      {mode === 'signup' && <label className="auth-label">Confirm password<input required type="password" minLength={8} autoComplete="new-password" value={confirm} onChange={event => setConfirm(event.target.value)} placeholder="Re-enter your password" /></label>}
      {error && <div className="auth-error"><Info size={15} />{error}</div>}
      <button className="button button-primary auth-submit" type="submit">{mode === 'signin' ? 'Sign in' : 'Create resident account'} <ArrowRight size={16} /></button>
    </form><p className="auth-legal"><KeyRound size={13} /> Demo accounts and profile data stay on this browser only. This is not production-grade authentication.</p><div className="auth-switch">{mode === 'signin' ? <>New resident? <button onClick={() => { setMode('signup'); setRole('resident'); setError(''); }}>Create an account</button></> : <>Already registered? <button onClick={() => { setMode('signin'); setError(''); }}>Sign in</button></>}</div></div><div className="auth-bottom-note">Barangay San Isidro <span>·</span> Ayuda assistance tracker</div></section></div>;
}

function ResidentPortal({ resident, onSignOut }) {
  const received = resident.transactions || [];
  const downloadQR = () => { const svg = document.querySelector('.portal-qr svg'); if (!svg) return; const url = URL.createObjectURL(new Blob([svg.outerHTML], { type: 'image/svg+xml' })); const link = document.createElement('a'); link.href = url; link.download = `${resident.id}-qr.svg`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  return <div className="resident-portal"><header className="resident-topbar"><div className="auth-brand"><div className="brand-mark"><HeartHandshake size={21} /></div><div><strong>abot</strong><span>BARANGAY CARE</span></div></div><button className="button button-outline" onClick={onSignOut}><LogOut size={15} /> Sign out</button></header><main className="resident-content"><div className="resident-greeting"><div><div className="eyebrow">MY RESIDENT ACCOUNT</div><h1>Hello, {resident.name.split(' ')[0]}.</h1><p>Here’s your barangay profile and ayuda status for this cycle.</p></div><span className="resident-cycle-pill"><span className="online-dot" /> Q4 2026 cycle</span></div><section className="resident-id-card"><div className="resident-id-copy"><div className="eyebrow">YOUR BARANGAY PROFILE</div><div className="portal-person"><Avatar name={resident.name} size="large" photo={resident.photo} /><div><h2>{resident.name}</h2><span className="portal-id">{resident.id}</span></div></div><div className="portal-details"><span><CalendarDays size={14} /> Birthday: {resident.birthday ? dateLabel(resident.birthday) : 'Not provided'}</span><span><MapPin size={14} /> {`${resident.address || resident.purok || 'Address not provided'} · Barangay ${BARANGAY_NAME}`}</span><span><Smartphone size={14} /> {resident.phone || 'No phone provided'}</span></div><p className="portal-qr-help">Show this QR code at the barangay office to check your assistance.</p></div><div className="portal-qr"><QRCodeSVG value={`AYUDA:${resident.id}`} size={125} level="M" includeMargin /><span>YOUR RESIDENT QR</span><strong>{resident.id}</strong><button className="portal-qr-download" onClick={downloadQR}><ArrowDownToLine size={12} /> Save QR code</button></div></section><section className="portal-section"><div className="portal-section-heading"><div><h2>My assistance status</h2><p>Q4 2026 programs · Your status updates after distribution.</p></div><span className="record-count">{received.length} received</span></div><div className="resident-aid-grid">{PROGRAMS.map(program => { const tx = received.find(item => item.programId === program.id); const Icon = program.icon; return <article key={program.id} className="resident-aid-card"><div className={`program-icon ${program.color}`}><Icon size={18} /></div><div className="resident-aid-title"><h3>{program.name}</h3><span>{program.amount}</span></div>{tx ? <div className="portal-received"><BadgeCheck size={15} /> Received <span>{dateLabel(tx.date)}</span></div> : <div className="portal-none"><span /> None recorded yet</div>}{tx?.photo && <a className="portal-proof" href={tx.photo} target="_blank" rel="noreferrer"><img src={tx.photo} alt={`Proof for ${program.name}`} /><span><ImagePlus size={14} /> View photo proof</span><ArrowRight size={15} /></a>}</article>; })}</div></section><div className="portal-privacy"><ShieldCheck size={16} /><span>Your account and profile are stored on this device only in this demo. Contact your barangay office if your information needs correction.</span></div></main></div>;
}

function MoreDots() { return <span className="more-dots">•••</span>; }
function PageHeading({ eyebrow, title, description, action }) { return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>; }
function Overview({ residents, transactions, receivedCount, onSelect, onScan, onNavigate, search, setSearch }) {
  const filtered = residents.filter(person => `${person.name} ${person.id} ${person.purok}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    <PageHeading eyebrow="FRIDAY, DECEMBER 4, 2026" title="Good morning, Barangay team" description="A clear view of your community assistance, all in one place." action={<button className="button button-primary" onClick={onScan}><ScanLine size={17} /> Scan resident QR</button>} />
    <div className="welcome-banner"><div className="banner-pattern" /><div className="banner-copy"><div className="banner-chip"><Sparkles size={13} /> COMMUNITY SUPPORT</div><h2>Every bit of help,<br /><em>accounted for.</em></h2><p>Quickly verify residents and keep a clear record of every ayuda distribution.</p><button className="banner-button" onClick={onScan}>Start a QR check <ArrowRight size={15} /></button></div><div className="banner-art"><div className="art-circle circle-one" /><div className="art-circle circle-two" /><div className="art-card card-back"><FileCheck2 size={23} /></div><div className="art-card card-front"><div className="art-check"><Check size={17} /></div><div className="art-line line-long" /><div className="art-line" /><div className="art-line line-short" /><div className="art-stamp">AYUDA<br />VERIFIED</div></div><div className="art-spark spark-one">✦</div><div className="art-spark spark-two">✳</div></div></div>
    <section className="stat-grid"><StatCard icon={Users} label="Registered residents" value={residents.length.toLocaleString()} foot="Across 5 puroks" tone="green" /><StatCard icon={BadgeCheck} label="Assistance records" value={receivedCount.toLocaleString()} foot="This program cycle" tone="blue" /><StatCard icon={HeartHandshake} label="Active programs" value={PROGRAMS.length.toString()} foot="Open for distribution" tone="amber" /><StatCard icon={Activity} label="Proof coverage" value={`${Math.round((transactions.filter(tx => tx.photo).length / Math.max(transactions.length, 1)) * 100)}%`} foot="With photo attached" tone="purple" /></section>
    <section className="section-block"><div className="section-heading"><div><h2>Ayuda programs</h2><p>Current Q4 2026 distribution cycle</p></div><button className="text-button" onClick={() => onNavigate('programs')}>View all programs <ArrowRight size={15} /></button></div><div className="program-grid">{PROGRAMS.map(program => {
      const Icon = program.icon; const count = residents.filter(person => person.transactions.some(tx => tx.programId === program.id)).length;
      return <button className="program-card" key={program.id} onClick={() => onNavigate('programs')}><div className={`program-icon ${program.color}`}><Icon size={19} /></div><div className="program-card-top"><span className="program-cycle">{program.cycle}</span><ArrowRight size={15} /></div><h3>{program.name}</h3><p>{program.category} <span>·</span> {program.amount} / recipient</p><div className="progress-meta"><span>{count} residents served</span><span>{program.recipients} target</span></div><div className="progress-track"><i style={{ width: `${Math.min(count / program.recipients * 100, 100)}%` }} /></div></button>;
    })}</div></section>
    <section className="section-block lower-grid"><div className="panel recent-panel"><div className="section-heading compact"><div><h2>Recent distributions</h2><p>Latest recorded assistance</p></div><button className="icon-link" onClick={() => onNavigate('transactions')} aria-label="View transactions"><ArrowRight size={17} /></button></div><TransactionRows transactions={transactions.slice(0, 5)} onSelect={onSelect} /></div><div className="panel lookup-panel"><div className="lookup-head"><div className="lookup-icon"><QrCode size={18} /></div><div><h2>Quick resident check</h2><p>Search name or resident ID</p></div></div><div className="search-field"><Search size={16} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="e.g. Maria Santos or BRG-001024" /><button aria-label="Search" onClick={() => { if (filtered[0]) onSelect(filtered[0]); }}><ArrowRight size={16} /></button></div><div className="quick-results">{search && filtered.slice(0, 3).map(person => <button key={person.id} onClick={() => onSelect(person)}><Avatar name={person.name} photo={person.photo} /><span><strong>{person.name}</strong><small>{person.id} · {person.purok}</small></span><ChevronRight size={15} /></button>)}</div><button className="scan-secondary" onClick={onScan}><Camera size={16} /> Use camera to scan a QR code</button><div className="helper-note"><Info size={14} /> Scan the resident’s printed ID or QR card.</div></div></section>
  </>;
}
function StatCard({ icon: Icon, label, value, foot, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={18} /></div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><span className="stat-foot">{foot}</span></div>; }
function Avatar({ name, size = 'normal', photo = '' }) { const color = ['sage', 'peach', 'lavender', 'blue'][name.charCodeAt(0) % 4]; return <span className={`person-avatar ${color} ${size} ${photo ? 'has-photo' : ''}`}>{photo ? <img src={photo} alt="" /> : initials(name)}</span>; }
function TransactionRows({ transactions, onSelect }) {
  if (!transactions.length) return <div className="empty-state small-empty"><FileCheck2 size={22} /><p>No distributions recorded yet.</p></div>;
  return <div className="transaction-list">{transactions.map(tx => <button className="transaction-row" key={tx.id} onClick={() => onSelect?.(tx.resident)}><Avatar name={tx.resident.name} photo={tx.resident.photo} /><span className="transaction-person"><strong>{tx.resident.name}</strong><small>{programFor(tx.programId)?.name || 'Assistance'} <span>·</span> {tx.resident.id}</small></span><span className="transaction-date"><strong>{dateLabel(tx.date)}</strong><small>{tx.photo ? <><FileImage size={11} /> Proof saved</> : 'No photo'}</small></span><ChevronRight className="row-chevron" size={15} /></button>)}</div>;
}
function ResidentsPage({ residents, search, setSearch, onSelect, onScan, onAdd }) {
  const [group, setGroup] = useState('All residents');
  const filtered = residents.filter(person => `${person.name} ${person.id} ${person.purok}`.toLowerCase().includes(search.toLowerCase()) && (group === 'All residents' || person.group === group));
  return <><PageHeading eyebrow="COMMUNITY DIRECTORY" title="Residents" description="Find a resident, view their ayuda status, or scan their QR identity card." action={<div className="heading-actions"><button className="button button-outline" onClick={onAdd}><Plus size={16} /> Add resident</button><button className="button button-primary" onClick={onScan}><ScanLine size={17} /> Scan QR</button></div>} /><div className="panel table-panel"><div className="table-toolbar"><div className="table-search"><Search size={16} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search residents by name, ID or purok" /></div><label className="select-wrap"><Filter size={15} /><select value={group} onChange={event => setGroup(event.target.value)}><option>All residents</option><option>General</option><option>Student</option><option>Senior citizen</option></select><ChevronDown size={14} /></label><span className="result-count">{filtered.length} residents</span></div><div className="table-scroll"><table><thead><tr><th>RESIDENT</th><th>RESIDENT ID</th><th>PUROK</th><th>GROUP</th><th>Q4 ASSISTANCE</th><th></th></tr></thead><tbody>{filtered.map(person => <tr key={person.id} onClick={() => onSelect(person)}><td><div className="table-person"><Avatar name={person.name} photo={person.photo} /><span><strong>{person.name}</strong><small>{person.birthday ? `Birthday ${dateLabel(person.birthday)}` : `${person.age} years old`}</small></span></div></td><td className="mono">{person.id}</td><td>{person.purok}</td><td><span className="group-pill">{person.group}</span></td><td><span className="status-number">{person.transactions.length} received</span></td><td><button className="row-open" aria-label={`View ${person.name}`}><ChevronRight size={16} /></button></td></tr>)}</tbody></table>{!filtered.length && <div className="empty-state"><Users size={25} /><p>No residents match your search.</p></div>}</div><div className="table-foot"><span>Showing {filtered.length} of {residents.length} registered residents</span><span>Demo directory <span className="local-indicator" /></span></div></div><div className="data-note"><ShieldCheck size={16} /><span><strong>Privacy note</strong> This demo uses fictional resident records. Use approved access controls and secure storage before entering real personal information.</span></div></>;
}
function ProgramsPage({ residents, onSelect }) {
  return <><PageHeading eyebrow="DISTRIBUTION CYCLE · Q4 2026" title="Ayuda programs" description="Track who has received each assistance program and who is still pending." /><div className="programs-stack">{PROGRAMS.map(program => {
    const Icon = program.icon; const received = residents.filter(resident => resident.transactions.some(tx => tx.programId === program.id)); const pending = residents.length - received.length;
    return <section className="panel program-detail" key={program.id}><div className="program-detail-head"><div className={`program-icon ${program.color}`}><Icon size={19} /></div><div className="program-title"><div><h2>{program.name}</h2><span className="program-cycle">{program.cycle}</span></div><p>{program.category} <span>·</span> {program.amount} per recipient</p></div><div className="program-stat"><strong>{received.length}</strong><span>received</span></div><div className="program-stat pending-stat"><strong>{pending}</strong><span>not yet</span></div></div><div className="program-progress"><div className="progress-track"><i style={{ width: `${received.length / Math.max(residents.length, 1) * 100}%` }} /></div><span>{received.length} of {residents.length} demo residents</span></div><div className="program-status-grid">{residents.map(resident => {
      const tx = resident.transactions.find(item => item.programId === program.id);
      return <button key={resident.id} className="program-status-row" onClick={() => onSelect(resident)}><Avatar name={resident.name} size="small" photo={resident.photo} /><span><strong>{resident.name}</strong><small>{resident.id} · {resident.purok}</small></span>{tx ? <span className="status-received"><CheckCircle2 size={14} /> Received <small>{dateLabel(tx.date)}</small></span> : <span className="status-pending"><span /> Not yet received</span>}<ChevronRight size={15} /></button>;
    })}</div></section>;
  })}</div></>;
}
function TransactionsPage({ transactions, search, setSearch }) {
  const filtered = transactions.filter(tx => `${tx.resident.name} ${tx.resident.id} ${programFor(tx.programId)?.name || ''}`.toLowerCase().includes(search.toLowerCase()));
  return <><PageHeading eyebrow="AUDIT TRAIL" title="Transactions" description="Every recorded distribution, its date, and the available proof of receipt." /><div className="panel table-panel"><div className="table-toolbar"><div className="table-search"><Search size={16} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search resident or program" /></div><span className="result-count">{filtered.length} records</span></div><div className="table-scroll"><table><thead><tr><th>RESIDENT</th><th>ASSISTANCE</th><th>DATE RECEIVED</th><th>AMOUNT</th><th>PHOTO PROOF</th><th></th></tr></thead><tbody>{filtered.map(tx => <tr key={tx.id}><td><div className="table-person"><Avatar name={tx.resident.name} photo={tx.resident.photo} /><span><strong>{tx.resident.name}</strong><small>{tx.resident.id}</small></span></div></td><td>{programFor(tx.programId)?.name || 'Assistance'}</td><td>{dateLabel(tx.date)}</td><td className="amount-cell">{programFor(tx.programId)?.amount || '—'}</td><td>{tx.photo ? <span className="proof-pill"><ImagePlus size={13} /> Photo saved</span> : <span className="no-proof">No photo</span>}</td><td>{tx.photo && <a className="photo-open" href={tx.photo} target="_blank" rel="noreferrer" title="Open proof photo"><ArrowDownToLine size={15} /></a>}</td></tr>)}</tbody></table>{!filtered.length && <div className="empty-state"><ClipboardList size={25} /><p>No transactions found.</p></div>}</div><div className="table-foot"><span>Distribution records in this browser</span><span>Proof photos stored locally</span></div></div><div className="data-note"><Info size={16} /><span>Demo records without photos are sample entries. New distributions require a photo proof to save.</span></div></>;
}
function NewResidentModal({ onClose, onSave }) {
  const [name, setName] = useState(''); const [birthday, setBirthday] = useState(''); const [gender, setGender] = useState(''); const [address, setAddress] = useState(''); const [group, setGroup] = useState('General'); const [purok, setPurok] = useState('Purok 1'); const [phone, setPhone] = useState(''); const [photo, setPhoto] = useState('');
  const choosePhoto = async (file) => { if (!file?.type.startsWith('image/')) return; try { setPhoto(await readSquarePhoto(file)); } catch {} };
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><form className="modal record-modal" onSubmit={event => { event.preventDefault(); onSave({ name: name.trim(), birthday, age: getAge(birthday), gender, address: address.trim(), group, purok, phone: phone.trim() || '—', photo }); }}><div className="modal-head"><div><div className="eyebrow">COMMUNITY DIRECTORY</div><h2>Add a resident</h2><p>A unique resident ID and QR code will be generated.</p></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div><label className="field-label">Full name<input required autoFocus maxLength={80} value={name} onChange={event => setName(event.target.value)} placeholder="Resident's full name" /></label><div className="form-two-col"><label className="field-label">Birthday<input required type="date" max={new Date().toISOString().slice(0, 10)} value={birthday} onChange={event => setBirthday(event.target.value)} /></label><label className="field-label">Gender<select value={gender} onChange={event => setGender(event.target.value)}><option value="">Select</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label></div><label className="field-label">Home address<input required value={address} onChange={event => setAddress(event.target.value)} placeholder="House no., street, barangay" /></label><div className="form-two-col"><label className="field-label">Purok<select value={purok} onChange={event => setPurok(event.target.value)}>{[1, 2, 3, 4, 5].map(number => <option key={number}>Purok {number}</option>)}</select></label><label className="field-label">Resident group<select value={group} onChange={event => setGroup(event.target.value)}><option>General</option><option>Student</option><option>Senior citizen</option></select></label></div><label className="field-label">Contact number<input maxLength={30} value={phone} onChange={event => setPhone(event.target.value)} placeholder="09xx xxx xxxx" /></label><div className="field-label">1 × 1 profile photo <span className="field-hint">Optional</span><input className="hidden-input" type="file" accept="image/*" capture="user" id="official-add-photo" onChange={event => choosePhoto(event.target.files?.[0])} /><label htmlFor="official-add-photo" className="photo-picker compact-photo-picker">{photo ? <img src={photo} alt="Resident profile preview" /> : <span className="photo-picker-icon"><Camera size={17} /></span>}<span><strong>{photo ? 'Photo ready' : 'Take or choose a photo'}</strong><small>Center-cropped square photo</small></span></label></div><div className="local-save-note"><QrCode size={15} /> Resident data is stored only in this browser. Their profile will show the personal QR code.</div><div className="form-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit"><Plus size={16} /> Add resident</button></div></form></div>;
}
function ScanModal({ onClose, onLookup }) {
  const [manual, setManual] = useState(''); const [cameraStatus, setCameraStatus] = useState('Starting camera…'); const scannerRef = useRef(null);
  useEffect(() => {
    let mounted = true; let timer;
    import('html5-qrcode').then(({ Html5QrcodeScanner }) => {
      if (!mounted) return;
      const scanner = new Html5QrcodeScanner('qr-reader', { fps: 8, qrbox: { width: 220, height: 220 }, rememberLastUsedCamera: true, showTorchButtonIfSupported: true }, false);
      scannerRef.current = scanner;
      scanner.render((decodedText) => { setCameraStatus('QR detected. Opening resident record…'); onLookup(decodedText); scanner.clear().catch(() => {}); }, () => {});
      timer = setTimeout(() => { if (document.querySelector('#qr-reader video')) setCameraStatus('Camera is ready. Point it at a resident QR code.'); }, 900);
    }).catch(() => setCameraStatus('Camera scanner could not load. Use manual lookup below.'));
    return () => { mounted = false; clearTimeout(timer); if (scannerRef.current) scannerRef.current.clear().catch(() => {}); };
  }, []);
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><div className="modal scan-modal"><div className="modal-head"><div><div className="eyebrow">RESIDENT LOOKUP</div><h2>Scan a QR code</h2><p>Point the camera at the resident’s barangay ID.</p></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div><div className="scanner-area"><div id="qr-reader" /><div className="camera-status"><span className="online-dot" />{cameraStatus}</div></div><div className="or-divider"><span />OR ENTER RESIDENT ID<span /></div><form className="manual-lookup" onSubmit={event => { event.preventDefault(); onLookup(manual); }}><div className="input-with-icon"><QrCode size={17} /><input autoFocus value={manual} onChange={event => setManual(event.target.value)} placeholder="BRG-001024" /></div><button className="button button-primary" disabled={!manual.trim()}>Find resident <ArrowRight size={15} /></button></form><div className="modal-footnote"><Info size={14} /> Camera access requires HTTPS or localhost. Use manual lookup if scanning is unavailable.</div></div></div>;
}
function ResidentModal({ resident, onClose, onRecord }) {
  const latest = [...resident.transactions].sort((a, b) => b.date.localeCompare(a.date));
  const downloadQR = () => { const svg = document.querySelector('.resident-qr svg'); if (!svg) return; const url = URL.createObjectURL(new Blob([svg.outerHTML], { type: 'image/svg+xml' })); const link = document.createElement('a'); link.href = url; link.download = `${resident.id}-qr.svg`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><div className="modal resident-modal"><div className="modal-head"><div><div className="eyebrow">RESIDENT PROFILE · {resident.id}</div><h2>Assistance record</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div><div className="resident-profile"><Avatar name={resident.name} size="large" photo={resident.photo} /><div className="resident-main"><h3>{resident.name}</h3><p>{resident.age} years old <span>·</span> {resident.group} <span>·</span> {resident.purok}</p><small><CalendarDays size={13} /> {resident.birthday ? dateLabel(resident.birthday) : 'Birthday not recorded'}</small><small><MapPin size={13} /> {resident.address || resident.purok}</small><small><Smartphone size={13} /> {resident.phone || 'No phone provided'}</small></div><div className="resident-qr"><QRCodeSVG value={`AYUDA:${resident.id}`} size={88} level="M" includeMargin /><span>SCAN TO VERIFY</span><button className="qr-download" onClick={downloadQR}><ArrowDownToLine size={11} /> Save QR</button></div></div><div className="record-section-title"><div><h3>This cycle’s assistance</h3><p>Q4 2026 · Current eligibility status</p></div><span className="record-count">{resident.transactions.length} received</span></div><div className="assistance-checks">{PROGRAMS.map(program => {
      const transaction = resident.transactions.find(item => item.programId === program.id); const Icon = program.icon;
      return <div className={`assistance-check ${transaction ? 'is-received' : ''}`} key={program.id}><div className={`check-program-icon ${program.color}`}><Icon size={16} /></div><div className="check-copy"><strong>{program.name}</strong><small>{program.amount} <span>·</span> {program.cycle}</small></div>{transaction ? <div className="received-status"><BadgeCheck size={15} /><span>Received<small>{dateLabel(transaction.date)}</small></span></div> : <span className="none-status">None</span>}</div>;
    })}</div><div className="record-section-title history-title"><div><h3>Transaction history</h3><p>Proof photos captured at distribution</p></div></div>{latest.length ? <div className="history-list">{latest.map(tx => <div className="history-row" key={tx.id}><div className="history-date"><span>{new Date(`${tx.date}T12:00:00`).toLocaleDateString('en-PH', { day: '2-digit' })}</span><small>{new Date(`${tx.date}T12:00:00`).toLocaleDateString('en-PH', { month: 'short' })}</small></div><div className="history-content"><strong>{programFor(tx.programId)?.name || 'Assistance'}</strong><small>{dateLabel(tx.date)} <span>·</span> {programFor(tx.programId)?.amount}</small></div>{tx.photo ? <a className="proof-thumb" href={tx.photo} target="_blank" rel="noreferrer"><img src={tx.photo} alt="Transaction proof" /></a> : <span className="proof-missing"><FileImage size={15} /> Demo entry</span>}</div>)}</div> : <div className="empty-state compact-empty"><FileCheck2 size={21} /><p>No ayuda received in this cycle yet.</p></div>}<div className="resident-modal-actions"><button className="button button-outline" onClick={onClose}>Close</button><button className="button button-primary" onClick={onRecord}><Plus size={16} /> Record assistance</button></div><div className="modal-footnote"><ShieldCheck size={14} /> Confirm the resident’s identity before recording a transaction.</div></div></div>;
}
function RecordModal({ resident, onClose, onSave }) {
  const eligible = PROGRAMS.filter(program => !resident.transactions.some(item => item.programId === program.id));
  const [programId, setProgramId] = useState(eligible[0]?.id || ''); const [date, setDate] = useState(new Date().toISOString().slice(0, 10)); const [photo, setPhoto] = useState(''); const [photoName, setPhotoName] = useState(''); const [error, setError] = useState('');
  const fileRef = useRef(null);
  const handlePhoto = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Please choose an image file.'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1000 / Math.max(img.width, img.height)); const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale)); canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        setPhoto(canvas.toDataURL('image/jpeg', 0.74)); setPhotoName(file.name); setError('');
      };
      img.onerror = () => setError('Could not read this image. Please choose another photo.'); img.src = reader.result;
    };
    reader.onerror = () => setError('Could not read this image. Please try again.'); reader.readAsDataURL(file);
  };
  const submit = (event) => {
    event.preventDefault();
    if (!programId) { setError('This resident has already received all listed programs this cycle.'); return; }
    if (!photo) { setError('A transaction proof photo is required before saving.'); return; }
    onSave(resident.id, { id: `TX-${Date.now()}`, programId, date, photo, recordedAt: new Date().toISOString() });
  };
  return <div className="modal-backdrop modal-front" onMouseDown={event => event.target === event.currentTarget && onClose()}><form className="modal record-modal" onSubmit={submit}><div className="modal-head"><div><div className="eyebrow">NEW DISTRIBUTION</div><h2>Record assistance</h2><p>For <strong>{resident.name}</strong> · {resident.id}</p></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div><label className="field-label">Ayuda program <select value={programId} onChange={event => setProgramId(event.target.value)}>{eligible.length ? eligible.map(program => <option key={program.id} value={program.id}>{program.name} — {program.amount}</option>) : <option value="">No programs pending</option>}</select>{!eligible.length && <small>All listed programs have been recorded for this cycle.</small>}</label><label className="field-label">Date received<input type="date" value={date} max={new Date().toISOString().slice(0, 10)} onChange={event => setDate(event.target.value)} required /></label><div className="field-label">Photo proof <span className="required-tag">REQUIRED</span><p className="field-hint">Take or upload a photo as proof of the transaction.</p><input ref={fileRef} className="hidden-input" type="file" accept="image/*" capture="environment" onChange={event => handlePhoto(event.target.files?.[0])} /><button type="button" className={`upload-box ${photo ? 'has-photo' : ''}`} onClick={() => fileRef.current?.click()}>{photo ? <><img src={photo} alt="Proof preview" /><span className="upload-caption"><CheckCircle2 size={15} /> {photoName || 'Photo attached'} <small>Tap to replace</small></span></> : <><span className="upload-icon"><ImagePlus size={19} /></span><strong>Take or upload a photo</strong><small>Image is resized and saved in this browser</small></>}</button></div>{error && <div className="form-error"><Info size={14} />{error}</div>}<div className="local-save-note"><ShieldCheck size={15} /> Proof stays in this browser’s local storage. Back up securely before relying on this record.</div><div className="form-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit" disabled={!eligible.length}><Check size={16} /> Save transaction</button></div></form></div>;
}
export default App;
