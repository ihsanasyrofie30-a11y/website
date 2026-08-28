import { useState } from 'react'
import { GraduationCap, Search, Plus, X, UserCheck, UserX, Clock } from 'lucide-react'

const initialAbsensi = [
  { id: 1, guru: 'Ustadz Abdullah', tanggal: '2026-08-25', status: 'Hadir', jam: '06:45' },
  { id: 2, guru: 'Ustadzah Rahmah', tanggal: '2026-08-25', status: 'Izin', jam: '-' },
  { id: 3, guru: 'Ustadz Hasan', tanggal: '2026-08-25', status: 'Hadir', jam: '06:50' },
]

const statusConfig = {
  'Hadir': { color: 'bg-green-500/10 text-green-400', icon: UserCheck },
  'Izin': { color: 'bg-yellow-500/10 text-yellow-400', icon: Clock },
  'Sakit': { color: 'bg-blue-500/10 text-blue-400', icon: Clock },
  'Alfa': { color: 'bg-red-500/10 text-red-400', icon: UserX },
}

export default function PendidikanPage({ kelas }) {
  const isAbsensi = kelas === 'absensi-guru'
  const [data, setData] = useState(isAbsensi ? initialAbsensi : [])
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ guru: '', tanggal: '', status: 'Hadir', jam: '' })

  const filtered = isAbsensi ? data.filter(d => d.guru.toLowerCase().includes(search.toLowerCase())) : []

  const handleSubmit = (e) => {
    e.preventDefault()
    setData([...data, { ...form, id: Date.now() }])
    setShowModal(false)
    setForm({ guru: '', tanggal: '', status: 'Hadir', jam: '' })
  }

  const title = isAbsensi ? 'Absensi Guru' : kelas ? kelas.replace('kelas-', 'Kelas ').replace('Kelas ', 'Kelas ').replace(/-(\d)/g, ' $1').replace(/\b\w/g, c => c.toUpperCase()).replace(/(\d)/g, '$1') : 'Pendidikan'

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
            <GraduationCap size={24} className="text-teal-400" />
            {title}
          </h1>
          <p className="text-slate-400 text-sm">
            {isAbsensi ? 'Kelola absensi guru mengajar' : `Data siswa ${title}`}
          </p>
        </div>
        {isAbsensi && (
          <button onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-500/25">
            <Plus size={16} /> Tambah Absensi
          </button>
        )}
      </div>

      {isAbsensi ? (
        <>
          <div className="mb-4 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Cari guru..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-sm focus:outline-none focus:border-teal-500" />
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left px-4 py-3 text-slate-400 font-medium">Guru</th>
                    <th className="text-left px-4 py-3 text-slate-400 font-medium">Tanggal</th>
                    <th className="text-left px-4 py-3 text-slate-400 font-medium">Jam</th>
                    <th className="text-left px-4 py-3 text-slate-400 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => {
                    const config = statusConfig[item.status] || statusConfig['Hadir']
                    return (
                      <tr key={item.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                        <td className="px-4 py-3 font-medium">{item.guru}</td>
                        <td className="px-4 py-3 text-slate-300">{item.tanggal}</td>
                        <td className="px-4 py-3 text-slate-300">{item.jam}</td>
                        <td className="px-4 py-3">
                          <span className={`px-3 py-1 rounded-lg text-xs font-medium ${config.color}`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="p-12 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 text-center">
          <GraduationCap size={48} className="mx-auto text-slate-600 mb-4" />
          <h3 className="text-lg font-semibold text-slate-400 mb-2">{title}</h3>
          <p className="text-sm text-slate-500">Halaman {title} akan segera tersedia</p>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-lg font-semibold">Tambah Absensi</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Nama Guru</label>
                <input type="text" value={form.guru} onChange={(e) => setForm({ ...form, guru: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              <div><label className="block text-sm font-medium mb-1">Tanggal</label>
                <input type="date" value={form.tanggal} onChange={(e) => setForm({ ...form, tanggal: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              <div><label className="block text-sm font-medium mb-1">Jam</label>
                <input type="time" value={form.jam} onChange={(e) => setForm({ ...form, jam: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required /></div>
              <div><label className="block text-sm font-medium mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500">
                  <option>Hadir</option><option>Izin</option><option>Sakit</option><option>Alfa</option></select></div>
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
