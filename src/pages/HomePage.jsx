import { Link } from 'react-router-dom'
import { Instagram, MessageCircle, Video, ChevronRight, MapPin, Phone, Mail, GraduationCap, Users, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">Pondok Pesantren</h1>
              <p className="text-[10px] text-slate-400">Al-Hikmah</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-lg text-sm font-medium hover:from-teal-600 hover:to-emerald-700 transition-all shadow-lg shadow-teal-500/25"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-400 text-sm mb-8 animate-slide-up">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
            Menerima Santri Baru 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Pondok Pesantren
            </span>
            <br />
            <span className="text-white">Al-Hikmah</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Membentuk generasi Qurani yang berakhlak mulia, berilmu, dan berketerampilan
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link
              to="/login"
              className="px-8 py-3 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl font-semibold hover:from-teal-600 hover:to-emerald-700 transition-all shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2"
            >
              Mulai Sekarang <ChevronRight size={18} />
            </Link>
            <a
              href="#profil"
              className="px-8 py-3 border border-slate-600 rounded-xl font-semibold hover:bg-slate-800 hover:border-teal-500/50 transition-all"
            >
              Pelajari Lebih Lanjut
            </a>
          </div>
        </div>
      </section>

      {/* Profil */}
      <section id="profil" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">Profil</span> Pesantren
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Mengenal lebih dekat Pondok Pesantren Al-Hikmah</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: GraduationCap, title: 'Pendidikan', desc: 'Kurikulum nasional dipadukan dengan kitab kuning dan tahfidz Qur\'an' },
              { icon: Users, title: 'Kegiatan', desc: 'Beragam kegiatan santri mulai dari tahfidz, mentoring, hingga keterampilan' },
              { icon: Shield, title: 'Keamanan', desc: 'Sistem keamanan 24 jam dan monitoring santri secara digital' },
            ].map((item, i) => (
              <div key={i} className="group p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-teal-500/30 transition-all hover:transform hover:scale-105">
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-teal-500/30 group-hover:to-emerald-500/30 transition-all">
                  <item.icon size={24} className="text-teal-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pengumuman */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">Pengumuman</span> Terbaru
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { date: '25 Agustus 2026', title: 'Penerimaan Santri Baru', desc: 'Pendaftaran santri baru tahun ajaran 2026/2027 telah dibuka. Segera daftarkan putra/putri anda.' },
              { date: '20 Agustus 2026', title: 'Ujian Kenaikan Kelas', desc: 'Ujian kenaikan kelas akan dilaksanakan pada tanggal 1-10 September 2026.' },
              { date: '15 Agustus 2026', title: 'Pengajian Akbar', desc: 'Pengajian akbar bersama Habib Ahmad akan dilaksanakan pada tanggal 20 Agustus 2026.' },
            ].map((item, i) => (
              <div key={i} className="p-5 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-amber-500/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-amber-400 rounded-full mt-1.5 shrink-0"></div>
                  <div>
                    <p className="text-xs text-amber-400 mb-1">{item.date}</p>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Links & Contact */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">Hubungi</span> Kami
            </h2>
            <p className="text-slate-400">Ikuti media sosial kami untuk informasi terbaru</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl border border-pink-500/20 hover:border-pink-500/50 transition-all hover:transform hover:scale-105">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center shrink-0 group-hover:shadow-lg group-hover:shadow-pink-500/25 transition-all">
                <Instagram size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Instagram</h3>
                <p className="text-sm text-slate-400">@pondok_alhikmah</p>
              </div>
            </a>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-2xl border border-green-500/20 hover:border-green-500/50 transition-all hover:transform hover:scale-105">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shrink-0 group-hover:shadow-lg group-hover:shadow-green-500/25 transition-all">
                <MessageCircle size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <p className="text-sm text-slate-400">+62 812-3456-7890</p>
              </div>
            </a>
            <a href="https://tiktok.com/@pondok_alhikmah" target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 bg-gradient-to-br from-slate-500/10 to-gray-500/10 backdrop-blur-sm rounded-2xl border border-slate-500/20 hover:border-slate-400/50 transition-all hover:transform hover:scale-105">
              <div className="w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl flex items-center justify-center shrink-0 group-hover:shadow-lg group-hover:shadow-slate-500/25 transition-all">
                <Video size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold">TikTok</h3>
                <p className="text-sm text-slate-400">@pondok_alhikmah</p>
              </div>
            </a>
          </div>

          <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="flex items-center justify-center gap-3">
                <MapPin size={20} className="text-teal-400 shrink-0" />
                <p className="text-sm text-slate-300">Jl. Pendidikan No. 123, Kabupaten Bandung</p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Phone size={20} className="text-teal-400 shrink-0" />
                <p className="text-sm text-slate-300">(022) 1234-5678</p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Mail size={20} className="text-teal-400 shrink-0" />
                <p className="text-sm text-slate-300">info@alhikmah.sch.id</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-slate-500">&copy; 2026 Pondok Pesantren Al-Hikmah. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
