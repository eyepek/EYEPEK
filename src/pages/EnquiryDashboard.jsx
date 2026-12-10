import React, { useCallback, useEffect, useMemo, useState } from 'react';

const API = '/api/learning';
const statusOptions = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'follow_up', label: 'Follow-up' },
  { value: 'converted', label: 'Converted' },
  { value: 'closed', label: 'Closed' },
];

export default function EnquiryDashboard() {
  const [token, setToken] = useState(() => sessionStorage.getItem('eyepek_admin_token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (activeToken) => {
    setBusy(true);
    setError('');
    try {
      const response = await fetch(`${API}/admin/data?resource=enquiries`, {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load enquiries.');
      setRows(data.rows || []);
    } catch (err) {
      setError(err.message || 'Could not load enquiries.');
      if (/authentication|expired|invalid/i.test(err.message || '')) {
        sessionStorage.removeItem('eyepek_admin_token');
        setToken('');
      }
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => { if (token) load(token); }, [token, load]);

  const signIn = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, adminOnly: true }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Administrator sign-in failed.');
      sessionStorage.setItem('eyepek_admin_token', data.token);
      setToken(data.token);
      setPassword('');
    } catch (err) {
      setError(err.message || 'Administrator sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  const updateStatus = async (id, status) => {
    setError('');
    try {
      const response = await fetch(`${API}/admin/data?resource=enquiries`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id, status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Status could not be updated.');
      setRows(current => current.map(row => row.id === id ? { ...row, status } : row));
    } catch (err) {
      setError(err.message || 'Status could not be updated.');
    }
  };

  const filteredRows = useMemo(() => rows.filter(row => {
    const matchesStatus = filter === 'all' || row.status === filter;
    const matchesType = typeFilter === 'all' || (typeFilter === 'student' && row.source === 'website-student-enquiry') || (typeFilter === 'institution' && row.source === 'website-institution-enquiry');
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [row.name, row.phone, row.service, row.course, row.message, row.source]
      .some(value => String(value || '').toLowerCase().includes(query));
    return matchesStatus && matchesType && matchesSearch;
  }), [rows, filter, typeFilter, search]);
  const count = (status) => rows.filter(row => row.status === status).length;
  const countSource = (source) => rows.filter(row => row.source === source).length;

  if (!token) return (
    <main className='min-h-[70vh] bg-[#f4f8ff] px-5 py-14'>
      <section className='mx-auto max-w-md rounded-3xl border border-blue-100 bg-white p-7 shadow-xl sm:p-9'>
        <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>Private access</p>
        <h1 className='mt-2 text-3xl font-black text-blue-950'>EYEPEK Enquiry Dashboard</h1>
        <p className='mt-3 text-sm leading-6 text-slate-600'>Sign in with your EYEPEK administrator account to view and manage website enquiries.</p>
        <form onSubmit={signIn} className='mt-7 space-y-4'>
          <label className='block text-sm font-bold text-slate-700'>Administrator email
            <input type='email' required autoComplete='username' value={email} onChange={e => setEmail(e.target.value)} className='mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal' />
          </label>
          <label className='block text-sm font-bold text-slate-700'>Password
            <input type='password' required autoComplete='current-password' value={password} onChange={e => setPassword(e.target.value)} className='mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal' />
          </label>
          <button disabled={busy} className='w-full rounded-xl bg-[#123b72] px-5 py-3.5 font-extrabold text-white hover:bg-blue-800 disabled:opacity-60'>{busy ? 'Signing in…' : 'Sign in securely'}</button>
        </form>
        {error && <p role='alert' className='mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700'>{error}</p>}
        <p className='mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900'>New website enquiries now open WhatsApp or the phone dialler directly. They are not automatically saved in this dashboard. Please review incoming WhatsApp messages and calls separately. This page shows only enquiries that were previously saved to the website database.</p>
        <p className='mt-5 text-xs leading-5 text-slate-500'>Access is restricted to active EYEPEK administrator accounts.</p>
      </section>
    </main>
  );

  return (
    <main className='min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10'>
      <div className='mx-auto max-w-7xl'>
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div><p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>Private workspace</p><h1 className='mt-1 text-3xl font-black text-blue-950'>Website Enquiries</h1><p className='mt-2 text-sm text-slate-600'>Review new requests and track every follow-up.</p></div>
          <div className='flex gap-2'><button onClick={() => load(token)} disabled={busy} className='rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-blue-900'>Refresh</button><button onClick={() => { sessionStorage.removeItem('eyepek_admin_token'); setToken(''); setRows([]); }} className='rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700'>Sign out</button></div>
        </div>
        {error && <p role='alert' className='mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700'>{error}</p>}
        <div className='mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7'>
          {[{value: rows.length,label:'Total enquiries'},{value:countSource('website-student-enquiry'),label:'Student enquiries'},{value:countSource('website-institution-enquiry'),label:'Institution enquiries'},{value:count('new'),label:'New'},{value:count('contacted'),label:'Contacted'},{value:count('follow_up'),label:'Follow-up'},{value:count('converted'),label:'Converted'}].map(item => <article key={item.label} className='rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'><p className='text-2xl font-black text-blue-950'>{item.value}</p><p className='mt-1 text-xs font-semibold text-slate-500'>{item.label}</p></article>)}
        </div>
        <div className='mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'><h2 className='text-xl font-extrabold text-blue-950'>Enquiry records</h2><div className='flex flex-col gap-2 sm:flex-row'><input type='search' value={search} onChange={e => setSearch(e.target.value)} placeholder='Search name, phone, service or course' aria-label='Search enquiries' className='min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm sm:w-72' /><select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} aria-label='Filter enquiries by type' className='rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm'><option value='all'>All enquiry types</option><option value='student'>Student</option><option value='institution'>College / Institution</option></select><select value={filter} onChange={e => setFilter(e.target.value)} aria-label='Filter enquiries by status' className='rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm'><option value='all'>All statuses</option>{statusOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></div></div>
        <div className='mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
          {busy && <p className='p-4 text-sm text-slate-500'>Loading enquiries…</p>}
          {!busy && filteredRows.length === 0 && <p className='p-8 text-center text-sm text-slate-500'>No enquiries found for this filter.</p>}
          <div className='divide-y divide-slate-100'>
            {filteredRows.map(row => <article key={row.id} className='grid gap-4 p-5 lg:grid-cols-[1.1fr_1fr_1.3fr_auto] lg:items-start'>
              <div><span className={'inline-flex rounded-full px-2.5 py-1 text-[11px] font-extrabold ' + (row.source === 'website-institution-enquiry' ? 'bg-orange-50 text-orange-800' : 'bg-blue-50 text-blue-800')}>{row.source === 'website-institution-enquiry' ? 'College / Institution' : row.source === 'website-student-enquiry' ? 'Student' : 'Website enquiry'}</span><p className='mt-2 font-extrabold text-blue-950'>{row.name}</p><a href={`tel:${row.phone}`} className='mt-1 inline-block text-sm font-semibold text-blue-700'>{row.phone}</a><p className='mt-1 text-xs text-slate-400'>{row.createdAt ? new Date(row.createdAt).toLocaleString() : ''}</p></div>
              <div><p className='text-sm font-bold text-slate-800'>{row.service || 'Service not specified'}</p><p className='mt-1 text-sm text-slate-500'>{row.course ? (row.source === 'website-institution-enquiry' ? 'Institution: ' : 'Course: ') + row.course : 'Course / institution not specified'}</p></div>
              <div><p className='whitespace-pre-wrap text-sm leading-6 text-slate-600'>{row.message || 'No additional message'}</p><a href={`https://wa.me/${String(row.phone).replace(/[^0-9]/g,'')}?text=${encodeURIComponent('Hello '+row.name+', this is EYEPEK following up on your enquiry.')}`} target='_blank' rel='noreferrer' className='mt-2 inline-block text-sm font-bold text-emerald-700'>WhatsApp customer ↗</a></div>
              <div><label className='text-xs font-bold uppercase tracking-wide text-slate-500'>Status<select value={row.status || 'new'} onChange={e => updateStatus(row.id,e.target.value)} className='mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm'>{statusOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}<option value='closed'>Closed</option></select></label></div>
            </article>)}
          </div>
        </div>
        <p className='mt-4 text-xs text-slate-500'>Customer information is visible only after administrator sign-in. Handle contact details responsibly.</p>
      </div>
    </main>
  );
}
