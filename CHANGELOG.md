# شورای طلاب — نسخه ۳
نسخه مستقل tgcloud، بدون frontend. فایل‌های tgcloud را جایگزین کنید؛ تنظیمات اتصال و دیتابیس موجود را نگه دارید. OWNER_ID را در هر دو handler وارد کنید. سپس npx tgcloud push و در صورت نیاز npx tgcloud migrate.

## مراحل تغییر
1. انتقال تصویر، ویدیو، ویس، صوت، ویدیو گرد، سند، GIF و استیکر با copyMessage بدون دانلود. کپشن اصلی حفظ می‌شود. پیام‌های آلبوم جداگانه منتقل می‌شوند. محدودیت تلگرام و پیام‌های غیرقابل کپی برقرار است.
2. دکمه‌های رنگی، راهنمای فارسی، ویرایش صفحه انتخاب نوع ارتباط، تأیید حذف مدیر.
3. حذف خواندن مدیر در پیام شورا، ارسال همزمان نسخه‌های نظارتی مستقل، بدون تغییر schema.
4. حریم خصوصی: محتوای رسانه و نام فایل می‌تواند هویت را آشکار کند. هیچ پاک‌سازی رسانه انجام نمی‌شود.

## توسعه
source/bot.js منبع مشترک است؛ دو handler مستقل برای دور زدن مشکل resolver تولید شده‌اند. بعد از تغییر منبع، با python3 build.py بازسازی کنید. OWNER_ID را در منبع نیز تنظیم کنید تا بازسازی آن را بازنشانی نکند.

## محدودیت‌ها
تست syntax محلی انجام شده؛ اجرای واقعی tgcloud و Telegram انجام نشده. ارسال و ثبت مسیر اتمیک نیست؛ در شکست جزئی ممکن است سربرگ بدون فایل بماند. پیام ناموفق باید دوباره ارسال شود. هر فایل آلبوم یک پیام مستقل است؛ امتیاز روزانه همچنان فقط یک بار. دکمه‌های رنگی به پشتیبانی نسخه تلگرام و پروکسی وابسته‌اند.

## نسخه ۴ — صندوق پیام‌ها
OWNER_ID = 1030999487 (برداشت از شناسه گفتاری؛ با /id بررسی کنید). پس از push حتما migrate اجرا کنید. جدول inbox فقط شناسه و متادیتا را ذخیره می‌کند؛ پیام‌های قبلی خودکار وارد نمی‌شوند. /inbox برای مالک، فهرست ده‌تایی با صفحه‌بندی و خوانده‌نشده‌ها. انتخاب پیام یک پاسخ ارجاعی به اصل پیام می‌فرستد؛ روی نقل‌قول بزنید. خوانده‌شدن دستی است. فقط پیام‌های ورودی طلبه که به مالک تحویل شده‌اند ثبت می‌شوند. اگر پیام حذف شده باشد بازیابی ممکن نیست. تست syntax انجام شده؛ تست زنده انجام نشده.

## V5 Broadcast
Owner: 1030999487. Run python3 build.py, npx tgcloud push --force, npx tgcloud migrate. /broadcast opens the owner-only menu. Users who send /start after migration are subscribed. To include existing V4 users, the owner may backfill the subscribers table from users (which includes users who interacted without /start); no exact historic start record exists. Broadcasts copy Telegram messages, not media bytes. Each recipient gets a heading and content. Batches of 10, delayed continuation, 429 retry, 403 deactivation. Cancellation stops future sends only. Albums are not grouped; send one item per broadcast. Task failures may leave running status; no automatic recovery or exactly-once delivery. A 429 after heading may duplicate heading. Audience is bounded by maximum ID, not an immutable snapshot. Live deployment not tested.

## V6 counseling
Deploy with push then migrate. Owner assigns counselor by username; counselor starts and owner approves. Counseling messages are not mirrored to council. Forms: one active per counselor, up to five questions, text answers up to 500 characters. Direct sends and anonymous polls target one registered active username; users must interact again after upgrade to populate contacts. Poll results are not collected. Draft answers are stored in states until completion or cancellation; infrastructure owner can access them. No live deployment testing. Existing counselor routes are invalidated when counselor changes. No bulk counselor polls or downloadable reports yet.

## V7 Mini App
Deploy `web/` as static site on the same host as tgcloud endpoints (see SDK Endpoints). Exact static deployment configuration is not in the supplied SDK reference; use your project hosting configuration. Set MINI_APP_URL in source/bot.js to that HTTPS URL, run build.py, push and migrate. Users send /game_register in private chat, share their own Telegram contact, then enter their name in the Mini App. Owner ID unchanged. Quiz scoring: one point per correct answer, ties ordered by submission time. One submission per event. Poll results are aggregate; public ranking exposes names only. No live deployment or load testing. No automated invitations, draft editing, or historical audience snapshot. Existing V6 code retained except menu and contact registration additions.

## V8 — Message admission and UI refresh
- Student daily count is global across private destinations, default 5. A destination-specific override changes the threshold for that destination (10/20/50); staff default 10 per recipient per day. Owner can select 10/20/50/100 for their own staff quota. Iran midnight resets counts, not unanswered locks.
- One outstanding student message per destination. Explicit review is recorded; successful staff reply releases the thread (reply itself counts as review). Telegram cannot expose actual read receipts. Public announcements, forms, polls and games are excluded.
- New message_gate table; migrate before use. Old messages do not acquire locks retroactively. A crash between admission and delivery may leave a pending lock; operator must inspect delivery and repair the row manually. Delivery and database writes are not a distributed transaction. No live tgcloud test.
- Owner ID retained from V7 (verify /id). Static Mini App hosting and MINI_APP_URL remain required. No AGENTS.md or hosting configuration supplied. Preserve existing project configuration.
- Source reviewed against supplied SDK reference (raw SQL, verified endpoint initData, tasks enqueue). UI refreshed using lightweight CSS. Existing V7 features retained, not independently end-to-end tested.

## V9 — Private manager conversations
- In the manager menu select anonymous private or direct private. Ordinary manager routes retain council mirroring.
- Private routes use target `p`, bind to the current manager numeric ID, deny owner access, and never enter the council inbox. Changing manager invalidates old private routes while a different manager is active.
- Existing routes remain ordinary; migration adds `routes.manager_id` with default 0. Run `python3 build.py`, `npx tgcloud push --force`, `npx tgcloud migrate` before use.
- Private metadata is still accessible to infrastructure/database administrators; this is not end-to-end encryption. Previous messages cannot be retroactively hidden. Daily student quota remains shared; private waiting state is separate from ordinary manager conversations.
- Validation: JavaScript syntax checked; live deployment and load tests not performed. V8 features retained, not independently revalidated end to end.

## V10 — UI refinement
Deploy only `web/index.html` (inline CSS and JS; Telegram SDK still loaded externally). Keep same tgcloud host for endpoint. No schema changes. Existing contact registration uses native reply keyboard because inline buttons cannot request phone numbers. Endpoint now requires completed registration for student event access. Syntax checks only; no live or browser integration tests. Existing V9 functionality and limitations otherwise unchanged.

## V12
Modular frontend, responsive event grid, live results polling, SQL vote aggregation.

## V13
- Content-hashed static assets, read request deduplication, timeout, submission retry recovery, navigation guards and focus styles.
- Local font and live deployment not verified.

## V14
- Persistent access grants, daily attempt limits, owner security menu, Mini App endpoint access check. Additive migration required.
