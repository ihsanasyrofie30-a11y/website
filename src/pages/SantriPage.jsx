import { useState } from 'react'
import { Plus, Search, Edit2, Trash2, X, Upload, Users } from 'lucide-react'

const initialSantri = [
  { id: 1, nama: 'Ahmad Fauzi', alamat: 'Bandung', ttl: '2005-05-15', jk: 'Laki-laki', orangTua: 'Budi Fauzi', hp: '081234567890', foto: null },
  { id: 2, nama: 'Siti Nurhaliza', alamat: 'Jakarta', ttl: '2006-03-20', jk: 'Perempuan', orangTua: 'Ahmad Nur', hp: '081234567891', foto: null },
]

export default function SantriPage() {
  const [santri, setSantri] = useState(initialSantri)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ nama: '', alamat: '', ttl: '', jk: 'Laki-laki', orangTua: '', hp: '', foto: null })
  const [preview, setPreview] = useState(null)

  const filtered = santri.filter(s => s.nama.toLowerCase().includes(search.toLowerCase()))

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 200 * 1024) {
      alert('Ukuran foto maksimal 200KB')
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      setPreview(ev.target.result)
      setForm({ ...form, foto: ev.target.result })
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editing) {
      setSantri(santri.map(s => s.id === editing ? { ...s, ...form } : s))
    } else {
      setSantri([...santri, { ...form, id: Date.now() }])
    }
    setShowModal(false)
    setEditing(null)
    setForm({ nama: '', alamat: '', ttl: '', jk: 'Laki-laki', orangTua: '', hp: '', foto: null })
    setPreview(null)
  }

  const handleEdit = (s) => {
    setForm(s)
    setPreview(s.foto)
    setEditing(s.id)
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (confirm('Hapus santri ini?')) {
      setSantri(santri.filter(s => s.id !== id))
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Daftar Santri</h1>
          <p className="text-slate-400 text-sm">Kelola data santri Pondok Pesantren</p>
        </div>
        <button
          onClick={() => { setShowModal(true); setEditing(null); setForm({ nama: '', alamat: '', ttl: '', jk: 'Laki-laki', orangTua: '', hp: '', foto: null }); setPreview(null) }}
          className="px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-500/25"
        >
          <Plus size={16} /> Tambah Santri
        </button>
      </div>

      <div className="mb-4 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Cari santri..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-sm focus:outline-none focus:border-teal-500 transition-all"
        />
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Foto</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Nama</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Alamat</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">TTL</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Jenis Kelamin</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Orang Tua</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">No HP</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                  <td className="px-4 py-3">
                    {s.foto ? (
                      <img src={s.foto} alt={s.nama} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
                        <Users size={16} className="text-slate-400" />
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium">{s.nama}</td>
                  <td className="px-4 py-3 text-slate-300">{s.alamat}</td>
                  <td className="px-4 py-3 text-slate-300">{s.ttl}</td>
                  <td className="px-4 py-3 text-slate-300">{s.jk}</td>
                  <td className="px-4 py-3 text-slate-300">{s.orangTua}</td>
                  <td className="px-4 py-3 text-slate-300">{s.hp}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(s)} className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-all">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(s.id)} className="p-1.5 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-lg font-semibold">{editing ? 'Edit Santri' : 'Tambah Santri'}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="flex flex-col items-center mb-4">
                <div className="w-24 h-24 rounded-full bg-slate-700 border-2 border-dashed border-slate-600 flex items-center justify-center overflow-hidden mb-2">
                  {preview ? (
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Upload size={24} className="text-slate-400" />
                  )}
                </div>
                <label className="cursor-pointer text-xs text-teal-400 hover:text-teal-300">
                  Upload Foto (Maks 200KB)
                  <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
                  <input type="text" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Alamat</label>
                  <input type="text" value={form.alamat} onChange={(e) => setForm({ ...form, alamat: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tempat, Tanggal Lahir</label>
                  <input type="date" value={form.ttl} onChange={(e) => setForm({ ...form, ttl: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Jenis Kelamin</label>
                  <select value={form.jk} onChange={(e) => setForm({ ...form, jk: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500">
                    <option>Laki-laki</option>
                    <option>Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Nama Orang Tua</label>
                  <input type="text" value={form.orangTua} onChange={(e) => setForm({ ...form, orangTua: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">No HP</label>
                  <input type="tel" value={form.hp} onChange={(e) => setForm({ ...form, hp: e.target.value })} className="w-full px-3 py-2.5 bg-slate-700/50 border border-slate-600 rounded-xl text-sm focus:outline-none focus:border-teal-500" required />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-slate-700 rounded-xl text-sm font-medium hover:bg-slate-600 transition-all">
                  Batal
                </button>
                <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-700 transition-all">
                  {editing ? 'Simpan' : 'Tambah'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
