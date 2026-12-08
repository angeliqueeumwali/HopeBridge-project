export default function Splash({ onDone }: { onDone: (target?: string) => void }) {
  return (
    <div className="splash" role="dialog" aria-modal="true" aria-label="Welcome">
      <div className="splash-panel">
        <img className="splash-logo" src="/images/logo.png" alt="HopeBridge Residential Care LLC logo" />
        <h1>Welcome to HopeBridge</h1>
        <p>Explore our care services in Utah or apply for a job.</p>
        <div className="splash-actions">
          <button className="btn" onClick={() => onDone('services')}>
            Explore our services
          </button>
          <button className="btn btn-outline" onClick={() => onDone('careers')}>
            Apply for a job
          </button>
          <button className="link-btn" onClick={() => onDone()}>
            Continue to website
          </button>
        </div>
      </div>
    </div>
  );
}
