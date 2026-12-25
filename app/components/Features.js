import FeatureTile from './FeatureTile';

const features = [
  { title: 'Music Controls', view: 'music', mac: true },
  { title: 'Volume & Brightness', view: 'volume' },
  { title: 'Camera Mirror', view: 'mirror' },
  { title: 'Calendar', view: 'calendar', mac: true },
  { title: 'Drag & Drop', view: 'files', mac: true },
  { title: 'Keyboard Shortcuts', view: 'keys' },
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
