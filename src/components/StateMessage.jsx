import './StateMessage.css';

export default function StateMessage({ icon = '🧳', title, description, action }) {
  return (
    <div className="state-message">
      <span className="state-message__icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
