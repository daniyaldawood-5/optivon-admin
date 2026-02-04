import { useEffect, useState } from 'react';
import {
  Bell,
  Book,
  Briefcase,
  Calendar,
  ChevronDown,
  Home,
  LogOut,
  Menu,
  Settings,
  User,
  X,
  RefreshCcw,
} from 'lucide-react';

const STATUS_OPTIONS = ['new', 'in progress', 'done', 'rejected'];

function StatCard({ label, value, icon, color }: { label: string; value: number; icon: React.ReactNode; color: string }) {
  return (
    <div className={`flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md`}>
      <div className={`p-3 rounded-full ${color} text-white mr-4`}>{icon}</div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
      </div>
    </div>
  );
}

function BookingTable({ data, type, onStatusChange, onDelete, updating }: { data: any[]; type: string; onStatusChange: (id: string, status: string) => void; onDelete: (id: string) => void; updating: boolean }) {
  return (
    <div className="overflow-x-auto rounded-lg shadow-lg bg-white dark:bg-gray-800">
      <table className="min-w-full">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Contact</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Service</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Created At</th>
            {type === 'meetings' && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Details</th>}
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((b) => (
            <tr key={b._id} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{b.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                <div>{b.email}</div>
                {b.phone && <div>{b.phone}</div>}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{b.service}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <select
                  value={b.status}
                  onChange={(e) => onStatusChange(b._id, e.target.value)}
                  className="rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  disabled={updating}
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt.charAt(0).toUpperCase() + opt.slice(1)}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{b.createdAt ? new Date(b.createdAt).toLocaleDateString() : ''}</td>
              {type === 'meetings' && (
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                  {b.bookingDate && <div className="whitespace-nowrap font-semibold">{new Date(b.bookingDate).toLocaleDateString()}</div>}
                  <div className="min-w-[200px] max-w-xs truncate" title={b.message}>{b.message}</div>
                </td>
              )}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onClick={() => onDelete(b._id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminDashboardPage() {
  // Search and filter state
  const [activeTab, setActiveTab] = useState<'bookings' | 'meetings'>('bookings');
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);
  // Sidebar closed by default on mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Logout handler
  function handleLogout() {
    // Clear session (customize as needed)
    if (typeof window !== 'undefined') {
      localStorage.clear();
      sessionStorage.clear();
      // Redirect to login page
      window.location.href = '/login';
    }
  }

  useEffect(() => {
    fetchBookings();
  }, [activeTab]);

  async function fetchBookings() {
    setLoading(true);
    setError('');
    try {
      const endpoint = activeTab === 'bookings' ? '/api/bookings' : '/api/meeting-bookings';
      const res = await fetch(endpoint);
      if (!res.ok) throw new Error('Failed to fetch bookings');
      const data = await res.json();
      setBookings(data.bookings || []);
    } catch {
      setError('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Delete this booking?')) return;
    setUpdating(true);
    const endpoint = activeTab === 'bookings' ? '/api/bookings' : '/api/meeting-bookings';
    await fetch(`${endpoint}?id=${id}`, { method: 'DELETE' });
    await fetchBookings();
    setUpdating(false);
  }
  
  async function handleDeleteAll() {
    if (!window.confirm('Delete ALL bookings?')) return;
    setUpdating(true);
    const endpoint = activeTab === 'bookings' ? '/api/bookings' : '/api/meeting-bookings';
    await fetch(endpoint, { method: 'DELETE' });
    await fetchBookings();
    setUpdating(false);
  }

  async function handleStatusChange(id: string, status: string) {
    setUpdating(true);
    const endpoint = activeTab === 'bookings' ? '/api/bookings' : '/api/meeting-bookings';
    await fetch(`${endpoint}?id=${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    await fetchBookings();
    setUpdating(false);
  }

  // Stats
  // Normalize status: if missing or empty, set to 'new'; also convert 'ending' to 'rejected'
  const normalizedBookings = bookings.map((b) => ({
    ...b,
    status: !b.status ? 'new' : b.status === 'ending' ? 'rejected' : b.status,
  }));

  // Get unique services for filter dropdown
  const serviceOptions = Array.from(new Set(normalizedBookings.map((b: any) => b.service).filter(Boolean)));

  const total = normalizedBookings.length;
  const newCount = normalizedBookings.filter((b) => b.status === 'new').length;
  const inProgress = normalizedBookings.filter((b) => b.status === 'in progress').length;
  const done = normalizedBookings.filter((b) => b.status === 'done').length;
  const rejected = normalizedBookings.filter((b) => b.status === 'rejected').length;

  // Filter bookings by search and service
  const filteredBookings = normalizedBookings.filter((b) => {
    const matchesSearch = searchTerm
      ? (b.name && b.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (b.email && b.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (b.phone && b.phone.toLowerCase().includes(searchTerm.toLowerCase()))
      : true;
    const matchesService = serviceFilter ? b.service === serviceFilter : true;
    return matchesSearch && matchesService;
  });

  return (
    <div className="dark">
      <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
        {/* Sidebar */}
        <aside
          className={`bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } md:relative md:translate-x-0 transition duration-200 ease-in-out shadow-lg`}
        >
          <div className="px-4 flex items-center justify-between">
            <div className="flex items-center">
              <img src="/optivonsvg.svg" alt="Optivon Logo" className="h-10" />
              <span className="text-2xl font-bold ml-2 text-gray-900 dark:text-white">Optivon</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav>
            <button onClick={() => setActiveTab('bookings')} className={`w-full flex items-center py-2.5 px-4 rounded transition duration-200 ${activeTab === 'bookings' ? 'bg-indigo-50 dark:bg-gray-700 text-indigo-600 dark:text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              <Book className="mr-3 h-5 w-5" />
              Bookings
            </button>
            <button onClick={() => setActiveTab('meetings')} className={`w-full flex items-center py-2.5 px-4 rounded transition duration-200 ${activeTab === 'meetings' ? 'bg-indigo-50 dark:bg-gray-700 text-indigo-600 dark:text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              <Calendar className="mr-3 h-5 w-5" />
              Meeting Bookings
            </button>
            <a href="#" className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-gray-200 dark:hover:bg-gray-700">
              <Briefcase className="mr-3 h-5 w-5" />
              Services
            </a>
            <a href="#" className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-gray-200 dark:hover:bg-gray-700">
              <Settings className="mr-3 h-5 w-5" />
              Settings
            </a>
          </nav>
          <div className="absolute bottom-0 w-full p-4">
      <button onClick={handleLogout} className="w-full flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-red-100 dark:hover:bg-red-800 text-red-500 dark:text-red-400">
        <LogOut className="mr-3 h-5 w-5" />
        Logout
      </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="flex items-center justify-between p-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-500 dark:text-gray-400 focus:outline-none md:hidden mr-4">
                <Menu className="h-6 w-6" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mr-2">{activeTab === 'bookings' ? 'Bookings' : 'Meeting Bookings'}</h1>
              <button onClick={fetchBookings} title="Refresh Bookings" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none ml-2">
                <RefreshCcw className="h-6 w-6" />
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <Bell className="h-6 w-6 text-gray-500 dark:text-gray-400" />
              <div className="flex items-center">
.                <User className="h-8 w-8 rounded-full" />
                <div className="ml-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Admin</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">View profile</p>
                </div>
                <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400 ml-1" />
              </div>
            </div>
          </header>

          {/* Main */}
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
              <StatCard label="Total Bookings" value={total} icon={<Book className="h-6 w-6" />} color="bg-indigo-500" />
              <StatCard label="New" value={newCount} icon={<User className="h-6 w-6" />} color="bg-blue-500" />
              <StatCard label="In Progress" value={inProgress} icon={<Briefcase className="h-6 w-6" />} color="bg-yellow-500" />
              <StatCard label="Done" value={done} icon={<Settings className="h-6 w-6" />} color="bg-green-500" />
              <StatCard label="Rejected" value={rejected} icon={<Settings className="h-6 w-6" />} color="bg-pink-500" />
            </div>

            {/* Search and filter controls */}
            <div className="mb-4 flex flex-row flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowSearch((v) => !v)}
                  className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-gray-600 dark:text-gray-300"
                  title="Search"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" /></svg>
                </button>
                {showSearch && (
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search name, email, phone..."
                    className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 focus:border-indigo-500 focus:outline-none text-gray-900 dark:text-gray-100 transition"
                  />
                )}
              </div>
              <div className="flex items-center gap-2">
               
                <select
                  id="serviceFilter"
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="px-2 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 focus:border-indigo-500 focus:outline-none text-gray-900 dark:text-gray-100 transition"
                >
                  <option value="">All</option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>
              <button onClick={handleDeleteAll} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-md transition-all duration-200 ml-auto">
                Delete All
              </button>
            </div>
            {loading ? (
              <p className="text-center text-gray-700 dark:text-gray-200">Loading...</p>
            ) : error ? (
              <p className="text-center text-red-500 dark:text-red-400">{error}</p>
            ) : (
              <BookingTable
                data={filteredBookings}
                type={activeTab}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
                updating={updating}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
