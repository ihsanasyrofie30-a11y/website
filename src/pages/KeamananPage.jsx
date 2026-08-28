import { useState } from 'react'
import { Shield, Search, Plus, X, Check, Clock, AlertTriangle } from 'lucide-react'

const initialData = {
  'izin-pulang': [
    { id: 1, santri: 'Ahmad Fauzi', tanggal: '2026-08-25', alasan: 'Keluarga sakit', status: 'Disetujui' },
    { id: 2, santri: 'Rizki Pratama', tanggal: '2026-08-26', alasan: 'Acara keluarga', status: 'Menunggu' },
  ],
  'izin-keluar': [
    { id: 1, santri: 'Budi Santoso', tanggal: '2026-08-24', jam: '08:00-12:00', alasan: 'Beli buku', status: 'Disetujui' },
    { id: 2, santri: 'Dedi Kurniawan', tanggal: '2026-08-25', jam: '14:00-16:00', alasan: 'Ke rumah sakit', status: 'Ditolak' },
  ],
  'pelanggaran': [
    { id: 1, santri: 'Fajar Nugroho', tanggal: '2026-08-20', jenis: 'Terlambat sholat', poin: 5, status: 'Diproses' },
    { id: 2, santri: 'Hendra Wijaya', tanggal: '2026-08-22', jenis: 'Pulang malam', poin: 10, status: 'Selesai' },
  ],
}

const statusColors = {
  'Disetujui': 'bg-green-500/10 text-green-400',
  'Menunggu': 'bg-yellow-500/10 text-yellow-400',
  'Ditolak': 'bg-red-500/10 text-red-400',
  'Diproses': 'bg-blue-500/10 text-blue-400',
  'Selesai': 'bg-slate-500/10 text-slate-400',
}

export default function KeamananPage({ type }) {
  const titles = { 'izin-pulang': 'Izin Pulang', 'izin-keluar': 'Izin Keluar', 'pelanggaran': 'Pelanggaran' }
  const [data, setData] = useState(initialData[type] || [])
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ santri: '', tanggal: '', alasan: '', jam: '', jenis: '', poin: 0 })

  const filtered = data.filter(d => d.santri.toLowerCase().includes(search.toLowerCase()))

  const handleSubmit = (e) => {
    e.preventDefault()
    setData([...data, { ...form, id: Date.now(), status: 'Menunggu' }])
    setShowModal(false)
    setForm({ santri: '', tanggal: '', alasan: '', jam: '', jenis: '', poin: 0 })
  }

  const handleStatus = (id, status) => {
    setData(data.map(d => d.id === id ? { ...d, status } : d))
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
            <Shield size={24} className="text-teal-400" />
            {titles[type]}
          </h1>
          <p className="text-slate-400 text-sm">Kelola data {titles[type].toLowerCase()} Pondok Pesantren</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-500/25">
          <Plus size={16} /> Tambah
        </button>
      </div>

      <div className="mb-4 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Cari..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-sm focus:outline-none focus:border-teal-500" />
      </div>

      <div className="grid gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="p-5 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{item.santri}</h3>
                <div className="flex flex-wrap gap-3 text-sm text-slate-400">
                  <span>Tanggal: {item.tanggal}</span>
                  {item.jam && <span>Jam: {item.jam}</span>}
                  {item.alasan && <span>Alasan: {item.alasan}</span>}
                  {item.jenis && <span>Jenis: {item.jenis}</span>}
                  {item.poin && <span>Poin: {item.poin}</span>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-lg text-xs font-medium ${statusColors[item.status] || 'bg-slate-500/10 text-slate-400'}`}>
                  {item.status}
                </span>
                {item.status === 'Menunggu' && (
                  <div className="flex gap-1">
                    <button onClick={() => handleStatus(item.id, 'Disetujui')} className="p-1.5 bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500/20"><Check size={14} /></button>
                    <button onClick={() => handleStatus(item.id, 'Ditolak')} className="p-1.5 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20"><X size={14} /></button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-lg font-semibold">Tambah {titles[type]}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Nama Santri</label>
                <input type="text" value={form.santri} onChange={(e) => setForm({ ...form, santri: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              <div><label className="block text-sm font-medium mb-1">Tanggal</label>
                <input type="date" value={form.tanggal} onChange={(e) => setForm({ ...form, tanggal: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              {type === 'izin-keluar' && <div><label className="block text-sm font-medium mb-1">Jam</label>
                <input type="text" value={form.jam} onChange={(e) => setForm({ ...form, jam: e.target.value })} placeholder="08:00-12:00" className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>}
              {type === 'pelanggaran' && <>
                <div><label className="block text-sm font-medium mb-1">Jenis Pelanggaran</label>
                  <input type="text" value={form.jenis} onChange={(e) => setForm({ ...form, jenis: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
                <div><label className="block text-sm font-medium mb-1">Poin</label>
                  <input type="number" value={form.poin} onChange={(e) => setForm({ ...form, poin: parseInt(e.target.value) })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              </>}
              {type !== 'pelanggaran' && <div><label className="block text-sm font-medium mb-1">Alasan</label>
                <textarea value={form.alasan} onChange={(e) => setForm({ ...form, alasan: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" rows={3} required /></div>}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-slate-700 rounded-xl text-sm font-medium hover:bg-slate-600">Batal</button>
                <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-700">Tambah</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
