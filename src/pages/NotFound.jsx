import { Link } from 'react-router-dom';
import StateMessage from '../components/StateMessage.jsx';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '60px 24px' }}>
      <StateMessage
        icon="🧭"
        title="This page took a wrong turn"
        description="The page you're looking for doesn't exist."
        action={
          <Link to="/" className="btn-primary">
            Back to home
          </Link>
        }
      />
    </div>
  );
}
