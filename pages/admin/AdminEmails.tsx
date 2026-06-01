import React, { useState, useEffect } from 'react';
import { Search, Eye, ArrowLeft, Inbox, User, Phone, Mail, Calendar, MapPin, Heart, Stethoscope, Scale, Pill, FileText, MessageSquare, RefreshCw } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const API_BASE = import.meta.env.VITE_API_BASE || 'https://healthvadi.com/api';

type Submission = {
  id: number;
  submittedAt: string;
  type: 'contact' | 'booking';
  name: string;
  mobile: string;
  email: string;
  // Contact form only
  message?: string;
  // Booking form only
  age?: string;
  gender?: string;
  location?: string;
  healthConcern?: string;
  consultationType?: string;
  weight?: string;
  existingCondition?: string;
  onMedication?: string;
  notes?: string;
};

const mapContact = (c: any): Submission => ({
  id: c.id,
  submittedAt: c.created_at,
  type: 'contact',
  name: c.name,
  mobile: c.mobile_no,
  email: c.email_id,
  message: c.message,
});

const mapBooking = (b: any): Submission => ({
  id: b.id,
  submittedAt: b.created_at,
  type: 'booking',
  name: b.name,
  mobile: b.mobile_no,
  email: b.email_id,
  age: b.age?.toString(),
  gender: b.gender,
  location: b.city_location,
  healthConcern: b.primary_health_concern,
  consultationType: b.preferred_consultation_type,
  weight: b.current_weight,
  existingCondition: b.existing_medical_condition,
  onMedication: b.currently_taking_medication,
  notes: b.additional_notes,
});

const loadSubmissions = async (token: string | null): Promise<Submission[]> => {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Token ${token}`;
  const [contacts, bookings] = await Promise.all([
    fetch(`${API_BASE}/contacts/`, { headers }).then((r) => r.json()),
    fetch(`${API_BASE}/bookings/`, { headers }).then((r) => r.json()),
  ]);
  const all: Submission[] = [
    ...contacts.map(mapContact),
    ...bookings.map(mapBooking),
  ];
  // Sort newest first
  all.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  return all;
};

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

// ── Detail Field ─────────────────────────────────────────────────
const DetailField: React.FC<{ icon: React.ReactNode; label: string; value?: string }> = ({ icon, label, value }) => {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <span className="text-hv-forest mt-0.5 flex-shrink-0">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 mb-0.5">{label}</p>
        <p className="text-sm text-gray-800 font-medium">{value}</p>
      </div>
    </div>
  );
};

// ── Detail View ──────────────────────────────────────────────────
const DetailView: React.FC<{ entry: Submission; onBack: () => void }> = ({ entry, onBack }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-3">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-hv-forest hover:text-green-800 font-medium text-sm transition-colors"
      >
        <ArrowLeft size={18} /> Back
      </button>
      <span className="text-gray-300">|</span>
      <h2 className="text-xl font-bold text-hv-forest">Submission Details</h2>
      <span
        className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
          entry.type === 'booking'
            ? 'bg-purple-100 text-purple-700'
            : 'bg-blue-100 text-blue-700'
        }`}
      >
        {entry.type === 'booking' ? 'Booking Form' : 'Contact Form'}
      </span>
    </div>

    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Banner */}
      <div className="bg-hv-forest px-6 py-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-amber-400 flex items-center justify-center text-hv-forest text-xl font-bold flex-shrink-0">
          {entry.name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
        </div>
        <div>
          <h3 className="text-white font-bold text-lg">{entry.name}</h3>
          <p className="text-green-200 text-sm">{entry.email}</p>
          <p className="text-green-300 text-xs mt-0.5">{formatDate(entry.submittedAt)}</p>
        </div>
      </div>

      {/* Fields */}
      <div className="p-6">
        <DetailField icon={<User size={16} />} label="Full Name" value={entry.name} />
        <DetailField icon={<Phone size={16} />} label="Mobile Number" value={entry.mobile} />
        <DetailField icon={<Mail size={16} />} label="Email Address" value={entry.email} />
        {entry.type === 'contact' && (
          <DetailField icon={<MessageSquare size={16} />} label="Message" value={entry.message} />
        )}
        {entry.type === 'booking' && (
          <>
            <DetailField icon={<Calendar size={16} />} label="Age" value={entry.age} />
            <DetailField icon={<User size={16} />} label="Gender" value={entry.gender} />
            <DetailField icon={<MapPin size={16} />} label="Location / City" value={entry.location} />
            <DetailField icon={<Heart size={16} />} label="Primary Health Concern" value={entry.healthConcern} />
            <DetailField icon={<Stethoscope size={16} />} label="Consultation Type" value={entry.consultationType} />
            <DetailField icon={<Scale size={16} />} label="Current Weight" value={entry.weight ? `${entry.weight} kg` : undefined} />
            <DetailField icon={<FileText size={16} />} label="Existing Medical Condition" value={entry.existingCondition} />
            <DetailField icon={<Pill size={16} />} label="On Medication" value={entry.onMedication} />
            <DetailField icon={<MessageSquare size={16} />} label="Additional Notes" value={entry.notes} />
          </>
        )}
      </div>
    </div>
  </div>
);

