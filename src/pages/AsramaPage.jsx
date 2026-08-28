import { useState } from 'react'
import { Building2, Search, Plus, X, Bed, Users } from 'lucide-react'

const initialSantri = [
  { id: 1, nama: 'Ahmad Fauzi', asal: 'Bandung' },
  { id: 2, nama: 'Rizki Pratama', asal: 'Jakarta' },
  { id: 3, nama: 'Budi Santoso', asal: 'Surabaya' },
  { id: 4, nama: 'Dedi Kurniawan', asal: 'Semarang' },
]

export default function AsramaPage({ type, kamar }) {
  const isPutra = type === 'asrama-putra'
  const kamarNum = kamar ? kamar.replace('kamar-', '') : '1'
  const title = `${isPutra ? 'Asrama Putra' : 'Asrama Putri'} - Kamar ${kamarNum}`

  const [santri, setSantri] = useState(initialSantri)
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ nama: '', asal: '' })

  const filtered = santri.filter(s => s.nama.toLowerCase().includes(search.toLowerCase()))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSantri([...santri, { ...form, id: Date.now() }])
    setShowModal(false)
    setForm({ nama: '', asal: '' })
  }

  const handleDelete = (id) => {
    if (confirm('Hapus santri dari kamar ini?')) {
      setSantri(santri.filter(s => s.id !== id))
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
            <Building2 size={24} className="text-teal-400" />
            {title}
          </h1>
          <p className="text-slate-400 text-sm">Kelola penghuni {title}</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-500/25">
          <Plus size={16} /> Tambah Penghuni
        </button>
      </div>

      <div className="mb-4 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Cari santri..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-sm focus:outline-none focus:border-teal-500" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((s) => (
          <div key={s.id} className="p-5 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-teal-500/30 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
                <Bed size={20} className="text-teal-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{s.nama}</h3>
                <p className="text-sm text-slate-400">{s.asal}</p>
              </div>
              <button onClick={() => handleDelete(s.id)} className="p-1.5 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 text-xs">
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="p-12 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 text-center">
          <Users size={48} className="mx-auto text-slate-600 mb-4" />
          <h3 className="text-lg font-semibold text-slate-400 mb-2">Belum ada penghuni</h3>
          <p className="text-sm text-slate-500">Tambahkan santri ke kamar ini</p>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-lg font-semibold">Tambah Penghuni</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Nama Santri</label>
                <input type="text" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              <div><label className="block text-sm font-medium mb-1">Asal</label>
                <input type="text" value={form.asal} onChange={(e) => setForm({ ...form, asal: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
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
