import { NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
  Home, Users, BookOpen, Shield, GraduationCap, Building2, CreditCard,
  LogOut, Menu, X, ChevronDown, ChevronRight, UserPlus
} from 'lucide-react'
import { useState } from 'react'

const adminMenu = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Daftar Santri', icon: Users, path: '/dashboard/santri' },
  { label: 'Pengurus', icon: UserPlus, path: '/dashboard/pengurus' },
  { label: 'Guru', icon: BookOpen, path: '/dashboard/guru' },
  { label: 'Keamanan', icon: Shield, path: '/dashboard/keamanan', children: [
    { label: 'Izin Pulang', path: '/dashboard/keamanan/izin-pulang' },
    { label: 'Izin Keluar', path: '/dashboard/keamanan/izin-keluar' },
    { label: 'Pelanggaran', path: '/dashboard/keamanan/pelanggaran' },
  ]},
  { label: 'Pendidikan', icon: GraduationCap, path: '/dashboard/pendidikan', children: [
    { label: 'Kelas 1', path: '/dashboard/pendidikan/kelas-1' },
    { label: 'Kelas 2', path: '/dashboard/pendidikan/kelas-2' },
    { label: 'Kelas 3', path: '/dashboard/pendidikan/kelas-3' },
    { label: 'Kelas 4', path: '/dashboard/pendidikan/kelas-4' },
    { label: 'Kelas 5', path: '/dashboard/pendidikan/kelas-5' },
    { label: 'Absensi Guru', path: '/dashboard/pendidikan/absensi-guru' },
  ]},
  { label: 'Asrama Putra', icon: Building2, path: '/dashboard/asrama-putra', children: [
    { label: 'Kamar 1', path: '/dashboard/asrama-putra/kamar-1' },
    { label: 'Kamar 2', path: '/dashboard/asrama-putra/kamar-2' },
    { label: 'Kamar 3', path: '/dashboard/asrama-putra/kamar-3' },
    { label: 'Kamar 4', path: '/dashboard/asrama-putra/kamar-4' },
    { label: 'Kamar 5', path: '/dashboard/asrama-putra/kamar-5' },
  ]},
  { label: 'Asrama Putri', icon: Building2, path: '/dashboard/asrama-putri', children: [
    { label: 'Kamar 1', path: '/dashboard/asrama-putri/kamar-1' },
    { label: 'Kamar 2', path: '/dashboard/asrama-putri/kamar-2' },
    { label: 'Kamar 3', path: '/dashboard/asrama-putri/kamar-3' },
    { label: 'Kamar 4', path: '/dashboard/asrama-putri/kamar-4' },
    { label: 'Kamar 5', path: '/dashboard/asrama-putri/kamar-5' },
  ]},
  { label: 'Pembayaran', icon: CreditCard, path: '/dashboard/pembayaran' },
]

const guruMenu = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Absensi Guru', icon: BookOpen, path: '/dashboard/pendidikan/absensi-guru' },
  { label: 'Kelas', icon: GraduationCap, path: '/dashboard/pendidikan/kelas-1' },
]

const waliSantriMenu = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Pembayaran', icon: CreditCard, path: '/dashboard/pembayaran' },
]

export default function Sidebar() {
  const { profile, signOut } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [openMenus, setOpenMenus] = useState({})

  const menus = profile?.role === 'admin' ? adminMenu : profile?.role === 'guru' ? guruMenu : waliSantriMenu

  const toggleMenu = (label) => {
    setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }))
  }

  const roleLabel = profile?.role === 'admin' ? 'Administrator' : profile?.role === 'guru' ? 'Guru' : 'Wali Santri'
  const roleColor = profile?.role === 'admin' ? 'from-teal-500 to-emerald-600' : profile?.role === 'guru' ? 'from-blue-500 to-indigo-600' : 'from-amber-500 to-orange-600'

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-slate-800/80 backdrop-blur-sm rounded-lg border border-slate-700 hover:border-teal-500/50 transition-all lg:hidden"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`fixed left-0 top-0 h-full w-64 bg-slate-900/95 backdrop-blur-md border-r border-slate-700/50 z-40 transform transition-transform duration-300 overflow-y-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6">
          <div className={`bg-gradient-to-r ${roleColor} rounded-xl p-4 mb-6 shadow-lg`}>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-3">
              <span className="text-xl font-bold">{profile?.full_name?.[0] || 'A'}</span>
            </div>
            <h2 className="font-semibold text-sm truncate">{profile?.full_name || 'Admin'}</h2>
            <p className="text-xs opacity-80">{roleLabel}</p>
          </div>

          <nav className="space-y-1">
            {menus.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleMenu(item.label)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-all"
                    >
                      <item.icon size={18} />
                      <span className="flex-1 text-left">{item.label}</span>
                      {openMenus[item.label] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>
                    {openMenus[item.label] && (
                      <div className="ml-6 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                              `block px-3 py-2 rounded-lg text-xs transition-all ${isActive ? 'bg-teal-500/20 text-teal-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`
                            }
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${isActive ? 'bg-teal-500/20 text-teal-400 font-medium' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`
                    }
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-700/50">
          <button
            onClick={signOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={18} />
            <span>Keluar</span>
          </button>
        </div>
      </aside>
    </>
  )
}
