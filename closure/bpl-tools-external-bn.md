# bpl-tools আবার বাইরে থেকে — কী বদলানো হয়েছে (বাংলায়)

তারিখ: ২০২৬-১২-০৬ · ভার্সন: 1.1.9

**আপনার সিদ্ধান্ত:**
- "Pure revert": `src/bpl-tools` মুছে দিয়ে আগের মতো বাইরের `wp-content/plugins/bpl-tools` থেকে নেওয়া হবে, কোনো আলাদা fix ছাড়া।
- বাইরের bpl-tools-এ হাত দেওয়া হবে না। এখন যে commit চেক-আউট করা আছে (`120eae1`) সেখান থেকেই build হবে, আর readme-তে সেই commit-এর GitHub লিংক থাকবে।

---

## কোন ফাইলে কী বদলানো হয়েছে

| # | ফাইল | কী করা হয়েছে |
|---|---|---|
| 1 | `src/bpl-tools/` (৬৩টি ফাইল) | **Delete** করা হয়েছে। ব্যাকআপ: `C:\Users\PROSAN~1\AppData\Local\Temp\claude\s\679569111196\scratchpad\csb-src-bpl-tools-backup` |
| 2 | `src/Admin/Components/App.js`, `Layout.js`, `Welcome.js` | import পথ `'../../bpl-tools/…'` থেকে বদলে `'../../../../bpl-tools/…'` করা হয়েছে (Pro প্লাগিনে যেমন আছে)। |
| 3 | `src/blocks/code-highlight/Edit.js`, `Settings.js`, `Style.js` | একইভাবে import পথ বদলানো হয়েছে। `Settings.js` আর `Style.js`-এ prettier-এর ফরম্যাট ঠিক করা হয়েছে। |
| 4 | `src/Admin/dashboard.scss` | `@import '../bpl-tools/Admin/style.scss'` বদলে `'../../../bpl-tools/Admin/style.scss'` করা হয়েছে। |
| 5 | `src/Admin/Components/App.js` | বাইরের Pricing-কে আবার `options={ {} }` দেওয়া হয়েছে। FeatureCompare থেকে `productId`/`buyUrl` সরানো হয়েছে, কারণ বাইরের কম্পোনেন্ট এগুলো নেয় না। |
| 6 | `src/Admin/utils/data.js` | `freemius: { product_id, plan_id, public_key }` **ফিরিয়ে আনা হয়েছে**, কারণ বাইরের FeatureCompare এটা দিয়েই দাম আনে। এটা না থাকলে Feature Comparison পেজ খালি থাকত। `pricingInfo.buyUrl` সরানো হয়েছে। |
| 7 | `webpack.config.js` | ESLint exclude থেকে `'src/bpl-tools'` সরানো হয়েছে, কারণ ফোল্ডারটা আর নেই। |
| 8 | `readme.txt` | নিচে আলাদা করে দেওয়া হলো। |
| 9 | `build/` | `npm run build` দিয়ে নতুন করে বানানো হয়েছে। |

**`readme.txt`-এ যা বদলানো হয়েছে:**
- **Source Code & Build:** bpl-tools-এর জন্য পাবলিক GitHub লিংক দেওয়া হয়েছে, নির্দিষ্ট commit সহ: `https://github.com/bPlugins/bpl-tools/tree/120eae1c8149ef1db4dac976a7539153de283fc0`। সাথে build করার নিয়ম লেখা হয়েছে: bpl-tools প্লাগিন ফোল্ডারের পাশে clone করে ওই commit চেক-আউট করতে হবে।
- **Third-party libraries:** Freemius Checkout JS (`bpl-tools/Admin/lib/fs.js`) আবার যোগ করা হয়েছে।
- **External services:**
  - **Freemius checkout** অংশ ফিরিয়ে আনা হয়েছে।
  - নতুন অংশ **Google Fonts in the dashboard** যোগ করা হয়েছে, কারণ বাইরের `Admin/style.scss` Lato/Roboto ফন্ট Google থেকে লোড করে।
- **Changelog:** যে দুটো লাইন আর সত্যি নয় সেগুলো সরানো হয়েছে: "dashboard uses the system font … no longer hides admin notices" আর "Buy buttons open the pricing page"।

---

## যা ঠিক আছে (টেস্ট করা)

