import FeatureTile from './FeatureTile';

const features = [
  { title: 'Music Controls', view: 'music', mac: true },
  { title: 'Smart Notifications', view: 'message' },
  { title: 'Timers & Stopwatch', view: 'timer' },
  { title: 'Call Alerts', view: 'call', mac: true },
  { title: 'Drag & Drop', view: 'files', mac: true },
  { title: 'Battery & System', view: 'battery' },
];

export default function Features() {
  return (
    <section id="features">
      <h2 className="section-title">Everything you need,<br />right at the notch</h2>
      <div className="tiles">
        {features.map((feature) => <FeatureTile key={feature.title} {...feature} />)}
      </div>
    </section>
  );
}
