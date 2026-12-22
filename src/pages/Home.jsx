import { Link } from 'react-router-dom';
import Checklist from '../components/Checklist.jsx';

export default function Home() {
  return (
    <>
      <h1>یک کامیت چطور به دست کاربر می‌رسد؟</h1>
      <p className="lead">
        این سایت پایپ‌لاین آزمایش ششم را کوتاه توضیح می‌دهد: کدی که push می‌شود، از بررسی و تست
        می‌گذرد، به image تبدیل می‌شود و فقط اگر سالم باشد جای نسخهٔ قبلی را می‌گیرد.
      </p>
      <p>
        <Link className="button" to="/pipeline">دیدن مراحل</Link>{' '}
        <a href="https://github.com/erfnzdeh/selab-ci-cd">کد پروژه در GitHub</a>
      </p>
      <Checklist
        title="پیش از هر push"
        items={['تست‌ها روی دستگاه خودم سبزند', 'رمز یا توکنی در کد نیست', 'پیام کامیت می‌گوید چه عوض شده است']}
      />
    </>
  );
}
