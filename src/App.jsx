import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import AnimatedBackground from './components/AnimatedBackground'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardLayout from './pages/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import SantriPage from './pages/SantriPage'
import PengurusPage from './pages/PengurusPage'
import GuruPage from './pages/GuruPage'
import KeamananPage from './pages/KeamananPage'
import PendidikanPage from './pages/PendidikanPage'
import AsramaPage from './pages/AsramaPage'
import PembayaranPage from './pages/PembayaranPage'

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AnimatedBackground />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="santri" element={<SantriPage />} />
            <Route path="pengurus" element={<PengurusPage />} />
            <Route path="guru" element={<GuruPage />} />
            <Route path="keamanan/izin-pulang" element={<KeamananPage type="izin-pulang" />} />
            <Route path="keamanan/izin-keluar" element={<KeamananPage type="izin-keluar" />} />
            <Route path="keamanan/pelanggaran" element={<KeamananPage type="pelanggaran" />} />
            <Route path="pendidikan/kelas-1" element={<PendidikanPage kelas="kelas-1" />} />
            <Route path="pendidikan/kelas-2" element={<PendidikanPage kelas="kelas-2" />} />
            <Route path="pendidikan/kelas-3" element={<PendidikanPage kelas="kelas-3" />} />
            <Route path="pendidikan/kelas-4" element={<PendidikanPage kelas="kelas-4" />} />
            <Route path="pendidikan/kelas-5" element={<PendidikanPage kelas="kelas-5" />} />
            <Route path="pendidikan/absensi-guru" element={<PendidikanPage kelas="absensi-guru" />} />
            <Route path="asrama-putra/kamar-1" element={<AsramaPage type="asrama-putra" kamar="kamar-1" />} />
            <Route path="asrama-putra/kamar-2" element={<AsramaPage type="asrama-putra" kamar="kamar-2" />} />
            <Route path="asrama-putra/kamar-3" element={<AsramaPage type="asrama-putra" kamar="kamar-3" />} />
            <Route path="asrama-putra/kamar-4" element={<AsramaPage type="asrama-putra" kamar="kamar-4" />} />
            <Route path="asrama-putra/kamar-5" element={<AsramaPage type="asrama-putra" kamar="kamar-5" />} />
            <Route path="asrama-putri/kamar-1" element={<AsramaPage type="asrama-putri" kamar="kamar-1" />} />
            <Route path="asrama-putri/kamar-2" element={<AsramaPage type="asrama-putri" kamar="kamar-2" />} />
            <Route path="asrama-putri/kamar-3" element={<AsramaPage type="asrama-putri" kamar="kamar-3" />} />
            <Route path="asrama-putri/kamar-4" element={<AsramaPage type="asrama-putri" kamar="kamar-4" />} />
            <Route path="asrama-putri/kamar-5" element={<AsramaPage type="asrama-putri" kamar="kamar-5" />} />
            <Route path="pembayaran" element={<PembayaranPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}
