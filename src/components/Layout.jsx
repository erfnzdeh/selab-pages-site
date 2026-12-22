import { NavLink, Outlet } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'خانه' },
  { to: '/pipeline', label: 'پایپ‌لاین' },
  { to: '/deployment', label: 'استقرار و بازگشت' },
];

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <span className="site-name">از کامیت تا استقرار</span>
        <nav aria-label="صفحه‌ها">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        آزمایش ششم آزمایشگاه مهندسی نرم‌افزار، دانشگاه صنعتی شریف. نسخه: <code dir="ltr">{__COMMIT__}</code>
      </footer>
    </>
  );
}
