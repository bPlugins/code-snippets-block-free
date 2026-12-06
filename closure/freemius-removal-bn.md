# Freemius সরানো — কী বদলানো হয়েছে (বাংলায়)

> **পরের আপডেট (একই দিন):** bpl-tools আবার বাইরে থেকে নেওয়া হচ্ছে (`bpl-tools-external-bn.md` দেখুন)। তাই Pricing/Feature Comparison-এর **Freemius Checkout (`fs.js`) আবার ফিরে এসেছে**, আর `data.js`-এর `freemius` key-ও ফিরেছে। নিচের ৪–৭ নম্বর সারি আর প্রযোজ্য নয়। **freemius-lite (usage-data SDK) সরানোই আছে।**

তারিখ: ২০২৬-১২-০৬ · ভার্সন: 1.1.9 · Pending লিস্টের **P1** ইস্যু (freemius-lite-এর minified JS, যার source নেই) ঠিক করার জন্য।

## সংক্ষেপে

প্লাগিন থেকে Freemius পুরোপুরি সরানো হয়েছে:
- `vendor/freemius-lite` (usage-data opt-in SDK)
- Freemius Checkout pop-up-এর ফাইল `fs.js`

শুধু Freemius-এর ফাইল আর যে কোড সেগুলো ব্যবহার করত, সেটুকুই বদলানো হয়েছে। অন্য কোনো ফাইল delete করা হয়নি। পুরনো ইউজারদের সাইট আগের মতোই কাজ করবে।

**কেন:** রিভিউয়ার বলেছিল compiled/minified JS-এর source প্লাগিনে থাকতে হবে। `vendor/freemius-lite/build/*.js` আর `fs.js` দুটোই minified ছিল, source ছিল না। ফাইলগুলো সরিয়ে দেওয়ায় এই সমস্যা আর নেই। সঙ্গে দুটো external service (usage data, Freemius checkout) কমে গেছে, তাই রিভিউ আরও সহজ হবে।

---

## কোন ফাইলে কী বদলানো হয়েছে

| # | ফাইল | কী করা হয়েছে | কেন |
|---|---|---|---|
| 1 | `vendor/freemius-lite/` (পুরো ফোল্ডার, ১৫টি ফাইল) | **Delete** করা হয়েছে। ফোল্ডারটা খালি হয়ে যাওয়ায় `vendor/`-ও সরানো হয়েছে। | এর ভেতরের `admin-notice.js` আর `opt-in-form.js` minified ছিল, source ছিল না (Guideline 4)। এটা opt-in হলে ডেটা পাঠাত (external service)। |
| 2 | `src/bpl-tools/Admin/lib/fs.js` | **Delete** করা হয়েছে। | এটা Freemius Checkout-এর minified ফাইল। |
| 3 | `code-snippets-block.php` | `csb_fs()` ফাংশন আর `freemius-lite/start.php` লোড করার কোড সরানো হয়েছে। নতুন ছোট একটা ফাংশন `csbch_is_pro_plugin_active()` যোগ করা হয়েছে। | আগে `csb_fs()` দিয়ে বোঝা যেত Pro প্লাগিন চালু আছে কিনা। এখন সেটা `active_plugins` দেখে বোঝা হয় (নিচে "Pro প্লাগিনের সাথে" অংশ দেখুন)। |
| 4 | `src/bpl-tools/Admin/Pricing/index.js` | `FS.Checkout` pop-up সরানো হয়েছে। "Buy Now" বাটন এখন একটা সাধারণ লিংক, যা bplugins.com-এর pricing পেজ নতুন ট্যাবে খোলে। "Powered by Freemius" লেখা বদলে "On bplugins.com" করা হয়েছে। | Freemius checkout আর লাগে না। |
| 5 | `src/bpl-tools/Admin/FeatureCompare/index.js` | দুটো "Get Pro" বাটন থেকে `FS.Checkout` সরিয়ে একই pricing পেজের লিংক বসানো হয়েছে। `freemius` prop বদলে `productId` আর `buyUrl` করা হয়েছে। | একই কারণ। |
| 6 | `src/Admin/utils/data.js` | `freemius: { product_id, plan_id, public_key }` সরানো হয়েছে। `pricingInfo`-তে `buyUrl` যোগ করা হয়েছে। ড্যাশবোর্ডের changelog-এ এক লাইন যোগ হয়েছে: "Removed: The usage-data opt-in." | Freemius key আর লাগে না। |
| 7 | `src/Admin/Components/App.js` | Pricing থেকে `options={}` সরানো হয়েছে। FeatureCompare-কে `productId` আর `buyUrl` দেওয়া হয়েছে। | নতুন props-এর জন্য। |
| 8 | `readme.txt` | Contributors থেকে `freemius` সরানো হয়েছে। "Source Code & Build" থেকে `fs.js`-এর লাইন সরানো হয়েছে। "External services" থেকে **Usage data** আর **Freemius checkout** অংশ দুটো সরানো হয়েছে। bPlugins product API অংশে লেখা হয়েছে যে Buy বাটনগুলো এখন শুধু লিংক। Changelog আপডেট করা হয়েছে। | readme যেন কোডের সাথে মেলে। রিভিউয়ার দুটোই মিলিয়ে দেখে। |
| 9 | `build/` | `npm run build` দিয়ে production build বানানো হয়েছে: minified, কোনো `.map` ফাইল নেই। | আগে dev build (`npm start`) ছিল। Pending লিস্টের **P2**-ও এতে ঠিক হয়েছে। |

