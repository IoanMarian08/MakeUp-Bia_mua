import { signInWithEmailAndPassword } from 'firebase/auth';
import { Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import { auth, isFirebaseConfigured } from '../firebase/firebaseConfig';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (isFirebaseConfigured) {
        await signInWithEmailAndPassword(auth, email, password);
        localStorage.setItem('bia-mua-authenticated', 'true');
      } else {
        if (!email || !password) throw new Error('Enter any email and password for local demo access.');
        localStorage.setItem('bia-mua-demo-admin', 'true');
      }
      toast.success('Welcome to the dashboard.');
      navigate('/admin');
    } catch (error) {
      toast.error(error.message || 'Could not sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section page-section login-page">
      <div className="container narrow-container">
        <SectionTitle
          eyebrow="Admin"
          title="Sign in to manage the studio"
          text={isFirebaseConfigured ? 'Use your Firebase admin account.' : 'Firebase is not configured. Any email and password unlock local demo mode.'}
        />
        <form className="glass-panel login-form" onSubmit={submit}>
          <label>
            <span><Mail size={16} /> Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            <span><Lock size={16} /> Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <Button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</Button>
        </form>
      </div>
    </section>
  );
}
