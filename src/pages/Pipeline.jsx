import StageCard from '../components/StageCard.jsx';

const TESTS = ['lint', 'test-backend', 'test-frontend'];

export default function Pipeline() {
  return (
    <>
      <h1>مراحل پایپ‌لاین</h1>
      <p className="lead">سه کار اول هم‌زمان اجرا می‌شوند. اگر یکی شکست بخورد، هیچ image تازه‌ای ساخته یا منتشر نمی‌شود.</p>
      <StageCard job="lint" title="کیفیت کد">Checkstyle برای جاوا و ESLint برای فرانت‌اند.</StageCard>
      <StageCard job="test-backend" title="تست بک‌اند">تست‌های واحد و رگرسیون، و تست یکپارچگی روی PostgreSQL واقعی.</StageCard>
      <StageCard job="test-frontend" title="تست فرانت‌اند">تست واحد، و یک سناریوی کامل در مرورگر روی کل سیستم.</StageCard>
      <StageCard job="build" title="ساخت" needs={TESTS}>دو image با Buildx و cache لایه‌ها ساخته می‌شود.</StageCard>
      <StageCard job="push" title="انتشار" needs={['build']}>همان دو فایل، بدون ساخت دوباره، با تگ کامیت و latest به GHCR می‌رود.</StageCard>
      <StageCard job="deploy" title="استقرار" needs={['push']}>نسخهٔ تازه بالا می‌آید و بررسی می‌شود؛ اگر سالم نبود نسخهٔ قبلی برمی‌گردد.</StageCard>
    </>
  );
}
