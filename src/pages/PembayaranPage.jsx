import { useState } from 'react'
import { CreditCard, Search, Plus, X, Check, Clock, AlertTriangle } from 'lucide-react'

const initialPembayaran = [
  { id: 1, santri: 'Ahmad Fauzi', jenis: 'SPP Bulanan', nominal: 500000, tanggal: '2026-08-01', status: 'Lunas' },
  { id: 2, santri: 'Rizki Pratama', jenis: 'SPP Bulanan', nominal: 500000, tanggal: '2026-08-05', status: 'Lunas' },
  { id: 3, santri: 'Budi Santoso', jenis: 'Uang Asrama', nominal: 1000000, tanggal: '2026-08-10', status: 'Belum Bayar' },
  { id: 4, santri: 'Dedi Kurniawan', jenis: 'SPP Bulanan', nominal: 500000, tanggal: '2026-08-12', status: 'Pending' },
]

const statusConfig = {
  'Lunas': { color: 'bg-green-500/10 text-green-400', icon: Check },
  'Belum Bayar': { color: 'bg-red-500/10 text-red-400', icon: AlertTriangle },
  'Pending': { color: 'bg-yellow-500/10 text-yellow-400', icon: Clock },
}

const jenisOptions = ['SPP Bulanan', 'Uang Asrama', 'Uang Kegiatan', 'Seragam', 'Kitab', 'Lainnya']

export default function PembayaranPage() {
  const [data, setData] = useState(initialPembayaran)
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ santri: '', jenis: 'SPP Bulanan', nominal: '', tanggal: '', status: 'Belum Bayar' })

  const filtered = data.filter(d => d.santri.toLowerCase().includes(search.toLowerCase()))

  const handleSubmit = (e) => {
    e.preventDefault()
    setData([...data, { ...form, id: Date.now(), nominal: parseInt(form.nominal) }])
    setShowModal(false)
    setForm({ santri: '', jenis: 'SPP Bulanan', nominal: '', tanggal: '', status: 'Belum Bayar' })
  }

  const handleStatus = (id, status) => {
    setData(data.map(d => d.id === id ? { ...d, status } : d))
  }

  const formatRupiah = (num) => `Rp ${num.toLocaleString('id-ID')}`

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
            <CreditCard size={24} className="text-teal-400" />
            Pembayaran
          </h1>
          <p className="text-slate-400 text-sm">Kelola data pembayaran Pondok Pesantren</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-500/25">
          <Plus size={16} /> Tambah Pembayaran
        </button>
      </div>

      <div className="mb-4 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Cari santri..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-sm focus:outline-none focus:border-teal-500" />
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Santri</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Jenis</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Nominal</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Tanggal</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Status</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const config = statusConfig[item.status] || statusConfig['Pending']
                return (
                  <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                    <td className="px-4 py-3 font-medium">{item.santri}</td>
                    <td className="px-4 py-3 text-slate-300">{item.jenis}</td>
                    <td className="px-4 py-3 text-teal-400 font-medium">{formatRupiah(item.nominal)}</td>
                    <td className="px-4 py-3 text-slate-300">{item.tanggal}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-lg text-xs font-medium ${config.color}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {item.status !== 'Lunas' && (
                        <div className="flex gap-1">
                          <button onClick={() => handleStatus(item.id, 'Lunas')} className="p-1.5 bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500/20 text-xs">
                            Bayar
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-lg font-semibold">Tambah Pembayaran</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Nama Santri</label>
                <input type="text" value={form.santri} onChange={(e) => setForm({ ...form, santri: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              <div><label className="block text-sm font-medium mb-1">Jenis Pembayaran</label>
                <select value={form.jenis} onChange={(e) => setForm({ ...form, jenis: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500">
                  {jenisOptions.map(j => <option key={j}>{j}</option>)}</select></div>
              <div><label className="block text-sm font-medium mb-1">Nominal (Rp)</label>
                <input type="number" value={form.nominal} onChange={(e) => setForm({ ...form, nominal: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              <div><label className="block text-sm font-medium mb-1">Tanggal Bayar</label>
                <input type="date" value={form.tanggal} onChange={(e) => setForm({ ...form, tanggal: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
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
