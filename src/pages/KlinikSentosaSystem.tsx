import React, { useState } from 'react';
import { User, Calendar, Pill, MessageSquare, LogOut, Users, ClipboardList, Activity, FileText, Plus, Edit, Trash2, Search, Save, X, DollarSign, Database } from 'lucide-react';

const KlinikSentosaSystem = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const users = [
    { username: 'admin', password: 'admin123', role: 'admin', name: 'Administrator' },
    { username: 'dokter', password: 'dokter123', role: 'dokter', name: 'Dr. Sarah' },
    { username: 'apoteker', password: 'apoteker123', role: 'apoteker', name: 'Apt. John' }
  ];

  const [patients, setPatients] = useState([
    {
      id: 'P001',
      name: 'Budi Santoso',
      nik: '7171012345678901',
      dob: '1985-05-15',
      gender: 'Laki-laki',
      address: 'Jl. Merdeka No. 10, Manado',
      contact: '081234567890',
      allergy: 'Penisilin',
      medicalHistory: 'Hipertensi'
    }
  ]);

  const [visits, setVisits] = useState([
    {
      id: 'V001',
      patientId: 'P001',
      patientName: 'Budi Santoso',
      visitDate: '2025-11-12',
      queueNo: 'A001',
      status: 'Menunggu',
      complaint: 'Demam dan batuk',
      diagnosis: '',
      notes: ''
    }
  ]);

  const [prescriptions, setPrescriptions] = useState<any[]>([]);

  const [drugs, setDrugs] = useState([
    { id: 'D001', name: 'Paracetamol 500mg', stock: 100, unitPrice: 5000, expiryDate: '2026-12-31' },
    { id: 'D002', name: 'Amoxicillin 500mg', stock: 50, unitPrice: 15000, expiryDate: '2026-10-15' },
    { id: 'D003', name: 'Vitamin C 1000mg', stock: 200, unitPrice: 3000, expiryDate: '2027-03-20' }
  ]);

  const [complaints, setComplaints] = useState([
    {
      id: 'C001',
      patientId: 'P001',
      patientName: 'Budi Santoso',
      content: 'Pelayanan sangat baik dan ramah',
      status: 'Baru',
      response: '',
      date: '2025-11-10'
    }
  ]);

  const [transactions, setTransactions] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const doLogin = () => {
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
      setLoginError('');
      setActiveMenu('dashboard');
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Username atau password salah!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveMenu('dashboard');
  };

  const handlePatientSubmit = (formData: any) => {
    if (editingItem) {
      setPatients(prev => prev.map(p => p.id === editingItem.id ? { ...formData, id: editingItem.id } : p));
      alert('Data pasien berhasil diupdate!');
    } else {
      const newId = 'P' + String(patients.length + 1).padStart(3, '0');
      setPatients(prev => [...prev, { ...formData, id: newId }]);
      alert('Pasien baru berhasil ditambahkan dengan ID: ' + newId);
    }
    setShowModal(false);
    setEditingItem(null);
  };

  const handleVisitSubmit = (formData: any) => {
    if (editingItem) {
      setVisits(prev => prev.map(v => v.id === editingItem.id ? { ...formData, id: editingItem.id } : v));
      alert('Data kunjungan berhasil diupdate!');
    } else {
      const newId = 'V' + String(visits.length + 1).padStart(3, '0');
      const queueNo = 'A' + String(visits.filter(v => v.visitDate === formData.visitDate).length + 1).padStart(3, '0');
      setVisits(prev => [...prev, { ...formData, id: newId, queueNo, status: 'Menunggu' }]);
      alert('Pasien berhasil didaftarkan! No. Antrian: ' + queueNo);
    }
    setShowModal(false);
    setEditingItem(null);
  };

  const handlePrescriptionSubmit = (formData: any) => {
    const newId = 'PR' + String(prescriptions.length + 1).padStart(3, '0');
    setPrescriptions(prev => [...prev, { ...formData, id: newId, date: new Date().toISOString().split('T')[0], status: 'Pending' }]);
    setVisits(prev => prev.map(v => v.id === formData.visitId ? { ...v, status: 'Selesai Periksa' } : v));
    alert('Resep berhasil dibuat dengan ID: ' + newId);
    setShowModal(false);
  };

  const handleDrugSubmit = (formData: any) => {
    if (editingItem) {
      setDrugs(prev => prev.map(d => d.id === editingItem.id ? { ...formData, id: editingItem.id } : d));
      alert('Data obat berhasil diupdate!');
    } else {
      const newId = 'D' + String(drugs.length + 1).padStart(3, '0');
      setDrugs(prev => [...prev, { ...formData, id: newId }]);
      alert('Obat baru berhasil ditambahkan dengan ID: ' + newId);
    }
    setShowModal(false);
    setEditingItem(null);
  };

  const handleDispenseDrug = (prescription: any) => {
    let canDispense = true;
    
    prescription.items.forEach((item: any) => {
      const drug = drugs.find(d => d.id === item.drugId);
      if (!drug || drug.stock < item.quantity) {
        canDispense = false;
        alert(`Stok ${drug?.name || 'obat'} tidak mencukupi!`);
      }
    });

    if (!canDispense) return;

    prescription.items.forEach((item: any) => {
      setDrugs(prev => prev.map(d => 
        d.id === item.drugId ? { ...d, stock: d.stock - item.quantity } : d
      ));
    });

    setPrescriptions(prev => prev.map(p => 
      p.id === prescription.id ? { ...p, status: 'Diserahkan' } : p
    ));

    const totalAmount = prescription.items.reduce((sum: number, item: any) => {
      const drug = drugs.find(d => d.id === item.drugId);
      return sum + ((drug?.unitPrice || 0) * item.quantity);
    }, 0) + 50000;

    const newTransaction = {
      id: 'T' + String(transactions.length + 1).padStart(3, '0'),
      visitId: prescription.visitId,
      amount: totalAmount,
      paymentMethod: 'Tunai',
      timestamp: new Date().toLocaleString('id-ID'),
      cashier: currentUser.name
    };

    setTransactions(prev => [...prev, newTransaction]);
    alert('Obat berhasil diserahkan dan transaksi dicatat!\nTotal: Rp ' + totalAmount.toLocaleString('id-ID'));
  };

  const handlePayment = (visitId: string, amount: number, method: string) => {
    const newTransaction = {
      id: 'T' + String(transactions.length + 1).padStart(3, '0'),
      visitId: visitId,
      amount: amount,
      paymentMethod: method,
      timestamp: new Date().toLocaleString('id-ID'),
      cashier: currentUser.name
    };

    setTransactions(prev => [...prev, newTransaction]);
    setVisits(prev => prev.map(v => 
      v.id === visitId ? { ...v, status: 'Selesai & Lunas' } : v
    ));
    alert('Pembayaran berhasil!\nTotal: Rp ' + amount.toLocaleString('id-ID'));
  };

  const handleComplaintResponse = (complaintId: string, response: string) => {
    setComplaints(prev => prev.map(c => 
      c.id === complaintId ? { ...c, response, status: 'Diproses' } : c
    ));
    alert('Tanggapan berhasil dikirim!');
  };

  const handleDelete = (id: string, type: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      if (type === 'patient') setPatients(prev => prev.filter(p => p.id !== id));
      if (type === 'drug') setDrugs(prev => prev.filter(d => d.id !== id));
      alert('Data berhasil dihapus!');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyber-green-dark via-cyber-black to-cyber-black flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLCAyNTUsIDEzNiwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        
        <div className="glass-card rounded-2xl shadow-2xl p-8 w-full max-w-md relative z-10 border-glow">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-br from-cyber-green to-cyber-green-dark w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg btn-neon">
              <Activity className="w-10 h-10 text-cyber-black" />
            </div>
            <h1 className="text-4xl font-bold text-cyber-green text-glow mb-2">Klinik Sentosa</h1>
            <p className="text-muted-foreground">Sistem Informasi Klinik</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && doLogin()}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground placeholder:text-muted-foreground"
                placeholder="Masukkan username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && doLogin()}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground placeholder:text-muted-foreground"
                placeholder="Masukkan password"
              />
            </div>

            {loginError && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-xl text-sm backdrop-blur-sm">
                {loginError}
              </div>
            )}

            <button
              onClick={doLogin}
              className="w-full bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg transition-smooth font-semibold btn-neon"
            >
              Login
            </button>

            <div className="mt-6 glass-card p-4 rounded-xl">
              <p className="text-xs text-muted-foreground font-semibold mb-2">Akun Demo:</p>
              <p className="text-xs text-muted-foreground">Admin: admin / admin123</p>
              <p className="text-xs text-muted-foreground">Dokter: dokter / dokter123</p>
              <p className="text-xs text-muted-foreground">Apoteker: apoteker / apoteker123</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-black via-cyber-dark-gray to-cyber-black relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLCAyNTUsIDEzNiwgMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div>
      
      <div className="relative z-10 glass-card border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-cyber-green to-cyber-green-glow p-2 rounded-xl shadow-lg">
                <Activity className="w-8 h-8 text-cyber-black" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-cyber-green text-glow">Klinik Sentosa</h1>
                <p className="text-sm text-muted-foreground">Sistem Informasi Klinik</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-foreground">{currentUser.name}</p>
                <p className="text-sm text-cyber-green capitalize">{currentUser.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-secondary hover:bg-secondary/80 px-4 py-2 rounded-xl flex items-center gap-2 transition-smooth border border-border/30 hover:border-primary/50"
              >
                <LogOut className="w-4 h-4 text-cyber-green" />
                <span className="text-foreground">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 relative z-10">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-3">
            <div className="glass-card rounded-xl p-4 border-glow">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveMenu('dashboard')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                    activeMenu === 'dashboard' 
                      ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                      : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Activity className={`w-5 h-5 ${activeMenu === 'dashboard' ? 'text-cyber-green' : ''}`} />
                  <span className="font-medium">Dashboard</span>
                </button>

                {currentUser.role === 'admin' && (
                  <>
                    <button
                      onClick={() => setActiveMenu('patients')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'patients' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Users className={`w-5 h-5 ${activeMenu === 'patients' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Data Pasien</span>
                    </button>
                    <button
                      onClick={() => setActiveMenu('registration')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'registration' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <ClipboardList className={`w-5 h-5 ${activeMenu === 'registration' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Pendaftaran</span>
                    </button>
                    <button
                      onClick={() => setActiveMenu('payment')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'payment' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <DollarSign className={`w-5 h-5 ${activeMenu === 'payment' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Pembayaran</span>
                    </button>
                    <button
                      onClick={() => setActiveMenu('complaints')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'complaints' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <MessageSquare className={`w-5 h-5 ${activeMenu === 'complaints' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Keluhan & Saran</span>
                    </button>
                    <button
                      onClick={() => setActiveMenu('database')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'database' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Database className={`w-5 h-5 ${activeMenu === 'database' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Database Design</span>
                    </button>
                  </>
                )}

                {currentUser.role === 'dokter' && (
                  <>
                    <button
                      onClick={() => setActiveMenu('examination')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'examination' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <FileText className={`w-5 h-5 ${activeMenu === 'examination' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Pemeriksaan</span>
                    </button>
                    <button
                      onClick={() => setActiveMenu('prescriptions')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'prescriptions' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <FileText className={`w-5 h-5 ${activeMenu === 'prescriptions' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Resep Obat</span>
                    </button>
                  </>
                )}

                {currentUser.role === 'apoteker' && (
                  <>
                    <button
                      onClick={() => setActiveMenu('pharmacy')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'pharmacy' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Pill className={`w-5 h-5 ${activeMenu === 'pharmacy' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Apotek</span>
                    </button>
                    <button
                      onClick={() => setActiveMenu('drugs')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                        activeMenu === 'drugs' 
                          ? 'bg-gradient-to-r from-cyber-green/20 to-cyber-green-glow/10 text-cyber-green border border-cyber-green/30 shadow-lg' 
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Pill className={`w-5 h-5 ${activeMenu === 'drugs' ? 'text-cyber-green' : ''}`} />
                      <span className="font-medium">Data Obat</span>
                    </button>
                  </>
                )}
              </nav>
            </div>
          </div>

          <div className="col-span-9">
            {activeMenu === 'dashboard' && (
              <Dashboard 
                role={currentUser.role} 
                visits={visits} 
                patients={patients} 
                prescriptions={prescriptions} 
                complaints={complaints} 
                drugs={drugs} 
                transactions={transactions}
              />
            )}
            {activeMenu === 'patients' && (
              <PatientsPage 
                patients={patients} 
                setShowModal={setShowModal} 
                setModalType={setModalType} 
                setEditingItem={setEditingItem} 
                handleDelete={handleDelete} 
                searchTerm={searchTerm} 
                setSearchTerm={setSearchTerm} 
              />
            )}
            {activeMenu === 'registration' && (
              <RegistrationPage 
                visits={visits} 
                patients={patients} 
                setShowModal={setShowModal} 
                setModalType={setModalType} 
                setEditingItem={setEditingItem} 
              />
            )}
            {activeMenu === 'payment' && (
              <PaymentPage 
                visits={visits}
                transactions={transactions}
                handlePayment={handlePayment}
              />
            )}
            {activeMenu === 'examination' && (
              <ExaminationPage 
                visits={visits} 
                setVisits={setVisits} 
                patients={patients} 
              />
            )}
            {activeMenu === 'prescriptions' && (
              <PrescriptionsPage 
                visits={visits} 
                drugs={drugs}
                setShowModal={setShowModal}
                setModalType={setModalType}
                prescriptions={prescriptions}
              />
            )}
            {activeMenu === 'pharmacy' && (
              <PharmacyPage 
                prescriptions={prescriptions}
                drugs={drugs}
                visits={visits}
                handleDispenseDrug={handleDispenseDrug}
              />
            )}
            {activeMenu === 'drugs' && (
              <DrugsPage 
                drugs={drugs}
                setShowModal={setShowModal}
                setModalType={setModalType}
                setEditingItem={setEditingItem}
                handleDelete={handleDelete}
              />
            )}
            {activeMenu === 'complaints' && (
              <ComplaintsPage 
                complaints={complaints}
                handleComplaintResponse={handleComplaintResponse}
              />
            )}
            {activeMenu === 'database' && <DatabaseDesignPage />}
          </div>
        </div>
      </div>

      {showModal && modalType === 'patient' && (
        <PatientModal
          editingItem={editingItem}
          onSubmit={handlePatientSubmit}
          onClose={() => { setShowModal(false); setEditingItem(null); }}
        />
      )}

      {showModal && modalType === 'visit' && (
        <VisitModal
          editingItem={editingItem}
          patients={patients}
          onSubmit={handleVisitSubmit}
          onClose={() => { setShowModal(false); setEditingItem(null); }}
        />
      )}

      {showModal && modalType === 'prescription' && (
        <PrescriptionModal
          visits={visits}
          drugs={drugs}
          onSubmit={handlePrescriptionSubmit}
          onClose={() => { setShowModal(false); }}
        />
      )}

      {showModal && modalType === 'drug' && (
        <DrugModal
          editingItem={editingItem}
          onSubmit={handleDrugSubmit}
          onClose={() => { setShowModal(false); setEditingItem(null); }}
        />
      )}
    </div>
  );
};

const Dashboard = ({ role, visits, patients, prescriptions, complaints, drugs, transactions }: any) => {
  const todayVisits = visits.filter((v: any) => v.visitDate === new Date().toISOString().split('T')[0]);
  const todayTransactions = transactions.filter((t: any) => t.timestamp.startsWith(new Date().toLocaleDateString('id-ID')));
  const todayRevenue = todayTransactions.reduce((sum: number, t: any) => sum + t.amount, 0);
  
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-cyber-green text-glow">Dashboard</h2>
      
      <div className="grid grid-cols-3 gap-6">
        {role === 'admin' && (
          <>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Total Pasien</p>
                  <p className="text-4xl font-bold text-cyber-green text-glow">{patients.length}</p>
                </div>
                <Users className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Kunjungan Hari Ini</p>
                  <p className="text-4xl font-bold text-cyber-green text-glow">{todayVisits.length}</p>
                </div>
                <Calendar className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Pendapatan Hari Ini</p>
                  <p className="text-2xl font-bold text-cyber-green text-glow">Rp {todayRevenue.toLocaleString('id-ID')}</p>
                </div>
                <DollarSign className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
          </>
        )}

        {role === 'dokter' && (
          <>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Antrian Hari Ini</p>
                  <p className="text-4xl font-bold text-cyber-green text-glow">{todayVisits.length}</p>
                </div>
                <ClipboardList className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Menunggu Periksa</p>
                  <p className="text-4xl font-bold text-cyber-green text-glow">{visits.filter((v: any) => v.status === 'Menunggu').length}</p>
                </div>
                <Users className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Selesai Hari Ini</p>
                  <p className="text-4xl font-bold text-cyber-green text-glow">{todayVisits.filter((v: any) => v.status === 'Selesai Periksa').length}</p>
                </div>
                <FileText className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
          </>
        )}

        {role === 'apoteker' && (
          <>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Total Obat</p>
                  <p className="text-4xl font-bold text-cyber-green text-glow">{drugs.length}</p>
                </div>
                <Pill className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Resep Pending</p>
                  <p className="text-4xl font-bold text-cyber-green text-glow">{prescriptions.filter((p: any) => p.status === 'Pending').length}</p>
                </div>
                <FileText className="w-16 h-16 text-cyber-green opacity-20" />
              </div>
            </div>
            <div className="glass-card-hover rounded-xl p-6 border border-border/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Stok Menipis</p>
                  <p className="text-4xl font-bold text-destructive text-glow">{drugs.filter((d: any) => d.stock < 20).length}</p>
                </div>
                <Pill className="w-16 h-16 text-destructive opacity-20" />
              </div>
            </div>
          </>
        )}
      </div>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <h3 className="text-xl font-bold text-foreground mb-4">Aktivitas Terkini</h3>
        <div className="space-y-3">
          {visits.slice(0, 5).map((visit: any) => (
            <div key={visit.id} className="flex items-center justify-between py-3 px-4 rounded-lg bg-muted/30 border border-border/20 hover:border-cyber-green/30 transition-smooth">
              <div>
                <p className="font-semibold text-foreground">{visit.patientName}</p>
                <p className="text-sm text-cyber-green">Antrian: {visit.queueNo}</p>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  visit.status === 'Menunggu' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                  visit.status === 'Selesai Periksa' ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30' :
                  visit.status === 'Selesai & Lunas' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {visit.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PatientsPage = ({ patients, setShowModal, setModalType, setEditingItem, handleDelete, searchTerm, setSearchTerm }: any) => {
  const filteredPatients = patients.filter((p: any) => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.nik.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-cyber-green text-glow">Data Pasien</h2>
        <button
          onClick={() => { setShowModal(true); setModalType('patient'); setEditingItem(null); }}
          className="bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black px-6 py-3 rounded-xl hover:shadow-lg flex items-center gap-2 font-semibold btn-neon"
        >
          <Plus className="w-4 h-4" />
          Tambah Pasien
        </button>
      </div>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-4 w-5 h-5 text-cyber-green" />
            <input
              type="text"
              placeholder="Cari nama atau NIK pasien..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyber-green/30">
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">ID</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Nama</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">NIK</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Jenis Kelamin</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Kontak</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient: any) => (
                <tr key={patient.id} className="border-b border-border/20 hover:bg-cyber-green/5 transition-smooth">
                  <td className="px-4 py-4 text-sm text-foreground">{patient.id}</td>
                  <td className="px-4 py-4 text-sm font-medium text-foreground">{patient.name}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{patient.nik}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{patient.gender}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{patient.contact}</td>
                  <td className="px-4 py-4 text-sm">
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditingItem(patient); setModalType('patient'); setShowModal(true); }}
                        className="p-2 rounded-lg bg-cyber-green/20 text-cyber-green hover:bg-cyber-green/30 border border-cyber-green/30 transition-smooth"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(patient.id, 'patient')}
                        className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 border border-destructive/30 transition-smooth"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const RegistrationPage = ({ visits, patients, setShowModal, setModalType, setEditingItem }: any) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-cyber-green text-glow">Pendaftaran Pasien</h2>
        <button
          onClick={() => { setShowModal(true); setModalType('visit'); setEditingItem(null); }}
          className="bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black px-6 py-3 rounded-xl hover:shadow-lg flex items-center gap-2 font-semibold btn-neon"
        >
          <Plus className="w-4 h-4" />
          Daftarkan Pasien
        </button>
      </div>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <h3 className="text-xl font-semibold text-foreground mb-4">Daftar Kunjungan Hari Ini</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyber-green/30">
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">No. Antrian</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Nama Pasien</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Tanggal</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Keluhan</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Status</th>
              </tr>
            </thead>
            <tbody>
              {visits.map((visit: any) => (
                <tr key={visit.id} className="border-b border-border/20 hover:bg-cyber-green/5 transition-smooth">
                  <td className="px-4 py-4 text-sm font-bold text-cyber-green">{visit.queueNo}</td>
                  <td className="px-4 py-4 text-sm font-medium text-foreground">{visit.patientName}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{visit.visitDate}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{visit.complaint}</td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      visit.status === 'Menunggu' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                      visit.status === 'Selesai Periksa' ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30' :
                      visit.status === 'Selesai & Lunas' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {visit.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const PaymentPage = ({ visits, transactions, handlePayment }: any) => {
  const [selectedVisit, setSelectedVisit] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState('Tunai');
  const [amount, setAmount] = useState(50000);

  const unpaidVisits = visits.filter((v: any) => v.status === 'Selesai Periksa');

  const handleSubmitPayment = () => {
    if (!selectedVisit) {
      alert('Pilih kunjungan terlebih dahulu!');
      return;
    }
    if (amount <= 0) {
      alert('Jumlah pembayaran harus lebih dari 0!');
      return;
    }
    handlePayment(selectedVisit.id, amount, paymentMethod);
    setSelectedVisit(null);
    setAmount(50000);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-cyber-green text-glow">Pembayaran</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-6 border border-border/30">
          <h3 className="text-xl font-semibold text-foreground mb-4">Daftar Kunjungan Belum Lunas</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {unpaidVisits.map((visit: any) => (
              <div
                key={visit.id}
                onClick={() => {
                  setSelectedVisit(visit);
                  setAmount(50000);
                }}
                className={`p-4 rounded-xl cursor-pointer transition-smooth ${
                  selectedVisit?.id === visit.id 
                    ? 'bg-cyber-green/20 border-2 border-cyber-green' 
                    : 'bg-muted/30 border border-border/30 hover:border-cyber-green/50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-lg text-cyber-green">{visit.queueNo}</p>
                    <p className="font-semibold text-foreground">{visit.patientName}</p>
                    <p className="text-sm text-muted-foreground mt-1">Tanggal: {visit.visitDate}</p>
                  </div>
                </div>
              </div>
            ))}
            {unpaidVisits.length === 0 && (
              <p className="text-center text-muted-foreground py-8">Tidak ada kunjungan yang perlu dibayar</p>
            )}
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 border border-border/30">
          <h3 className="text-xl font-semibold text-foreground mb-4">Form Pembayaran</h3>
          {selectedVisit ? (
            <div className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-xl border border-border/20">
                <p className="text-sm text-muted-foreground">Pasien</p>
                <p className="font-bold text-lg text-foreground">{selectedVisit.patientName}</p>
                <p className="text-sm text-cyber-green mt-2">No. Antrian: {selectedVisit.queueNo}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Jumlah Pembayaran (Rp)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Metode Pembayaran</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                >
                  <option value="Tunai">Tunai</option>
                  <option value="Debit">Kartu Debit</option>
                  <option value="Kredit">Kartu Kredit</option>
                  <option value="Transfer">Transfer Bank</option>
                </select>
              </div>

              <button
                onClick={handleSubmitPayment}
                className="w-full bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg flex items-center justify-center gap-2 font-semibold btn-neon"
              >
                <DollarSign className="w-5 h-5" />
                Proses Pembayaran
              </button>
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-12">
              <DollarSign className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>Pilih kunjungan dari daftar untuk memproses pembayaran</p>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <h3 className="text-xl font-semibold text-foreground mb-4">Riwayat Transaksi Hari Ini</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyber-green/30">
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">ID</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Waktu</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Jumlah</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Metode</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Kasir</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction: any) => (
                <tr key={transaction.id} className="border-b border-border/20 hover:bg-cyber-green/5 transition-smooth">
                  <td className="px-4 py-4 text-sm text-cyber-green font-semibold">{transaction.id}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{transaction.timestamp}</td>
                  <td className="px-4 py-4 text-sm font-semibold text-foreground">Rp {transaction.amount.toLocaleString('id-ID')}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{transaction.paymentMethod}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{transaction.cashier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ExaminationPage = ({ visits, setVisits, patients }: any) => {
  const [selectedVisit, setSelectedVisit] = useState<any>(null);
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');

  const waitingVisits = visits.filter((v: any) => v.status === 'Menunggu' || v.status === 'Dalam Pemeriksaan');

  const handleStartExamination = (visit: any) => {
    setSelectedVisit(visit);
    setDiagnosis(visit.diagnosis || '');
    setNotes(visit.notes || '');
    setVisits((prev: any) => prev.map((v: any) => 
      v.id === visit.id ? { ...v, status: 'Dalam Pemeriksaan' } : v
    ));
  };

  const handleSaveExamination = () => {
    if (!diagnosis || !notes) {
      alert('Harap isi diagnosis dan catatan pemeriksaan!');
      return;
    }

    setVisits((prev: any) => prev.map((v: any) => 
      v.id === selectedVisit.id ? { ...v, diagnosis, notes, status: 'Selesai Periksa' } : v
    ));

    alert('Catatan pemeriksaan berhasil disimpan!');
    setSelectedVisit(null);
    setDiagnosis('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-cyber-green text-glow">Pemeriksaan Pasien</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-6 border border-border/30">
          <h3 className="text-xl font-semibold text-foreground mb-4">Daftar Antrian</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {waitingVisits.map((visit: any) => (
              <div
                key={visit.id}
                onClick={() => handleStartExamination(visit)}
                className={`p-4 rounded-xl cursor-pointer transition-smooth ${
                  selectedVisit?.id === visit.id 
                    ? 'bg-cyber-green/20 border-2 border-cyber-green' 
                    : 'bg-muted/30 border border-border/30 hover:border-cyber-green/50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-lg text-cyber-green">{visit.queueNo}</p>
                    <p className="font-semibold text-foreground">{visit.patientName}</p>
                    <p className="text-sm text-muted-foreground mt-1">Keluhan: {visit.complaint}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    visit.status === 'Dalam Pemeriksaan' 
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  }`}>
                    {visit.status}
                  </span>
                </div>
              </div>
            ))}
            {waitingVisits.length === 0 && (
              <p className="text-center text-muted-foreground py-8">Tidak ada pasien dalam antrian</p>
            )}
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 border border-border/30">
          <h3 className="text-xl font-semibold text-foreground mb-4">Form Pemeriksaan</h3>
          {selectedVisit ? (
            <div className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-xl border border-border/20">
                <p className="text-sm text-muted-foreground">Pasien</p>
                <p className="font-bold text-lg text-foreground">{selectedVisit.patientName}</p>
                <p className="text-sm text-cyber-green mt-2">No. Antrian: {selectedVisit.queueNo}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Diagnosis</label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground placeholder:text-muted-foreground"
                  placeholder="Masukkan diagnosis..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Catatan Pemeriksaan</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground placeholder:text-muted-foreground"
                  placeholder="Masukkan catatan pemeriksaan..."
                />
              </div>

              <button
                onClick={handleSaveExamination}
                className="w-full bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg flex items-center justify-center gap-2 font-semibold btn-neon"
              >
                <Save className="w-5 h-5" />
                Simpan Catatan
              </button>
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-12">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>Pilih pasien dari daftar antrian untuk memulai pemeriksaan</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PrescriptionsPage = ({ visits, drugs, setShowModal, setModalType, prescriptions }: any) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-cyber-green text-glow">Pembuatan Resep</h2>
        <button
          onClick={() => { setShowModal(true); setModalType('prescription'); }}
          className="bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black px-6 py-3 rounded-xl hover:shadow-lg flex items-center gap-2 font-semibold btn-neon"
        >
          <Plus className="w-4 h-4" />
          Buat Resep
        </button>
      </div>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <h3 className="text-xl font-semibold text-foreground mb-4">Daftar Resep</h3>
        <div className="space-y-4">
          {prescriptions.map((prescription: any) => {
            const visit = visits.find((v: any) => v.id === prescription.visitId);
            return (
              <div key={prescription.id} className="bg-muted/30 border border-border/20 rounded-xl p-4 hover:border-cyber-green/30 transition-smooth">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold text-foreground">ID Resep: {prescription.id}</p>
                    <p className="text-sm text-muted-foreground">Pasien: {visit?.patientName}</p>
                    <p className="text-sm text-muted-foreground">Tanggal: {prescription.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    prescription.status === 'Diserahkan' ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30' :
                    'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  }`}>
                    {prescription.status || 'Pending'}
                  </span>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="font-semibold text-sm text-foreground mb-2">Item Obat:</p>
                  {prescription.items.map((item: any, idx: number) => {
                    const drug = drugs.find((d: any) => d.id === item.drugId);
                    return (
                      <div key={idx} className="text-sm text-muted-foreground">
                        • {drug?.name} - {item.quantity} - {item.dose} - {item.instruction}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const PharmacyPage = ({ prescriptions, drugs, visits, handleDispenseDrug }: any) => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-cyber-green text-glow">Penebusan Obat</h2>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <h3 className="text-xl font-semibold text-foreground mb-4">Daftar Resep Pending</h3>
        <div className="space-y-4">
          {prescriptions.filter((p: any) => p.status === 'Pending').map((prescription: any) => {
            const visit = visits.find((v: any) => v.id === prescription.visitId);
            return (
              <div key={prescription.id} className="bg-muted/30 border border-border/20 rounded-xl p-4 hover:border-cyber-green/30 transition-smooth">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold text-foreground">ID Resep: {prescription.id}</p>
                    <p className="text-sm text-muted-foreground">Pasien: {visit?.patientName}</p>
                    <p className="text-sm text-muted-foreground">Tanggal: {prescription.date}</p>
                  </div>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg mb-3">
                  <p className="font-semibold text-sm text-foreground mb-2">Item Obat:</p>
                  {prescription.items.map((item: any, idx: number) => {
                    const drug = drugs.find((d: any) => d.id === item.drugId);
                    return (
                      <div key={idx} className="flex justify-between text-sm text-muted-foreground mb-1">
                        <span>• {drug?.name} - {item.quantity} - {item.dose}</span>
                        <span className="font-semibold text-cyber-green">Stok: {drug?.stock}</span>
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={() => handleDispenseDrug(prescription)}
                  className="w-full bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg font-semibold btn-neon"
                >
                  Serahkan Obat
                </button>
              </div>
            );
          })}
          {prescriptions.filter((p: any) => p.status === 'Pending').length === 0 && (
            <p className="text-center text-muted-foreground py-8">Tidak ada resep yang perlu diproses</p>
          )}
        </div>
      </div>
    </div>
  );
};

const DrugsPage = ({ drugs, setShowModal, setModalType, setEditingItem, handleDelete }: any) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-cyber-green text-glow">Data Obat</h2>
        <button
          onClick={() => { setShowModal(true); setModalType('drug'); setEditingItem(null); }}
          className="bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black px-6 py-3 rounded-xl hover:shadow-lg flex items-center gap-2 font-semibold btn-neon"
        >
          <Plus className="w-4 h-4" />
          Tambah Obat
        </button>
      </div>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyber-green/30">
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">ID</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Nama Obat</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Stok</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Harga</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Kadaluarsa</th>
                <th className="px-4 py-4 text-left text-sm font-semibold text-cyber-green">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {drugs.map((drug: any) => (
                <tr key={drug.id} className="border-b border-border/20 hover:bg-cyber-green/5 transition-smooth">
                  <td className="px-4 py-4 text-sm text-foreground">{drug.id}</td>
                  <td className="px-4 py-4 text-sm font-medium text-foreground">{drug.name}</td>
                  <td className="px-4 py-4 text-sm">
                    <span className={`font-semibold ${drug.stock < 20 ? 'text-destructive' : 'text-cyber-green'}`}>
                      {drug.stock}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">Rp {drug.unitPrice.toLocaleString('id-ID')}</td>
                  <td className="px-4 py-4 text-sm text-muted-foreground">{drug.expiryDate}</td>
                  <td className="px-4 py-4 text-sm">
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditingItem(drug); setModalType('drug'); setShowModal(true); }}
                        className="p-2 rounded-lg bg-cyber-green/20 text-cyber-green hover:bg-cyber-green/30 border border-cyber-green/30 transition-smooth"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(drug.id, 'drug')}
                        className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 border border-destructive/30 transition-smooth"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ComplaintsPage = ({ complaints, handleComplaintResponse }: any) => {
  const [selectedComplaint, setSelectedComplaint] = useState<string | null>(null);
  const [response, setResponse] = useState('');

  const handleSubmitResponse = (complaintId: string) => {
    if (response.trim()) {
      handleComplaintResponse(complaintId, response);
      setResponse('');
      setSelectedComplaint(null);
    } else {
      alert('Harap isi tanggapan terlebih dahulu!');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-cyber-green text-glow">Keluhan & Saran</h2>

      <div className="glass-card rounded-xl p-6 border border-border/30">
        <div className="space-y-4">
          {complaints.map((complaint: any) => (
            <div key={complaint.id} className="bg-muted/30 border border-border/20 rounded-xl p-4 hover:border-cyber-green/30 transition-smooth">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-bold text-foreground">{complaint.patientName}</p>
                  <p className="text-sm text-muted-foreground">Tanggal: {complaint.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  complaint.status === 'Baru' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                  complaint.status === 'Diproses' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                  'bg-cyber-green/20 text-cyber-green border border-cyber-green/30'
                }`}>
                  {complaint.status}
                </span>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg mb-3">
                <p className="text-sm text-foreground">{complaint.content}</p>
              </div>
              {complaint.response && (
                <div className="bg-blue-500/10 p-3 rounded-lg mb-3 border border-blue-500/30">
                  <p className="text-xs font-semibold text-blue-400 mb-1">Tanggapan:</p>
                  <p className="text-sm text-foreground">{complaint.response}</p>
                </div>
              )}
              {complaint.status === 'Baru' && (
                <div className="space-y-2">
                  <textarea
                    value={selectedComplaint === complaint.id ? response : ''}
                    onChange={(e) => {
                      setSelectedComplaint(complaint.id);
                      setResponse(e.target.value);
                    }}
                    placeholder="Tulis tanggapan..."
                    rows={3}
                    className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground placeholder:text-muted-foreground"
                  />
                  <button
                    onClick={() => handleSubmitResponse(complaint.id)}
                    className="bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black px-6 py-2 rounded-xl hover:shadow-lg font-semibold btn-neon"
                  >
                    Kirim Tanggapan
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DatabaseDesignPage = () => {
  const tables = [
    { name: 'Patients', icon: Users, x: 50, y: 50, fields: ['id', 'name', 'nik', 'dob', 'gender', 'address', 'contact'] },
    { name: 'Visits', icon: Calendar, x: 300, y: 50, fields: ['id', 'patient_id', 'visit_date', 'queue_no', 'status'] },
    { name: 'Prescriptions', icon: FileText, x: 550, y: 50, fields: ['id', 'visit_id', 'date', 'status'] },
    { name: 'Drugs', icon: Pill, x: 175, y: 250, fields: ['id', 'name', 'stock', 'unit_price', 'expiry_date'] },
    { name: 'Transactions', icon: DollarSign, x: 425, y: 250, fields: ['id', 'visit_id', 'amount', 'payment_method'] },
    { name: 'Schedules', icon: ClipboardList, x: 300, y: 400, fields: ['id', 'date', 'doctor', 'status'] },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-cyber-green text-glow">Database Design</h2>

      <div className="glass-card rounded-xl p-8 border border-border/30 relative overflow-hidden" style={{ minHeight: '600px' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-green/5 via-transparent to-cyber-black/50"></div>
        
        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: 'hsl(142, 95%, 50%)', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: 'hsl(142, 95%, 50%)', stopOpacity: 0.8 }} />
            </linearGradient>
          </defs>
          
          <line x1="150" y1="150" x2="300" y2="150" stroke="url(#lineGradient)" strokeWidth="2" className="drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
          <line x1="400" y1="150" x2="550" y2="150" stroke="url(#lineGradient)" strokeWidth="2" className="drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
          <line x1="275" y1="250" x2="350" y2="180" stroke="url(#lineGradient)" strokeWidth="2" className="drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
          <line x1="525" y1="250" x2="450" y2="180" stroke="url(#lineGradient)" strokeWidth="2" className="drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
          <line x1="350" y1="350" x2="350" y2="400" stroke="url(#lineGradient)" strokeWidth="2" className="drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
        </svg>

        <div className="relative z-10">
          {tables.map((table) => (
            <div
              key={table.name}
              className="absolute glass-card-hover rounded-xl p-4 border-2 border-cyber-green/40 shadow-lg"
              style={{ 
                left: `${table.x}px`, 
                top: `${table.y}px`,
                width: '200px',
              }}
            >
              <div className="flex items-center gap-3 mb-3 pb-2 border-b border-cyber-green/30">
                <div className="bg-gradient-to-br from-cyber-green to-cyber-green-glow p-2 rounded-lg">
                  <table.icon className="w-5 h-5 text-cyber-black" />
                </div>
                <h3 className="font-bold text-cyber-green text-lg">{table.name}</h3>
              </div>
              <div className="space-y-1">
                {table.fields.map((field) => (
                  <div key={field} className="text-xs text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-green"></span>
                    {field}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 left-4 glass-card p-4 rounded-xl border border-cyber-green/30 z-20">
          <p className="text-sm text-muted-foreground mb-2">📊 Database Schema</p>
          <p className="text-xs text-muted-foreground">Diagram visual struktur database klinik</p>
        </div>
      </div>
    </div>
  );
};

const PatientModal = ({ editingItem, onSubmit, onClose }: any) => {
  const [formData, setFormData] = useState(editingItem || {
    name: '',
    nik: '',
    dob: '',
    gender: 'Laki-laki',
    address: '',
    contact: '',
    allergy: '',
    medicalHistory: ''
  });

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!formData.name || !formData.nik || !formData.dob || !formData.address || !formData.contact) {
      alert('Harap isi semua field yang wajib (*)');
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card rounded-2xl border-2 border-cyber-green/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-cyber-green text-glow">
              {editingItem ? 'Edit Pasien' : 'Tambah Pasien Baru'}
            </h3>
            <button onClick={onClose} className="p-2 rounded-lg bg-muted/30 hover:bg-destructive/20 border border-border/30 hover:border-destructive/50 transition-smooth">
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nama Lengkap *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((prev: any) => ({...prev, name: e.target.value}))}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">NIK *</label>
                <input
                  type="text"
                  value={formData.nik}
                  onChange={(e) => setFormData((prev: any) => ({...prev, nik: e.target.value}))}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Tanggal Lahir *</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData((prev: any) => ({...prev, dob: e.target.value}))}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Jenis Kelamin *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData((prev: any) => ({...prev, gender: e.target.value}))}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                >
                  <option>Laki-laki</option>
                  <option>Perempuan</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Alamat *</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData((prev: any) => ({...prev, address: e.target.value}))}
                rows={2}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Kontak *</label>
              <input
                type="text"
                value={formData.contact}
                onChange={(e) => setFormData((prev: any) => ({...prev, contact: e.target.value}))}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Alergi</label>
              <input
                type="text"
                value={formData.allergy}
                onChange={(e) => setFormData((prev: any) => ({...prev, allergy: e.target.value}))}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                placeholder="Contoh: Penisilin, Seafood"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Riwayat Medis</label>
              <textarea
                value={formData.medicalHistory}
                onChange={(e) => setFormData((prev: any) => ({...prev, medicalHistory: e.target.value}))}
                rows={3}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                placeholder="Contoh: Hipertensi, Diabetes"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg font-semibold btn-neon"
              >
                {editingItem ? 'Update' : 'Simpan'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-muted hover:bg-muted/80 text-foreground py-3 rounded-xl font-semibold transition-smooth border border-border/30"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const VisitModal = ({ editingItem, patients, onSubmit, onClose }: any) => {
  const [formData, setFormData] = useState(editingItem || {
    patientId: '',
    patientName: '',
    visitDate: new Date().toISOString().split('T')[0],
    complaint: ''
  });

  const handlePatientChange = (patientId: string) => {
    const patient = patients.find((p: any) => p.id === patientId);
    setFormData((prev: any) => ({
      ...prev,
      patientId,
      patientName: patient?.name || ''
    }));
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!formData.patientId || !formData.visitDate || !formData.complaint) {
      alert('Harap isi semua field!');
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card rounded-2xl border-2 border-cyber-green/30 max-w-lg w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-cyber-green text-glow">
              {editingItem ? 'Edit Kunjungan' : 'Daftarkan Pasien'}
            </h3>
            <button onClick={onClose} className="p-2 rounded-lg bg-muted/30 hover:bg-destructive/20 border border-border/30 hover:border-destructive/50 transition-smooth">
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Pilih Pasien *</label>
              <select
                value={formData.patientId}
                onChange={(e) => handlePatientChange(e.target.value)}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                required
              >
                <option value="">-- Pilih Pasien --</option>
                {patients.map((patient: any) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name} ({patient.id})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tanggal Kunjungan *</label>
              <input
                type="date"
                value={formData.visitDate}
                onChange={(e) => setFormData((prev: any) => ({...prev, visitDate: e.target.value}))}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Keluhan *</label>
              <textarea
                value={formData.complaint}
                onChange={(e) => setFormData((prev: any) => ({...prev, complaint: e.target.value}))}
                rows={4}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                placeholder="Jelaskan keluhan pasien..."
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg font-semibold btn-neon"
              >
                Daftarkan
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-muted hover:bg-muted/80 text-foreground py-3 rounded-xl font-semibold transition-smooth border border-border/30"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const PrescriptionModal = ({ visits, drugs, onSubmit, onClose }: any) => {
  const [formData, setFormData] = useState({
    visitId: '',
    items: [{ drugId: '', dose: '', quantity: 1, instruction: '' }]
  });

  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { drugId: '', dose: '', quantity: 1, instruction: '' }]
    }));
  };

  const handleRemoveItem = (index: number) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
  };

  const handleItemChange = (index: number, field: string, value: any) => {
    setFormData(prev => {
      const newItems = [...prev.items];
      newItems[index] = {...newItems[index], [field]: value};
      return {...prev, items: newItems};
    });
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!formData.visitId) {
      alert('Harap pilih kunjungan pasien!');
      return;
    }
    
    const isValid = formData.items.every(item => 
      item.drugId && item.dose && item.quantity > 0 && item.instruction
    );
    
    if (!isValid) {
      alert('Harap lengkapi semua item obat!');
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card rounded-2xl border-2 border-cyber-green/30 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-cyber-green text-glow">Buat Resep Obat</h3>
            <button onClick={onClose} className="p-2 rounded-lg bg-muted/30 hover:bg-destructive/20 border border-border/30 hover:border-destructive/50 transition-smooth">
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Pilih Kunjungan Pasien *</label>
              <select
                value={formData.visitId}
                onChange={(e) => setFormData(prev => ({...prev, visitId: e.target.value}))}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                required
              >
                <option value="">-- Pilih Pasien --</option>
                {visits.filter((v: any) => v.status === 'Dalam Pemeriksaan' || v.status === 'Selesai Periksa').map((visit: any) => (
                  <option key={visit.id} value={visit.id}>
                    {visit.patientName} - {visit.queueNo} ({visit.visitDate})
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-border/30 pt-4">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold text-foreground">Item Obat</h4>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black px-4 py-2 rounded-xl hover:shadow-lg flex items-center gap-2 text-sm font-semibold btn-neon"
                >
                  <Plus className="w-4 h-4" />
                  Tambah Item
                </button>
              </div>

              {formData.items.map((item, index) => (
                <div key={index} className="glass-card p-4 rounded-xl mb-3 border border-border/30">
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="font-semibold text-sm text-cyber-green">Item #{index + 1}</h5>
                    {formData.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(index)}
                        className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 border border-destructive/30 transition-smooth"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">Obat *</label>
                      <select
                        value={item.drugId}
                        onChange={(e) => handleItemChange(index, 'drugId', e.target.value)}
                        className="w-full px-3 py-2 bg-muted border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-sm text-foreground"
                        required
                      >
                        <option value="">-- Pilih Obat --</option>
                        {drugs.map((drug: any) => (
                          <option key={drug.id} value={drug.id}>
                            {drug.name} (Stok: {drug.stock})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">Dosis *</label>
                      <input
                        type="text"
                        value={item.dose}
                        onChange={(e) => handleItemChange(index, 'dose', e.target.value)}
                        className="w-full px-3 py-2 bg-muted border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-sm text-foreground"
                        placeholder="Contoh: 3x sehari"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">Jumlah *</label>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))}
                        className="w-full px-3 py-2 bg-muted border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-sm text-foreground"
                        min="1"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">Instruksi *</label>
                      <input
                        type="text"
                        value={item.instruction}
                        onChange={(e) => handleItemChange(index, 'instruction', e.target.value)}
                        className="w-full px-3 py-2 bg-muted border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-sm text-foreground"
                        placeholder="Contoh: Sesudah makan"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg font-semibold btn-neon"
              >
                Buat Resep
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-muted hover:bg-muted/80 text-foreground py-3 rounded-xl font-semibold transition-smooth border border-border/30"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const DrugModal = ({ editingItem, onSubmit, onClose }: any) => {
  const [formData, setFormData] = useState(editingItem || {
    name: '',
    stock: 0,
    unitPrice: 0,
    expiryDate: ''
  });

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!formData.name || !formData.expiryDate) {
      alert('Harap isi nama obat dan tanggal kadaluarsa!');
      return;
    }
    
    if (parseInt(formData.stock) < 0 || parseInt(formData.unitPrice) < 0) {
      alert('Stok dan harga tidak boleh negatif!');
      return;
    }
    
    onSubmit({
      ...formData,
      stock: parseInt(formData.stock),
      unitPrice: parseInt(formData.unitPrice)
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card rounded-2xl border-2 border-cyber-green/30 max-w-lg w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-cyber-green text-glow">
              {editingItem ? 'Edit Obat' : 'Tambah Obat Baru'}
            </h3>
            <button onClick={onClose} className="p-2 rounded-lg bg-muted/30 hover:bg-destructive/20 border border-border/30 hover:border-destructive/50 transition-smooth">
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nama Obat *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((prev: any) => ({...prev, name: e.target.value}))}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                placeholder="Contoh: Paracetamol 500mg"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Stok *</label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData((prev: any) => ({...prev, stock: e.target.value}))}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Harga Satuan *</label>
                <input
                  type="number"
                  value={formData.unitPrice}
                  onChange={(e) => setFormData((prev: any) => ({...prev, unitPrice: e.target.value}))}
                  className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                  min="0"
                  placeholder="Dalam Rupiah"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tanggal Kadaluarsa *</label>
              <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData((prev: any) => ({...prev, expiryDate: e.target.value}))}
                className="w-full px-4 py-3 bg-muted border border-input rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth text-foreground"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-cyber-green to-cyber-green-glow text-cyber-black py-3 rounded-xl hover:shadow-lg font-semibold btn-neon"
              >
                {editingItem ? 'Update' : 'Simpan'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-muted hover:bg-muted/80 text-foreground py-3 rounded-xl font-semibold transition-smooth border border-border/30"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default KlinikSentosaSystem;