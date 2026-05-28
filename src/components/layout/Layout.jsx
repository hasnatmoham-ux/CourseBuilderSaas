import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';

export default function Layout({ children }) {
  return (
    <div className="appShell">
      <Sidebar />
      <main className="mainArea">
        <Header />
        <section className="contentArea">{children}</section>
      </main>
    </div>
  );
}
