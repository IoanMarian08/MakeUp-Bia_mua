import { Navigate } from 'react-router-dom';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';

export default function ProtectedRoute({ children }) {
  const localAdmin = localStorage.getItem('bia-mua-demo-admin') === 'true';

  if (!isFirebaseConfigured && localAdmin) return children;
  if (!isFirebaseConfigured) return <Navigate to="/login" replace />;

  const authed = localStorage.getItem('bia-mua-authenticated') === 'true';
  return authed ? children : <Navigate to="/login" replace />;
}