// ── Main Component ───────────────────────────────────────────────
export const AdminEmails: React.FC = () => {
  const { token } = useAdminAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'contact' | 'booking'>('All');
  const [selected, setSelected] = useState<Submission | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await loadSubmissions(token);
      setSubmissions(data);
    } catch (err: any) {
      setError('Failed to load data. Could not reach the API server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = submissions.filter((s) => {
    const matchSearch =
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.email?.toLowerCase().includes(search.toLowerCase()) ||
      s.mobile?.includes(search);
    const matchType = typeFilter === 'All' || s.type === typeFilter;
    return matchSearch && matchType;
  });

  if (selected) {
    return <DetailView entry={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-hv-forest">Email Requests &amp; Enquiries</h2>
          <p className="text-gray-500 text-sm mt-1">
            All submissions from the Contact &amp; Booking forms
          </p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 px-3 py-2 text-xs bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="bg-hv-forest p-2 rounded-lg"><Inbox size={18} className="text-white" /></div>
          <div>
            <p className="text-xs text-gray-400">Total</p>
            <p className="text-xl font-bold text-hv-forest">{submissions.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="bg-blue-500 p-2 rounded-lg"><Mail size={18} className="text-white" /></div>
          <div>
            <p className="text-xs text-gray-400">Contact</p>
            <p className="text-xl font-bold text-blue-600">{submissions.filter((s) => s.type === 'contact').length}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
          <div className="bg-purple-500 p-2 rounded-lg"><Stethoscope size={18} className="text-white" /></div>
          <div>
            <p className="text-xs text-gray-400">Bookings</p>
            <p className="text-xl font-bold text-purple-600">{submissions.filter((s) => s.type === 'booking').length}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-gray-100">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email or mobile..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-hv-forest"
            />
          </div>
          <div className="flex gap-2">
            {(['All', 'contact', 'booking'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setTypeFilter(f)}
                className={`px-3 py-1.5 text-xs rounded-lg font-medium capitalize transition-colors ${
                  typeFilter === f
                    ? 'bg-hv-forest text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f === 'All' ? 'All' : f === 'contact' ? 'Contact' : 'Booking'}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-gray-400">
              <RefreshCw size={20} className="animate-spin mr-2" /> Loading...
            </div>
          ) : error ? (
            <div className="px-4 py-10 text-center text-red-500 text-sm">{error}</div>
          ) : (
            <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">S.No.</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Mobile</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                      <Inbox size={32} strokeWidth={1.5} />
                      <p className="text-sm">No submissions yet.</p>
                      <p className="text-xs">Data appears here once someone submits the contact or booking form.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((s, i) => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-400 font-medium">{i + 1}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-hv-forest text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {s.name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                        </div>
                        <span className="font-medium text-gray-800">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{s.mobile}</td>
                    <td className="px-4 py-3 text-gray-600">{s.email}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        s.type === 'booking'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {s.type === 'booking' ? 'Booking' : 'Contact'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{formatDate(s.submittedAt)}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => setSelected(s)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-hv-forest text-white text-xs rounded-lg hover:bg-green-800 transition-colors"
                      >
                        <Eye size={13} /> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          )}
        </div>

        <div className="px-4 py-3 border-t border-gray-100 text-xs text-gray-400">
          Showing {filtered.length} of {submissions.length} submissions
        </div>
      </div>
    </div>
  );
};