---

## পুরনো ইউজারদের কী হবে

- **ব্লক:** কোনো পরিবর্তন নেই। Code ব্লক, থিম, শর্টকোড `[csb_code id=X]` আর পুরনো পোস্ট আগের মতোই কাজ করে। Pro থিম দিয়ে সেভ করা পুরনো ব্লকও render হয় (টেস্ট করা হয়েছে)।
- **যারা আগে Opt-In করেছিল:** এখন কোনো ডেটা পাঠানো হয় না, opt-in নোটিসও আর দেখায় না। ডাটাবেসের `fs_lite_accounts` অপশন **ইচ্ছা করে রেখে দেওয়া হয়েছে**। এই অপশন bPlugins-এর অন্য প্লাগিনগুলোও (যেগুলো freemius-lite ব্যবহার করে) শেয়ার করে, তাই মুছে দিলে সেগুলোর ডেটা নষ্ট হতে পারত। অপশনটা থাকলে কোনো সমস্যা নেই।
- **Pricing / Feature Comparison পেজ:** দাম আগের মতোই দেখায় (api.bplugins.com থেকে)। শুধু "Buy" চাপলে pop-up-এর বদলে bplugins.com-এর pricing পেজ নতুন ট্যাবে খোলে।

## Pro প্লাগিনের সাথে (দুটো একসাথে চালু থাকলে)

Pro আর free দুটোই একই constant (`CSBCH_DIR_PATH` ইত্যাদি) আর class ব্যবহার করে, তাই একসাথে মাত্র একটাই লোড হতে পারে।
- **আগে:** free প্লাগিন `csb_fs()` আছে কিনা দেখে Pro-কে জায়গা ছেড়ে দিত।
- **এখন:** free প্লাগিন ৩টা জিনিস দেখে:
  1. `CSBCH_DIR_PATH` আগে থেকে define করা আছে কিনা,
  2. `csb_fs()` আছে কিনা (Pro-এর ফাংশন),
  3. `active_plugins`-এ `code-snippets-block-pro/` চালু আছে কিনা (multisite হলে network-active প্লাগিনও দেখে)।

  যেকোনো একটা সত্যি হলে free প্লাগিন কিছুই লোড করে না, আর Pro চলে।
- তৃতীয় চেকটা নতুন। এতে free আগে লোড হলেও আর fatal error হয় না। আগে এই সুরক্ষা আসত freemius-lite-এর `csb_fs()` থেকে।
- **একটা পার্থক্য:** আগে Pro চালু হলে Freemius free প্লাগিনটাকে নিজে থেকে deactivate করে দিত। এখন free প্লাগিন active দেখালেও চুপচাপ বসে থাকে, কিছু লোড করে না। এতে সাইটের কোনো ক্ষতি নেই।

---

## যা টেস্ট করা হয়েছে (২০২৬-১২-০৬)

লোকাল WordPress-এ (PHP 8.2, `WP_DEBUG` চালু) টেস্ট করা হয়েছে। `active_plugins` শুধু মেমোরিতে বদলানো হয়েছে, সাইটের আসল সেটিং বদলানো হয়নি।

| অবস্থা | ফলাফল |
|---|---|
| শুধু free চালু | ✅ ব্লক register হয়, শর্টকোড আর `bch_block` post type আছে, Pro-থিমের পুরনো ব্লক render হয়। `csb_fs` বা `FSActivate` লোড হয় না। কোনো notice/warning নেই, লোডের সময় কোনো output নেই। |
| Pro আগে, তারপর free (স্বাভাবিক ক্রম) | ✅ Pro (1.1.8) চলে, free সরে থাকে। কোনো error নেই। |
| free আগে, তারপর Pro | ✅ free Pro-কে খুঁজে পেয়ে সরে থাকে, Pro চলে। কোনো fatal error নেই। |

আরও যা চেক করা হয়েছে:
- সব PHP ফাইলে `php -l`: কোনো error নেই।
- `npm run build`: সফল (শুধু bundle-size-এর ৩টা warning)।
- শিপ হওয়া ফাইলে `freemius`, `FS.Checkout`, `fs_lite`, `pk_…` key খোঁজা হয়েছে: কিছু নেই। শুধু readme-এর changelog-এ এক লাইনে লেখা আছে যে freemius-lite সরানো হয়েছে।

## এখনও বাকি (আপনার করার)

- [ ] ব্রাউজারে ড্যাশবোর্ড খুলে দেখুন (Code Snippets → Demo & Help → Pricing / Feature Comparison)। "Buy" বা "Get Pro" চাপলে নতুন ট্যাবে bplugins.com-এর pricing পেজ খোলার কথা।
- [ ] Plugins পেজে দেখুন: আর কোনো "Opt In" লিংক বা নোটিস দেখানোর কথা নয়।
- [ ] `pending.md`-এর বাকি আইটেমগুলো: P3 (isPremium নাম), P4, P5 (`.distignore`-এ `.git`), P6, তারপর Plugin Check আর SVN।
- [ ] রিভিউ-ইমেইলের উত্তরে লিখুন: "The usage-data SDK (freemius-lite) and the Freemius checkout script were removed; the plugin ships no minified code without source."

আগের ফাইলগুলোর ব্যাকআপ (এটা temp ফোল্ডার, রাখতে চাইলে অন্য কোথাও কপি করে নিন): `C:\Users\PROSAN~1\AppData\Local\Temp\claude\s\679569111196\scratchpad\csb-before-freemius-removal`
