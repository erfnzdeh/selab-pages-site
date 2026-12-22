import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <>
      <h1>این صفحه وجود ندارد</h1>
      <p><Link to="/">برگشت به خانه</Link></p>
    </>
  );
}
