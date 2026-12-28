import './BrandPanel.css';

export default function BrandPanel() {
  return (
    <div className="bp">
      <i className="bp-ring" /><i className="bp-ring two" />
      <img src="/assets/sk-emblem.png" alt="SK TECHVERSE logo" />
      <strong>SK <span>TECHVERSE</span></strong>
      <small>Innovate · Build · Elevate</small>
    </div>
  );
}
