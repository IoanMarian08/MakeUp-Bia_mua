import { LogOut, Plus, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import { portfolioCategories } from '../data/portfolio';
import { deleteAppointment, getAppointments, updateAppointmentStatus } from '../firebase/appointments';
import { deletePortfolioItem, getPortfolioItems, savePortfolioItem } from '../firebase/portfolioApi';
import { deleteService, getServices, saveService } from '../firebase/servicesApi';

const tabs = ['Appointments', 'Services', 'Portfolio'];
const emptyService = { name: '', description: '', duration: '', price: '', featured: false };
const emptyPortfolio = { title: '', category: 'Bridal', description: '', imageUrl: '' };

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Appointments');
  const [appointments, setAppointments] = useState([]);
  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceForm, setServiceForm] = useState(emptyService);
  const [portfolioForm, setPortfolioForm] = useState(emptyPortfolio);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    const [appointmentData, serviceData, portfolioData] = await Promise.all([
      getAppointments(),
      getServices(),
      getPortfolioItems(),
    ]);
    setAppointments(appointmentData);
    setServices(serviceData);
    setPortfolio(portfolioData);
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const filteredAppointments = useMemo(
    () => (statusFilter === 'all' ? appointments : appointments.filter((item) => item.status === statusFilter)),
    [appointments, statusFilter],
  );

  const logout = () => {
    localStorage.removeItem('bia-mua-authenticated');
    localStorage.removeItem('bia-mua-demo-admin');
    navigate('/login');
  };

  const changeStatus = async (id, status) => {
    await updateAppointmentStatus(id, status);
    toast.success('Appointment status updated.');
    loadAll();
  };

  const removeAppointment = async (id) => {
    await deleteAppointment(id);
    toast.success('Appointment deleted.');
    loadAll();
  };

  const submitService = async (event) => {
    event.preventDefault();
    await saveService(serviceForm);
    toast.success(serviceForm.id ? 'Service updated.' : 'Service added.');
    setServiceForm(emptyService);
    loadAll();
  };

  const submitPortfolio = async (event) => {
    event.preventDefault();
    await savePortfolioItem(portfolioForm);
    toast.success(portfolioForm.id ? 'Portfolio item updated.' : 'Portfolio item added.');
    setPortfolioForm(emptyPortfolio);
    loadAll();
  };

  return (
    <section className="section page-section admin-page">
      <div className="container">
        <div className="admin-heading">
          <SectionTitle align="left" eyebrow="Dashboard" title="Studio management" text="Review appointment requests and keep services and portfolio content fresh." />
          <button className="admin-logout" onClick={logout}><LogOut size={17} /> Sign out</button>
        </div>

        <div className="admin-tabs">
          {tabs.map((tab) => (
            <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>

        {loading ? <p className="empty-state">Loading dashboard...</p> : null}

        {activeTab === 'Appointments' && !loading && (
          <div className="admin-panel">
            <div className="panel-toolbar">
              <h3>Appointments</h3>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            {!filteredAppointments.length ? <p className="empty-state">No appointments to display.</p> : null}
            <div className="appointment-list">
              {filteredAppointments.map((item) => (
                <article className="appointment-card" key={item.id}>
                  <div>
                    <h4>{item.fullName}</h4>
                    <p>{item.serviceName} - {item.date} at {item.time}</p>
                    <p>{item.email} - {item.phone}</p>
                    {item.message && <p className="muted">{item.message}</p>}
                  </div>
                  <div className="card-actions">
                    <select value={item.status} onChange={(e) => changeStatus(item.id, e.target.value)}>
                      <option value="pending">pending</option>
                      <option value="confirmed">confirmed</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                    <button className="icon-button danger" onClick={() => removeAppointment(item.id)} aria-label="Delete appointment">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Services' && !loading && (
          <div className="admin-editor-grid">
            <form className="admin-form glass-panel" onSubmit={submitService}>
              <h3>{serviceForm.id ? 'Edit service' : 'Add service'}</h3>
              <input placeholder="Service name" value={serviceForm.name} onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })} required />
              <textarea placeholder="Description" value={serviceForm.description} onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })} required />
              <input placeholder="Duration" value={serviceForm.duration} onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })} required />
              <input placeholder="Price" value={serviceForm.price} onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })} required />
              <label className="checkbox-row">
                <input type="checkbox" checked={serviceForm.featured} onChange={(e) => setServiceForm({ ...serviceForm, featured: e.target.checked })} />
                Featured service
              </label>
              <Button type="submit"><Plus size={17} /> Save Service</Button>
            </form>
            <div className="admin-list">
              {services.map((service) => (
                <article key={service.id} className="admin-item">
                  <div>
                    <h4>{service.name}</h4>
                    <p>{service.duration} - {service.price}</p>
                  </div>
                  <div className="card-actions">
                    <button onClick={() => setServiceForm(service)}>Edit</button>
                    <button onClick={() => deleteService(service.id).then(loadAll)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Portfolio' && !loading && (
          <div className="admin-editor-grid">
            <form className="admin-form glass-panel" onSubmit={submitPortfolio}>
              <h3>{portfolioForm.id ? 'Edit portfolio item' : 'Add portfolio item'}</h3>
              <input placeholder="Title" value={portfolioForm.title} onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })} required />
              <select value={portfolioForm.category} onChange={(e) => setPortfolioForm({ ...portfolioForm, category: e.target.value })}>
                {portfolioCategories.filter((item) => item !== 'All').map((item) => <option key={item}>{item}</option>)}
              </select>
              <textarea placeholder="Description" value={portfolioForm.description} onChange={(e) => setPortfolioForm({ ...portfolioForm, description: e.target.value })} required />
              <input placeholder="Image URL or Firebase Storage URL" value={portfolioForm.imageUrl} onChange={(e) => setPortfolioForm({ ...portfolioForm, imageUrl: e.target.value })} required />
              <Button type="submit"><Plus size={17} /> Save Image</Button>
            </form>
            <div className="admin-list">
              {portfolio.map((item) => (
                <article key={item.id} className="admin-item with-image">
                  <img src={item.imageUrl} alt={item.title} loading="lazy" />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                  </div>
                  <div className="card-actions">
                    <button onClick={() => setPortfolioForm(item)}>Edit</button>
                    <button onClick={() => deletePortfolioItem(item.id).then(loadAll)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
