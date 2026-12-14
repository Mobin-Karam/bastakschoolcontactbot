# Shora Talab Bot V11 — Telegram Serverless

نسخه کامل V10 همراه تنظیمات انتشار مستقیم Mini App. نیازمند Node.js 18+ و Python 3. هیچ توکن یا شناسه app واقعی در بسته نیست. شناسه مالک 1030999487 از نسخه قبلی حفظ شده؛ بررسی کنید.

## نصب روی پروژه موجود
از پروژه و دیتابیس نسخه پشتیبان بگیرید. فایل‌های این بسته را جایگزین کنید؛ پوشه .tgcloud و credentials قبلی را حفظ کنید. اگر tgcloud.jsonc قبلی تنظیمات schedules یا سایر تنظیمات دارد، آن‌ها را با بخش static جدید ادغام کنید. فایل‌های قدیمی اضافی در tgcloud/ را بررسی کنید؛ push کامل آینه پوشه محلی است. از --force به صورت پیش‌فرض استفاده نکنید.

```bash
npm install
npm run deploy
npm run migrate
```
اگر پروژه هنوز متصل نیست، در BotFather > Serverless > CLI Access توکن CLI را بگیرید و `npm run login` اجرا کنید. توکن را به اشتراک نگذارید.

آدرس واقعی سایت را از خروجی push بردارید و اجرا کنید (عدد نمونه را جایگزین کنید):

```bash
python3 configure.py https://app123.tgcloud.ai/
npm run deploy
npm run status
```
در BotFather با /setmenubutton آدرس واقعی را تنظیم کنید. سپس /start و دکمه مسابقات را امتحان کنید. ثبت‌نام با /game_register انجام می‌شود.

## ساختار و نگهداری
web/index.html تنها فایل frontend است؛ SDK رسمی Telegram از شبکه بارگذاری می‌شود. source/bot.js منبع handlerها و task است؛ npm run build آن‌ها را تولید می‌کند. endpoint بازی مستقل است. در صورت تغییر مالک، شناسه را در source/bot.js و tgcloud/endpoints/game.js هماهنگ کنید. npm run check این هماهنگی و syntax را بررسی می‌کند.

## منابع
https://core.telegram.org/bots/serverless/ — CLI، authentication، static push و migrate.
https://gramcode.si/docs/reference/tgcloud-jsonc — static.source، headers و آدرس میزبانی.

## محدودیت‌ها
تغییرات V11 عمدتاً بسته‌بندی و انتشار هستند؛ منطق V10 و schema بدون تغییر مانده‌اند. تست زنده، نصب CLI در این محیط، تست فشار، بررسی امنیتی کامل و تست مرورگر انجام نشده‌اند. نسخه‌های قدیمی و محدودیت‌های آن‌ها در CHANGELOG.md ثبت شده‌اند. پیام خصوصی در رابط شورا نمایش داده نمی‌شود ولی رمزنگاری سرتاسری نیست. آدرس واقعی app و توکن فقط از حساب خودتان قابل دریافت هستند.

## V12
Frontend split into index.html, style.css, app.js and api.js. Results polling: admin 3–4.5s, students 8–9.5s; paused while hidden. Poll aggregation in SQL. No live load test.

## V13
نسخه کامل بر پایه V12. فایل‌های استاتیک با SHA256 نسخه‌بندی می‌شوند و HTML باید revalidate شود. در ورود بعدی نسخه جدید بارگذاری می‌شود؛ به‌روزرسانی اجباری در وسط مسابقه انجام نمی‌شود. کش به رفتار WebView و پشتیبانی تنظیمات headers میزبان وابسته است. API فقط در حافظه درخواست‌های خواندنی هم‌زمان یکسان را ادغام می‌کند؛ داده خصوصی در کش دائمی ذخیره نمی‌شود. Timeout پانزده ثانیه‌ای درخواست SDK را لغو نمی‌کند. ارسال مجدد مسابقه نتیجه ثبت‌شده را برمی‌گرداند. فونت وزیرمتن در بسته نیست؛ دانلود در محیط فعلی تأیید نشده است. تست زنده و تست بار انجام نشده. تنظیمات اتصال و URL واقعی پروژه قبلی را حفظ کنید. npm install سپس npm run deploy و در صورت نیاز npm run migrate.
