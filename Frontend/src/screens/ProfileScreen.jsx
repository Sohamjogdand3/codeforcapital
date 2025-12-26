import React, { useState, useEffect } from 'react';
import { 
  User, Mail, Phone, MapPin, Camera, Settings,
  Wallet, TrendingUp, TrendingDown, PiggyBank, CreditCard, ChevronDown
} from 'lucide-react';

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('Personal Info');
  const [user, setUser] = useState(null);

  // --- MOCK FINANCIAL DATA ---
  const financials = {
    balance: 452500.75,
    income: 85000.0,
    expenses: 53200.4,
    savings: 187500.0,
    netChange: 31790.6,
  };

  const formatRupee = (val) =>
    '₹' +
    val.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // 🔐 FETCH LOGGED-IN USER
  useEffect(() => {
    fetch('http://localhost:8000/auth/profile/', {
      credentials: 'include',
    })
      .then((res) => {
        if (!res.ok) throw new Error('Not authenticated');
        return res.json();
      })
      .then((data) =>
        setUser({
          firstName: data.name,
          lastName: '',
          email: data.email,
          phone: '+91 98765 43210',
          location: 'India',
          joinDate: '2024',
          dob: '',
          gender: '',
          nationality: 'Indian',
          occupation: '',
        })
      )
      .catch(() => {
        console.log('User not logged in');
      });
  }, []);

  if (!user) return null; // prevent render crash

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button style={styles.backBtn}>←</button>
          <div>
            <h1 style={styles.pageTitle}>Profile Settings</h1>
            <p style={styles.pageSubtitle}>Manage your account and preferences</p>
          </div>
        </div>
        <button style={styles.settingsBtn}>
          <Settings size={18} /> Settings
        </button>
      </div>

      {/* PROFILE CARD */}
      <div style={styles.profileCard}>
        <div style={styles.profileHeaderContent}>
          <div style={{ position: 'relative' }}>
            <div style={styles.avatarCircle}>
              <span style={styles.avatarText}>
                {user.firstName.charAt(0).toUpperCase()}
              </span>
            </div>
            <button style={styles.cameraBtn}>
              <Camera size={14} color="#fff" />
            </button>
          </div>

          <div style={{ flex: 1 }}>
            <h2 style={styles.userName}>
              {user.firstName} {user.lastName}
            </h2>
            <p style={styles.memberSince}>Member since {user.joinDate}</p>

            <div style={styles.contactRow}>
              <div style={styles.contactItem}>
                <Mail size={14} /> {user.email}
              </div>
              <div style={styles.contactItem}>
                <Phone size={14} /> {user.phone}
              </div>
              <div style={styles.contactItem}>
                <MapPin size={14} /> {user.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={styles.statsGrid}>
        <StatCard label="Total Balance" value={formatRupee(financials.balance)} icon={Wallet} />
        <StatCard label="Monthly Income" value={formatRupee(financials.income)} icon={TrendingUp} />
        <StatCard label="Monthly Expenses" value={formatRupee(financials.expenses)} icon={TrendingDown} />
        <StatCard label="Savings" value={formatRupee(financials.savings)} icon={PiggyBank} />
      </div>

      {/* NET CHANGE */}
      <div style={styles.netCard}>
        <CreditCard size={24} />
        <div>
          <div>Net Monthly Change</div>
          <strong>+{formatRupee(financials.netChange)}</strong>
        </div>
      </div>

      {/* TABS */}
      <div style={styles.tabContainer}>
        {['Personal Info', 'Security', 'Financial'].map((tab) => (
          <button
            key={tab}
            style={activeTab === tab ? styles.activeTab : styles.tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Personal Info' && (
        <div style={styles.formCard}>
          <FormInput label="First Name" value={user.firstName} />
          <FormInput label="Email" value={user.email} />
        </div>
      )}

      {activeTab !== 'Personal Info' && (
        <div style={styles.emptyTab}>Coming soon</div>
      )}
    </div>
  );
};

// --- SUB COMPONENTS ---
const StatCard = ({ label, value, icon: Icon }) => (
  <div style={styles.statCard}>
    <Icon />
    <div>{label}</div>
    <strong>{value}</strong>
  </div>
);

const FormInput = ({ label, value }) => (
  <div>
    <label>{label}</label>
    <input value={value} readOnly />
  </div>
);

// --- STYLES (UNCHANGED / SAFE) ---
const styles = {
  container: { padding: 32 },
  header: { display: 'flex', justifyContent: 'space-between' },
  backBtn: { fontSize: 24 },
  pageTitle: { fontSize: 24, fontWeight: 'bold' },
  pageSubtitle: { color: '#6B7280' },
  settingsBtn: { padding: 8 },
  profileCard: { background: '#fff', padding: 24, borderRadius: 16 },
  profileHeaderContent: { display: 'flex', gap: 24 },
  avatarCircle: { width: 80, height: 80, borderRadius: '50%', background: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 28, fontWeight: 'bold' },
  cameraBtn: { position: 'absolute', bottom: 0, right: 0 },
  userName: { fontSize: 22, fontWeight: 'bold' },
  memberSince: { color: '#6B7280' },
  contactRow: { display: 'flex', gap: 16 },
  contactItem: { display: 'flex', gap: 6 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 },
  statCard: { background: '#fff', padding: 16, borderRadius: 12 },
  netCard: { marginTop: 24, padding: 16, background: '#ECFDF5', borderRadius: 12 },
  tabContainer: { marginTop: 24, display: 'flex', gap: 8 },
  tab: { padding: '8px 16px' },
  activeTab: { padding: '8px 16px', background: '#fff' },
  formCard: { background: '#fff', padding: 24, marginTop: 16 },
  emptyTab: { marginTop: 24, textAlign: 'center', color: '#6B7280' },
};

export default ProfileScreen;
