import Island from './Island';

export default function MacBook({ view, menuBar = false, children }) {
  return (
    <div className="mac">
      <div className="mac-lid" aria-hidden="true">
        <div className="mac-screen">
          {menuBar && (
            <div className="mac-bar">
              <span><b>Finder</b><span>File</span><span>Edit</span><span>View</span></span>
              <span>Wed 14 Jan&ensp;9:41</span>
            </div>
          )}
          <Island view={view} />
        </div>
      </div>
      <div className="mac-base" aria-hidden="true" />
      {children}
    </div>
  );
}
