import { useAuth } from '../contexts/AuthContext'
import { Users, BookOpen, Shield, GraduationCap, Building2, CreditCard } from 'lucide-react'

const stats = [
  { label: 'Total Santri', value: '256', icon: Users, color: 'from-teal-500 to-emerald-600', change: '+12 bulan ini' },
  { label: 'Guru & Ustadz', value: '24', icon: BookOpen, color: 'from-blue-500 to-indigo-600', change: 'Aktif mengajar' },
  { label: 'Kelas Aktif', value: '10', icon: GraduationCap, color: 'from-purple-500 to-violet-600', change: '5 kelas putra & putri' },
  { label: 'Kamar Asrama', value: '10', icon: Building2, color: 'from-amber-500 to-orange-600', change: '5 putra & 5 putri' },
]

export default function DashboardPage() {
  const { profile } = useAuth()

  const roleLabel = profile?.role === 'admin' ? 'Administrator' : profile?.role === 'guru' ? 'Guru' : 'Wali Santri'

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 animate-slide-up">
        <h1 className="text-3xl font-bold mb-2">
          Selamat Datang, <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">{profile?.full_name || 'User'}</span>
        </h1>
        <p className="text-slate-400">Dashboard {roleLabel} - Pondok Pesantren Al-Hikmah</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="p-5 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-teal-500/30 transition-all hover:transform hover:scale-105"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
              <stat.icon size={22} className="text-white" />
            </div>
            <p className="text-3xl font-bold mb-1">{stat.value}</p>
            <p className="text-sm text-slate-400 mb-2">{stat.label}</p>
            <p className="text-xs text-teal-400">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50">
          <h3 className="text-lg font-semibold mb-4">Aktivitas Terbaru</h3>
          <div className="space-y-3">
            {[
              { time: '08:30', desc: 'Santri kelas 3 mengikuti ujian Al-Qur\'an' },
              { time: '07:00', desc: 'Sholat Subuh berjamaah selesai' },
              { time: '06:00', desc: 'Absensi guru pagi hari' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg">
                <span className="text-xs font-mono text-teal-400 shrink-0">{item.time}</span>
                <p className="text-sm text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50">
          <h3 className="text-lg font-semibold mb-4">Pengumuman</h3>
          <div className="space-y-3">
            {[
              { title: 'Ujian Akhir Semester', date: '1 Sep 2026', desc: 'Persiapan ujian akhir semester genap' },
              { title: 'Libur Nasional', date: '17 Ags 2026', desc: 'Libur Hari Kemerdekaan RI' },
              { title: 'Pengajian Bulanan', date: '25 Ags 2026', desc: 'Pengajian rutin bulanan' },
            ].map((item, i) => (
              <div key={i} className="p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium">{item.title}</h4>
                  <span className="text-xs text-slate-500">{item.date}</span>
                </div>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