- **Build:** `npm run build` সফল, শুধু bundle-size-এর ৩টা warning। ২৭টা import পথই বাইরের ফোল্ডারে ঠিকমতো খুঁজে পাওয়া গেছে।
- **ফ্রন্ট-এন্ড (ভিজিটর যা দেখে):** `build/blocks/code-highlight/view.js` আগের commit-এর সাথে **হুবহু এক** (একই byte)। তাই পুরনো পোস্ট আর ব্লক আগের মতোই দেখাবে।
- **এডিটর:** `index.js` আগের চেয়ে প্রায় ৭ KB বড় (npm প্যাকেজ বাইরের ফোল্ডার থেকে resolve হওয়ায়)। dependencies আগের মতোই আছে।
- **লাইভ WordPress টেস্ট** (PHP 8.2, `WP_DEBUG` চালু):

  | অবস্থা | ফলাফল |
  |---|---|
  | শুধু free চালু | ✅ ব্লক register হয়, Pro-থিমের পুরনো ব্লক render হয়, কোনো notice বা output নেই। |
  | Pro আগে লোড হয় | ✅ Pro চলে, free কিছু লোড করে না, কোনো error নেই। |
  | free আগে লোড হয় | ✅ free সরে থাকে, Pro চলে, কোনো fatal error নেই। |
- **Freemius-lite (usage-data SDK)** আগের মতোই সরানো আছে, ফিরে আসেনি।

---

## ⚠️ যে রিভিউ-ঝুঁকিগুলো ফিরে এসেছে (pure revert বেছে নেওয়ায়)

এগুলো এখন `build/admin-dashboard.js` আর `.css`-এ আছে (চেক করা হয়েছে):

| বিষয় | কোথা থেকে আসছে | ঝুঁকি |
|---|---|---|
| **সব WordPress admin notice লুকানো**: `.notice { display:none !important }` | `bpl-tools/Admin/style.scss` | 🔴 বেশি। ইমেইলে লেখা আছে "do not restyle the WordPress dashboard for everybody"। এই CSS শুধু Demo & Help পেজে লোড হয়, কিন্তু সেই পেজে WordPress-এর সব নোটিস লুকিয়ে দেয়। |
| **Pro ব্লকের disabled (locked) toggle** | `bpl-tools/Admin/Blocks/Block.js` | 🔴 বেশি। একটা বন্ধ সুইচ "locked feature"-এর মতো দেখায় (Guideline 5, trialware)। |
| **Freemius Checkout (`fs.js`, minified)** বান্ডেলে | `bpl-tools/Admin/lib/fs.js` | 🟡 মাঝারি। readme-তে source লিংক আর external service হিসেবে লেখা আছে। |
| **Admin-এ Google Fonts** | `bpl-tools/Admin/style.scss` | 🟡 মাঝারি। readme-তে লেখা আছে, তবে রিভিউয়ার সাধারণত বলে ফন্ট প্লাগিনের ভেতরে রাখতে। |
| **"Go … Pro & Unlock More!"** লেখা | `bpl-tools/Admin/Welcome/ProAds` | 🟡 "Unlock" শব্দটা trialware-এর সন্দেহ জাগাতে পারে। |
| **Activate All / Deactivate All** বাটন (কিছু save করে না) | `bpl-tools/Admin/Blocks/index.js` | 🟢 কম, তবে বাটন চাপলে কিছু হয় না। |

এগুলো ঠিক করতে হলে কোডটা শেয়ার করা bpl-tools-এ বদলাতে হবে (optional prop দিয়ে, যাতে অন্য প্লাগিন আগের মতো চলে), তারপর GitHub-এ push করতে হবে। GitHub-এর `origin/main`-এ Google Fonts-এর সমস্যা আগেই ঠিক করা আছে (commit `f78e119`)।

## অন্যান্য নোট

- **GitHub repo পাবলিক:** `https://github.com/bPlugins/bpl-tools` (HTTP 200)। readme-তে commit `120eae1` লিংক করা আছে, যেটা GitHub-এ আছে।
- **একটা ছোট অমিল:** বাইরের bpl-tools-এ `utils/icons.js`-এ একটা uncommitted পরিবর্তন আছে (`eyeIcon`, ৪ লাইন)। এই প্লাগিন আইকনটা ব্যবহার করে না, কিন্তু এটা build-এ ঢুকে গেছে। তাই build-এর কোড GitHub-এর commit-এর সাথে ১০০% মেলে না। release build-এর আগে এটা commit/push করে নিন (তারপর readme-র commit hash বদলাতে হবে), অথবা সাময়িকভাবে stash করে build করুন।
- **ব্রাউজারে দেখা বাকি:** Demo & Help-এর সব ট্যাব (Welcome, Blocks, Demos, Pricing, Feature Comparison, Our Plugins) একবার ক্লিক করে দেখুন।
- `.eslintignore`-এ `src/bpl-tools/` লাইনটা এখন অপ্রয়োজনীয়, তবে এতে কোনো ক্ষতি নেই (zip-এ এই ফাইল যায় না)।
