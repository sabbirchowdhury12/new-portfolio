export type Language = "en" | "bn";

export type LocalizedText = Record<Language, string>;

export interface Topic {
  id: string;
  title: LocalizedText;
  content: LocalizedText;
}

export const topics: Topic[] = [
  {
    id: "what-is-testing",
    title: {
      en: "What is testing and why does it matter?",
      bn: "টেস্টিং কী এবং কেন দরকার?",
    },
    content: {
      en: `A test is a quick check that asks one simple question: **"Is my code really doing what I meant it to do?"**

**A tiny example:** You build a calculator. 2 + 3 should give 5. A test runs 2 + 3 by itself and notes, "I got 5 — all good." If it gets 4, it waves a red flag right away: "Something is wrong here!"

**Without tests?** You won't spot the mistake — your users will. And by then the damage is much bigger.

### One simple picture

A test is like a **seatbelt** in a car. On a normal drive you don't even notice it, but when something goes wrong, it is what saves you.

### Real incidents (a small test could have helped)

- **Knight Capital (2012):** Faulty code went live and lost nearly $440 million in just 45 minutes.
- **Mars Climate Orbiter (1999):** One team used metres, another used feet. The spacecraft was lost — one simple test could have caught the mix-up.
- **CrowdStrike (2024):** A bad update shut down millions of computers worldwide.

### Think like a tester

A developer asks, "Does this work?" A tester asks, "**How could I break this?**" What if the input is empty? A negative number? The internet is slow? Asking these questions catches problems before users do.

**Remember:** tests are not about fear of mistakes — they are about trusting your own code.`,
      bn: `টেস্ট মানে হলো—লেখার পরে কোডকে নিজেই একবার জিজ্ঞেস করা, **"আমি যা চেয়েছিলাম, এটা কি ঠিক তাই করছে?"**

**ছোট্ট উদাহরণ:** আপনি একটা ক্যালকুলেটর বানালেন। ২ + ৩ দিলে ৫ আসার কথা। টেস্ট নিজে থেকে ২ + ৩ চালিয়ে বলে দেয়, "আমি ৫ পেয়েছি — সব ঠিক আছে।" কখনো ৪ এলে সাথে সাথেই লাল পতাকা তুলে দেয়, "এখানে একটা সমস্যা আছে!"

**টেস্ট না থাকলে কী হয়?** ভুলটা আপনি ধরবেন না — ধরবে ইউজার। আর তখন ক্ষতি অনেক বড় হয়ে যায়।

### একটা সহজ ছবি

টেস্ট হলো গাড়ির **সিটবেল্টের** মতো। স্বাভাবিক চলার সময় এর কথা মনে হয় না, কিন্তু কিছু ভুল হলে এটাই বাঁচিয়ে দেয়।

### বাস্তব ঘটনা (একটা ছোট টেস্টেই ধরা যেত)

- **Knight Capital (২০১২):** ভুল কোড ৪৫ মিনিট চলল, ক্ষতি প্রায় ৪৪ কোটি ডলার।
- **Mars Climate Orbiter (১৯৯৯):** এক দল মিটার, আরেক দল ফুট ব্যবহার করেছিল — মহাকাশযান হারিয়ে গেল। একটা ছোট টেস্টেই এটা ধরা পড়ত।
- **CrowdStrike (২০২৪):** একটা ভুল আপডেটে বিশ্বজুড়ে লাখ লাখ কম্পিউটার বন্ধ হয়ে গেল।

### টেস্টারের চোখে দেখুন

ডেভেলপার জিজ্ঞেস করে, "এটা কি কাজ করে?" আর টেস্টার জিজ্ঞেস করে, **"এটা কীভাবে ভেঙে ফেলা যায়?"** ইনপুট ফাঁকা হলে? মাইনাস সংখ্যা দিলে? ইন্টারনেট ধীর হলে? এই প্রশ্নগুলোই ইউজারের আগে সমস্যা ধরিয়ে দেয়।

**মনে রাখুন:** টেস্ট মানে ভুলের ভয় নয় — নিজের কোডের ওপর আত্মবিশ্বাস।`,
    },
  },
  {
    id: "manual-vs-automated",
    title: {
      en: "Manual vs. automated testing",
      bn: "ম্যানুয়াল এবং অটোমেশন টেস্টিং",
    },
    content: {
      en: `**Manual testing** means checking the app yourself, step by step, like a real user would. It is great for exploring a new feature and judging how the product feels.

**Automated testing** means writing a script that runs those checks for you. It is fast, repeatable, and perfect for checks you need after every change.

### Which one should you use?

- Use **manual testing** for new features, design, and usability.
- Use **automated testing** for repetitive checks, regressions, and large data sets.
- In real projects you usually need both: explore manually first, then automate what is stable.

Start small — automating one important check is more useful than planning a perfect suite you never write.`,
      bn: `**ম্যানুয়াল টেস্টিং** মানে নিজে অ্যাপটা ধাপে ধাপে চেক করা, ঠিক যেমন একজন রিয়েল ইউজার করেন। নতুন ফিচার খোঁজার জন্য আর প্রোডাক্টের অভিজ্ঞতা বোঝার জন্য এটা দারুণ।

**অটোমেশন টেস্টিং** মানে এমন একটা স্ক্রিপ্ট লেখা যা আপনার হয়ে বারবার সেই চেকগুলো চালায়। এটা দ্রুত, পুনরাবৃত্তিযোগ্য, আর প্রতিটা পরিবর্তনের পরে চেক করার জন্য উপযোগী।

### কোনটা কখন ব্যবহার করবেন?

- নতুন ফিচার, ডিজাইন এবং ব্যবহারযোগ্যতার জন্য **ম্যানুয়াল টেস্টিং** ব্যবহার করুন।
- বারবার হওয়া চেক, পুরোনো বাগ ফিরে আসা এবং বড় ডেটাসেটের জন্য **অটোমেশন টেস্টিং** ব্যবহার করুন।
- বাস্তব প্রজেক্টে সাধারণত দুটোই লাগে: প্রথমে ম্যানুয়ালভাবে খুঁজুন, পরে যেটা স্থিতিশীল সেটা অটোমেট করুন।

ছোট থেকে শুরু করুন — একটা গুরুত্বপূর্ণ চেক অটোমেট করা, কখনো না লেখা একটা নিখুঁত প্ল্যানের চেয়ে ভালো।`,
    },
  },
  {
    id: "writing-test-cases",
    title: {
      en: "Writing good test cases",
      bn: "ভালো টেস্ট কেস লেখা",
    },
    content: {
      en: `A good test case is easy to read, easy to repeat, and has one clear goal.

### What to include

- A short **title** that says what is being checked.
- Clear **steps** anyone can follow.
- The **expected result** — what "correct" looks like.
- The **actual result** when the test fails.

### Example

- **Title:** Login with an empty password.
- **Steps:** Open the login page, enter a valid email, leave the password empty, press Submit.
- **Expected:** A friendly error message is shown and the user stays on the login page.

Try to cover the happy path, empty inputs, invalid values, and edge cases. Those extra cases are where most surprises hide.`,
      bn: `ভালো টেস্ট কেস মানে যেটা পড়তে সহজ, বারবার চালানো যায়, আর যার একটাই স্পষ্ট উদ্দেশ্য থাকে।

### যা যা রাখতে হবে

- সংক্ষিপ্ত **শিরোনাম**, যাতে বলা থাকে কী চেক করা হচ্ছে।
- স্পষ্ট **ধাপ**, যা যেকেউ অনুসরণ করতে পারে।
- **প্রত্যাশিত ফলাফল** — "ঠিক" মানে কী।
- টেস্ট ফেল হলে **প্রকৃত ফলাফল**।

### উদাহরণ

- **শিরোনাম:** ফাঁকা পাসওয়ার্ড দিয়ে লগইন।
- **ধাপ:** লগইন পেজ খুলুন, সঠিক ইমেইল দিন, পাসওয়ার্ড ফাঁকা রেখে Submit চাপুন।
- **প্রত্যাশিত:** একটা বন্ধুত্বপূর্ণ এরর মেসেজ দেখাবে এবং ইউজার লগইন পেজেই থাকবে।

সাধারণ পথ, ফাঁকা ইনপুট, ভুল মান আর সীমানার ক্ষেত্রগুলো চেক করার চেষ্টা করুন। বেশিরভাগ অপ্রত্যাশিত সমস্যা এই extra ক্ষেত্রগুলোতেই লুকিয়ে থাকে।`,
    },
  },
  {
    id: "reporting-bugs",
    title: {
      en: "Reporting a bug clearly",
      bn: "বাগ পরিষ্কারভাবে রিপোর্ট করা",
    },
    content: {
      en: `A bug report is a message to your future self and your team. The clearer it is, the faster the fix.

### A simple bug report template

1. **Title:** One line that summarises the problem.
2. **Environment:** Browser, device, app version, and operating system.
3. **Steps to reproduce:** Exactly what you did, in order.
4. **Expected vs. actual:** What you thought would happen and what actually happened.
5. **Evidence:** A screenshot, screen recording, or error log if you have one.

### Tips

- "It doesn't work" is not enough. Say *what* does not work and *when*.
- Check whether the bug happens every time or only sometimes.
- If you can reproduce it in a test, even better — the bug is already half fixed.`,
      bn: `বাগ রিপোর্ট মানে ভবিষ্যতের নিজের কাছে এবং টিমের কাছে একটা বার্তা। যত পরিষ্কার, ঠিক তত দ্রুত সমাধান।

### সহজ বাগ রিপোর্ট টেমপ্লেট

1. **শিরোনাম:** এক লাইনে সমস্যাটার সারাংশ।
2. **পরিবেশ:** ব্রাউজার, ডিভাইস, অ্যাপ ভার্সন এবং অপারেটিং সিস্টেম।
3. **পুনরায় তৈরির ধাপ:** আপনি ঠিক কী কী করেছিলেন, ক্রম অনুযায়ী।
4. **প্রত্যাশিত বনাম প্রকৃত:** কী আশা করেছিলেন আর কী ঘটেছে।
5. **প্রমাণ:** থাকলে স্ক্রিনশট, ভিডিও বা এরর লগ।

### কিছু টিপস

- "কাজ করছে না" বললে চলবে না — *কী* কাজ করছে না আর *কখন*, সেটাও বলুন।
- দেখুন বাগটা সবসময় হয় নাকি মাঝে মাঝে।
- যদি টেস্ট দিয়ে বাগটা বারবার তৈরি করতে পারেন, তাহলে বুঝুন বাগটা অনেকটাই সমাধান হয়ে গেছে।`,
    },
  },
  {
    id: "api-testing-basics",
    title: {
      en: "Getting started with API testing",
      bn: "API টেস্টিংয়ের শুরু",
    },
    content: {
      en: `Think of a **restaurant**. You (the app) give an order to the waiter (the API). The waiter takes it to the kitchen (the server) and brings back the food (the response).

**API testing** means checking that conversation directly: did the order reach the kitchen, and was the right food served? You don't need to open the website or click any buttons — you talk to the waiter yourself.

### One request, one response

You send: **GET /users/1** (show me user number 1)

You get back:

~~~json
Status: 200 OK
{
  "id": 1,
  "name": "Sabbir",
  "email": "sabbir@example.com"
}
~~~

The test simply asks: **"Did I get 200, and is the email correct?"**

### What to check, in plain language

- **Status code** — the label on the reply. 200 = all good, 404 = not found, 401 = please log in, 500 = something broke on the server.
- **Response body** — the actual data. Are the field names and values what you expected?
- **Odd inputs** — what if the id is missing, is text instead of a number, or enormous? A good API handles these calmly.
- **Security** — by changing the id, can you see someone else's account? If yes, that's a bug.

### Your first test in 3 steps

1. Send a request with a known id (for example 1).
2. Check the status code is 200.
3. Check the returned email matches the expected value.

That's it. One small check now guards a real part of your app. Later you can add the "not found" and "not logged in" cases too.

### Which tool?

Start with **Postman** or **Insomnia** to explore by hand. Once it is stable, write the same check in code with Jest, Playwright, or your favourite test runner.

**Remember:** API tests are fast, don't depend on buttons or design, and catch problems early.`,
      bn: `ভাবুন একটা **রেস্টুরেন্টের** কথা। আপনি (অ্যাপ) ওয়েটারের (API) কাছে অর্ডার দেন। ওয়েটার সেটা রান্নাঘরে (সার্ভার) পৌঁছে দেয় আর খাবার নিয়ে ফিরে আসে (রেসপন্স)।

**API টেস্টিং** মানে এই কথোপকথনটা সরাসরি চেক করা — অর্ডার ঠিকমতো গেল কি না, আর ঠিক খাবারটা এল কি না। ওয়েবসাইট খুলে বাটন ক্লিক করার দরকার নেই; আপনি সরাসরি ওয়েটারের সাথে কথা বলছেন।

### একটা রিকোয়েস্ট, একটা রেসপন্স

আপনি পাঠান: **GET /users/1** (১ নম্বর ইউজারের তথ্য চাই)

আপনি পান:

~~~json
Status: 200 OK
{
  "id": 1,
  "name": "Sabbir",
  "email": "sabbir@example.com"
}
~~~

টেস্ট শুধু জিজ্ঞেস করে: **"আমি কি ২০০ পেয়েছি? আর ইমেইলটা ঠিক আছে কি?"**

### কী কী চেক করবেন (সহজ ভাষায়)

- **স্ট্যাটাস কোড** — উত্তরের লেবেল। ২০০ = সব ঠিক, ৪০৪ = পাওয়া যায়নি, ৪০১ = লগইন দরকার, ৫০০ = সার্ভারে গড়বড় হয়েছে।
- **রেসপন্স বডি** — আসল ডেটা। ফিল্ডের নাম আর মানগুলো আশা করা মতো কি?
- **বাজে ইনপুট** — আইডি না দিলে? সংখ্যার জায়গায় টেক্সট দিলে? খুব বড় সংখ্যা দিলে? ভালো API এগুলো সামলে নেয়।
- **নিরাপত্তা** — আইডি বদলে কি অন্য ইউজারের অ্যাকাউন্ট দেখা যায়? হলে সেটা বাগ।

### প্রথম টেস্ট — ৩ ধাপে

১. একটা জানা আইডি (যেমন ১) দিয়ে রিকোয়েস্ট পাঠান।
২. চেক করুন স্ট্যাটাস কোড ২০০ কি না।
৩. চেক করুন ফেরত আসা ইমেইলটা আশা করা মানের সাথে মেলে কি না।

বস — এতটুকুই। এই একটা ছোট চেক আপনার অ্যাপের একটা দরকারি অংশ রক্ষা করে। পরে "পাওয়া যায়নি" আর "লগইন করা নেই" কেসগুলোও যোগ করতে পারবেন।

### কোন টুল?

প্রথমে **Postman** বা **Insomnia** দিয়ে হাতে খুঁজুন। পরে স্থিতিশীল হলে একই চেক কোডে লিখুন — Jest, Playwright বা আপনার পছন্দের টেস্ট রানার দিয়ে।

**মনে রাখুন:** API টেস্ট দ্রুত, বাটন বা ডিজাইনের ওপর নির্ভর করে না, আর সমস্যা তাড়াতাড়ি ধরে দেয়।`,
    },
  },
  {
    id: "testing-pyramid",
    title: {
      en: "The testing pyramid",
      bn: "টেস্টিং পিরামিড",
    },
    content: {
      en: `Think of a **pyramid**: a wide, strong base and a small tip. Tests work the same way — many small checks at the bottom, only a few big ones at the top.

~~~text
               /\\
              /E2E\\          few, slow, expensive
             /------\\
            /Integration\\    some, medium speed
           /------------\\
          /  Unit tests   \\  many, fast, cheap
         /----------------\\
~~~

### Read it from the bottom up

**1. Unit tests — the foundation**
Test one tiny piece of code on its own, like checking a spark plug before fitting it into the car. Very fast (milliseconds), cheap, and when one fails you know exactly where to look. Write **a lot** of these.

**2. Integration tests — the middle**
Now join two pieces: does the engine talk to the gearbox? Can the app talk to the database? A little slower, but they catch problems that only appear when parts meet. Write **some**.

**3. E2E tests — the tip**
Drive the whole car on the road: open a browser, log in, add to cart, pay. Realistic, but slow and fragile. Keep **only a few**, for the journeys that truly matter.

### Why not the other way around?

If most of your tests are E2E, every run takes ages, fails for silly reasons, and soon nobody trusts them. A strong base of unit tests gives instant feedback; E2E only confirms the whole journey still works.

**Rule of thumb:** many unit → some integration → a few E2E (login, checkout).

### What is a flaky test?

A test that passes sometimes and fails other times **without any code change**. It is like a fire alarm that rings for no reason — soon nobody believes it. Fix it or delete it. A test you cannot trust is worse than no test at all.

**Remember:** the pyramid is not about counting tests. It is about building confidence on the fastest, most precise level first.`,
      bn: `একটা **পিরামিড**ের কথা ভাবুন — নিচে চওড়া, মজবুত ভিত্তি আর ওপরে ছোট্ট ডগা। টেস্টও ঠিক তেমনি: নিচে অনেক ছোট চেক, ওপরে কয়েকটা বড় চেক।

~~~text
               /\\
              /E2E\\          কম, ধীর, খরচ বেশি
             /------\\
            /Integration\\    কিছু, মাঝারি গতি
           /------------\\
          /  Unit tests   \\  অনেক, দ্রুত, সস্তা
         /----------------\\
~~~

### নিচ থেকে ওপরে পড়ুন

**১. Unit tests — ভিত্তি**
কোডের একটা ছোট্ট অংশকে আলাদা করে পরীক্ষা করুন, যেমন গাড়িতে লাগানোর আগে স্পার্ক প্লাগটা দেখে নেওয়া। খুব দ্রুত (মিলিসেকেন্ডে), সস্তা, আর ফেল করলে বুঝতে পারবেন সমস্যা ঠিক কোথায়। এগুলো **অনেক** লিখুন।

**২. Integration tests — মাঝের স্তর**
এখন দুটো অংশ যুক্ত করুন: ইঞ্জিন আর গিয়ারবক্স একসাথে চলে কি না? অ্যাপ কি ডেটাবেসের সাথে কথা বলতে পারে? একটু ধীর, কিন্তু অংশগুলো মিললে যে সমস্যা তৈরি হয় সেটা ধরে। এগুলো **কিছু** লিখুন।

**৩. E2E tests — ডগা**
পুরো গাড়ি রাস্তায় চালান: ব্রাউজার খুলুন, লগইন করুন, কার্টে যোগ করুন, পেমেন্ট করুন। বাস্তব, কিন্তু ধীর ও ভঙ্গুর। **খুব কম** রাখুন — শুধু সবচেয়ে গুরুত্বপূর্ণ যাত্রার জন্য।

### উল্টো করলে কী হয়?

অধিকাংশ টেস্ট যদি E2E হয়, প্রতিবার চালাতে অনেক সময় লাগবে, ছোট কারণে ফেল করবে, আর কেউ আর বিশ্বাস করবে না। Unit টেস্টের মজবুত ভিত্তি দ্রুত ফল দেয়; E2E শুধু নিশ্চিত করে পুরো যাত্রা এখনো ঠিক আছে।

**নিয়ম:** অনেক unit → কিছু integration → কয়েকটা E2E (login, checkout)।

### Flaky test কী?

যে টেস্ট কোড না বদলালেও কখনো পাস, কখনো ফেল করে। এটা এমন ফায়ার অ্যালার্মের মতো যা বিনা কারণে বাজে — কিছুক্ষণ পর কেউ আর বিশ্বাস করে না। ঠিক করুন বা মুছে ফেলুন। যে টেস্টের ওপর ভরসা করা যায় না, সেটা না থাকার চেয়ে খারাপ।

**মনে রাখুন:** পিরামিড মানে টেস্ট গণনা নয় — আত্মবিশ্বাস আগে সবচেয়ে দ্রুত ও নিখুঁত স্তরে বানানো।`,
    },
  },
  {
    id: "tdd",
    title: {
      en: "TDD (Test-Driven Development)",
      bn: "TDD (Test-Driven Development)",
    },
    content: {
      en: `Usually we write code first and test it later. **TDD flips that order:** write the test first, then write only enough code to satisfy it.

Think of **target practice** — you draw the target before you shoot. The test is that target: it decides exactly what "correct" looks like.

### The 3-step loop

🔴 **Red — write a failing test**
Describe the behaviour you want, then run it. It **must** fail, because the code does not exist yet. If it passes, you probably tested the wrong thing.

🟢 **Green — make it pass, simply**
Write the smallest, most boring code that gets the test to pass. Don't over-engineer. Right now the only goal is "green".

🔵 **Refactor — clean up, stay green**
Improve names, remove duplication, restructure. Run the test again — if it stays green, you know you did not break anything.

~~~text
  🔴 Red  →  🟢 Green  →  🔵 Refactor
  (fail)     (pass)      (clean)
     ↑______________________|
    repeat for the next behaviour
~~~

### A tiny example

You want a function that adds two numbers:

~~~js
// 1. RED — test first
it('adds 2 + 3', () => {
  expect(sum(2, 3)).toBe(5);
}); // fails: sum is not defined

// 2. GREEN — the smallest possible code
function sum(a, b) { return a + b; } // passes

// 3. REFACTOR — nothing to clean yet, move on
~~~

### Why bother?

- You build only what is actually needed.
- Every piece of code gets a safety net from day one.
- When something breaks, the test says exactly which behaviour failed.
- Refactoring becomes safe instead of scary.

**Remember:** TDD is not "write more tests". It is **letting the test lead the code**, one tiny step at a time.`,
      bn: `সাধারণত আগে কোড লিখে পরে টেস্ট করি। **TDD সেই ক্রমটা উল্টে দেয়:** আগে টেস্ট লিখুন, তারপর ঠিক ততটুকু কোড লিখুন যতটুকু দরকার।

ভাবুন **টার্গেট প্র্যাকটিসের** কথা — তীর মারার আগে প্রথমে টার্গেট আঁকা হয়। টেস্ট হলো সেই টার্গেট: "ঠিক" মানে কী, সেটা আগেই ঠিক করে দেয়।

### ৩ ধাপের ছোট্ট চক্র

🔴 **Red — আগে ফেল করা টেস্ট লিখুন**
যে আচরণটা চান সেটা বর্ণনা করুন, তারপর চালান। ফেল করাই স্বাভাবিক — কোড এখনো নেই। যদি পাস করে, বুঝবেন সম্ভবত ভুল জিনিস যাচাই করেছেন।

🟢 **Green — সবচেয়ে সহজ কোডে পাস করান**
ঠিক ততটুকু কোড লিখুন যতটুকু টেস্ট চায়। বেশি জটিল কিছু করবেন না। এখন একটাই লক্ষ্য — সবুজ।

🔵 **Refactor — পরিষ্কার করুন, সবুজ রেখে**
নাম ভালো করুন, পুনরাবৃত্তি কমান, গঠন সুন্দর করুন। আবার টেস্ট চালান — সবুজ থাকলে বুঝবেন কিছু ভাঙেননি।

~~~text
  🔴 Red  →  🟢 Green  →  🔵 Refactor
  (ফেল)     (পাস)      (পরিষ্কার)
     ↑______________________|
    পরের ছোট্ট আচরণের জন্য আবার
~~~

### ছোট্ট একটা উদাহরণ

দুই সংখ্যা যোগ করে এমন একটা ফাংশন চাই?

~~~js
// 1. RED — আগে টেস্ট
it('adds 2 + 3', () => {
  expect(sum(2, 3)).toBe(5);
}); // ফেল করবে: sum নেই

// 2. GREEN — সবচেয়ে ছোট কোড
function sum(a, b) { return a + b; } // পাস করবে

// 3. REFACTOR — এখন পরিষ্কারের কিছু নেই, পরের ধাপে যান
~~~

### কেন করবেন?

- শুধু যতটুকু দরকার, ততটুকুই বানানো হয়।
- প্রতিটা কোড প্রথম দিন থেকেই একটা নিরাপত্তা জাল পায়।
- কিছু ভাঙলে টেস্ট ঠিক বলে দেয় কোন আচরণ ভেঙেছে।
- Refactor করা ভয়ের বদলে নিরাপদ হয়।

**মনে রাখুন:** TDD মানে বেশি টেস্ট লেখা নয় — **টেস্টকে আগে বসিয়ে কোডকে চালানো**, একটা করে ছোট্ট ধাপে।`,
    },
  },
  {
    id: "jest",
    title: {
      en: "What is Jest?",
      bn: "Jest কী?",
    },
    content: {
      en: `Jest is like a teacher checking an answer sheet. You ask a question (run a function) and tell it the correct answer; Jest compares them and marks pass or fail.

### Your first test

~~~js
// sum.js
function sum(a, b) { return a + b; }
module.exports = sum;

// sum.test.js
const sum = require('./sum');

describe('sum function', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });
});
~~~

### What the lines mean

- **describe** = a chapter, a group of related tests.
- **it** = one specific check.
- **expect(actual).toBe(expected)** = comparing the result; this is called an assertion.

### Useful matchers

| Matcher | Use it when |
| --- | --- |
| toBe(5) | A number or string must match exactly |
| toEqual({a:1}) | Objects or arrays must match |
| toContain('x') | An array or text contains something |
| toThrow() | The function throws an error |

### The AAA rule

Every good test has three parts:

- **Arrange:** prepare the data.
- **Act:** run the function.
- **Assert:** check the result.

Always think about edge cases: empty input, null, zero, negative numbers, and very large numbers.`,
      bn: `উদাহরণ: Jest হলো পরীক্ষার খাতা দেখা শিক্ষক। আপনি প্রশ্ন দেন (ফাংশন চালান) এবং সঠিক উত্তর বলে দেন, Jest মিলিয়ে দেখে পাস না ফেল।

### প্রথম টেস্ট

~~~js
// sum.js
function sum(a, b) { return a + b; }
module.exports = sum;

// sum.test.js
const sum = require('./sum');

describe('sum ফাংশন', () => {
  it('দুটি সংখ্যা যোগ করে', () => {
    expect(sum(2, 3)).toBe(5);
  });
});
~~~

### লাইনগুলোর মানে

- **describe** = একটা অধ্যায়, অর্থাৎ সম্পর্কিত টেস্টগুলোর গ্রুপ।
- **it** = একটা নির্দিষ্ট পরীক্ষা।
- **expect(আসল ফলাফল).toBe(প্রত্যাশিত ফলাফল)** = মিলিয়ে দেখা, একে বলে assertion।

### গুরুত্বপূর্ণ matcher

| Matcher | কখন ব্যবহার করবেন |
| --- | --- |
| toBe(5) | সংখ্যা বা স্ট্রিং হুবহু মেলাতে |
| toEqual({a:1}) | অবজেক্ট বা অ্যারে মেলাতে |
| toContain('x') | অ্যারে বা টেক্সটের ভেতরে কিছু আছে কি না |
| toThrow() | ফাংশন error ছোড়ে কি না |

### AAA নিয়ম

প্রতিটা ভালো টেস্টে তিনটা অংশ থাকে:

- **Arrange:** ডেটা সাজান।
- **Act:** ফাংশন চালান।
- **Assert:** ফলাফল যাচাই করুন।

সবসময় যে edge case ভাবতে হবে: ফাঁকা ইনপুট, null, শূন্য, মাইনাস সংখ্যা, অনেক বড় সংখ্যা।`,
    },
  },
  {
    id: "async-and-hooks",
    title: {
      en: "Async code and setup/teardown",
      bn: "Async কোড এবং Setup/Teardown",
    },
    content: {
      en: `Work like API calls takes time, so we use async/await:

~~~js
it('fetches a user', async () => {
  const user = await getUser(1);
  expect(user.name).toBe('Sabbir');
});
~~~

The biggest beginner mistake: forgetting **await**. Then the test finishes before the check happens, and broken code can still show as passed.

### Hooks

- **beforeEach** runs before every test.
- **afterEach** runs after every test.
- **beforeAll / afterAll** run once for the whole file.

Hooks set up and clean up the equipment, so every test starts with fresh data and no test depends on another one.`,
      bn: `API কল এর মতো কাজে সময় লাগে, তাই async/await ব্যবহার করতে হয়:

~~~js
it('ইউজার আনে', async () => {
  const user = await getUser(1);
  expect(user.name).toBe('Sabbir');
});
~~~

নতুনদের সবচেয়ে বড় ভুল: await ভুলে যাওয়া। তাহলে যাচাইয়ের আগেই টেস্ট শেষ হয়ে যায় এবং ভুল কোডেও টেস্ট পাস দেখায়।

### Hooks (প্রতিবার কাজের আগে যন্ত্রপাতি গুছিয়ে নেওয়া, কাজের পরে পরিষ্কার করা)

- **beforeEach** = প্রতিটা টেস্টের আগে চলে।
- **afterEach** = প্রতিটা টেস্টের পরে চলে।
- **beforeAll / afterAll** = পুরো ফাইলে একবার চলে।

এতে প্রতিটা টেস্ট নতুন ডেটা নিয়ে শুরু হয়, একটা আরেকটার ওপর নির্ভর করে না।`,
    },
  },
  {
    id: "mocking",
    title: {
      en: "Mocking (the most important part)",
      bn: "Mocking (সবচেয়ে গুরুত্বপূর্ণ অংশ)",
    },
    content: {
      en: `Imagine you are testing a **chess player**, but you don't want a real opponent. You place a training partner beside the board who always replies exactly how you tell them to: "move this piece", "resign now". That partner is a **mock**.

In code, many things are outside your control: APIs, databases, payment gateways, the clock, random numbers. A mock is a **fake version you control** that stands in for them during a test.

### Why is this so important?

- A real API can be down, slow, or return different data tomorrow — your test would become unreliable.
- You must not charge a real card or send a real email from a test.
- You want to test **your** logic, not the internet's behaviour.
- You need to force rare situations: "server returns 500", "payment declined". You cannot order those from real life.

### The key idea: you decide the answer

Normally: **your code → real API → real answer**

With a mock: **your code → fake API → the answer you wrote**

Now you can ask: "When the API says Sabbir, does my function return Sabbir?" and "When it fails, does my code show an error instead of crashing?"

### Three tools in Jest

**1. jest.fn() — a fake function with a memory**

It remembers how many times it was called and with what arguments.

~~~js
const greet = jest.fn();
greet('hello');

expect(greet).toHaveBeenCalledTimes(1);
expect(greet).toHaveBeenCalledWith('hello');
~~~

**2. jest.mock('module') — swap a whole module**

~~~js
jest.mock('axios');
axios.get.mockResolvedValue({ data: { name: 'Sabbir' } });
// Calling axios.get now returns OUR answer — no internet needed
~~~

- **mockResolvedValue(x)** — the fake answer for a successful async call.
- **mockRejectedValue(err)** — make it fail, so you can test error handling.
- **mockReturnValue(x)** — the same idea for a normal synchronous function.

**3. jest.spyOn(object, 'method') — a camera on the real function**

The real code still runs, but you can record calls or temporarily change the reply. Use it when you want to watch a real method rather than replace it completely.

### A complete example: success and failure

~~~js
// userService.js
const axios = require('axios');
async function getUserName(id) {
  const res = await axios.get('/users/' + id);
  return res.data.name;
}
module.exports = getUserName;

// userService.test.js
const axios = require('axios');
const getUserName = require('./userService');
jest.mock('axios'); // replace the whole axios module

beforeEach(() => jest.clearAllMocks()); // fresh memory for each test

it('returns the name when the API succeeds', async () => {
  axios.get.mockResolvedValue({ data: { name: 'Sabbir' } });
  expect(await getUserName(1)).toBe('Sabbir');
  expect(axios.get).toHaveBeenCalledWith('/users/1');
});

it('throws when the API fails', async () => {
  axios.get.mockRejectedValue(new Error('Network error'));
  await expect(getUserName(1)).rejects.toThrow('Network error');
});
~~~

Both paths — success and failure — are tested without touching the real internet.

### Common beginner mistakes

- **Mocking the very function you are testing** — then you are testing the mock, not your code.
- **Only testing the happy path** — error handling stays untested.
- **Forgetting to clear mocks** — calls from the previous test leak into the next one.
- **Mocking everything** — tests go green while the real app is broken.

### Rules to remember

1. Mock only what is **outside** your code: network, database, time, external services.
2. Keep the thing under test real.
3. Use beforeEach(() => jest.clearAllMocks()).
4. Test both success and failure.

**Remember:** a mock is a **controllable stunt double**. It puts your code in any situation — sunshine or storm — without leaving your laptop.`,
      bn: `ভাবুন, আপনি একজন দাবা খেলোয়াড়ের পরীক্ষা করছেন — কিন্তু আসল প্রতিপক্ষ চাই না। পাশে বসালেন এক **প্রশিক্ষণ সহকারী**কে, যে সবসময় ঠিক আপনার বলা মতোই চাল দেয়: "এই ঘুটি সরাও", "এখন হার মানো"। সেই সহকারীই হলো **mock**।

কোডে এমন অনেক জিনিস আছে যা আপনার নিয়ন্ত্রণে নেই — API, ডেটাবেস, পেমেন্ট, সময়, random নম্বর। Mock হলো ওগুলোর **নকল বদলি**, যেটা আপনি টেস্টের ভেতরে নিজে নিয়ন্ত্রণ করেন।

### কেন এটা এত গুরুত্বপূর্ণ?

- আসল API বন্ধ থাকতে পারে, ধীর হতে পারে, কিংবা কালকে অন্য ডেটা দিতে পারে — তাহলে টেস্ট অবিশ্বাস্য হয়ে যায়।
- টেস্টে আসল কার্ড থেকে টাকা কাটা বা আসল ইমেইল পাঠানো যায় না।
- আপনি **নিজের লজিক** পরীক্ষা করতে চান, ইন্টারনেটের আচরণ নয়।
- বিরল পরিস্থিতি তৈরি করতে হয় — "সার্ভার ৫০০ দিল", "পেমেন্ট বাতিল হলো"। আসল জীবনে এগুলো অর্ডার করা যায় না।

### মূল কথা: উত্তরটা আপনি ঠিক করেন

সাধারণত: **আপনার কোড → আসল API → আসল উত্তর**

Mock দিয়ে: **আপনার কোড → নকল API → আপনি যে উত্তর লিখেছেন**

এখন জিজ্ঞেস করতে পারেন: "API যদি Sabbir বলে, আমার ফাংশন কি Sabbir ফেরত দেয়?" আর "API ব্যর্থ হলে কোড কি ক্র্যাশ না করে এরর দেখায়?"

### Jest-এর তিনটা টুল

**ক) jest.fn() — মেমোরিওয়ালা নকল ফাংশন**

কতবার ডাকা হয়েছে আর কী আর্গুমেন্ট দিয়ে ডাকা হয়েছে, সব মনে রাখে।

~~~js
const greet = jest.fn();
greet('hello');

expect(greet).toHaveBeenCalledTimes(1);
expect(greet).toHaveBeenCalledWith('hello');
~~~

**খ) jest.mock('module') — পুরো মডিউল বদলে দেওয়া**

~~~js
jest.mock('axios');
axios.get.mockResolvedValue({ data: { name: 'Sabbir' } });
// এখন axios.get ডাকলেই আমাদের দেওয়া উত্তর পাবেন — ইন্টারনেট লাগবে না
~~~

- **mockResolvedValue(x)** — async কল সফল হলে যে নকল উত্তর আসবে।
- **mockRejectedValue(err)** — ইচ্ছে করে ব্যর্থ করানো, যাতে error handling পরীক্ষা করা যায়।
- **mockReturnValue(x)** — সাধারণ (sync) ফাংশনের জন্য একই কাজ।

**গ) jest.spyOn(object, 'method') — আসল ফাংশনের ওপর ক্যামেরা**

আসল কোড চলতে থাকে, কিন্তু কলগুলো রেকর্ড হয়। প্রয়োজনে উত্তরটাও কিছুক্ষণের জন্য বদলানো যায়। পুরোটা না বদলে শুধু দেখতে চাইলে এটা ব্যবহার করুন।

### সম্পূর্ণ উদাহরণ — সফল ও ব্যর্থ দুটোই

~~~js
// userService.js
const axios = require('axios');
async function getUserName(id) {
  const res = await axios.get('/users/' + id);
  return res.data.name;
}
module.exports = getUserName;

// userService.test.js
const axios = require('axios');
const getUserName = require('./userService');
jest.mock('axios'); // পুরো axios মডিউলটাই বদলালাম

beforeEach(() => jest.clearAllMocks()); // প্রতিটা টেস্টে নতুন মেমোরি

it('API সফল হলে নাম ফেরত দেয়', async () => {
  axios.get.mockResolvedValue({ data: { name: 'Sabbir' } });
  expect(await getUserName(1)).toBe('Sabbir');
  expect(axios.get).toHaveBeenCalledWith('/users/1');
});

it('API ব্যর্থ হলে error ছোড়ে', async () => {
  axios.get.mockRejectedValue(new Error('Network error'));
  await expect(getUserName(1)).rejects.toThrow('Network error');
});
~~~

আসল ইন্টারনেট না ছুঁয়েই দুটো পথ — সফল ও ব্যর্থ — পরীক্ষা হয়ে গেল।

### নতুনদের সাধারণ ভুল

- **যে ফাংশনটি পরীক্ষা করছেন, সেটাকেই mock করে ফেলা** — তখন আপনি নিজের কোড নয়, mock-কেই পরীক্ষা করছেন।
- **শুধু সফল পথ চেক করা** — এরর হ্যান্ডলিং অপরীক্ষিত থেকে যায়।
- **mock পরিষ্কার না করা** — আগের টেস্টের কল পরের টেস্টে ঢুকে যায়।
- **সবকিছু mock করা** — টেস্ট সবুজ দেখাবে, কিন্তু আসল অ্যাপ ভাঙা থাকবে।

### মনে রাখার নিয়ম

১. শুধু **বাইরের** জিনিস mock করুন — নেটওয়ার্ক, ডেটাবেস, সময়, বাহ্যিক সার্ভিস।
২. যেটা পরীক্ষা করছেন, সেটা আসল রাখুন।
৩. beforeEach(() => jest.clearAllMocks()) ব্যবহার করুন।
৪. সফল ও ব্যর্থ — দুটো পথই চেক করুন।

**মনে রাখুন:** mock হলো **নিয়ন্ত্রণযোগ্য ডামি**। এটা আপনার কোডকে যেকোনো পরিস্থিতিতে — রোদ হোক বা ঝড় — ফেলে দেয়, সেটাও ল্যাপটপের ভেতরেই।`,
    },
  },
  {
    id: "day1-setup",
    title: {
      en: "Day 1 lab · Step 0: Setup",
      bn: "প্রথম দিনের ল্যাব · ধাপ ০: সেটআপ",
    },
    content: {
      en: `### Goal

Today you will do two things:

1. Build a shopping-cart calculation function using the TDD approach.
2. Test an API-dependent function with mocks — no real internet needed.

It should take about 1.5 to 2 hours.

### Step 0: setup checklist (10 minutes)

Check your Node.js version. It must be 18 or higher:

~~~bash
node -v
~~~

Create the project folder:

~~~bash
mkdir qa-automation-portfolio
cd qa-automation-portfolio
mkdir day1-jest-lab
cd day1-jest-lab
npm init -y
npm install --save-dev jest
mkdir src tests
~~~

Change the scripts section of package.json to this:

~~~json
"scripts": {
  "test": "jest"
}
~~~

Verify the setup — this command should print a version number:

~~~bash
npx jest --version
~~~

Run git init and create a GitHub repo named qa-automation-portfolio (you can push later).

Playwright setup is for day 2.

### Folder structure

~~~text
qa-automation-portfolio/
└── day1-jest-lab/
    ├── package.json
    ├── src/
    │   ├── cart.js
    │   ├── httpClient.js
    │   └── userService.js
    └── tests/
        ├── cart.test.js
        └── userService.test.js
~~~`,
      bn: `### লক্ষ্য

আজ আপনি দুটো কাজ করবেন:

1. TDD পদ্ধতিতে একটা শপিং কার্টের হিসাব-ফাংশন বানাবেন।
2. আসল ইন্টারনেট ছাড়া mock দিয়ে API-নির্ভর ফাংশন টেস্ট করবেন।

সময় লাগবে প্রায় ১.৫ থেকে ২ ঘণ্টা।

### ধাপ ০: সেটআপ চেকলিস্ট (১০ মিনিট)

Node.js ভার্সন দেখুন — ১৮ বা তার বেশি হতে হবে:

~~~bash
node -v
~~~

প্রজেক্ট ফোল্ডার বানান:

~~~bash
mkdir qa-automation-portfolio
cd qa-automation-portfolio
mkdir day1-jest-lab
cd day1-jest-lab
npm init -y
npm install --save-dev jest
mkdir src tests
~~~

package.json ফাইলে scripts অংশটা এভাবে বদলান:

~~~json
"scripts": {
  "test": "jest"
}
~~~

যাচাই করুন — এই কমান্ডে একটা ভার্সন নম্বর আসবে:

~~~bash
npx jest --version
~~~

git init করে GitHub-এ qa-automation-portfolio নামে একটা repo বানান (পরে push করবেন)।

Playwright সেটআপ কাল, দ্বিতীয় দিনে করবেন।

### ফোল্ডার স্ট্রাকচার

~~~text
qa-automation-portfolio/
└── day1-jest-lab/
    ├── package.json
    ├── src/
    │   ├── cart.js
    │   ├── httpClient.js
    │   └── userService.js
    └── tests/
        ├── cart.test.js
        └── userService.test.js
~~~`,
    },
  },
  {
    id: "day1-tdd",
    title: {
      en: "Day 1 lab · Part 1: TDD",
      bn: "প্রথম দিনের ল্যাব · পার্ট ১: TDD",
    },
    content: {
      en: `### 🔴 Step 1: write the test first (no code yet)

Create tests/cart.test.js:

~~~js
const { calculateTotal, applyDiscount } = require('../src/cart');

describe('calculateTotal', () => {
  it('returns 0 for an empty cart', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('adds up price × quantity', () => {
    const items = [
      { price: 100, qty: 2 },
      { price: 50, qty: 1 },
    ];
    expect(calculateTotal(items)).toBe(250);
  });

  it('throws when the price is negative', () => {
    expect(() => calculateTotal([{ price: -10, qty: 1 }])).toThrow('Invalid price');
  });
});

describe('applyDiscount', () => {
  it('applies a 10% discount correctly', () => {
    expect(applyDiscount(200, 10)).toBe(180);
  });

  it('throws when the discount is above 100%', () => {
    expect(() => applyDiscount(200, 150)).toThrow('Invalid discount');
  });
});
~~~

Now run:

~~~bash
npm test
~~~

Expected output (red, it fails):

~~~text
FAIL tests/cart.test.js
  ● Test suite failed to run

    Cannot find module '../src/cart' from 'tests/cart.test.js'

Test Suites: 1 failed, 1 total
Tests:       0 total
~~~

This is the Red step. The feature does not exist yet, so failing is correct.

### 🟢 Step 2: write the simplest code

Create src/cart.js:

~~~js
function calculateTotal(items) {
  return items.reduce((sum, item) => {
    if (item.price < 0) throw new Error('Invalid price');
    return sum + item.price * item.qty;
  }, 0);
}

function applyDiscount(total, percent) {
  if (percent < 0 || percent > 100) throw new Error('Invalid discount');
  return total - (total * percent) / 100;
}

module.exports = { calculateTotal, applyDiscount };
~~~

Run npm test again. All 5 tests should pass now.

### 🔵 Step 3: refactor

Make the code nicer — for example, move the item.price < 0 check into its own function. Then run npm test again. If the tests stay green, you know you did not break anything. That is the real power of tests.`,
      bn: `### 🔴 ধাপ ১: আগে টেস্ট লিখুন (কোড এখনো নেই)

tests/cart.test.js ফাইল বানান:

~~~js
const { calculateTotal, applyDiscount } = require('../src/cart');

describe('calculateTotal', () => {
  it('ফাঁকা কার্টে ০ ফেরত দেয়', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('দাম × পরিমাণ যোগ করে মোট হিসাব করে', () => {
    const items = [
      { price: 100, qty: 2 },
      { price: 50, qty: 1 },
    ];
    expect(calculateTotal(items)).toBe(250);
  });

  it('দাম মাইনাস হলে error ছোড়ে', () => {
    expect(() => calculateTotal([{ price: -10, qty: 1 }])).toThrow('Invalid price');
  });
});

describe('applyDiscount', () => {
  it('১০% ডিসকাউন্ট ঠিকমতো প্রয়োগ করে', () => {
    expect(applyDiscount(200, 10)).toBe(180);
  });

  it('ডিসকাউন্ট ১০০% এর বেশি হলে error ছোড়ে', () => {
    expect(() => applyDiscount(200, 150)).toThrow('Invalid discount');
  });
});
~~~

এখন চালান:

~~~bash
npm test
~~~

প্রত্যাশিত আউটপুট (লাল, ফেল করবে):

~~~text
FAIL tests/cart.test.js
  ● Test suite failed to run

    Cannot find module '../src/cart' from 'tests/cart.test.js'

Test Suites: 1 failed, 1 total
Tests:       0 total
~~~

এটাই Red ধাপ। ফিচার নেই, তাই ফেল করা ঠিক আছে।

### 🟢 ধাপ ২: সবচেয়ে সহজ কোড লিখুন

src/cart.js ফাইল বানান:

~~~js
function calculateTotal(items) {
  return items.reduce((sum, item) => {
    if (item.price < 0) throw new Error('Invalid price');
    return sum + item.price * item.qty;
  }, 0);
}

function applyDiscount(total, percent) {
  if (percent < 0 || percent > 100) throw new Error('Invalid discount');
  return total - (total * percent) / 100;
}

module.exports = { calculateTotal, applyDiscount };
~~~

আবার npm test চালান। এবার ৫টা টেস্ট পাস করবে।

### 🔵 ধাপ ৩: Refactor

কোড সুন্দর করার চেষ্টা করুন। যেমন item.price < 0 চেকটা আলাদা ফাংশনে নিন। তারপর npm test চালান। টেস্ট এখনো সবুজ থাকলে বুঝবেন আপনি কিছু ভাঙেননি। এটাই টেস্টের আসল শক্তি।`,
    },
  },
  {
    id: "day1-mocking",
    title: {
      en: "Day 1 lab · Part 2: Mocking",
      bn: "প্রথম দিনের ল্যাব · পার্ট ২: Mocking",
    },
    content: {
      en: `We will build a small httpClient and then mock it, so no real internet is needed.

### src/httpClient.js

~~~js
async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

module.exports = { getJson };
~~~

### src/userService.js

~~~js
const { getJson } = require('./httpClient');

async function getUserName(id) {
  const user = await getJson('https://jsonplaceholder.typicode.com/users/' + id);
  return user.name;
}

module.exports = { getUserName };
~~~

### tests/userService.test.js

~~~js
jest.mock('../src/httpClient');

const { getJson } = require('../src/httpClient');
const { getUserName } = require('../src/userService');

beforeEach(() => {
  jest.clearAllMocks();
});

describe('getUserName', () => {
  it('returns the user name when the API succeeds', async () => {
    getJson.mockResolvedValue({ name: 'Sabbir' });

    const name = await getUserName(1);

    expect(name).toBe('Sabbir');
    expect(getJson).toHaveBeenCalledTimes(1);
    expect(getJson).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
  });

  it('throws when the API fails', async () => {
    getJson.mockRejectedValue(new Error('HTTP 500'));

    await expect(getUserName(1)).rejects.toThrow('HTTP 500');
  });
});
~~~

### A note about axios

Earlier we used jest.mock('axios') as an example. With newer axios (1.x), Jest can sometimes throw "Cannot use import statement outside a module". That is why this lab mocks our own module — it always works. The rule for mocking external packages is the same; you may just need extra setup for them. We will look at that later.

### Final run

~~~bash
npm test
~~~

Expected output (all green):

~~~text
PASS tests/userService.test.js
  getUserName
    ✓ returns the user name when the API succeeds (3 ms)
    ✓ throws when the API fails (1 ms)

PASS tests/cart.test.js
  calculateTotal
    ✓ returns 0 for an empty cart (2 ms)
    ✓ adds up price × quantity
    ✓ throws when the price is negative (6 ms)
  applyDiscount
    ✓ applies a 10% discount correctly
    ✓ throws when the discount is above 100%

Test Suites: 2 passed, 2 total
Tests:       7 passed, 7 total
Snapshots:   0 total
Time:        0.6 s
~~~

Your timings may differ a little. What matters is: 7 passed.`,
      bn: `আমরা একটা ছোট httpClient বানাব, তারপর সেটাকে mock করব। এভাবে আসল ইন্টারনেট লাগবে না।

### src/httpClient.js

~~~js
async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

module.exports = { getJson };
~~~

### src/userService.js

~~~js
const { getJson } = require('./httpClient');

async function getUserName(id) {
  const user = await getJson('https://jsonplaceholder.typicode.com/users/' + id);
  return user.name;
}

module.exports = { getUserName };
~~~

### tests/userService.test.js

~~~js
jest.mock('../src/httpClient');

const { getJson } = require('../src/httpClient');
const { getUserName } = require('../src/userService');

beforeEach(() => {
  jest.clearAllMocks();
});

describe('getUserName', () => {
  it('API সফল হলে ইউজারের নাম ফেরত দেয়', async () => {
    getJson.mockResolvedValue({ name: 'Sabbir' });

    const name = await getUserName(1);

    expect(name).toBe('Sabbir');
    expect(getJson).toHaveBeenCalledTimes(1);
    expect(getJson).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
  });

  it('API ব্যর্থ হলে error ছোড়ে', async () => {
    getJson.mockRejectedValue(new Error('HTTP 500'));

    await expect(getUserName(1)).rejects.toThrow('HTTP 500');
  });
});
~~~

### একটা নোট

আগের ব্যাখ্যায় আমি jest.mock('axios') দেখিয়েছিলাম। নতুন axios (১.x) ভার্সন Jest-এর সাথে কখনো কখনো "Cannot use import statement outside a module" error দেয়। তাই ল্যাবে নিজেদের মডিউল mock করছি, যেটা সবসময় কাজ করে। বাইরের package mock করার একই নিয়ম, শুধু সেটআপে অতিরিক্ত কনফিগ লাগতে পারে। সেটা পরে দেখব।

### শেষ রান

~~~bash
npm test
~~~

প্রত্যাশিত আউটপুট (সব সবুজ):

~~~text
PASS tests/userService.test.js
  getUserName
    ✓ API সফল হলে ইউজারের নাম ফেরত দেয় (3 ms)
    ✓ API ব্যর্থ হলে error ছোড়ে (1 ms)

PASS tests/cart.test.js
  calculateTotal
    ✓ ফাঁকা কার্টে ০ ফেরত দেয় (2 ms)
    ✓ দাম × পরিমাণ যোগ করে মোট হিসাব করে
    ✓ দাম মাইনাস হলে error ছোড়ে (6 ms)
  applyDiscount
    ✓ ১০% ডিসকাউন্ট ঠিকমতো প্রয়োগ করে
    ✓ ডিসকাউন্ট ১০০% এর বেশি হলে error ছোড়ে

Test Suites: 2 passed, 2 total
Tests:       7 passed, 7 total
Snapshots:   0 total
Time:        0.6 s
~~~

সময় বা ক্রম আপনার পিসিতে একটু আলাদা হতে পারে, সমস্যা নেই। আসল জিনিস হলো 7 passed।`,
    },
  },
  {
    id: "day1-challenge-quiz",
    title: {
      en: "Day 1 lab · Challenges & quiz",
      bn: "প্রথম দিনের ল্যাব · চ্যালেঞ্জ ও কুইজ",
    },
    content: {
      en: `### Try it yourself (challenges)

1. **Break a test:** remove / 100 from applyDiscount and run npm test. See which test fails, then fix it.
2. **A new edge case:** throw an error when qty is negative. Write the test first (Red), then the code (Green).
3. **See coverage:** run npx jest --coverage and check which lines were never touched.
4. **Use beforeEach:** move the items array in cart.test.js into a beforeEach block.
5. **Push to GitHub:** push all your code. That is the first proof in your portfolio.

### Quiz (5 questions)

Write your answers first, then check below.

**Q1.** In the testing pyramid, which kind of test should you write the most?
(a) E2E (b) Integration (c) Unit (d) All equal

**Q2.** What are the three steps of TDD, and in what order?

**Q3.** What can go wrong if you forget await in an async test?

**Q4.** When do you use mockRejectedValue and why?

**Q5.** For comparing two objects, do you use toBe or toEqual, and why?

⬇️ ⬇️ ⬇️ Answers below. Try yourself first. ⬇️ ⬇️ ⬇️

.

.

.

.

.

### Answers

1. **(c) Unit.** They are fast, cheap, and show you exactly where a problem is.
2. **Red** (write a failing test) → **Green** (write the simplest code that passes) → **Refactor** (clean the code while keeping tests green).
3. The test finishes before the check runs, so broken code can still pass (a false pass). This is dangerous because it gives you false confidence.
4. To test what your code does when an API or outside system fails — a server error or a network outage. Testing the failure path is as important as the happy path.
5. **toEqual.** toBe only compares references (memory addresses), so two different objects with the same content fail with toBe. toEqual compares values deeply.`,
      bn: `### নিজে করুন (চ্যালেঞ্জ)

1. **ভাঙার পরীক্ষা:** applyDiscount-এর / 100 মুছে npm test চালান। কোন টেস্ট ফেল করে দেখুন, তারপর ঠিক করুন।
2. **নতুন edge case:** qty মাইনাস হলে error ছুড়ুন। আগে টেস্ট লিখুন (Red), তারপর কোড (Green)।
3. **Coverage দেখুন:** npx jest --coverage চালান। কোন লাইন টেস্টে ছোঁয়া হয়নি দেখুন।
4. **beforeEach ব্যবহার করুন:** cart.test.js-এ items অ্যারেটা beforeEach-এ বানান।
5. **GitHub-এ push করুন:** সব কোড push করুন। এটাই আপনার পোর্টফোলিওর প্রথম প্রমাণ।

### কুইজ (৫টি প্রশ্ন)

নিজে উত্তর লিখে তারপর নিচে মিলিয়ে দেখুন।

**প্রশ্ন ১:** Testing Pyramid-এ কোন ধরনের টেস্ট সবচেয়ে বেশি সংখ্যায় লেখা উচিত?

(ক) E2E (খ) Integration (গ) Unit (ঘ) সব সমান

**প্রশ্ন ২:** TDD-এর তিন ধাপ কী কী এবং কোন ক্রমে?

**প্রশ্ন ৩:** async টেস্টে await ভুলে গেলে কী সমস্যা হতে পারে?

**প্রশ্ন ৪:** mockRejectedValue কখন ব্যবহার করবেন এবং কেন?

**প্রশ্ন ৫:** দুটো অবজেক্ট মেলাতে toBe নাকি toEqual ব্যবহার করবেন, এবং কেন?

⬇️ ⬇️ ⬇️ উত্তর নিচে। আগে নিজে চেষ্টা করুন। ⬇️ ⬇️ ⬇️

.

.

.

.

.

### উত্তর

১. **(গ) Unit।** এগুলো দ্রুত, সস্তা এবং সমস্যা ঠিক কোথায় তা সহজে ধরিয়ে দেয়।

২. **Red** (ফেল করা টেস্ট লিখুন) → **Green** (পাস করানোর মতো সহজ কোড লিখুন) → **Refactor** (কোড পরিষ্কার করুন, টেস্ট সবুজ রেখে)।

৩. যাচাইয়ের আগেই টেস্ট শেষ হয়ে যায়, ফলে কোড ভুল থাকলেও টেস্ট পাস দেখাতে পারে (false pass)। এটা বিপজ্জনক কারণ আপনি ভুল নিরাপত্তাবোধ পান।

৪. API বা বাইরের সিস্টেম ব্যর্থ হলে আপনার কোড কী করে সেটা পরীক্ষা করতে, যেমন সার্ভার error বা নেটওয়ার্ক বন্ধ। সফল পথের পাশাপাশি ব্যর্থ পথও টেস্ট করা জরুরি।

৫. **toEqual।** toBe শুধু reference (মেমরির ঠিকানা) মেলায়, তাই দুটো একই কনটেন্টের আলাদা অবজেক্টে toBe ফেল করে। toEqual ভেতরের মান গভীরভাবে মেলায়।`,
    },
  },
  {
    id: "day2-integration",
    title: {
      en: "Day 2 · Integration testing",
      bn: "দ্বিতীয় দিন · Integration Testing",
    },
    content: {
      en: `### What is integration testing?

An engine is fine on its own, and the gearbox is fine on its own. But when you join them, the car jerks every time the gear changes — the problem is at the joint. An integration test checks that joint.

**Why is it needed?** In unit tests we mock everything else. So if each part is correct but they misunderstand each other, no unit test catches it. For example, one function sends "price" and another expects "cost". Remember the Mars Climate Orbiter story — exactly this kind of mismatch.

### Unit vs integration

| | Unit test | Integration test |
| --- | --- | --- |
| What it checks | One function on its own | Several parts working together |
| Mocks | Many | Few — only truly outside things |
| Speed | Very fast | Medium |
| Catches | Logic mistakes inside a function | Mismatched data, wrong formats, broken connections |

### A real example from Day 1

You tested cart.js and userService.js separately. An integration test runs the whole path at once: fetch a user, calculate the cart total, apply the discount. Your own modules stay real; only the internet is faked.

**Rule:** keep your code real, fake only the boundary — the network, payments, or the clock.`,
      bn: `### Integration Testing কী?

উদাহরণ: একটা ইঞ্জিন আলাদাভাবে ঠিক আছে, গিয়ারবক্সও আলাদাভাবে ঠিক আছে। কিন্তু দুটো জুড়লে যদি গিয়ার বদলাতেই গাড়ি ঝাঁকুনি দেয়, তাহলে সমস্যা জোড়ার জায়গায়। Integration test সেই জোড়া পরীক্ষা করে।

**কেন দরকার?** Unit test-এ আমরা বাকি সব mock করি। তাই প্রতিটা অংশ ঠিক থাকলেও অংশগুলোর মধ্যে ভুল বোঝাবুঝি ধরা পড়ে না। যেমন একটা ফাংশন price পাঠায়, অন্যটা cost আশা করে। Mars Climate Orbiter-এর ঘটনা মনে করুন, ঠিক এই ধরনের সমস্যা।

| | Unit test | Integration test |
| --- | --- | --- |
| কী পরীক্ষা করে | আলাদা করে একটা ফাংশন | কয়েকটা অংশ একসাথে |
| Mock | বেশি | কম, শুধু একেবারে বাইরের জিনিস |
| গতি | খুব দ্রুত | মাঝারি |
| ধরে | ফাংশনের ভেতরের লজিকের ভুল | ডেটার অমিল, ভুল ফরম্যাট, ভাঙা সংযোগ |

প্রথম দিনের উদাহরণে: cart.js আর userService.js আলাদা করে পরীক্ষা করেছিলেন। Integration test একসাথে চালায় — ইউজারের তথ্য আনা, কার্টের মোট হিসাব, ডিসকাউন্ট প্রয়োগ। নিজের মডিউল থাকবে আসল, শুধু ইন্টারনেটটা নকল।

**নিয়ম:** নিজের কোড আসল রাখুন, শুধু সীমানার জিনিস — নেটওয়ার্ক, পেমেন্ট বা সময় — mock করুন।`,
    },
  },
  {
    id: "day2-api-basics",
    title: {
      en: "Day 2 · API basics",
      bn: "দ্বিতীয় দিন · API-এর মূল ধারণা",
    },
    content: {
      en: `Think of an API as a **restaurant waiter**. You (the client) place an order, the waiter carries it to the kitchen (the server), and comes back with the food plus a short status note.

Three words you will see every day:

- **Endpoint** — the exact address you call, like /users/1. Think of it as the table number.
- **Method** — what you want to do: read, create, change, or delete.
- **Headers** — the label on the envelope: who you are (token) and what format you send (usually JSON).

### HTTP methods (what you want to do)

| Method | Job | Example |
| --- | --- | --- |
| GET | Read data | Get the list of users |
| POST | Create something new | Create a new user |
| PUT / PATCH | Change something | Change a user's name |
| DELETE | Delete something | Delete a user |

### Status codes (what the server replied)

| Code | Meaning |
| --- | --- |
| 200 | Success |
| 201 | Created something new |
| 400 | The data you sent is wrong |
| 401 | Not logged in, or token is missing / wrong |
| 403 | Logged in, but no permission |
| 404 | Not found |
| 500 | The server has its own problem |

Easy way to remember: **2xx = success, 4xx = your mistake, 5xx = server's mistake.**

### Payload

The data travelling with a request or response, usually JSON:

~~~json
{ "name": "Sabbir", "job": "Tech Lead" }
~~~

### One request in one line

**GET /users/1** with an **Authorization: Bearer ...** header → expect **200** and a JSON body with name and email.

### What a good tester checks

- **Happy path:** correct data gives 200 or 201.
- **Negative test:** wrong data gives 400, wrong ID gives 404, no token gives 401.
- **Payload shape:** the response has the required fields with the right types (string, number).
- **Headers and access:** no token → 401; wrong role → 403.`,
      bn: `ভাবুন API হলো রেস্তোরাঁর **ওয়েটার**। আপনি (client) অর্ডার দেন, ওয়েটার সেটা রান্নাঘরে (server) নিয়ে যান, তারপর খাবার আর একটা ছোট্ট অবস্থা বার্তা নিয়ে ফেরত আসেন।

প্রতিদিন যে তিনটা শব্দ দেখবেন:

- **Endpoint** — আপনি যে নির্দিষ্ট ঠিকানায় কল করেন, যেমন /users/1। এক কথায় টেবিল নম্বর।
- **Method** — আপনি কী করতে চান: পড়া, নতুন বানানো, বদলানো বা মুছে ফেলা।
- **Headers** — খামের ওপরের লেবেল: আপনি কে (টোকেন) আর কী ফরম্যাটে ডেটা পাঠাচ্ছেন (সাধারণত JSON)।

### HTTP মেথড (আপনি কী করতে চান)

| মেথড | কাজ | উদাহরণ |
| --- | --- | --- |
| GET | তথ্য পড়া | ইউজারের তালিকা আনা |
| POST | নতুন কিছু বানানো | নতুন ইউজার তৈরি |
| PUT / PATCH | বদলানো | ইউজারের নাম পরিবর্তন |
| DELETE | মুছে ফেলা | ইউজার ডিলিট |

### Status code (সার্ভার কী উত্তর দিল)

| কোড | মানে |
| --- | --- |
| 200 | সফল |
| 201 | নতুন কিছু তৈরি হয়েছে |
| 400 | আপনার পাঠানো ডেটায় ভুল |
| 401 | লগইন করা নেই বা টোকেন নেই / ভুল |
| 403 | লগইন আছে কিন্তু অনুমতি নেই |
| 404 | খুঁজে পাওয়া যায়নি |
| 500 | সার্ভারের নিজের সমস্যা |

মনে রাখার সহজ উপায়: **২xx = সফল, ৪xx = আপনার ভুল, ৫xx = সার্ভারের ভুল।**

### Payload

অনুরোধ বা উত্তরের সাথে যে ডেটা যায়, সাধারণত JSON:

~~~json
{ "name": "Sabbir", "job": "Tech Lead" }
~~~

### এক লাইনে একটা রিকোয়েস্ট

**GET /users/1**, সাথে **Authorization: Bearer ...** হেডার → আশা করি **200** আর JSON-এ name ও email থাকবে।

### একজন ভালো টেস্টার কী কী পরীক্ষা করে

- **Happy path:** ঠিক ডেটা দিলে 200 বা 201 আসে।
- **Negative test:** ভুল ডেটা দিলে 400, ভুল ID দিলে 404, টোকেন ছাড়া 401 আসে।
- **Payload-এর গঠন:** উত্তরে দরকারি ফিল্ডগুলো আছে এবং ধরন ঠিক (string, number)।
- **Header ও অ্যাকসেস:** টোকেন না দিলে 401, ভুল রোলে 403 আসে।`,
    },
  },
  {
    id: "day2-playwright-api",
    title: {
      en: "Day 2 · API testing with Playwright",
      bn: "দ্বিতীয় দিন · Playwright দিয়ে API Testing",
    },
    content: {
      en: `Playwright is a Microsoft tool for driving browsers. It also ships with a ready-made **API client** called **request**, so you can test APIs without opening a browser at all.

Jest was the teacher checking your answer sheet. Playwright is the robot that drives a website like a real user — and when needed, talks straight to the waiter (the API).

### Which one to use?

| You want to... | Use |
| --- | --- |
| Only call an API, no page needed | **request** |
| Click buttons and check what is on screen | **page** |

API-only tests are faster because no browser has to start.

### Your first API tests

~~~ts
import { test, expect } from '@playwright/test';

test('GET: fetches user info', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.name).toBe('Leanne Graham');
  expect(body).toHaveProperty('email');
});

test('POST: creates a new post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'Hello', body: 'Test post', userId: 1 },
  });

  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body.title).toBe('Hello');
});

test('GET: wrong ID returns 404', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/99999');
  expect(response.status()).toBe(404);
});
~~~

### What the lines mean

- **{ request }** = the API client Playwright hands you automatically.
- **request.get(url)** / **request.post(url, { data })** = send a GET or POST call.
- **response.status()** = the status code, e.g. 200 or 404.
- **await response.json()** = turns the reply into a JavaScript object so you can read fields.
- **response.ok()** = true when the status is 2xx.
- **toHaveProperty('email')** = checks that the field exists, whatever its value.

**Note:** jsonplaceholder is a free fake API. POST returns 201 and a fake ID but does not really save anything — perfect for practice. Always test both a good response and a bad one (200/201 and 400/404).

### Sending an auth token

~~~ts
const response = await request.get('/profile', {
  headers: { Authorization: 'Bearer ' + token },
});
~~~

### Write the base URL once

In playwright.config.ts, set the base URL:

~~~ts
use: { baseURL: 'https://jsonplaceholder.typicode.com' }
~~~

After that, every call is short: **request.get('/users/1')**.`,
      bn: `Playwright হলো Microsoft-এর বানানো টুল, যা দিয়ে ব্রাউজার চালানো যায়। সাথে এর ভেতরে আছে একটা তৈরি **API ক্লায়েন্ট** — নাম **request**। ব্রাউজার না খুলেই শুধু API টেস্ট করা যায়।

Jest ছিল পরীক্ষার খাতা দেখা শিক্ষক। Playwright হলো সেই রোবট, যে আসল ব্যবহারকারীর মতো ওয়েবসাইট চালায় আর দরকারে ওয়েটারের সাথে সরাসরি কথা বলে।

### কখন কোনটা ব্যবহার করবেন?

| আপনি চাইছেন | ব্যবহার করুন |
| --- | --- |
| শুধু API কল করা, পেজ লাগবে না | **request** |
| বাটন ক্লিক করে স্ক্রিন দেখা | **page** |

শুধু API টেস্ট দ্রুত হয়, কারণ ব্রাউজার চালু করতে হয় না।

### প্রথম API টেস্ট

~~~ts
import { test, expect } from '@playwright/test';

test('GET: ইউজার তথ্য আনে', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.name).toBe('Leanne Graham');
  expect(body).toHaveProperty('email');
});

test('POST: নতুন পোস্ট তৈরি', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'Hello', body: 'Test post', userId: 1 },
  });

  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body.title).toBe('Hello');
});

test('GET: ভুল ID দিলে 404', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/99999');
  expect(response.status()).toBe(404);
});
~~~

### লাইনগুলোর মানে

- **{ request }** = Playwright নিজে থেকে যে API ক্লায়েন্টটা দেয়।
- **request.get(url)** / **request.post(url, { data })** = GET বা POST কল পাঠানো।
- **response.status()** = status code, যেমন 200 বা 404।
- **await response.json()** = উত্তরটাকে JavaScript অবজেক্টে বদলে ফিল্ড পড়ার সুবিধা দেয়।
- **response.ok()** = status ২xx হলে true।
- **toHaveProperty('email')** = ভ্যালু যাই হোক, email ফিল্ডটা আছে কি না দেখে।

**নোট:** jsonplaceholder একটা ফ্রি নকল API। POST করলে 201 আর নকল ID আসে, কিন্তু আসলে ডেটা সেভ হয় না। প্র্যাকটিসের জন্য দারুণ। সবসময় একটা ভালো উত্তর (200/201) আর একটা খারাপ উত্তর (400/404) — দুটোই টেস্ট করুন।

### Auth টোকেন পাঠানো

~~~ts
const response = await request.get('/profile', {
  headers: { Authorization: 'Bearer ' + token },
});
~~~

### বেস URL একবারই লিখুন

playwright.config.ts-এ baseURL সেট করুন:

~~~ts
use: { baseURL: 'https://jsonplaceholder.typicode.com' }
~~~

এরপর সব কল ছোট হয়: **request.get('/users/1')**।`,
    },
  },
  {
    id: "day2-playwright-setup",
    title: {
      en: "Day 2 · Playwright setup & structure",
      bn: "দ্বিতীয় দিন · Playwright সেটআপ ও টেস্টের গঠন",
    },
    content: {
      en: `One command sets up everything. Read this once, then do it yourself in the lab.

### Setup

~~~bash
npm init playwright@latest
~~~

It asks a few questions, then creates the folders, the config file, and installs the browsers.

### What the folders look like

~~~text
├── tests/              ← your test files
├── playwright.config.ts ← the control room: settings live here
└── package.json
~~~

In playwright.config.ts you can set the base URL, choose browsers, turn the reporter on, and decide whether to show the browser window.

### Commands

| Command | What it does |
| --- | --- |
| npx playwright test | Run all tests **headless** — browser works in the background, you see nothing |
| npx playwright test --headed | Run with a visible browser window |
| npx playwright test --ui | UI mode — watch each step, great while learning |
| npx playwright show-report | Open the HTML report after a run |

### The structure of a UI test

~~~ts
import { test, expect } from '@playwright/test';

test('the home page title is correct', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');
});
~~~

- **page** = one browser tab.
- **page.goto(url)** = go to a website.
- **expect(page)...** = verify.

### Playwright's superpower: auto-waiting

Imagine a button takes 1 second to appear. Older tools made you write sleep(2000) yourself. Playwright automatically waits until the element is ready to be clicked. That removes a lot of flaky tests.

**Beginner mistake:** forcing a wait with page.waitForTimeout(3000). It is slow and still unreliable. Use Playwright's auto-waiting and expect instead.

**Web-first assertion:** use await expect(locator).toBeVisible(). It retries until the condition is met. A plain expect(await locator.isVisible()).toBe(true) checks only once, so it is weaker.`,
      bn: `একটিমাত্র কমান্ডেই সব সেটআপ হয়ে যায়। এখন একবার পড়ুন, পরে ল্যাবে নিজে করে দেখবেন।

### সেটআপ

~~~bash
npm init playwright@latest
~~~

এটা কয়েকটা প্রশ্ন করবে (TypeScript নেবেন, GitHub Actions পরে দেখব), তারপর ফোল্ডার, config ফাইল আর ব্রাউজার ইনস্টল করে দেবে।

### ফোল্ডার কেমন হবে

~~~text
├── tests/              ← আপনার টেস্ট ফাইল
├── playwright.config.ts ← কন্ট্রোল রুম: সব সেটিং এখানে
└── package.json
~~~

playwright.config.ts-এ বেস URL দিন, কোন ব্রাউজার ব্যবহার করবেন ঠিক করুন, রিপোর্ট চালু করুন আর ব্রাউজার উইন্ডো দেখা না দেখাও সেট করুন।

### টেস্ট চালানোর কমান্ড

| কমান্ড | কাজ |
| --- | --- |
| npx playwright test | সব টেস্ট **headless** চালানো — ব্রাউজার পেছনে কাজ করে, কিছু দেখা যায় না |
| npx playwright test --headed | ব্রাউজার উইন্ডো দেখিয়ে চালানো |
| npx playwright test --ui | UI মোড — ধাপে ধাপে দেখার জন্য, শেখার সময় দারুণ |
| npx playwright show-report | রানের পর HTML রিপোর্ট খোলা |

### একটা UI টেস্টের গঠন

~~~ts
import { test, expect } from '@playwright/test';

test('হোমপেজের শিরোনাম ঠিক আছে', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');
});
~~~

- **page** = একটা ব্রাউজার ট্যাব।
- **page.goto(url)** = ওয়েবসাইটে যাওয়া।
- **expect(page)...** = যাচাই।

### Playwright-এর একটা সুপারপাওয়ার: auto-waiting

ধরুন বাটন আসতে ১ সেকেন্ড লাগে। পুরোনো টুলে আপনাকে নিজে sleep(2000) লিখতে হতো। Playwright নিজে থেকে এলিমেন্ট ক্লিক করার মতো অবস্থায় আসা পর্যন্ত অপেক্ষা করে। এতে flaky test অনেক কমে।

**নতুনদের ভুল:** page.waitForTimeout(3000) দিয়ে জোর করে অপেক্ষা করা। এটা ধীর এবং তবুও অনির্ভরযোগ্য। এর বদলে Playwright-এর auto-wait এবং expect ব্যবহার করুন।

**Web-first assertion:** await expect(locator).toBeVisible() ব্যবহার করুন। এটা শর্ত পূরণ না হওয়া পর্যন্ত কিছুক্ষণ আবার আবার চেষ্টা করে। সাধারণ expect(await locator.isVisible()).toBe(true) একবারই দেখে, তাই দুর্বল।`,
    },
  },
  {
    id: "day2-locators",
    title: {
      en: "Day 2 · Locators",
      bn: "দ্বিতীয় দিন · Locator",
    },
    content: {
      en: `A **locator** is simply how Playwright finds an element on a page — a button, an input field, a heading.

There are two ways to describe an address to someone.

**Weak:** "The second house on the right in the third lane." If a house is added or removed, the address is wrong. That is like a CSS selector: div > div:nth-child(3) > button.

**Good:** "The one with the blue gate, called 'Sabbir Villa'." People recognise it the way a human does. That is a user-facing locator.

**Why it matters:** when a developer changes the design, CSS classes change and the test breaks. But if the button still says "Login", the locator based on its name survives.

### Priority order (try the top ones first)

| Locator | Use it for | Example | Why it is good |
| --- | --- | --- | --- |
| getByRole | buttons, links, headings, checkboxes | page.getByRole('button', { name: 'Login' }) | Matches what a user sees; accessibility-friendly |
| getByLabel | inputs that have a label | page.getByLabel('Email') | Clear and stable |
| getByPlaceholder | no label, only placeholder | page.getByPlaceholder('Username') | Works when a label is missing |
| getByText | visible text | page.getByText('Welcome') | Simple for messages |
| getByTestId | when names keep changing | page.getByTestId('submit-btn') | Explicit, but needs developer support |
| CSS / XPath | absolute last resort | page.locator('.btn-primary') | Breaks easily when the design changes |

**Strict mode:** if a locator finds two elements, Playwright stops with an error. That is a good thing — it forces you to be specific instead of clicking the wrong one. Use .first() or .nth() only when you really mean it.

### Actions

~~~ts
await page.getByPlaceholder('Username').fill('standard_user'); // type
await page.getByRole('button', { name: 'Login' }).click();     // click
await page.getByLabel('Remember me').check();                  // checkbox
~~~

### Assertions

~~~ts
await expect(page.getByText('Products')).toBeVisible();
await expect(page).toHaveURL(/inventory/);
await expect(page.getByRole('heading')).toHaveText('Products');
~~~

**Good habit:** if you need getByTestId, ask the developer to add a data-testid attribute. You are a Next.js developer yourself, so in your own projects this is easy.`,
      bn: `**Locator** মানে Playwright কীভাবে পেজের একটা এলিমেন্ট খুঁজে পায় — বাটন হোক, ইনপুট ঘর হোক বা হেডিং।

কাউকে ঠিকানা বোঝাতে দুটো উপায় আছে।

**দুর্বল উপায়:** “তৃতীয় গলির ডানদিকের দ্বিতীয় বাড়ি।” একটা বাড়ি বাড়লে বা কমলে ঠিকানা ভুল হয়ে যায়। এটা CSS selector-এর মতো (div > div:nth-child(3) > button)।

**ভালো উপায়:** “নীল গেটওয়ালা, নাম 'সাবিবর ভিলা'।” মানুষ যেভাবে চেনে সেভাবে। এটা user-facing locator।

**কেন গুরুত্বপূর্ণ?** ডেভেলপার ডিজাইন বদলালে CSS class বদলে যায়, তখন টেস্ট ভাঙে। কিন্তু বাটনের লেখা “Login” থাকলে ব্যবহারকারী যেভাবে দেখে সেই locator টিকে থাকে।

### অগ্রাধিকারের ক্রম (ওপরেরটা আগে ব্যবহার করুন)

| Locator | কখন ব্যবহার করবেন | উদাহরণ | কেন ভালো |
| --- | --- | --- | --- |
| getByRole | বাটন, লিংক, হেডিং, চেকবক্স | page.getByRole('button', { name: 'Login' }) | ব্যবহারকারী যেভাবে দেখে সেভাবে মেলে; accessibility-ও মাথায় রাখে |
| getByLabel | লেবেলসহ ইনপুট ঘর | page.getByLabel('Email') | পরিষ্কার ও স্থিতিশীল |
| getByPlaceholder | লেবেল নেই, শুধু placeholder | page.getByPlaceholder('Username') | লেবেল না থাকলে কাজে আসে |
| getByText | দৃশ্যমান টেক্সট | page.getByText('Welcome') | বার্তা চেক করতে সহজ |
| getByTestId | নামগুলো বারবার বদলাচ্ছে | page.getByTestId('submit-btn') | নির্দিষ্ট, কিন্তু ডেভেলপারের সাহায্য লাগে |
| CSS / XPath | একেবারে শেষ উপায় | page.locator('.btn-primary') | ডিজাইন বদলালেই ভেঙে যায় |

**Strict mode:** কোনো locator দুটো এলিমেন্ট খুঁজে পেলে Playwright থেমে error দেয়। এটা ভালোই — ভুল এলিমেন্টে ক্লিক করার বদলে আপনাকে নির্দিষ্ট হতে বাধ্য করে। সত্যিই প্রয়োজন ছাড়া .first() বা .nth() ব্যবহার করবেন না।

### অ্যাকশন

~~~ts
await page.getByPlaceholder('Username').fill('standard_user'); // লেখা
await page.getByRole('button', { name: 'Login' }).click();     // ক্লিক
await page.getByLabel('Remember me').check();                  // চেকবক্স টিক
~~~

### যাচাই

~~~ts
await expect(page.getByText('Products')).toBeVisible();
await expect(page).toHaveURL(/inventory/);
await expect(page.getByRole('heading')).toHaveText('Products');
~~~

**ভালো অভ্যাস:** getByTestId দরকার হলে ডেভেলপারকে বলুন data-testid অ্যাট্রিবিউট যোগ করতে। আপনি নিজে Next.js ডেভেলপার, তাই নিজের প্রজেক্টে এটা সহজেই করতে পারবেন।`,
    },
  },
  {
    id: "day2-glossary-recap",
    title: {
      en: "Day 2 · Glossary & recap",
      bn: "দ্বিতীয় দিন · শব্দ ও সারাংশ",
    },
    content: {
      en: `### The words you now know

| Word | Plain meaning |
| --- | --- |
| Integration test | Checks whether several parts work together |
| Endpoint | One exact API address, like /users/1 |
| Status code | The server's reply label: 200, 404, 401... |
| Payload | The data sent with a request or returned in a response |
| Header | Extra information, e.g. who you are (token) or the data format |
| Negative test | Sending wrong data on purpose to see if the system rejects it well |
| Locator | How Playwright finds an element on a page |
| Auto-waiting | Playwright waits for an element by itself |
| Headless | The browser works in the background, invisible to you |

### One-minute recap

- Unit test = one part. Integration test = the joint between parts.
- API = waiter. Endpoint = address. Method = action. Payload = data. Headers = the label.
- 2xx = success, 4xx = your mistake, 5xx = the server's mistake.
- Write the happy path **and** the negative test.
- Playwright: **request** calls APIs, **page** drives the browser.
- Locators: getByRole → getByLabel → getByText → getByTestId → CSS last.
- Auto-waiting and web-first assertions beat waitForTimeout every time.

### Quick decision guide

| I want to... | Reach for |
| --- | --- |
| Check one small function | Jest unit test |
| Check two modules together | Integration test |
| Call an API without a browser | Playwright request |
| Click a button on a real page | Playwright page + getByRole |

**Remember:** fast tests at the bottom, realistic tests at the top — and always test the failure path.`,
      bn: `### এখন আপনি যে শব্দগুলো জানেন

| শব্দ | সহজ মানে |
| --- | --- |
| Integration test | কয়েকটা অংশ একসাথে ঠিক চলে কি না |
| Endpoint | API-র একটা নির্দিষ্ট ঠিকানা, যেমন /users/1 |
| Status code | সার্ভারের উত্তরের লেবেল: ২০০, ৪০৪, ৪০১... |
| Payload | অনুরোধের সাথে পাঠানো বা উত্তরে ফেরত আসা ডেটা |
| Header | অতিরিক্ত তথ্য — যেমন আপনি কে (টোকেন) বা ডেটা কী ফরম্যাটে |
| Negative test | ইচ্ছা করে ভুল ডেটা দিয়ে দেখা সিস্টেম ঠিকমতো আপত্তি জানায় কি না |
| Locator | পেজে এলিমেন্ট খুঁজে পাওয়ার উপায় |
| Auto-waiting | Playwright নিজে থেকেই এলিমেন্ট প্রস্তুত হওয়া পর্যন্ত অপেক্ষা করে |
| Headless | ব্রাউজার আপনাকে না দেখিয়েই পেছনে কাজ করে |

### এক মিনিটে মনে রাখুন

- Unit test দেখে একটা অংশ, Integration test দেখে অংশের জোড়া।
- API = ওয়েটার, Endpoint = ঠিকানা, Method = কাজ, Payload = ডেটা, Header = লেবেল।
- ২xx = সফল, ৪xx = আপনার ভুল, ৫xx = সার্ভারের ভুল।
- Happy path আর negative test — দুটোই লিখুন।
- Playwright-এ **request** দিয়ে API, **page** দিয়ে ব্রাউজার।
- Locator ক্রম: getByRole → getByLabel → getByText → getByTestId → CSS সবার শেষে।
- waitForTimeout-এর চেয়ে auto-wait ও web-first assertion সবসময় ভালো।

### দ্রুত সিদ্ধান্তের টেবিল

| আমি চাই... | ব্যবহার করুন |
| --- | --- |
| একটা ছোট ফাংশন চেক করতে | Jest unit test |
| দুটো মডিউল একসাথে চেক করতে | Integration test |
| ব্রাউজার ছাড়া API কল করতে | Playwright request |
| আসল পেজে বাটন ক্লিক করতে | Playwright page + getByRole |

**মনে রাখুন:** নিচে দ্রুত টেস্ট, ওপরে বাস্তব টেস্ট — আর ব্যর্থ পথটা সবসময় পরীক্ষা করুন।`,
    },
  },
  {
    id: "day2-lab-overview",
    title: {
      en: "Day 2 lab · Goals & structure",
      bn: "দ্বিতীয় দিনের ল্যাব · লক্ষ্য ও গঠন",
    },
    content: {
      en: `### Goals

In this lab you will do three things:

1. Write an integration test with Jest — your own modules stay real, only the internet is mocked.
2. Test an API directly with Playwright.
3. Write your first browser UI test (login) with Playwright.

It should take about 2 to 2.5 hours.

### Folder structure

~~~text
qa-automation-portfolio/
├── day1-jest-lab/
│   ├── src/
│   │   ├── cart.js
│   │   ├── httpClient.js
│   │   ├── userService.js
│   │   └── checkoutService.js        ← new
│   └── tests/
│       ├── cart.test.js
│       ├── userService.test.js
│       └── integration/
│           └── checkout.integration.test.js   ← new
└── day2-playwright-lab/
    ├── package.json
    ├── playwright.config.ts
    └── tests/
        ├── api.spec.ts               ← new
        └── login.spec.ts             ← new
~~~`,
      bn: `### লক্ষ্য

এই ল্যাবে তিনটা কাজ করবেন:

1. Jest দিয়ে Integration test লিখবেন, যেখানে আপনার নিজের মডিউলগুলো আসল থাকবে এবং শুধু ইন্টারনেট mock থাকবে।
2. Playwright দিয়ে সরাসরি API টেস্ট করবেন।
3. Playwright দিয়ে ব্রাউজারে প্রথম UI টেস্ট (login) করবেন।

সময় লাগবে প্রায় ২ থেকে ২.৫ ঘণ্টা।

### ফোল্ডার স্ট্রাকচার

~~~text
qa-automation-portfolio/
├── day1-jest-lab/
│   ├── src/
│   │   ├── cart.js
│   │   ├── httpClient.js
│   │   ├── userService.js
│   │   └── checkoutService.js        ← নতুন
│   └── tests/
│       ├── cart.test.js
│       ├── userService.test.js
│       └── integration/
│           └── checkout.integration.test.js   ← নতুন
└── day2-playwright-lab/
    ├── package.json
    ├── playwright.config.ts
    └── tests/
        ├── api.spec.ts               ← নতুন
        └── login.spec.ts             ← নতুন
~~~`,
    },
  },
  {
    id: "day2-lab-integration",
    title: {
      en: "Day 2 lab · Part 1: Integration test",
      bn: "দ্বিতীয় দিনের ল্যাব · পার্ট ১: Integration Test",
    },
    content: {
      en: `### Part 1: Jest integration test (30 minutes)

Work inside the **day1-jest-lab** folder from Day 1. We will create a new **checkoutService** that uses **userService** and **cart** together.

**src/checkoutService.js**

~~~js
const { getUserName } = require('./userService');
const { calculateTotal, applyDiscount } = require('./cart');

async function getCheckoutSummary(userId, items) {
  const customer = await getUserName(userId);
  const subtotal = calculateTotal(items);
  const discountPercent = subtotal > 200 ? 10 : 0;
  const total = applyDiscount(subtotal, discountPercent);

  return { customer, subtotal, discountPercent, total };
}

module.exports = { getCheckoutSummary };
~~~

Rule: orders above 200 get a 10% discount.

**tests/integration/checkout.integration.test.js**

~~~js
// Only the internet part (httpClient) is mocked.
// cart.js, userService.js, checkoutService.js are all real.
jest.mock('../../src/httpClient');

const { getJson } = require('../../src/httpClient');
const { getCheckoutSummary } = require('../../src/checkoutService');

beforeEach(() => {
  jest.clearAllMocks();
});

describe('getCheckoutSummary (integration)', () => {
  it('gives a 10% discount on a large order', async () => {
    getJson.mockResolvedValue({ name: 'Sabbir' });
    const items = [
      { price: 100, qty: 2 },
      { price: 50, qty: 1 },
    ]; // total 250

    const result = await getCheckoutSummary(1, items);

    expect(result).toEqual({
      customer: 'Sabbir',
      subtotal: 250,
      discountPercent: 10,
      total: 225,
    });
  });

  it('gives no discount on a small order', async () => {
    getJson.mockResolvedValue({ name: 'Sabbir' });
    const items = [{ price: 50, qty: 2 }]; // total 100

    const result = await getCheckoutSummary(1, items);

    expect(result.discountPercent).toBe(0);
    expect(result.total).toBe(100);
  });

  it('fails the whole checkout when the API fails', async () => {
    getJson.mockRejectedValue(new Error('HTTP 500'));

    await expect(getCheckoutSummary(1, [{ price: 100, qty: 1 }])).rejects.toThrow('HTTP 500');
  });
});
~~~

### What is different from the Day 1 unit test

In Day 1, **cart.js** was tested alone. Here **checkoutService** calls **userService** and **cart** for real. If one module renames a field (say **name** to **fullName**), the mismatch is caught here.

### Run it

~~~bash
npm test
~~~

Expected output:

~~~text
PASS tests/integration/checkout.integration.test.js
  getCheckoutSummary (integration)
    ✓ gives a 10% discount on a large order (3 ms)
    ✓ gives no discount on a small order (1 ms)
    ✓ fails the whole checkout when the API fails (1 ms)
PASS tests/cart.test.js
PASS tests/userService.test.js

Test Suites: 3 passed, 3 total
Tests:       10 passed, 10 total
~~~

Day 1's 7 plus these 3 = 10 passed.`,
      bn: `### পার্ট ১: Jest Integration Test (৩০ মিনিট)

Day 1-এর **day1-jest-lab** ফোল্ডারে কাজ করুন। আমরা একটা নতুন **checkoutService** বানাব, যেটা **userService** আর **cart** দুটোকে একসাথে ব্যবহার করে।

**src/checkoutService.js**

~~~js
const { getUserName } = require('./userService');
const { calculateTotal, applyDiscount } = require('./cart');

async function getCheckoutSummary(userId, items) {
  const customer = await getUserName(userId);
  const subtotal = calculateTotal(items);
  const discountPercent = subtotal > 200 ? 10 : 0;
  const total = applyDiscount(subtotal, discountPercent);

  return { customer, subtotal, discountPercent, total };
}

module.exports = { getCheckoutSummary };
~~~

নিয়ম: ২০০ টাকার বেশি অর্ডারে ১০% ডিসকাউন্ট।

**tests/integration/checkout.integration.test.js**

~~~js
// শুধু ইন্টারনেটের অংশ (httpClient) mock হচ্ছে।
// cart.js, userService.js, checkoutService.js সব আসল।
jest.mock('../../src/httpClient');

const { getJson } = require('../../src/httpClient');
const { getCheckoutSummary } = require('../../src/checkoutService');

beforeEach(() => {
  jest.clearAllMocks();
});

describe('getCheckoutSummary (integration)', () => {
  it('বড় অর্ডারে ১০% ডিসকাউন্ট দেয়', async () => {
    getJson.mockResolvedValue({ name: 'Sabbir' });
    const items = [
      { price: 100, qty: 2 },
      { price: 50, qty: 1 },
    ]; // মোট ২৫০

    const result = await getCheckoutSummary(1, items);

    expect(result).toEqual({
      customer: 'Sabbir',
      subtotal: 250,
      discountPercent: 10,
      total: 225,
    });
  });

  it('ছোট অর্ডারে ডিসকাউন্ট দেয় না', async () => {
    getJson.mockResolvedValue({ name: 'Sabbir' });
    const items = [{ price: 50, qty: 2 }]; // মোট ১০০

    const result = await getCheckoutSummary(1, items);

    expect(result.discountPercent).toBe(0);
    expect(result.total).toBe(100);
  });

  it('API ব্যর্থ হলে পুরো checkout ব্যর্থ হয়', async () => {
    getJson.mockRejectedValue(new Error('HTTP 500'));

    await expect(getCheckoutSummary(1, [{ price: 100, qty: 1 }])).rejects.toThrow('HTTP 500');
  });
});
~~~

### Day 1-এর unit test আর এখানকার integration test-এর পার্থক্য

Day 1-এ cart.js আলাদা করে পরীক্ষা করেছিলেন। এখানে checkoutService সরাসরি userService ও cart-কে আসলভাবে ডাকছে। কোনো মডিউল একটা ফিল্ডের নাম বদলালে (যেমন name থেকে fullName) জোড়ার ভুল ধরা পড়বে।

### চালান

~~~bash
npm test
~~~

প্রত্যাশিত আউটপুট:

~~~text
PASS tests/integration/checkout.integration.test.js
  getCheckoutSummary (integration)
    ✓ বড় অর্ডারে ১০% ডিসকাউন্ট দেয় (3 ms)
    ✓ ছোট অর্ডারে ডিসকাউন্ট দেয় না (1 ms)
    ✓ API ব্যর্থ হলে পুরো checkout ব্যর্থ হয় (1 ms)
PASS tests/cart.test.js
PASS tests/userService.test.js

Test Suites: 3 passed, 3 total
Tests:       10 passed, 10 total
~~~

Day 1-এর ৭টা আর এখানকার ৩টা মিলিয়ে 10 passed।`,
    },
  },
  {
    id: "day2-lab-playwright-setup",
    title: {
      en: "Day 2 lab · Part 2: Playwright setup",
      bn: "দ্বিতীয় দিনের ল্যাব · পার্ট ২: Playwright সেটআপ",
    },
    content: {
      en: `### Part 2: Playwright setup (15 minutes)

Go back to the qa-automation-portfolio folder and create a new folder:

~~~bash
cd ..
mkdir day2-playwright-lab
cd day2-playwright-lab
npm init playwright@latest
~~~

Answer the questions like this:

| Question | Answer |
| --- | --- |
| Language | TypeScript |
| Tests folder name | tests |
| Add a GitHub Actions workflow | No (we will do it on the last day) |
| Install Playwright browsers | Yes |

After installation, delete the sample files — we do not need them:

~~~bash
# macOS / Linux / Git Bash
rm -rf tests-examples
rm tests/example.spec.ts
~~~

On Windows PowerShell, use:

~~~powershell
Remove-Item -Recurse -Force tests-examples
Remove-Item tests/example.spec.ts
~~~

**Tip:** by default Playwright runs in three browsers (chromium, firefox, webkit), so it takes longer. While learning, run only Chromium:

~~~bash
npx playwright test --project=chromium
~~~`,
      bn: `### পার্ট ২: Playwright সেটআপ (১৫ মিনিট)

qa-automation-portfolio ফোল্ডারে ফিরে নতুন ফোল্ডার বানান:

~~~bash
cd ..
mkdir day2-playwright-lab
cd day2-playwright-lab
npm init playwright@latest
~~~

প্রশ্নগুলোর উত্তর:

| প্রশ্ন | উত্তর |
| --- | --- |
| Language | TypeScript |
| Tests folder name | tests |
| Add a GitHub Actions workflow | No (সেটা শেষ দিনে করব) |
| Install Playwright browsers | Yes |

ইনস্টল শেষ হলে স্যাম্পল ফোল্ডার আর ফাইলটা মুছে ফেলুন, দরকার নেই:

~~~bash
# macOS / Linux / Git Bash
rm -rf tests-examples
rm tests/example.spec.ts
~~~

Windows PowerShell-এ লিখুন:

~~~powershell
Remove-Item -Recurse -Force tests-examples
Remove-Item tests/example.spec.ts
~~~

**টিপ:** ডিফল্টে Playwright তিনটা ব্রাউজারে (chromium, firefox, webkit) চালায়, তাই সময় বেশি লাগে। শেখার সময় শুধু Chromium-এ চালান:

~~~bash
npx playwright test --project=chromium
~~~`,
    },
  },
  {
    id: "day2-lab-api-test",
    title: {
      en: "Day 2 lab · Part 3: API test",
      bn: "দ্বিতীয় দিনের ল্যাব · পার্ট ৩: API টেস্ট",
    },
    content: {
      en: `### Part 3: API test (45 minutes)

Create tests/api.spec.ts:

~~~ts
import { test, expect } from '@playwright/test';

// Set baseURL once, then you can just write '/users/1'
test.use({ baseURL: 'https://jsonplaceholder.typicode.com' });

test.describe('Users API', () => {
  test('GET /users/1 returns the correct user', async ({ request }) => {
    const response = await request.get('/users/1');

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.name).toBe('Leanne Graham');
    expect(user).toHaveProperty('email');
  });

  test('GET /users returns a list of 10 users', async ({ request }) => {
    const response = await request.get('/users');
    expect(response.status()).toBe(200);

    const users = await response.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users).toHaveLength(10);
  });

  test('wrong ID returns 404 (negative test)', async ({ request }) => {
    const response = await request.get('/users/99999');
    expect(response.status()).toBe(404);
  });
});

test.describe('Posts API', () => {
  test('POST /posts creates a new post', async ({ request }) => {
    const newPost = { title: 'Day 2 Lab', body: 'Learning Playwright', userId: 1 };

    const response = await request.post('/posts', { data: newPost });

    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created.title).toBe(newPost.title);
    expect(created.userId).toBe(1);
    expect(created).toHaveProperty('id'); // the server assigns the ID
  });
});
~~~

Run it:

~~~bash
npx playwright test api.spec.ts --project=chromium
~~~

Expected output:

~~~text
Running 4 tests using 4 workers

  ✓  1 [chromium] › api.spec.ts:8:7 › Users API › GET /users/1 returns the correct user (350ms)
  ✓  2 [chromium] › api.spec.ts:19:7 › Users API › GET /users returns a list of 10 users (280ms)
  ✓  3 [chromium] › api.spec.ts:29:7 › Users API › wrong ID returns 404 (negative test) (210ms)
  ✓  4 [chromium] › api.spec.ts:36:7 › Posts API › POST /posts creates a new post (420ms)

  4 passed (2s)
~~~

Line numbers and milliseconds will differ on your machine. What matters is 4 passed.

### If you get a 403 or another error

jsonplaceholder is a free service — it can be slow or block requests sometimes. Try again after a few minutes and check in a browser that the site opens.`,
      bn: `### পার্ট ৩: API টেস্ট (৪৫ মিনিট)

tests/api.spec.ts:

~~~ts
import { test, expect } from '@playwright/test';

// baseURL একবার দিলে পরে শুধু '/users/1' লিখলেই চলে
test.use({ baseURL: 'https://jsonplaceholder.typicode.com' });

test.describe('Users API', () => {
  test('GET /users/1 সঠিক ইউজার ফেরত দেয়', async ({ request }) => {
    const response = await request.get('/users/1');

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.name).toBe('Leanne Graham');
    expect(user).toHaveProperty('email');
  });

  test('GET /users ১০ জন ইউজারের তালিকা দেয়', async ({ request }) => {
    const response = await request.get('/users');
    expect(response.status()).toBe(200);

    const users = await response.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users).toHaveLength(10);
  });

  test('ভুল ID দিলে 404 আসে (negative test)', async ({ request }) => {
    const response = await request.get('/users/99999');
    expect(response.status()).toBe(404);
  });
});

test.describe('Posts API', () => {
  test('POST /posts নতুন পোস্ট তৈরি করে', async ({ request }) => {
    const newPost = { title: 'Day 2 Lab', body: 'Learning Playwright', userId: 1 };

    const response = await request.post('/posts', { data: newPost });

    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created.title).toBe(newPost.title);
    expect(created.userId).toBe(1);
    expect(created).toHaveProperty('id'); // সার্ভার নিজে ID দেয়
  });
});
~~~

চালান:

~~~bash
npx playwright test api.spec.ts --project=chromium
~~~

প্রত্যাশিত আউটপুট:

~~~text
Running 4 tests using 4 workers

  ✓  1 [chromium] › api.spec.ts:8:7 › Users API › GET /users/1 সঠিক ইউজার ফেরত দেয় (350ms)
  ✓  2 [chromium] › api.spec.ts:19:7 › Users API › GET /users ১০ জন ইউজারের তালিকা দেয় (280ms)
  ✓  3 [chromium] › api.spec.ts:29:7 › Users API › ভুল ID দিলে 404 আসে (negative test) (210ms)
  ✓  4 [chromium] › api.spec.ts:36:7 › Posts API › POST /posts নতুন পোস্ট তৈরি করে (420ms)

  4 passed (2s)
~~~

লাইন নম্বর আর মিলিসেকেন্ড আপনার পিসিতে আলাদা হবে, সমস্যা নেই। আসল জিনিস 4 passed।

### যদি 403 বা অন্য error আসে

jsonplaceholder ফ্রি সার্ভিস, মাঝে মাঝে ধীর বা ব্লক করতে পারে। কয়েক মিনিট পর আবার চেষ্টা করুন। ইন্টারনেট ঠিক আছে কি না ব্রাউজারে সাইট খুলে দেখুন।`,
    },
  },
  {
    id: "day2-lab-ui-test",
    title: {
      en: "Day 2 lab · Part 4: First UI test",
      bn: "দ্বিতীয় দিনের ল্যাব · পার্ট ৪: প্রথম UI টেস্ট",
    },
    content: {
      en: `### Part 4: First UI test (45 minutes)

We will use saucedemo.com — a website built specifically for test practice.

| Username | Password | State |
| --- | --- | --- |
| standard_user | secret_sauce | valid user |
| locked_out_user | secret_sauce | locked user |

Create tests/login.spec.ts:

~~~ts
import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  // open the login page before every test
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('logs in with correct credentials', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('shows an error with a wrong password', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Username and password do not match')
    ).toBeVisible();
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('a locked user cannot log in', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('this user has been locked out')).toBeVisible();
  });

  test('a product can be added to the cart after login', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    // no good user-facing locator here, so we use CSS
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});
~~~

### Notice this

- getByPlaceholder and getByRole are used everywhere — no waitForTimeout.
- The last test uses CSS. That is the "last resort" when no good locator exists.
- beforeEach gives every test a fresh start, so tests do not depend on each other.

Run it:

~~~bash
npx playwright test login.spec.ts --project=chromium
~~~

Expected output:

~~~text
Running 4 tests using 4 workers

  ✓  1 [chromium] › login.spec.ts:10:7 › Login › logs in with correct credentials (1.8s)
  ✓  2 [chromium] › login.spec.ts:18:7 › Login › shows an error with a wrong password (1.2s)
  ✓  3 [chromium] › login.spec.ts:30:7 › Login › a locked user cannot log in (1.1s)
  ✓  4 [chromium] › login.spec.ts:37:7 › Login › a product can be added to the cart after login (1.9s)

  4 passed (4s)
~~~`,
      bn: `### পার্ট ৪: প্রথম UI টেস্ট (৪৫ মিনিট)

আমরা saucedemo.com ব্যবহার করব। এটা টেস্ট প্র্যাকটিসের জন্যই বানানো ওয়েবসাইট। টেস্ট ইউজার:

| Username | Password | অবস্থা |
| --- | --- | --- |
| standard_user | secret_sauce | সঠিক ইউজার |
| locked_out_user | secret_sauce | নিষিদ্ধ ইউজার |

tests/login.spec.ts:

~~~ts
import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  // প্রতিটা টেস্টের আগে লগইন পেজ খোলে
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('সঠিক তথ্য দিলে লগইন হয়', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('ভুল পাসওয়ার্ড দিলে error দেখায়', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Username and password do not match')
    ).toBeVisible();
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('locked user লগইন করতে পারে না', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('this user has been locked out')).toBeVisible();
  });

  test('লগইনের পর কার্টে পণ্য যোগ করা যায়', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    // এখানে ভালো কোনো user-facing locator নেই, তাই CSS ব্যবহার করছি
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});
~~~

### লক্ষ্য করুন

- সব জায়গায় getByPlaceholder ও getByRole ব্যবহার হয়েছে, কোনো waitForTimeout নেই।
- শেষ টেস্টে CSS locator ব্যবহার হয়েছে। এটাই সেই “শেষ উপায়” যেখানে ভালো locator পাওয়া যায় না।
- beforeEach দিয়ে প্রতিটা টেস্ট নতুন অবস্থা থেকে শুরু হয়, তাই টেস্টগুলো একে অপরের ওপর নির্ভর করে না।

চালান:

~~~bash
npx playwright test login.spec.ts --project=chromium
~~~

প্রত্যাশিত আউটপুট:

~~~text
Running 4 tests using 4 workers

  ✓  1 [chromium] › login.spec.ts:10:7 › Login › সঠিক তথ্য দিলে লগইন হয় (1.8s)
  ✓  2 [chromium] › login.spec.ts:18:7 › Login › ভুল পাসওয়ার্ড দিলে error দেখায় (1.2s)
  ✓  3 [chromium] › login.spec.ts:30:7 › Login › locked user লগইন করতে পারে না (1.1s)
  ✓  4 [chromium] › login.spec.ts:37:7 › Login › লগইনের পর কার্টে পণ্য যোগ করা যায় (1.9s)

  4 passed (4s)
~~~`,
    },
  },
  {
    id: "day2-lab-run-report",
    title: {
      en: "Day 2 lab · Part 5: Run everything & report",
      bn: "দ্বিতীয় দিনের ল্যাব · পার্ট ৫: সব চালান ও রিপোর্ট",
    },
    content: {
      en: `### Part 5: Run everything together and view the report

~~~bash
npx playwright test --project=chromium
~~~

Expected final line: **8 passed** (4 API + 4 UI).

Open the report:

~~~bash
npx playwright show-report
~~~

An HTML report opens in the browser. Click each test to see the steps.

Watch the browser:

~~~bash
npx playwright test login.spec.ts --project=chromium --headed
~~~

See it step by step in UI mode:

~~~bash
npx playwright test --ui
~~~

In UI mode the test list is on the left and screenshots of each step are in the middle. This becomes very useful for debugging later.`,
      bn: `### পার্ট ৫: সব একসাথে চালান ও রিপোর্ট দেখুন

~~~bash
npx playwright test --project=chromium
~~~

প্রত্যাশিত শেষ লাইন: **8 passed** (৪ API + ৪ UI)।

রিপোর্ট খুলুন:

~~~bash
npx playwright show-report
~~~

ব্রাউজারে একটা HTML রিপোর্ট খুলবে। প্রতিটা টেস্টে ক্লিক করে ধাপগুলো দেখুন।

ব্রাউজার চোখে দেখুন:

~~~bash
npx playwright test login.spec.ts --project=chromium --headed
~~~

UI Mode-এ ধাপে ধাপে দেখুন:

~~~bash
npx playwright test --ui
~~~

UI Mode-এ বাঁদিকে টেস্টের তালিকা, মাঝে প্রতিটা ধাপের স্ক্রিনশট। এটা পরে debugging-এ খুব কাজে লাগবে।`,
    },
  },
  {
    id: "day2-lab-challenge-quiz",
    title: {
      en: "Day 2 lab · Challenges & quiz",
      bn: "দ্বিতীয় দিনের ল্যাব · চ্যালেঞ্জ ও কুইজ",
    },
    content: {
      en: `### Try it yourself (challenges)

1. **Break it on purpose:** change toHaveLength(10) to toHaveLength(5) in api.spec.ts. Read how the error shows "Expected / Received", then fix it.
2. **New negative test:** GET /posts/99999 and expect 404.
3. **PUT test:** use request.put('/posts/1', { data: {...} }) and expect 200.
4. **New UI test:** with empty username and password, check that "Username is required" appears.
5. **Find the joint bug:** in **checkout.integration.test.js**, change the mock to **{ fullName: 'Sabbir' }** and leave **userService.js** untouched. The integration test fails, but the Day 1 userService unit test stays green — its own mock still uses **{ name: 'Sabbir' }**. The two sides now disagree on the field name, and only the test that runs them together catches it. Restore the mock when you are done. This is a popular interview question.
6. **See the trace:** run npx playwright test login.spec.ts --project=chromium --trace on, open the report, and view the screenshots in the Trace tab.
7. Push all code to GitHub.

### If something goes wrong

| Problem | Solution |
| --- | --- |
| browserType.launch: Executable doesn't exist | Run npx playwright install |
| Browsers are not downloading | Check internet or VPN/proxy, then try again |
| Timeout 30000ms exceeded | Check whether saucedemo opens; retry if the internet is slow |
| Tests are very slow | Use --project=chromium |
| Jest: Cannot find module | Check file paths and names (../../src/...) |

If an error blocks you, copy the whole error message and send it to your mentor.

### Quiz (5 questions)

Write your answers first, then check below.

**Q1.** In an integration test, what should be mocked and what should stay real?
(a) Mock everything (b) Keep your own modules real, mock only outside things like network and payments (c) Mock nothing (d) Keep only the database real

**Q2.** What do these status codes mean: 201, 401, 404, 500?

**Q3.** Which locator should you use first: getByRole('button', { name: 'Login' }) or locator('div > button:nth-child(3)')? Why?

**Q4.** Why is await page.waitForTimeout(3000) a bad habit? What should you do instead?

**Q5.** Is checking only a 200 enough for an API test? What else should you check?

⬇️ ⬇️ ⬇️ Answers below. Try yourself first. ⬇️ ⬇️ ⬇️

.

.

.

.

.

### Answers

1. **(b).** Keeping your own modules real lets you catch mistakes at the joints. Mock only boundary things (network, database, payments), or tests become slow and unreliable.
2. **201** = something new was created successfully. **401** = not logged in or wrong token. **404** = not found. **500** = the server's own problem.
3. **getByRole.** It finds the button the way a user recognises it — by name and type — so the test survives design or HTML changes. nth-child depends on the HTML structure and breaks when an element is added or removed.
4. It forces a 3-second wait. Time is wasted if the page is ready earlier, and it may still not be enough if the page is slow, making the test flaky. Use Playwright's auto-waiting and web-first assertions (await expect(locator).toBeVisible()) instead — they retry until the condition is met.
5. No. Also check: (a) the response payload has the required fields with the right types, (b) negative cases such as 404 for a wrong ID, 400 for bad data, 401 without a token, and (c) the actual values, not just the presence of fields.`,
      bn: `### নিজে করুন (চ্যালেঞ্জ)

1. **ইচ্ছা করে ভাঙুন:** api.spec.ts-এ toHaveLength(10) বদলে toHaveLength(5) করুন। ফেল করলে error মেসেজ কীভাবে “Expected / Received” দেখায় তা পড়ুন, তারপর ঠিক করুন।
2. **নতুন negative test:** /posts/99999 এ GET করে 404 যাচাই করুন।
3. **PUT টেস্ট:** request.put('/posts/1', { data: {...} }) দিয়ে পোস্ট বদলান এবং 200 যাচাই করুন।
4. **নতুন UI টেস্ট:** খালি username ও password দিয়ে Login চাপলে “Username is required” error আসে কি না যাচাই করুন।
5. **জোড়ার ভুল খুঁজুন:** **checkout.integration.test.js**-এ mock বদলে **{ fullName: 'Sabbir' }** দিন, **userService.js** অযথা রাখুন। Integration test ফেল করবে, কিন্তু Day 1-এর userService unit test চলবে — ওটার নিজস্ব mock এখনো **{ name: 'Sabbir' }**। দুই পাশ ফিল্ডের নাম নিয়ে অমিল তৈরি হয়েছে, আর একসাথে চালানো টেস্ট-ই শুধু এটা ধরতে পারে। শেষে mock আবার ঠিক করে নিন। ইন্টারভিউয়ের জনপ্রিয় প্রশ্ন।
6. **Trace দেখুন:** npx playwright test login.spec.ts --project=chromium --trace on চালিয়ে রিপোর্ট খুলুন, কোনো টেস্টে গিয়ে Trace ট্যাবে প্রতিটা ধাপের স্ক্রিনশট দেখুন।
7. সব কোড GitHub-এ push করুন।

### সমস্যা হলে

| সমস্যা | সমাধান |
| --- | --- |
| browserType.launch: Executable doesn't exist | npx playwright install চালান |
| ব্রাউজার ডাউনলোড হচ্ছে না | ইন্টারনেট বা VPN/প্রক্সি দেখুন, আবার চালান |
| Timeout 30000ms exceeded | saucedemo খুলছে কি না দেখুন, ইন্টারনেট ধীর হলে আবার চালান |
| টেস্ট অনেক ধীর | --project=chromium দিন |
| Jest-এ Cannot find module | ফাইলের পাথ ও নাম মিলিয়ে দেখুন (../../src/...) |

কোনো error আটকে গেলে পুরো error মেসেজ কপি করে মেন্টরের কাছে পাঠান।

### কুইজ (৫টি প্রশ্ন)

নিজে উত্তর লিখে তারপর নিচে মিলিয়ে দেখুন।

**প্রশ্ন ১:** Integration test-এ কোন জিনিস mock করা উচিত এবং কোনটা আসল রাখা উচিত?

(ক) সব mock করব (খ) নিজের মডিউল আসল, শুধু বাইরের জিনিস (নেটওয়ার্ক, পেমেন্ট) mock (গ) কিছুই mock করব না (ঘ) শুধু ডেটাবেস আসল

**প্রশ্ন ২:** নিচের status code গুলোর মানে লিখুন: 201, 401, 404, 500।

**প্রশ্ন ৩:** Playwright-এ কোন locator আগে ব্যবহার করা উচিত: getByRole('button', { name: 'Login' }) নাকি locator('div > button:nth-child(3)')? কেন?

**প্রশ্ন ৪:** await page.waitForTimeout(3000) কেন খারাপ অভ্যাস? এর বদলে কী করবেন?

**প্রশ্ন ৫:** একটা API-র জন্য শুধু 200 যাচাই করলেই কি টেস্ট যথেষ্ট? আর কী কী পরীক্ষা করা উচিত?

⬇️ ⬇️ ⬇️ উত্তর নিচে। আগে নিজে চেষ্টা করুন। ⬇️ ⬇️ ⬇️

.

.

.

.

.

### উত্তর

১. **(খ)।** নিজের মডিউলগুলো আসল রাখলে তাদের জোড়ার ভুল ধরা পড়ে। শুধু সীমানার জিনিস (নেটওয়ার্ক, ডেটাবেস, পেমেন্ট) mock করুন, নইলে টেস্ট ধীর বা অনির্ভরযোগ্য হয়।

২. **201** = সফলভাবে নতুন কিছু তৈরি হয়েছে। **401** = লগইন নেই বা টোকেন ভুল। **404** = খুঁজে পাওয়া যায়নি। **500** = সার্ভারের নিজের সমস্যা।

৩. **getByRole।** এটা ব্যবহারকারী যেভাবে বাটন চেনে (নাম ও ধরন) সেভাবে খোঁজে, তাই ডিজাইন বা HTML গঠন বদলালেও টেস্ট টেকে। nth-child ধরনের locator HTML-এর গঠনের ওপর নির্ভর করে, একটা এলিমেন্ট বাড়লে বা কমলে ভেঙে যায়।

৪. এটা জোর করে ৩ সেকেন্ড অপেক্ষা করে। পেজ আগে তৈরি হলেও সময় নষ্ট হয়, আবার ধীর হলে ৩ সেকেন্ডেও যথেষ্ট না হয়ে টেস্ট flaky হয়। এর বদলে Playwright-এর auto-waiting এবং web-first assertion (await expect(locator).toBeVisible()) ব্যবহার করুন, যেগুলো শর্ত পূরণ না হওয়া পর্যন্ত নিজে থেকে অপেক্ষা করে।

৫. না। এর সাথে পরীক্ষা করুন: (ক) উত্তরের payload-এ প্রয়োজনীয় ফিল্ড আছে এবং সঠিক ধরনের, (খ) negative case, যেমন ভুল ID দিলে 404, ভুল ডেটায় 400, টোকেন ছাড়া 401, (গ) ডেটার মান ঠিক আছে কি না, শুধু ফিল্ড থাকলেই হবে না।`,
    },
  },
  {
    id: "day3-e2e-design",
    title: {
      en: "Day 3 · E2E test design",
      bn: "তৃতীয় দিন · E2E টেস্ট ডিজাইন",
    },
    content: {
      en: `### What is an E2E test?

Before opening a new restaurant, the owner sends a friend in: "Go in, sit down, look at the menu, order, eat, pay." The friend does not check the kitchen's accounting. They see the whole customer experience. An E2E test is that friend.

In plain words: an E2E test starts on the login page and ends with a real result — an order placed, a message sent — while driving the browser like a real user.

### What belongs in E2E? Only the critical path

- Login
- Add a product to the cart
- Checkout and complete the order
- Payment

These are the journeys that would hurt the business most if they broke.

### What does not belong?

Small logic, such as calculating a discount or checking a zip code. Those run in milliseconds as unit tests. Remember the pyramid: many unit tests, a few E2E tests — E2E is slower and more fragile, so keep the count small.

### Happy path first, then a couple of failure paths

For each critical journey, test the main success path first. Then add only the failures a real user hits: wrong password, empty form, declined payment. Do not try to cover every edge case here.

### Rules for a good E2E test

- **One test = one whole journey.** Do not write tiny tests that depend on each other's results.
- **Every test is independent.** If an earlier test fails, the next one still runs.
- **Verify what the user sees:** URL, title, messages, product names and prices.
- **Add checkpoints in the middle**, not only at the end. For example: after login check that the inventory page opened; after adding to cart check that the badge shows 1. Then you know exactly which step broke.`,
      bn: `### E2E টেস্ট কী?

উদাহরণ: নতুন রেস্তোরাঁ খোলার আগে মালিক একজন বন্ধুকে পাঠান: "ঢুকে বসো, মেনু দেখো, অর্ডার দাও, খাও, বিল দাও।" বন্ধু রান্নাঘরের ভেতরের হিসাব দেখে না। সে শুধু একজন গ্রাহকের পুরো অভিজ্ঞতা দেখে। E2E টেস্ট ঠিক এই বন্ধুর মতো।

সহজ কথায়: E2E টেস্ট লগইন পেজ থেকে শুরু হয়ে একটা আসল ফলাফলে শেষ হয় — অর্ডার হওয়া, মেসেজ যাওয়া — আর ব্রাউজার চালায় আসল ব্যবহারকারীর মতো।

### কী E2E-তে রাখবেন? শুধু critical path

- লগইন
- পণ্য কার্টে যোগ করা
- Checkout ও অর্ডার সম্পন্ন করা
- পেমেন্ট

এগুলোই সবচেয়ে গুরুত্বপূর্ণ যাত্রা — এগুলো ভাঙলে ব্যবসার সবচেয়ে বেশি ক্ষতি হয়।

### কী রাখবেন না?

ছোটখাটো লজিক, যেমন ডিসকাউন্টের হিসাব বা জিপ কোড যাচাই। সেটা Unit test-এ মিলিসেকেন্ডে হয়। মনে করুন Testing Pyramid: Unit বেশি, E2E কম — E2E ধীর ও ভঙ্গুর, তাই সংখ্যা কম রাখুন।

### আগে happy path, তারপর কয়েকটা ব্যর্থ পথ

প্রতিটা গুরুত্বপূর্ণ যাত্রার আগে সঠিক পথটা টেস্ট করুন। তারপর শুধু সেই ভুলগুলো যোগ করুন যা আসল ব্যবহারকারী করে — ভুল পাসওয়ার্ড, খালি ফর্ম, পেমেন্ট reject। সব ধরনের edge case এখানে যোগ করার চেষ্টা করবেন না।

### ভালো E2E টেস্টের নিয়ম

- **একটা টেস্ট = একটা পুরো যাত্রা।** ছোট ছোট টেস্ট লিখে একটার ফলাফলের ওপর আরেকটাকে নির্ভর করাবেন না।
- **প্রতিটা টেস্ট স্বাধীন।** আগের টেস্ট ফেল করলেও পরেরটা চলবে।
- **ব্যবহারকারী যা দেখে তাই যাচাই করুন:** URL, শিরোনাম, মেসেজ, পণ্যের নাম ও দাম।
- **ধাপের মাঝে মাঝে যাচাই (checkpoint):** শুধু শেষে নয়। যেমন লগইনের পর দেখুন inventory পেজ খুলেছে কি না, কার্টে পণ্য দেওয়ার পর ব্যাজে ১ দেখাচ্ছে কি না। এতে কোন ধাপে ভেঙেছে সহজে বোঝা যায়।`,
    },
  },
  {
    id: "day3-forms-validation",
    title: {
      en: "Day 3 · Forms & validation",
      bn: "তৃতীয় দিন · ফর্ম ও ভ্যালিডেশন",
    },
    content: {
      en: `A checkout step usually has a form: name, address, zip code. A form test has two sides: valid data must pass, and invalid data must be rejected with a clear message.

### Playwright commands for different inputs

| Input | Command |
| --- | --- |
| Text field | await page.getByLabel('First Name').fill('Sabbir') |
| Dropdown | await page.getByRole('combobox').selectOption('Price (low to high)') |
| Checkbox | await page.getByLabel('Remember me').check() |
| Radio button | await page.getByLabel('Express').check() |
| File upload | await page.getByLabel('Upload').setInputFiles('photo.png') |

**fill()** types text, **check()** ticks a box, **selectOption()** picks a dropdown value, and **setInputFiles()** uploads a file. We use getByLabel first because it matches what the user sees next to the field.

### Run one test with many datasets

Imagine one question sheet taken by ten students. The questions are the same; the answers differ.

~~~ts
const invalidCases = [
  { name: 'empty first name', first: '', last: 'Doe', zip: '1000', error: 'First Name is required' },
  { name: 'empty last name', first: 'John', last: '', zip: '1000', error: 'Last Name is required' },
  { name: 'empty zip', first: 'John', last: 'Doe', zip: '', error: 'Postal Code is required' },
];

for (const c of invalidCases) {
  test('checkout validation: ' + c.name, async ({ page }) => {
    await page.getByLabel('First Name').fill(c.first);
    await page.getByLabel('Last Name').fill(c.last);
    await page.getByLabel('Postal Code').fill(c.zip);
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText(c.error)).toBeVisible();
  });
}
~~~

A single loop creates three independent tests. Each one gets a fresh page from Playwright, so the data of one test cannot affect another.

### What to think about in validation tests

- Empty input
- Very long input
- Special characters (<, >, ', ")
- Spaces only
- Wrong format (email without @, zip code with letters)

Always assert the error message the user actually sees, not just that the page stayed where it was.`,
      bn: `Checkout ধাপে সাধারণত ফর্ম থাকে: নাম, ঠিকানা, জিপ কোড। ফর্ম টেস্টের দুটো দিক আছে: সঠিক ডেটা দিলে কাজ হবে, আর ভুল ডেটা দিলে পরিষ্কার error মেসেজ দেখাবে।

### বিভিন্ন ইনপুটের জন্য Playwright কমান্ড

| ইনপুট | কমান্ড |
| --- | --- |
| টেক্সট ঘর | await page.getByLabel('First Name').fill('Sabbir') |
| ড্রপডাউন | await page.getByRole('combobox').selectOption('Price (low to high)') |
| চেকবক্স | await page.getByLabel('Remember me').check() |
| রেডিও বাটন | await page.getByLabel('Express').check() |
| ফাইল আপলোড | await page.getByLabel('Upload').setInputFiles('photo.png') |

**fill()** লেখা টাইপ করে, **check()** চেকবক্সে টিক দেয়, **selectOption()** ড্রপডাউন থেকে মান বেছে নেয়, আর **setInputFiles()** ফাইল আপলোড করে। আমরা আগে getByLabel ব্যবহার করি, কারণ এটা ঘরের পাশে ব্যবহারকারী যে লেবেল দেখে তার সাথে মেলে।

### একই টেস্ট একাধিক ডেটায় চালানো

উদাহরণ: একই প্রশ্নপত্রে ১০ জন ছাত্র পরীক্ষা দিচ্ছে। প্রশ্ন এক, উত্তর আলাদা।

~~~ts
const invalidCases = [
  { name: 'খালি নাম', first: '', last: 'Doe', zip: '1000', error: 'First Name is required' },
  { name: 'খালি শেষ নাম', first: 'John', last: '', zip: '1000', error: 'Last Name is required' },
  { name: 'খালি জিপ', first: 'John', last: 'Doe', zip: '', error: 'Postal Code is required' },
];

for (const c of invalidCases) {
  test('checkout ভ্যালিডেশন: ' + c.name, async ({ page }) => {
    await page.getByLabel('First Name').fill(c.first);
    await page.getByLabel('Last Name').fill(c.last);
    await page.getByLabel('Postal Code').fill(c.zip);
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText(c.error)).toBeVisible();
  });
}
~~~

একটা for লুপে ৩টা স্বাধীন টেস্ট তৈরি হয়ে গেল। প্রতিটা টেস্ট নতুন পেজ পায়, তাই একটার ডেটা অন্যটাকে প্রভাবিত করতে পারে না।

### ভ্যালিডেশন টেস্টে যা ভাবতে হবে

- খালি ইনপুট
- অতিরিক্ত লম্বা ইনপুট
- স্পেশাল ক্যারেক্টার (<, >, ', ")
- শুধু স্পেস
- ভুল ফরম্যাট (ইমেইলে @ নেই, জিপ কোডে অক্ষর আছে)

সবসময় ব্যবহারকারী যে error মেসেজ দেখে সেটাই যাচাই করুন, শুধু পেজ একই জায়গায় থাকলেই চলবে না।`,
    },
  },
  {
    id: "day3-fixtures-login",
    title: {
      en: "Day 3 · Fixtures & reusable login",
      bn: "তৃতীয় দিন · Fixture ও লগইন পুনরায় ব্যবহার",
    },
    content: {
      en: `**The problem:** copying 10 lines of login code into every test makes the code huge, and every test logs in again from scratch.

**Example:** when you enter the office every day, do you make a new ID card each morning? No. You make it once and show it every day. We do the same here — write the login steps once, then reuse them.

### Solution 1 — beforeEach

~~~ts
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});
~~~

Simple and good for beginners. It still logs in before every test, but you write the steps only once.

### Solution 2 — helper function

~~~ts
import { Page } from '@playwright/test';

async function login(page: Page, user = 'standard_user') {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}
~~~

Now any test can write **await login(page)** — or pass another username when needed.

### Solution 3 — storageState

Log in once, save the session (cookies and local storage) to a file, and every test starts with that session. It never even touches the login page. Large projects use this the most.

### Which one should you use?

| Situation | Use |
| --- | --- |
| Every test in the file needs a logged-in user | beforeEach |
| Only some tests need login, or you need different users | helper function |
| Large suite where login time adds up | storageState |

This lab uses solution 2 because it is easy to read. storageState and the Page Object Model come on Day 4.`,
      bn: `**সমস্যা:** প্রতিটা টেস্টে ১০ লাইন লগইনের কোড লিখলে কোড বিশাল হয়, আর প্রতিটা টেস্ট আবার নতুন করে লগইন করে সময় নষ্ট করে।

**উদাহরণ:** প্রতিদিন অফিসে ঢুকে আপনি কি আবার নতুন করে আইডি কার্ড বানান? না। একবার বানিয়ে প্রতিদিন দেখান। লগইনও একবার লিখে বারবার ব্যবহার করি।

### সমাধান ১: beforeEach দিয়ে সাধারণ লগইন

~~~ts
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});
~~~

সহজ, নতুনদের জন্য ভালো। প্রতিটা টেস্টের আগে লগইন তো হয়ই, তবে ধাপগুলো শুধু একবারই লিখতে হয়।

### সমাধান ২: Helper ফাংশন

~~~ts
import { Page } from '@playwright/test';

async function login(page: Page, user = 'standard_user') {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}
~~~

যে কোনো টেস্টে **await login(page)** লিখলেই হয় — চাইলে অন্য username-ও দিতে পারেন।

### সমাধান ৩: storageState

একবার লগইন করে সেশন (cookie ও local storage) একটা ফাইলে সেভ করুন, তারপর সব টেস্ট সেই সেশন দিয়ে শুরু হয়, লগইন পেজ ছুঁয়েও দেখে না। বড় প্রজেক্টে এটাই সবচেয়ে বেশি ব্যবহৃত হয়।

### কখন কোনটা ব্যবহার করবেন?

| পরিস্থিতি | ব্যবহার করুন |
| --- | --- |
| ফাইলের সব টেস্টে লগইন দরকার | beforeEach |
| কয়েকটা টেস্টে লাগে, বা আলাদা ইউজার চাই | Helper ফাংশন |
| বড় সুটে লগইনের সময় জমা হচ্ছে | storageState |

এই ল্যাবে আমরা সমাধান ২ ব্যবহার করব (পড়তে সহজ)। storageState ও Page Object Model চতুর্থ দিনে দেখব।`,
    },
  },
  {
    id: "day3-debugging",
    title: {
      en: "Day 3 · Debugging: UI Mode, Trace & flaky tests",
      bn: "তৃতীয় দিন · Debugging: UI Mode, Trace ও Flaky test",
    },
    content: {
      en: `When a car stops, a mechanic checks the dashboard lights first, then opens the engine. The error message is your dashboard.

### What to do first

1. Read the error carefully. Which line failed? What was expected, and what was received?
2. Reproduce it by running only that test: npx playwright test login.spec.ts --project=chromium
3. Open the HTML report: npx playwright show-report
4. Run UI Mode: npx playwright test --ui — you can see screenshots before and after every step.
5. Open the Trace Viewer (commands below).

### What is the Trace Viewer?

Think of an airplane black box. While the test runs, Playwright records everything: screenshots of each step, network calls, and console errors. Later you can rewind it like a video and see exactly what happened at a given moment.

~~~bash
npx playwright test --trace on
npx playwright show-report
~~~

Or in playwright.config.ts:

~~~ts
use: {
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
~~~

### Debug mode

~~~bash
npx playwright test --debug
~~~

The browser opens and steps through line by line, like breakpoints.

### Flaky tests: causes and fixes

| Cause | Fix |
| --- | --- |
| waitForTimeout | Auto-wait and web-first assertions |
| Weak locator (nth-child) | getByRole, getByLabel |
| Tests depend on each other's data | Keep every test independent |
| External API is slow or irregular | Mock the network |
| Clicking during animation | Playwright waits, but verify state with expect when needed |

**Popular interview question:** "How do you fix a flaky test?" Structure your answer: (1) reproduce the failure, (2) read the trace, (3) find the root cause — time, data, or locator, (4) fix it. Do not just increase retries to hide it.`,
      bn: `টেস্ট ফেল করলে প্রথম কী করবেন?

**উদাহরণ:** গাড়ি থামলে মেকানিক আগে ড্যাশবোর্ডের লাইট দেখে, তারপর ইঞ্জিন খোলে। Error মেসেজই আপনার ড্যাশবোর্ড।

### ধাপগুলো

1. Error মেসেজ ভালো করে পড়ুন। কোন লাইনে ফেল করেছে, কী আশা ছিল, কী পেয়েছে।
2. শুধু সেই টেস্টটা আবার চালান: npx playwright test login.spec.ts --project=chromium
3. HTML রিপোর্ট দেখুন: npx playwright show-report
4. UI Mode চালান: npx playwright test --ui, যেখানে প্রতিটা ধাপের আগে-পরে স্ক্রিনশট দেখা যায়।
5. Trace Viewer দেখুন (নিচে কমান্ড আছে)।

### Trace Viewer কী?

**উদাহরণ:** বিমান দুর্ঘটনার ব্ল্যাক বক্স। টেস্ট চলার সময় Playwright সবকিছু রেকর্ড করে রাখে: প্রতিটা ধাপের স্ক্রিনশট, নেটওয়ার্ক কল, কনসোল error। পরে আপনি ভিডিওর মতো পেছনে গিয়ে দেখতে পারেন ঠিক কোন মুহূর্তে কী হয়েছিল।

~~~bash
npx playwright test --trace on
npx playwright show-report
~~~

অথবা playwright.config.ts-এ:

~~~ts
use: {
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
~~~

### Debug মোড

~~~bash
npx playwright test --debug
~~~

ব্রাউজার খুলে প্রতিটা লাইনে থেমে থেমে চলে (breakpoint-এর মতো)।

### Flaky test: কারণ ও সমাধান

| কারণ | সমাধান |
| --- | --- |
| waitForTimeout ব্যবহার | Auto-wait ও web-first assertion |
| দুর্বল locator (nth-child) | getByRole, getByLabel |
| টেস্টগুলো একে অপরের ডেটার ওপর নির্ভরশীল | প্রতিটা টেস্ট স্বাধীন রাখুন |
| বাইরের API ধীর বা অনিয়মিত | Network mock করুন |
| অ্যানিমেশন চলার সময় ক্লিক | Playwright নিজেই অপেক্ষা করে, তবু দরকারে expect দিয়ে অবস্থা যাচাই করুন |

**ইন্টারভিউয়ের জনপ্রিয় প্রশ্ন:** "Flaky test কীভাবে ঠিক করেন?" উত্তরের কাঠামো: (১) ফেল পুনরায় ঘটান, (২) Trace দেখুন, (৩) মূল কারণ খুঁজুন (সময় বা ডেটা বা locator), (৪) ঠিক করুন, ঢেকে রাখবেন না। শুধু retries বাড়িয়ে সমস্যা লুকাবেন না।`,
    },
  },
  {
    id: "day3-network-mocking",
    title: {
      en: "Day 3 · Network mocking & slow network",
      bn: "তৃতীয় দিন · Network Mocking ও Slow Network",
    },
    content: {
      en: `In a film shoot, they create fake rain in a studio instead of waiting for real rain. You control when and how much. In Jest we mocked code; in Playwright we mock the browser's network calls. The website thinks the real server replied, but the reply came from you.

### Why do it?

- Test server-down or error states that are hard to create on a real server.
- See the empty-data state.
- Check whether the loading spinner appears on a slow network.
- Reduce dependence on third-party services.

### What the code means

| Piece | Meaning |
| --- | --- |
| page.route('**/api/products', ...) | Catch every request whose URL ends with /api/products |
| route.fulfill(...) | You send the answer — no real server is involved |
| route.continue() | Let the real request go through |
| route.abort() | Block the request completely |

### 1) Fake a successful response

~~~ts
await page.route('**/api/products', (route) =>
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([{ id: 1, name: 'Test Product', price: 10 }]),
  })
);
await page.goto('/');
~~~

### 2) Fake a server error

~~~ts
await page.route('**/api/products', (route) =>
  route.fulfill({ status: 500, body: 'Server error' })
);
await page.goto('/');
await expect(page.getByText('Something went wrong')).toBeVisible();
~~~

### 3) Fake a slow network

~~~ts
await page.route('**/api/products', async (route) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  await route.continue();
});
await page.goto('/');
await expect(page.getByText('Loading...')).toBeVisible();
~~~

The 3-second pause here is intentional — it simulates a slow server. This is different from the waitForTimeout we avoid in assertions: here we create the delay on purpose; there it was a guess for "maybe the element is ready by now".

~~~ts
await page.route('**/api/**', (route) => route.abort());
~~~

**Important rule:** set page.route() before page.goto() or the click. Otherwise the call has already gone to the real server.

**Beginner mistake:** mocking everything. The point of E2E is to test the real system. Mock only where you need to control a state — errors, slow network, or a third-party payment service.`,
      bn: `উদাহরণ: সিনেমার শুটিংয়ে আসল বৃষ্টির জন্য অপেক্ষা না করে স্টুডিওতে নকল বৃষ্টি বানানো হয়। আপনি নিয়ন্ত্রণ করেন কখন, কতটা।

Jest-এ আমরা কোড mock করেছিলাম। Playwright-এ আমরা ব্রাউজারের নেটওয়ার্ক কল mock করি। ওয়েবসাইট মনে করে আসল সার্ভার উত্তর দিচ্ছে, কিন্তু আসলে উত্তর আসছে আপনার কাছ থেকে।

### কেন দরকার?

- সার্ভার ডাউন বা error-এর অবস্থা পরীক্ষা করতে।
- ফাঁকা ডেটার অবস্থা (empty state) দেখতে।
- ধীর নেটওয়ার্কে লোডিং স্পিনার ঠিক আসে কি না দেখতে।
- বাইরের সার্ভিস নির্ভরতা কমাতে।

### কোডের অংশগুলোর মানে

| অংশ | মানে |
| --- | --- |
| page.route('**/api/products', ...) | যে রিকোয়েস্টের URL /api/products দিয়ে শেষ, সবটা ধরুন |
| route.fulfill(...) | উত্তরটা আপনি দিচ্ছেন — আসল সার্ভার জড়িত নেই |
| route.continue() | আসল রিকোয়েস্টটাকে যেতে দিন |
| route.abort() | রিকোয়েস্টটা সম্পূর্ণ বন্ধ করুন |

### ১) নকল উত্তর দেওয়া

~~~ts
await page.route('**/api/products', (route) =>
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([{ id: 1, name: 'Test Product', price: 10 }]),
  })
);
await page.goto('/');
~~~

### ২) সার্ভার error নকল করা

~~~ts
await page.route('**/api/products', (route) =>
  route.fulfill({ status: 500, body: 'Server error' })
);
await page.goto('/');
await expect(page.getByText('Something went wrong')).toBeVisible();
~~~

### ৩) ধীর নেটওয়ার্ক নকল করা

~~~ts
await page.route('**/api/products', async (route) => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  await route.continue();
});
await page.goto('/');
await expect(page.getByText('Loading...')).toBeVisible();
~~~

এখানে ৩ সেকেন্ডের অপেক্ষা ইচ্ছাকৃত — ধীর সার্ভারের ভূমিকা পালন করছে। এটা assertion-এ যে waitForTimeout এড়িয়ে চলি তার থেকে আলাদা: এখানে আমি নিজে বিলম্ব তৈরি করছি, ওখানে ছিল "হয়তো এলিমেন্টটা এখন তৈরি হয়ে গেছে" — একটা অনুমান।

~~~ts
await page.route('**/api/**', (route) => route.abort());
~~~

**ঠিক নিয়ম:** page.route() অবশ্যই page.goto() বা ক্লিকের আগে সেট করতে হয়।

**নতুনদের ভুল:** সবকিছু mock করে ফেলা। E2E টেস্টের মূল উদ্দেশ্য আসল সিস্টেম পরীক্ষা করা। শুধু সেইসব জায়গায় mock করুন যেখানে অবস্থা নিয়ন্ত্রণ করা দরকার।`,
    },
  },
  {
    id: "day3-accessibility",
    title: {
      en: "Day 3 · Accessibility testing",
      bn: "তৃতীয় দিন · Accessibility টেস্টিং",
    },
    content: {
      en: `A shop has stairs but no ramp — a wheelchair user cannot enter. On a website, can blind or keyboard-only users use it? That is accessibility.

### Why it matters

It is a legal requirement in many countries, it grows your audience, and large companies ask about it in interviews.

### Common problems

- Images without alt text (screen readers cannot describe them)
- Low colour contrast (text is hard to read)
- Buttons without a name
- Cannot navigate with the keyboard

### Automatic check with axe

~~~bash
npm install --save-dev @axe-core/playwright
~~~

~~~ts
import AxeBuilder from '@axe-core/playwright';

test('no serious accessibility issues on the home page', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
~~~

### Important limitation

axe finds roughly 30–50% of problems automatically. The rest needs human checking: Tab through the page, listen with a screen reader, and judge whether the wording is clear. So never say "axe passed, so everything is accessible." Say "no issues found by the automatic scan."

**A useful side effect:** the locators you already use — getByRole and getByLabel — only work when elements have proper names and labels. Tests that are easy to write this way are usually easy for everyone to use too.

### A simple keyboard test

~~~ts
await page.keyboard.press('Tab');
await expect(page.getByPlaceholder('Username')).toBeFocused();
~~~`,
      bn: `উদাহরণ: একটা দোকানে সিঁড়ি আছে কিন্তু র‍্যাম্প নেই। হুইলচেয়ারের মানুষ ঢুকতেই পারবে না। ওয়েবসাইটেও দৃষ্টিহীন বা কীবোর্ড-নির্ভর মানুষ ব্যবহার করতে পারবে কি না, সেটাই accessibility।

### কেন দরকার?

অনেক দেশে এটা আইনি বাধ্যবাধকতা, আর এতে ব্যবহারকারীও বাড়ে। বড় কোম্পানির ইন্টারভিউতে প্রায়ই জিজ্ঞেস করা হয়।

### সাধারণ সমস্যা

- ছবির alt টেক্সট নেই
- রঙের কনট্রাস্ট কম
- বাটনের নাম নেই
- কীবোর্ড দিয়ে নেভিগেট করা যায় না

### axe দিয়ে স্বয়ংক্রিয় যাচাই

~~~bash
npm install --save-dev @axe-core/playwright
~~~

~~~ts
import AxeBuilder from '@axe-core/playwright';

test('হোমপেজে গুরুতর accessibility সমস্যা নেই', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
~~~

### গুরুত্বপূর্ণ সীমাবদ্ধতা

axe স্বয়ংক্রিয়ভাবে মোটামুটি ৩০-৫০% সমস্যা ধরে। বাকিটা মানুষের হাতে পরীক্ষা করতে হয়, যেমন Tab চেপে ঘুরে দেখা, স্ক্রিন রিডার দিয়ে শোনা, আর লেখার মানে পরিষ্কার কি না দেখা। তাই "axe পাস করেছে মানে সব ঠিক" বলবেন না — বলুন "স্বয়ংক্রিয় স্ক্যানে কোনো সমস্যা পাওয়া যায়নি"।

**একটা সুবিধা:** আপনি আগে যে getByRole আর getByLabel locator ব্যবহার করেছেন, সেগুলো কাজ করে শুধু তখনই যখন এলিমেন্টের সঠিক নাম আর লেবেল থাকে। যে পেজের টেস্ট সহজে লেখা যায়, সেটা সাধারণত সবার জন্যও ব্যবহারে সহজ।

### সহজ কীবোর্ড টেস্ট

~~~ts
await page.keyboard.press('Tab');
await expect(page.getByPlaceholder('Username')).toBeFocused();
~~~`,
    },
  },
  {
    id: "day3-xss",
    title: {
      en: "Day 3 · Security edge case: XSS",
      bn: "তৃতীয় দিন · Security Edge Case: XSS",
    },
    content: {
      en: `Imagine a suggestion box in your shop. Someone writes: "As soon as you read this note, open the cash drawer." If you follow the instruction without thinking, trouble follows. XSS is exactly that: an attacker writes a script into an input field, and the website runs it as code instead of treating it as plain text.

### The idea of an XSS test

For any input whose text appears later on the page (comment, name, search), try:

~~~text
<script>alert('xss')</script>
~~~

A safe website shows it as plain text; it does not execute it.

### Playwright test

~~~ts
test('a script typed into the input does not run', async ({ page }) => {
  let dialogAppeared = false;
  page.on('dialog', async (dialog) => {
    dialogAppeared = true;
    await dialog.dismiss();
  });

  await page.goto('/search');
  await page.getByRole('searchbox').fill("<script>alert('xss')</script>");
  await page.keyboard.press('Enter');

  expect(dialogAppeared).toBe(false);

  // Safe: the input is shown as plain text, not run as code
  await expect(
    page.getByText("<script>alert('xss')</script>")
  ).toBeVisible();
});
~~~

**Safe vs unsafe:** safe means the characters appear on the page as ordinary text and no dialog opens. Unsafe means a dialog pops up — or something else on the page runs without your permission.

### Ethical rule

Only run these checks on your own project or sites that explicitly allow testing, such as saucedemo or a lab. Testing a live site without permission can be illegal.

**Remember:** React escapes text by default, so XSS is less common. The risk grows when you use dangerouslySetInnerHTML. As a React developer, you can speak about this from real experience in interviews.`,
      bn: `ধরুন আপনার দোকানে একটা সাজেশন বক্স আছে। কেউ কাগজে লিখে দিল "এই কাগজ পড়ার সাথে সাথে ক্যাশ খুলে দিন।" আপনি যদি না ভেবে কাগজের নির্দেশ পালন করেন, বিপদ। XSS ঠিক এমন: হ্যাকার ইনপুট ঘরে ক্ষতিকর স্ক্রিপ্ট লেখে, আর ওয়েবসাইট সেটাকে সাধারণ টেক্সট না ভেবে কোড হিসেবে চালিয়ে ফেলে।

### XSS পরীক্ষার ধারণা

যে ইনপুট ঘরের লেখা পরে পেজে দেখানো হয় (কমেন্ট, নাম, সার্চ), সেখানে এমন কিছু দিন:

~~~text
<script>alert('xss')</script>
~~~

ওয়েবসাইট নিরাপদ হলে এটাকে সাধারণ টেক্সট হিসেবে দেখাবে, কোড হিসেবে চালাবে না।

### Playwright-এ টেস্ট

~~~ts
test('ইনপুটে স্ক্রিপ্ট দিলে তা চলে না', async ({ page }) => {
  let dialogAppeared = false;
  page.on('dialog', async (dialog) => {
    dialogAppeared = true;
    await dialog.dismiss();
  });

  await page.goto('/search');
  await page.getByRole('searchbox').fill("<script>alert('xss')</script>");
  await page.keyboard.press('Enter');

  expect(dialogAppeared).toBe(false);

  // নিরাপদ: ইনপুটটা কোড না হয়ে সাধারণ টেক্সট হিসেবে দেখানো হচ্ছে
  await expect(
    page.getByText("<script>alert('xss')</script>")
  ).toBeVisible();
});
~~~

**নিরাপদ বনা অনিরাপদ:** নিরাপদ মানে অক্ষরগুলো সাধারণ টেক্সট হিসেবে পেজে দেখা যাবে, কোনো ডায়ালগ খুলবে না। অনিরাপদ মানে ডায়ালগ পপ আপ হওয়া — বা আপনার অনুমতি ছাড়াই পেজে কিছু চলে যাওয়া।

### নৈতিক নিয়ম

শুধু নিজের প্রজেক্টে বা যেসব সাইট টেস্টের অনুমতি দেয় (যেমন saucedemo, ল্যাব) সেখানেই এই ধরনের পরীক্ষা করুন। অন্যের লাইভ ওয়েবসাইটে অনুমতি ছাড়া করা বেআইনি হতে পারে।

**মনে রাখুন:** React ডিফল্টে টেক্সট এস্কেপ করে। ঝুঁকি বাড়ে dangerouslySetInnerHTML ব্যবহার করলে। আপনি React ডেভেলপার, তাই ইন্টারভিউতে নিজের অভিজ্ঞতা দিয়ে বলতে পারবেন।`,
    },
  },
  {
    id: "day3-glossary-recap",
    title: {
      en: "Day 3 · Glossary & recap",
      bn: "তৃতীয় দিন · শব্দ ও সারাংশ",
    },
    content: {
      en: `### The words you now know

| Word | Plain meaning |
| --- | --- |
| E2E | The full user journey from start to finish |
| Critical path | The journey the business cannot afford to break |
| Data-driven test | The same test run with several data sets |
| Trace | A black-box recording of everything during a test run |
| Flaky | Passes sometimes, fails other times — same code |
| Network mocking | You answer a browser request instead of the server |
| Accessibility (a11y) | Everyone, including keyboard and screen-reader users, can use the site |
| XSS | A script slipped in through an input and run as code |
| Retry | Running a failed test once more |

### One-minute recap

- E2E = full critical journey; small logic stays in unit tests.
- Happy path first, then only the failures a real user hits.
- Keep tests independent. Reuse login with a helper or storageState.
- When a test fails: read the error → run only that test → UI Mode → Trace Viewer.
- Flaky tests need a root-cause fix, not more retries.
- Set page.route() before goto(): mock, error, slow network, or abort.
- axe finds some issues; keyboard and screen-reader checks find the rest.
- XSS: safe input is shown as text. Test only where you have permission.

### Quick decision guide

| I want to... | Reach for |
| --- | --- |
| Test login → cart → checkout as a user | One E2E test for the whole journey |
| Check three invalid form inputs | A data-driven loop |
| Log in in many tests | A helper function; storageState in big suites |
| See why a test failed | UI Mode or a Trace |
| Force a 500 or a slow server | page.route() with fulfill() or a delay |
| Check keyboard and screen-reader access | axe plus a Tab walkthrough |

**Remember:** few realistic E2E tests, many fast unit tests — and never hide a flaky test with retries.`,
      bn: `### এখন আপনি যে শব্দগুলো জানেন

| শব্দ | সহজ মানে |
| --- | --- |
| E2E | ব্যবহারকারীর পুরো যাত্রা শুরু থেকে শেষ |
| Critical path | ব্যবসার জন্য সবচেয়ে গুরুত্বপূর্ণ যাত্রা, ভাঙলে ক্ষতি বেশি |
| Data-driven test | একই টেস্ট কয়েক রকম ডেটা দিয়ে চালানো |
| Trace | টেস্ট চলার সময়ের ব্ল্যাক-বক্স রেকর্ড |
| Flaky | একই কোড, কখনো পাস কখনো ফেল |
| Network mocking | সার্ভারের বদলে আপনি ব্রাউজারের রিকোয়েস্টের উত্তর দিচ্ছেন |
| Accessibility (a11y) | কীবোর্ড বা স্ক্রিন রিডার ব্যবহারকারীসহ সবাই সাইট চালাতে পারে কি না |
| XSS | ইনপুট দিয়ে স্ক্রিপ্ট ঢুকিয়ে কোড হিসেবে চালানোর আক্রমণ |
| Retry | ফেল করা টেস্ট আবার একবার চালানো |

### এক মিনিটে মনে রাখুন

- E2E = পুরো গুরুত্বপূর্ণ যাত্রা; ছোট লজিক Unit test-এ।
- আগে happy path, তারপর শুধু আসল ব্যবহারকারীর করা ভুলগুলো।
- প্রতিটা টেস্ট স্বাধীন। লগইন বারবার না লিখে helper বা storageState।
- ফেল করলে: error পড়ুন → শুধু সেই টেস্ট চালান → UI Mode → Trace Viewer।
- Flaky test-এর মূল কারণ ঠিক করুন, retries দিয়ে লুকাবেন না।
- goto-এর আগে page.route() সেট করুন: নকল উত্তর, error, ধীর নেটওয়ার্ক বা বন্ধ করা।
- axe কিছু সমস্যা ধরে; বাকিটা কীবোর্ড ও স্ক্রিন রিডার দিয়ে দেখুন।
- XSS: নিরাপদ ইনপুট সাধারণ টেক্সট হিসেবে দেখানো হয়। শুধু অনুমতিপ্রাপ্ত জায়গায় টেস্ট করুন।

### দ্রুত সিদ্ধান্তের টেবিল

| আমি চাই... | ব্যবহার করুন |
| --- | --- |
| লগইন → কার্ট → চেকআউট ব্যবহারকারীর মতো দেখতে | পুরো যাত্রার একটা E2E টেস্ট |
| তিন রকম ভুল ফর্ম ডেটা চেক করতে | data-driven loop |
| অনেক টেস্টে লগইন দরকার | helper; বড় সুটে storageState |
| টেস্ট কেন ফেল করেছে দেখতে | UI Mode বা Trace |
| 500 বা ধীর সার্ভার তৈরি করতে | page.route() + fulfill() বা বিলম্ব |
| কীবোর্ড ও স্ক্রিন রিডারের অ্যাকসেস চেক করতে | axe + Tab দিয়ে ঘুরে দেখা |

**মনে রাখুন:** কয়েকটা বাস্তব E2E, অনেক দ্রুত Unit test — আর flaky test কখনো retry দিয়ে লুকাবেন না।`,
    },
  },
  {
    id: "day3-lab-overview-setup",
    title: {
      en: "Day 3 lab · Goals & setup",
      bn: "তৃতীয় দিনের ল্যাব · লক্ষ্য ও সেটআপ",
    },
    content: {
      en: `### Goals

In this lab you will do five things:

1. Test the full E2E journey from login to completed order.
2. Run the same form validation test with three kinds of data (data-driven).
3. Use page.route() for a fake response, a server error, and a slow network.
4. Run an axe accessibility scan and a keyboard test.
5. Test an XSS edge case, then intentionally break a test and investigate with the Trace Viewer.

It should take about 2.5 to 3 hours. We use saucedemo.com again — it is built for practice, so even XSS-style checks are safe there.

### Folder structure

Continue in the **day2-playwright-lab** folder from Day 2. No new folder is needed.

~~~text
day2-playwright-lab/
├── package.json
├── playwright.config.ts          ← change this
└── tests/
    ├── api.spec.ts               (Day 2)
    ├── login.spec.ts             (Day 2)
    ├── helpers/
    │   └── shop.ts               ← new
    ├── checkout.spec.ts          ← new
    ├── network.spec.ts           ← new
    └── a11y-security.spec.ts     ← new
~~~

### Step 0: setup (10 minutes)

Install the accessibility tool:

~~~bash
cd day2-playwright-lab
npm install --save-dev @axe-core/playwright
~~~

Change the use block in playwright.config.ts:

~~~ts
use: {
  baseURL: 'https://www.saucedemo.com',
  testIdAttribute: 'data-test',
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
},
~~~

**Why testIdAttribute?** By default Playwright's getByTestId looks for data-testid. saucedemo uses data-test, so we tell Playwright which attribute to search. In your own Next.js projects with data-testid, you do not need this line.`,
      bn: `### লক্ষ্য

এই ল্যাবে পাঁচটা কাজ করবেন:

1. লগইন থেকে অর্ডার সম্পন্ন পর্যন্ত পুরো E2E যাত্রা টেস্ট করবেন।
2. একই ফর্ম ভ্যালিডেশন টেস্ট তিন ধরনের ডেটা দিয়ে চালাবেন (data-driven)।
3. page.route() দিয়ে নকল উত্তর, সার্ভার error ও ধীর নেটওয়ার্ক বানাবেন।
4. axe দিয়ে accessibility স্ক্যান ও কীবোর্ড টেস্ট করবেন।
5. XSS edge case টেস্ট করবেন, এবং ইচ্ছা করে টেস্ট ভেঙে Trace Viewer দিয়ে কারণ খুঁজবেন।

সময় লাগবে প্রায় ২.৫ থেকে ৩ ঘণ্টা। আবার saucedemo.com ব্যবহার করব। এটা টেস্ট প্র্যাকটিসের জন্যই বানানো, তাই এখানে XSS ধরনের পরীক্ষাও নিরাপদ।

### ফোল্ডার স্ট্রাকচার

Day 2-এর **day2-playwright-lab** ফোল্ডারেই কাজ চলবে, নতুন ফোল্ডার লাগবে না।

~~~text
day2-playwright-lab/
├── package.json
├── playwright.config.ts          ← বদলাবেন
└── tests/
    ├── api.spec.ts               (Day 2)
    ├── login.spec.ts             (Day 2)
    ├── helpers/
    │   └── shop.ts               ← নতুন
    ├── checkout.spec.ts          ← নতুন
    ├── network.spec.ts           ← নতুন
    └── a11y-security.spec.ts     ← নতুন
~~~

### ধাপ ০: সেটআপ (১০ মিনিট)

accessibility টুল ইনস্টল:

~~~bash
cd day2-playwright-lab
npm install --save-dev @axe-core/playwright
~~~

playwright.config.ts-এর use অংশ বদলান:

~~~ts
use: {
  baseURL: 'https://www.saucedemo.com',
  testIdAttribute: 'data-test',
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
},
~~~

**testIdAttribute কেন দরকার?** Playwright-এর getByTestId ডিফল্টে data-testid অ্যাট্রিবিউট খোঁজে। কিন্তু saucedemo ব্যবহার করে data-test। তাই আমরা Playwright-কে বলে দিচ্ছি কোন নামে খুঁজবে। আপনার নিজের Next.js প্রজেক্টে data-testid থাকলে এই লাইনটা লাগবে না।`,
    },
  },
  {
    id: "day3-lab-helper",
    title: {
      en: "Day 3 lab · Part 1: Reusable helper",
      bn: "তৃতীয় দিনের ল্যাব · পার্ট ১: Helper ফাইল",
    },
    content: {
      en: `### Part 1: helper file (15 minutes)

Instead of writing the same login code again and again, keep it in one place.

**tests/helpers/shop.ts**

~~~ts
import { Page, expect } from '@playwright/test';

// Logs in and lands on the inventory page
export async function login(page: Page, user = 'standard_user') {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);
}

// Adds a product with a specific name to the cart
export async function addToCart(page: Page, productName: string) {
  await page
    .getByTestId('inventory-item')
    .filter({ hasText: productName })
    .getByRole('button', { name: 'Add to cart' })
    .click();
}

// Login, add one product, then reach the checkout form
export async function goToCheckoutForm(page: Page) {
  await login(page);
  await addToCart(page, 'Sauce Labs Backpack');
  await page.getByTestId('shopping-cart-link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(/checkout-step-one/);
}
~~~

**Notice:** earlier we used .first(). After the first product goes into the cart, its button changes to Remove, so the next Add to cart could hit the wrong product. Now .filter({ hasText: ... }) finds the exact product card and clicks the button inside it. Much more reliable.`,
      bn: `### পার্ট ১: Helper ফাইল (১৫ মিনিট)

বারবার একই লগইনের কোড না লিখে এক জায়গায় রাখব।

**tests/helpers/shop.ts**

~~~ts
import { Page, expect } from '@playwright/test';

// লগইন করে inventory পেজে পৌঁছায়
export async function login(page: Page, user = 'standard_user') {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user);
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);
}

// নির্দিষ্ট নামের পণ্য কার্টে যোগ করে
export async function addToCart(page: Page, productName: string) {
  await page
    .getByTestId('inventory-item')
    .filter({ hasText: productName })
    .getByRole('button', { name: 'Add to cart' })
    .click();
}

// লগইন, একটা পণ্য যোগ, কার্ট থেকে checkout ফর্ম পর্যন্ত যায়
export async function goToCheckoutForm(page: Page) {
  await login(page);
  await addToCart(page, 'Sauce Labs Backpack');
  await page.getByTestId('shopping-cart-link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(/checkout-step-one/);
}
~~~

**লক্ষ্য করুন:** আগে .first() দিয়ে প্রথম বাটন চাপতাম। কিন্তু প্রথম পণ্য কার্টে যাওয়ার পর সেই বাটন "Remove" হয়ে যায়, তাই পরের "Add to cart" ভুল পণ্যকে ধরত। এখন .filter({ hasText: ... }) দিয়ে নির্দিষ্ট পণ্যের কার্ড খুঁজে তার ভেতরের বাটন ধরছি। এটা অনেক বেশি নির্ভরযোগ্য।`,
    },
  },
  {
    id: "day3-lab-checkout",
    title: {
      en: "Day 3 lab · Part 2: E2E checkout",
      bn: "তৃতীয় দিনের ল্যাব · পার্ট ২: E2E Checkout",
    },
    content: {
      en: `### Part 2: E2E checkout (45 minutes)

**tests/checkout.spec.ts**

~~~ts
import { test, expect } from '@playwright/test';
import { login, addToCart, goToCheckoutForm } from './helpers/shop';

test.describe('Checkout flow', () => {
  test('full journey: pick products and complete the order', async ({ page }) => {
    await login(page);

    // Step 1: add two products
    await addToCart(page, 'Sauce Labs Backpack');
    await addToCart(page, 'Sauce Labs Bike Light');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

    // Step 2: verify the cart page
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);

    // Step 3: fill the checkout form
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByPlaceholder('First Name').fill('Sabbir');
    await page.getByPlaceholder('Last Name').fill('Chowdhury');
    await page.getByPlaceholder('Zip/Postal Code').fill('1000');
    await page.getByRole('button', { name: 'Continue' }).click();

    // Step 4: verify the totals (29.99 + 9.99 = 39.98, 8% tax = 3.20)
    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.getByText('Item total: $39.98')).toBeVisible();
    await expect(page.getByText('Tax: $3.20')).toBeVisible();
    await expect(page.getByText('Total: $43.18')).toBeVisible();

    // Step 5: complete the order
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(
      page.getByRole('heading', { name: 'Thank you for your order!' })
    ).toBeVisible();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });

  test('sorting: price low to high', async ({ page }) => {
    await login(page);
    await page.getByTestId('product-sort-container').selectOption('Price (low to high)');

    const texts = await page.getByTestId('inventory-item-price').allTextContents();
    const prices = texts.map((t) => Number(t.replace('$', '')));

    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});

// Data-driven: the same test with three kinds of bad data
const invalidCases = [
  { name: 'empty First Name', first: '', last: 'Doe', zip: '1000', error: 'First Name is required' },
  { name: 'empty Last Name', first: 'John', last: '', zip: '1000', error: 'Last Name is required' },
  { name: 'empty Zip Code', first: 'John', last: 'Doe', zip: '', error: 'Postal Code is required' },
];

test.describe('Checkout validation', () => {
  for (const c of invalidCases) {
    test('shows error: ' + c.name, async ({ page }) => {
      await goToCheckoutForm(page);

      await page.getByPlaceholder('First Name').fill(c.first);
      await page.getByPlaceholder('Last Name').fill(c.last);
      await page.getByPlaceholder('Zip/Postal Code').fill(c.zip);
      await page.getByRole('button', { name: 'Continue' }).click();

      await expect(page.getByTestId('error')).toContainText(c.error);
      await expect(page).toHaveURL(/checkout-step-one/);
    });
  }
});
~~~

### What is new here

- **Checkpoints:** there is a verification after each step. When the test breaks, the error tells you which step failed.
- **toHaveText([...]):** checks the text and order of several elements at once.
- **for loop:** one piece of code creates three separately named tests.
- **Sorting test:** instead of hard-coding the order, we verify the list is actually sorted from small to large.

Run it:

~~~bash
npx playwright test checkout.spec.ts --project=chromium
~~~

Expected output:

~~~text
Running 5 tests using 5 workers

  ✓  full journey: pick products and complete the order (3.1s)
  ✓  sorting: price low to high (1.6s)
  ✓  shows error: empty First Name (2.4s)
  ✓  shows error: empty Last Name (2.3s)
  ✓  shows error: empty Zip Code (2.3s)

  5 passed (6s)
~~~

Times and order will differ on your machine. What matters is 5 passed.`,
      bn: `### পার্ট ২: E2E Checkout (৪৫ মিনিট)

**tests/checkout.spec.ts**

~~~ts
import { test, expect } from '@playwright/test';
import { login, addToCart, goToCheckoutForm } from './helpers/shop';

test.describe('Checkout flow', () => {
  test('পুরো যাত্রা: পণ্য বেছে অর্ডার সম্পন্ন করা', async ({ page }) => {
    await login(page);

    // ধাপ ১: দুটো পণ্য কার্টে যোগ
    await addToCart(page, 'Sauce Labs Backpack');
    await addToCart(page, 'Sauce Labs Bike Light');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

    // ধাপ ২: কার্ট পেজ যাচাই
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);

    // ধাপ ৩: checkout ফর্ম পূরণ
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByPlaceholder('First Name').fill('Sabbir');
    await page.getByPlaceholder('Last Name').fill('Chowdhury');
    await page.getByPlaceholder('Zip/Postal Code').fill('1000');
    await page.getByRole('button', { name: 'Continue' }).click();

    // ধাপ ৪: হিসাব যাচাই (29.99 + 9.99 = 39.98, ট্যাক্স ৮% = 3.20)
    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.getByText('Item total: $39.98')).toBeVisible();
    await expect(page.getByText('Tax: $3.20')).toBeVisible();
    await expect(page.getByText('Total: $43.18')).toBeVisible();

    // ধাপ ৫: অর্ডার সম্পন্ন
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(
      page.getByRole('heading', { name: 'Thank you for your order!' })
    ).toBeVisible();

    // কার্ট খালি হয়েছে কি না
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });

  test('পণ্য সাজানো: দাম কম থেকে বেশি', async ({ page }) => {
    await login(page);
    await page.getByTestId('product-sort-container').selectOption('Price (low to high)');

    const texts = await page.getByTestId('inventory-item-price').allTextContents();
    const prices = texts.map((t) => Number(t.replace('$', '')));

    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});

// Data-driven: একই টেস্ট তিন ধরনের ভুল ডেটায়
const invalidCases = [
  { name: 'খালি First Name', first: '', last: 'Doe', zip: '1000', error: 'First Name is required' },
  { name: 'খালি Last Name',  first: 'John', last: '', zip: '1000', error: 'Last Name is required' },
  { name: 'খালি Zip Code',   first: 'John', last: 'Doe', zip: '', error: 'Postal Code is required' },
];

test.describe('Checkout ভ্যালিডেশন', () => {
  for (const c of invalidCases) {
    test('error দেখায়: ' + c.name, async ({ page }) => {
      await goToCheckoutForm(page);

      await page.getByPlaceholder('First Name').fill(c.first);
      await page.getByPlaceholder('Last Name').fill(c.last);
      await page.getByPlaceholder('Zip/Postal Code').fill(c.zip);
      await page.getByRole('button', { name: 'Continue' }).click();

      await expect(page.getByTestId('error')).toContainText(c.error);
      await expect(page).toHaveURL(/checkout-step-one/); // পরের ধাপে যায়নি
    });
  }
});
~~~

### কী কী নতুন

- **Checkpoint:** প্রতিটা ধাপের পরে যাচাই আছে। টেস্ট ভাঙলে error মেসেজেই বোঝা যায় কোন ধাপে ভেঙেছে।
- **toHaveText([...]):** অ্যারে দিয়ে একসাথে একাধিক এলিমেন্টের লেখা ও ক্রম যাচাই করে।
- **for লুপ:** একটা কোড থেকে ৩টা আলাদা টেস্ট তৈরি হয়েছে, আর প্রতিটার নাম আলাদা।
- **সাজানোর টেস্টে নিজস্ব হিসাব:** নির্দিষ্ট ক্রম হার্ডকোড না করে যাচাই করছি যে তালিকাটা নিজেই ছোট থেকে বড় সাজানো।

চালান:

~~~bash
npx playwright test checkout.spec.ts --project=chromium
~~~

প্রত্যাশিত আউটপুট:

~~~text
Running 5 tests using 5 workers

  ✓  [chromium] › checkout.spec.ts › Checkout flow › পুরো যাত্রা: পণ্য বেছে অর্ডার সম্পন্ন করা (3.1s)
  ✓  [chromium] › checkout.spec.ts › Checkout flow › পণ্য সাজানো: দাম কম থেকে বেশি (1.6s)
  ✓  [chromium] › checkout.spec.ts › Checkout ভ্যালিডেশন › error দেখায়: খালি First Name (2.4s)
  ✓  [chromium] › checkout.spec.ts › Checkout ভ্যালিডেশন › error দেখায়: খালি Last Name (2.3s)
  ✓  [chromium] › checkout.spec.ts › Checkout ভ্যালিডেশন › error দেখায়: খালি Zip Code (2.3s)

  5 passed (6s)
~~~

সময় ও ক্রম আপনার পিসিতে আলাদা হবে, আসল জিনিস 5 passed।`,
    },
  },
  {
    id: "day3-lab-network",
    title: {
      en: "Day 3 lab · Part 3: Network mocking",
      bn: "তৃতীয় দিনের ল্যাব · পার্ট ৩: Network Mocking",
    },
    content: {
      en: `### Part 3: network mocking (45 minutes)

saucedemo has no real /api/products, so here we learn the technique. In your own Next.js project the same code works against a real API.

**tests/network.spec.ts**

~~~ts
import { test, expect } from '@playwright/test';
import { login } from './helpers/shop';

test.describe('Network mocking', () => {
  test('fake a successful response (200)', async ({ page }) => {
    // Rule: set the route before goto/click
    await page.route('**/api/products', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ id: 1, name: 'Test Product', price: 10 }]),
      })
    );
    await page.goto('/');

    const data = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return { status: res.status, body: await res.json() };
    });

    expect(data.status).toBe(200);
    expect(data.body[0].name).toBe('Test Product');
  });

  test('fake a server error (500)', async ({ page }) => {
    await page.route('**/api/products', (route) =>
      route.fulfill({ status: 500, body: 'Server error' })
    );
    await page.goto('/');

    const status = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return res.status;
    });

    expect(status).toBe(500);
  });

  test('slow network: 2 second delay', async ({ page }) => {
    await page.route('**/api/slow', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await route.fulfill({ status: 200, body: 'ok' });
    });
    await page.goto('/');

    const start = Date.now();
    await page.evaluate(() => fetch('/api/slow').then((res) => res.status));
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1900);
  });

  test('the page still works when images fail to load', async ({ page }) => {
    await page.route('**/*.{jpg,png}', (route) => route.abort());

    await login(page);

    await expect(
      page.getByTestId('inventory-item-name').filter({ hasText: 'Sauce Labs Backpack' })
    ).toBeVisible();
  });
});
~~~

### What each test teaches

| Test | Real-life use |
| --- | --- |
| Fake 200 | Control the server response to test the frontend |
| Fake 500 | Check whether the app shows an error message |
| Slow network | Check whether the loading spinner appears |
| route.abort() | See whether one failed resource breaks the whole app |

In the slow-network test we wait for fetch to finish and return just the status number — **page.evaluate() cannot return a whole Response object**.

**Good practice:** in your own Next.js project, make a page that fetches /api/products. Mock a 500 there and verify that an error message appears. That is a real experience you can mention in interviews.

Run it:

~~~bash
npx playwright test network.spec.ts --project=chromium
~~~

Expected output: 4 passed.`,
      bn: `### পার্ট ৩: Network Mocking (৪৫ মিনিট)

saucedemo-তে আসল /api/products নেই, তাই এখানে আমরা mock করার কৌশলটা শিখব। নিজের Next.js প্রজেক্টে একই কোড আসল API-র বিরুদ্ধে কাজ করবে।

**tests/network.spec.ts**

~~~ts
import { test, expect } from '@playwright/test';
import { login } from './helpers/shop';

test.describe('Network mocking', () => {
  test('নকল সফল উত্তর (200)', async ({ page }) => {
    // নিয়ম: route সেট করতে হবে goto/ক্লিকের আগে
    await page.route('**/api/products', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ id: 1, name: 'Test Product', price: 10 }]),
      })
    );
    await page.goto('/');

    const data = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return { status: res.status, body: await res.json() };
    });

    expect(data.status).toBe(200);
    expect(data.body[0].name).toBe('Test Product');
  });

  test('নকল সার্ভার error (500)', async ({ page }) => {
    await page.route('**/api/products', (route) =>
      route.fulfill({ status: 500, body: 'Server error' })
    );
    await page.goto('/');

    const status = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return res.status;
    });

    expect(status).toBe(500);
  });

  test('ধীর নেটওয়ার্ক: ২ সেকেন্ড দেরি', async ({ page }) => {
    await page.route('**/api/slow', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await route.fulfill({ status: 200, body: 'ok' });
    });
    await page.goto('/');

    const start = Date.now();
    await page.evaluate(() => fetch('/api/slow').then((res) => res.status));
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1900);
  });

  test('ছবি লোড না হলেও পেজ ব্যবহারযোগ্য থাকে', async ({ page }) => {
    // সব jpg ও png ব্লক
    await page.route('**/*.{jpg,png}', (route) => route.abort());

    await login(page);

    await expect(
      page.getByTestId('inventory-item-name').filter({ hasText: 'Sauce Labs Backpack' })
    ).toBeVisible();
  });
});
~~~

### টেস্টগুলো কী শেখায়

| টেস্ট | বাস্তব জীবনের ব্যবহার |
| --- | --- |
| নকল 200 | সার্ভারের উত্তর নিয়ন্ত্রণ করে ফ্রন্টএন্ড পরীক্ষা |
| নকল 500 | সার্ভার ডাউনে অ্যাপ error দেখায় কি না |
| ধীর নেটওয়ার্ক | লোডিং স্পিনার ঠিক আসে কি না |
| route.abort() | নেটওয়ার্কের একটা অংশ ফেল করলে পুরো অ্যাপ ভেঙে পড়ে কি না |

ধীর নেটওয়ার্ক টেস্টে fetch শেষ হওয়া পর্যন্ত অপেক্ষা করে শুধু status নম্বরটা ফেরত দিচ্ছি — **page.evaluate() পুরো Response অবজেক্ট ফেরত দিতে পারে না**।

**ভালো চর্চা:** নিজের Next.js প্রজেক্টে /api/products থেকে ডেটা এনে তালিকা দেখুন। সেখানে 500 নকল করে যাচাই করুন error মেসেজ আসে কি না। এটাই ইন্টারভিউতে বলার মতো বাস্তব অভিজ্ঞতা।

চালান:

~~~bash
npx playwright test network.spec.ts --project=chromium
~~~

প্রত্যাশিত আউটপুট: 4 passed।`,
    },
  },
  {
    id: "day3-lab-a11y-security",
    title: {
      en: "Day 3 lab · Part 4: Accessibility & XSS",
      bn: "তৃতীয় দিনের ল্যাব · পার্ট ৪: Accessibility ও XSS",
    },
    content: {
      en: `### Part 4: accessibility and XSS (45 minutes)

**tests/a11y-security.spec.ts**

~~~ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { addToCart, login } from './helpers/shop';

test.describe('Accessibility', () => {
  test('run an axe scan and read the report', async ({ page }) => {
    await page.goto('/');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    console.log('Login page violations: ' + results.violations.length);
    for (const v of results.violations) {
      console.log('- [' + v.impact + '] ' + v.id + ': ' + v.help + ' (' + v.nodes.length + ' places)');
    }

    // Learning lab: check that the scan ran successfully
    expect(Array.isArray(results.violations)).toBe(true);
  });

  test('Tab through the form with the keyboard', async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Username').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByPlaceholder('Password')).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Login' })).toBeFocused();
  });
});

test.describe('Security edge case', () => {
  test('a script in the checkout form does not trigger alert (XSS)', async ({ page }) => {
    let dialogAppeared = false;
    page.on('dialog', async (dialog) => {
      dialogAppeared = true;
      await dialog.dismiss();
    });

    await login(page);
    await addToCart(page, 'Sauce Labs Backpack');
    await page.getByTestId('shopping-cart-link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByPlaceholder('First Name').fill("<script>alert('xss')</script>");
    await page.getByPlaceholder('Last Name').fill('<img src=x onerror=alert(1)>');
    await page.getByPlaceholder('Zip/Postal Code').fill('1000');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/checkout-step-two/);
    expect(dialogAppeared).toBe(false);
  });
});
~~~

**An honest note:** I deliberately did not write expect(results.violations).toEqual([]). saucedemo is a demo site and may have real accessibility issues, and I do not know your exact results in advance. The goal here is to learn to read the report. In your own project, use toEqual([]).

Impact levels: minor, moderate, serious, critical. Teams usually fix serious and critical first.

Run it:

~~~bash
npx playwright test a11y-security.spec.ts --project=chromium
~~~

Expected output: 3 passed. The violation list may be different — even zero. What matters is that all three tests pass.`,
      bn: `### পার্ট ৪: Accessibility ও XSS (৪৫ মিনিট)

**tests/a11y-security.spec.ts**

~~~ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { addToCart, login } from './helpers/shop';

test.describe('Accessibility', () => {
  test('axe স্ক্যান চালিয়ে রিপোর্ট পড়ি', async ({ page }) => {
    await page.goto('/');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    console.log('লগইন পেজে violation: ' + results.violations.length + 'টি');
    for (const v of results.violations) {
      console.log('- [' + v.impact + '] ' + v.id + ': ' + v.help + ' (' + v.nodes.length + 'টি জায়গায়)');
    }

    // শেখার ল্যাব: স্ক্যান সফলভাবে চলেছে কি না
    expect(Array.isArray(results.violations)).toBe(true);
  });

  test('কীবোর্ড দিয়ে Tab চেপে ফর্মে ঘোরা যায়', async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Username').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByPlaceholder('Password')).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Login' })).toBeFocused();
  });
});

test.describe('Security edge case', () => {
  test('checkout ফর্মে স্ক্রিপ্ট দিলে alert চলে না (XSS)', async ({ page }) => {
    let dialogAppeared = false;
    page.on('dialog', async (dialog) => {
      dialogAppeared = true;
      await dialog.dismiss();
    });

    await login(page);
    await addToCart(page, 'Sauce Labs Backpack');
    await page.getByTestId('shopping-cart-link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByPlaceholder('First Name').fill("<script>alert('xss')</script>");
    await page.getByPlaceholder('Last Name').fill('<img src=x onerror=alert(1)>');
    await page.getByPlaceholder('Zip/Postal Code').fill('1000');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/checkout-step-two/);
    expect(dialogAppeared).toBe(false);
  });
});
~~~

**একটা সৎ কথা:** axe টেস্টে আমি ইচ্ছা করে violation শূন্য হতে বলিনি। saucedemo একটা ডেমো সাইট, সেখানে কিছু accessibility সমস্যা থাকতেই পারে। এখানে লক্ষ্য হলো রিপোর্ট পড়তে শেখা। নিজের প্রজেক্টে expect(results.violations).toEqual([]) ব্যবহার করবেন।

impact চারটা মাত্রার হয়: minor, moderate, serious, critical। বাস্তবে টিম সাধারণত serious ও critical আগে ঠিক করে।

চালান:

~~~bash
npx playwright test a11y-security.spec.ts --project=chromium
~~~

প্রত্যাশিত আউটপুট: 3 passed। violation-এর তালিকা আলাদা হতে পারে (এমনকি ০ও)। যেটাই আসুক, ৩টা টেস্ট পাস হলেই ল্যাব ঠিক আছে।`,
    },
  },
  {
    id: "day3-lab-run-all",
    title: {
      en: "Day 3 lab · Part 5: Run everything",
      bn: "তৃতীয় দিনের ল্যাব · পার্ট ৫: সব একসাথে চালান",
    },
    content: {
      en: `### Part 5: run everything together

~~~bash
npx playwright test --project=chromium
~~~

Expected final line: **20 passed** — api 4 + login 4 + checkout 5 + network 4 + a11y-security 3.

### Check for flakiness

~~~bash
npx playwright test checkout.spec.ts --project=chromium --repeat-each=5
~~~

Every test runs five times. If it passes every time, the test is stable. This is a simple way to catch flaky tests.`,
      bn: `### পার্ট ৫: সব একসাথে চালান

~~~bash
npx playwright test --project=chromium
~~~

প্রত্যাশিত শেষ লাইন: **20 passed** (api ৪ + login ৪ + checkout ৫ + network ৪ + a11y-security ৩)।

### স্থিতিশীলতা পরীক্ষা (flaky কি না)

~~~bash
npx playwright test checkout.spec.ts --project=chromium --repeat-each=5
~~~

প্রতিটা টেস্ট ৫ বার চলবে। প্রতিবার পাস করলে টেস্ট স্থিতিশীল। এটা flaky টেস্ট ধরার একটা সহজ কৌশল।`,
    },
  },
  {
    id: "day3-lab-trace-debug",
    title: {
      en: "Day 3 lab · Part 6: Break it & read the Trace",
      bn: "তৃতীয় দিনের ল্যাব · পার্ট ৬: ভেঙে Trace দেখুন",
    },
    content: {
      en: `### Part 6: break a test and investigate (30 minutes)

This is the most important part of the lab. Writing tests is useful, but fixing a failed test is what you will do most at work.

1. In checkout.spec.ts, change 'Total: $43.18' to 'Total: $43.19'.
2. Run it with a trace:

~~~bash
npx playwright test checkout.spec.ts --project=chromium --trace on
~~~

3. Read the error. You will see something like:

~~~text
Error: expect(locator).toBeVisible() failed

Locator: getByText('Total: $43.19')
Expected: visible
Timeout: 5000ms
Error: element(s) not found
~~~

From this you learn which locator failed, what was expected, and how long Playwright waited.

4. Open the report:

~~~bash
npx playwright show-report
~~~

Click the failed test, then the Trace tab. On the left are the steps; in the middle are screenshots for each moment. You will see that the page actually showed Total: $43.18.

5. Step through in UI Mode:

~~~bash
npx playwright test checkout.spec.ts --project=chromium --ui
~~~

6. Fix the value and confirm 5 passed again.`,
      bn: `### পার্ট ৬: ইচ্ছা করে ভাঙুন ও Trace Viewer-এ দেখুন (৩০ মিনিট)

এটা এই ল্যাবের সবচেয়ে গুরুত্বপূর্ণ অংশ। টেস্ট লেখার চেয়ে ফেল করা টেস্ট ঠিক করাই কাজে বেশি লাগে।

1. checkout.spec.ts-এ 'Total: $43.18' বদলে 'Total: $43.19' করুন।
2. trace সহ চালান:

~~~bash
npx playwright test checkout.spec.ts --project=chromium --trace on
~~~

3. Error মেসেজ পড়ুন। এরকম কিছু দেখবেন:

~~~text
Error: expect(locator).toBeVisible() failed

Locator: getByText('Total: $43.19')
Expected: visible
Timeout: 5000ms
Error: element(s) not found
~~~

এখান থেকে বোঝা যায় কোন locator, কী আশা ছিল, কত সময় অপেক্ষা করল।

4. রিপোর্ট খুলুন:

~~~bash
npx playwright show-report
~~~

ফেল করা টেস্টে ক্লিক করুন, তারপর Trace ট্যাবে যান। বাঁদিকে প্রতিটা ধাপ, মাঝে সেই মুহূর্তের স্ক্রিনশট। দেখতে পাবেন পেজে আসলে Total: $43.18 লেখা ছিল।

5. UI Mode-এ ধাপে ধাপে দেখুন:

~~~bash
npx playwright test checkout.spec.ts --project=chromium --ui
~~~

6. ঠিক করে আবার চালান এবং 5 passed নিশ্চিত করুন।`,
    },
  },
  {
    id: "day3-lab-challenge-quiz",
    title: {
      en: "Day 3 lab · Challenges & quiz",
      bn: "তৃতীয় দিনের ল্যাব · চ্যালেঞ্জ ও কুইজ",
    },
    content: {
      en: `### Try it yourself (challenges)

1. **Break a locator:** change getByPlaceholder('First Name') to getByPlaceholder('Firstname'). Read the error and explain why it failed after the timeout.
2. **New data-driven case:** fill the form with a very long name, for example 'A'.repeat(300). See what the site does and verify it in a test.
3. **Locked user:** run login(page, 'locked_out_user'). It fails because the helper expects /inventory/. Create a new loginExpectingFailure helper as a solution.
4. **New network case:** block **/*.css with route.abort() and see how the page looks.
5. **Stricter accessibility:** filter axe violations by critical impact and use toEqual([]). Does it pass?
6. **Apply it to your own project:** add data-testid to one of your Next.js pages and write a login test plus a 500-error mock test.
7. Push all code to GitHub and summarize in README.md what this lab covered.

### If something goes wrong

| Problem | Cause & solution |
| --- | --- |
| strict mode violation: locator resolved to 2 elements | The locator matched more than one element. Make it specific with .filter(), .first(), or a better name. |
| getByTestId does not work | Check that testIdAttribute: 'data-test' is set in playwright.config.ts. |
| Cannot find module '@axe-core/playwright' | Run npm install --save-dev @axe-core/playwright. |
| Cannot find module './helpers/shop' | Check the file name and path: tests/helpers/shop.ts. |
| Total/Tax numbers do not match | Read the real numbers in the browser; saucedemo may change. |
| Slow network test fails | Try 1500 instead of 1900 if your machine is slow. |
| Timeout 30000ms exceeded | Slow internet. Retry, or use --workers=1. |

### Quiz (5 questions)

Write your answers first, then check below.

**Q1.** Which is most suitable for an E2E test?
(a) A discount calculation function (b) Login → add product to cart → checkout → complete order (c) A date-formatting function (d) A regex helper

**Q2.** Why must page.route() be set before page.goto()?

**Q3.** When an E2E test fails, which steps do you take to find the cause?

**Q4.** If you set retries: 3 to fix a flaky test, where is the problem?

**Q5.** If axe reports zero violations, can you say the website is fully accessible?

⬇️ ⬇️ ⬇️ Answers below. Try yourself first. ⬇️ ⬇️ ⬇️

.

.

.

.

.

### Answers

1. **(b).** E2E checks the whole user journey and is slow and expensive, so use it only for important business paths. The other three are small logic, better checked in unit tests.
2. During goto the page sends its API call immediately. If you set the route afterwards, the call has already reached the real server, so the mock does not work. Set the route first, then open the page or click.
3. (1) Read the error carefully — which locator and what was expected. (2) Reproduce it by running only that test with --project=chromium. (3) Open the HTML report. (4) Use UI Mode or the Trace Viewer to see screenshots and network calls at that moment. (5) Find the root cause: timing, data, a weak locator, or a real bug. (6) Fix it and verify with --repeat-each.
4. Retries only run the failed test again. The problem stays hidden but is not fixed. The suite becomes slower, and a real bug may "pass sometimes" and go unnoticed. Retry is a last resort — find the cause first.
5. No. Automatic tools catch only part of the problems (roughly 30–50%). Keyboard navigation, screen-reader reading, and clear wording need human checking. Say "no issues found by the automatic scan", not "fully accessible".`,
      bn: `### নিজে করুন (চ্যালেঞ্জ)

1. **Locator ভাঙুন:** getByPlaceholder('First Name') বদলে getByPlaceholder('Firstname') করুন। error মেসেজ পড়ুন এবং বলুন কত সময় পর কেন ফেল করল।
2. **নতুন data-driven কেস:** খুব লম্বা নাম (যেমন 'A'.repeat(300)) দিয়ে ফর্ম পূরণ করুন। সাইট কী করে দেখে টেস্টে যাচাই করুন।
3. **Locked user:** locked_out_user দিয়ে login(page, 'locked_out_user') চালিয়ে দেখুন কেন ফেল করে। ইঙ্গিত: helper-এর ভেতরে toHaveURL(/inventory/) আছে। সমাধান হিসেবে নতুন একটা loginExpectingFailure helper ভাবুন।
4. **নতুন network কেস:** route.abort() দিয়ে **/*.css ব্লক করে দেখুন পেজ কেমন দেখায়।
5. **Accessibility কড়া করুন:** axe টেস্টে critical impact-এর violation ফিল্টার করে toEqual([]) যাচাই করুন। পাস করে, না ফেল করে?
6. **নিজের প্রজেক্টে প্রয়োগ:** আপনার কোনো Next.js প্রজেক্টে data-testid যোগ করে একটা login টেস্ট ও একটা 500-error mock টেস্ট লিখুন।
7. সব কোড GitHub-এ push করুন এবং README.md-তে এই ল্যাবে যা শিখেছেন তা সংক্ষেপে লিখুন।

### সমস্যা হলে

| সমস্যা | কারণ ও সমাধান |
| --- | --- |
| strict mode violation: locator resolved to 2 elements | locator একাধিক এলিমেন্ট ধরেছে। আরও নির্দিষ্ট করুন (.filter(), .first(), বা ভালো নাম)। |
| getByTestId কাজ করছে না | playwright.config.ts-এ testIdAttribute: 'data-test' দিয়েছেন কি না দেখুন। |
| Cannot find module '@axe-core/playwright' | npm install --save-dev @axe-core/playwright চালান। |
| Cannot find module './helpers/shop' | ফাইলের নাম ও পাথ মিলিয়ে দেখুন (tests/helpers/shop.ts)। |
| Total/Tax-এর অঙ্ক মিলছে না | সাইটের আসল সংখ্যা ব্রাউজারে দেখে নিন। saucedemo পরিবর্তিত হলে টেক্সট বদলাতে পারে। |
| ধীর নেটওয়ার্ক টেস্ট ফেল | 1900 বদলে 1500 করে দেখুন, আপনার পিসি ধীর হলে সময় সামান্য আলাদা হতে পারে। |
| Timeout 30000ms exceeded | ইন্টারনেট ধীর। আবার চালান, --workers=1 দিয়ে দেখুন। |

### কুইজ (৫টি প্রশ্ন)

নিজে উত্তর লিখে তারপর নিচে মিলিয়ে দেখুন।

**প্রশ্ন ১:** নিচের কোনটা E2E টেস্টের জন্য সবচেয়ে উপযুক্ত?

(ক) ডিসকাউন্ট হিসাবের ফাংশন (খ) লগইন → কার্টে পণ্য → checkout → অর্ডার সম্পন্ন (গ) তারিখ ফরম্যাট করার ফাংশন (ঘ) একটা regex helper

**প্রশ্ন ২:** page.route() কেন page.goto()-এর আগে সেট করতে হয়?

**প্রশ্ন ৩:** একটা E2E টেস্ট ফেল করলে আপনি কোন কোন ধাপে কারণ খুঁজবেন?

**প্রশ্ন ৪:** একটা flaky টেস্ট ঠিক করতে retries: 3 দিয়ে দিলে সমস্যা কোথায়?

**প্রশ্ন ৫:** axe-এ শূন্য violation এলে কি বলা যায় যে ওয়েবসাইট পুরোপুরি accessible?

⬇️ ⬇️ ⬇️ উত্তর নিচে। আগে নিজে চেষ্টা করুন। ⬇️ ⬇️ ⬇️

.

.

.

.

.

### উত্তর

১. **(খ)।** E2E ব্যবহারকারীর পুরো যাত্রা পরীক্ষা করে এবং ধীর ও ব্যয়বহুল, তাই শুধু ব্যবসার গুরুত্বপূর্ণ পথে ব্যবহার করুন। বাকি তিনটা ছোট লজিক, যা Unit test-এ দ্রুত পরীক্ষা হয়।

২. goto করার সময়ই পেজ API কল পাঠিয়ে দেয়। route পরে সেট করলে কলটা আগেই আসল সার্ভারে চলে যায়, তখন mock কাজ করে না। তাই আগে route সেট করে, তারপর পেজ খুলতে বা ক্লিক করতে হয়।

৩. (১) Error মেসেজ ভালো করে পড়ুন, কোন locator ও কী আশা ছিল। (২) শুধু সেই টেস্টটা --project=chromium দিয়ে আবার চালান। (৩) HTML রিপোর্ট দেখুন। (৪) UI Mode বা Trace Viewer-এ সেই মুহূর্তের স্ক্রিনশট ও নেটওয়ার্ক কল দেখুন। (৫) মূল কারণ খুঁজুন: সময়, ডেটা, দুর্বল locator, নাকি আসল বাগ। (৬) ঠিক করে --repeat-each দিয়ে স্থিতিশীলতা যাচাই করুন।

৪. retries শুধু ফেল করা টেস্ট আবার চালায়, ফলে সমস্যা লুকিয়ে যায় কিন্তু মূল কারণ থেকে যায়। টেস্ট ধীর হয় এবং সত্যিকারের বাগও "মাঝে মাঝে পাস" হয়ে চোখ এড়িয়ে যেতে পারে। Retry শুধু শেষ ভরসা, আগে কারণ খুঁজে ঠিক করা উচিত।

৫. না। axe স্বয়ংক্রিয়ভাবে সব সমস্যার একটা অংশ (মোটামুটি ৩০-৫০%) ধরে। কীবোর্ডে নেভিগেশন, স্ক্রিন রিডারে পড়া, লেখার স্পষ্টতা ইত্যাদি মানুষ হাতে পরীক্ষা না করলে ধরা পড়ে না। তাই বলা উচিত "স্বয়ংক্রিয় স্ক্যানে কোনো সমস্যা পাওয়া যায়নি", "পুরোপুরি accessible" নয়।`,
    },
  },
  {
    id: "day4-pom",
    title: {
      en: "Day 4 · Page Object Model (POM)",
      bn: "চতুর্থ দিন · Page Object Model (POM)",
    },
    content: {
      en: `### The problem

In Day 3 we wrote a login() helper, so the login steps were no longer repeated. But the **locators** are still written directly inside each spec and helper: getByPlaceholder('Username') appears in several files. If a developer changes that placeholder to "Email", you must hunt through the whole tests folder and fix every copy. One small UI change, many file edits — that is the problem POM solves.

**Example:** an address book for a big house. Nobody memorises the address separately; everyone looks it up in the book. When the address changes, you fix only the book. A page object is that address book for one page.

### What POM means

Create one class per page. Keep that page's locators and actions (such as login()) inside it. The test simply calls the class.

Think of two layers:

- **Page class = "how".** Where the elements are, and which steps to perform.
- **Test = "what".** Which data to use, and what result to expect.

Because of this split, a UI change touches one page class, while a business rule change touches one test.

~~~ts
// pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(private page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async goto() { await this.page.goto('/'); }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
~~~

**How to read this class**

- The constructor receives Playwright's **page** and keeps it private — only this class uses it.
- The three **readonly** fields are locators created once, in one place. Readonly means later code cannot accidentally replace them.
- **login()** groups three actions into one meaningful step. A test says login(user, pass) instead of repeating fill, fill, click.
- **goto()** lives here too, because opening this page is part of using the page object.

The test then becomes:

~~~ts
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
await expect(page).toHaveURL(/inventory/);
~~~

For comparison, this is what the test looked like without POM:

~~~ts
await page.goto('/');
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page).toHaveURL(/inventory/);
~~~

Same journey, but the four setup lines are now **await loginPage.login(...)**. When the placeholder changes, you edit LoginPage once and every test keeps working.

### Rules for a good POM

- Locators and actions stay in the page class.
- Assertions (expect) usually stay in the test, not in the page class. The test says "what I expect"; the page class says "how to do it".
- One page = one class (LoginPage, InventoryPage, CartPage, CheckoutPage).
- Name methods in the user's language: addToCart, fillShippingDetails.

### What belongs where

| Put in the page class | Keep in the test |
| --- | --- |
| Locators (getByRole, getByTestId) | Test data (username, product name) |
| Actions (fill, click, goto) | Assertions (expect) |
| Small helpers shared by several tests | The order of steps for this scenario |

**Why assertions stay in the test:** when expect() is buried inside the page class, every test silently reuses the same check and you cannot tell what a test proves just by reading it.

**Beginner mistake:** putting everything into one huge BasePage class. A tiny shared base for things genuinely present on every page (say a logout button in the header) is fine; dumping every locator there just moves the mess. Small, specific classes are better.

**The payoff:** POM does not shorten tests by magic. It turns the cost of a UI change from twenty edits into one.`,
      bn: `### সমস্যা

Day 3-এ আমরা login() helper লিখেছিলাম, তাই লগইনের ধাপগুলো আর বারবার লিখতে হয়নি। কিন্তু **locator**-গুলো এখনো প্রতিটা spec ও helper-এর ভেতরেই সরাসরি লেখা আছে — getByPlaceholder('Username') কয়েকটা ফাইলে দেখা যাবে। ডেভেলপার যদি placeholder বদলে "Email" করে, আপনাকে পুরো tests ফোল্ডার খুঁজে প্রতিটা কপি ঠিক করতে হবে। ছোট একটা UI বদল, কিন্তু অনেক ফাইলে এডিট — POM ঠিক এই সমস্যার সমাধান করে।

**উদাহরণ:** একটা বড় বাড়ির ঠিকানার খাতা। সবাই নিজের মনে ঠিকানা মুখস্থ না রেখে খাতায় দেখে। ঠিকানা বদলালে শুধু খাতা ঠিক করলেই হয়। Page object হলো ঠিক একটা পেজের জন্য এই ঠিকানার খাতা।

### POM মানে

প্রতিটা পেজের জন্য একটা class বানান। সেখানে ওই পেজের locator ও কাজ (যেমন login()) থাকবে। টেস্ট শুধু সেই class ডাকবে।

দুটো স্তর ভাবুন:

- **Page class = "কীভাবে"।** এলিমেন্টগুলো কোথায়, আর কোন কোন ধাপ করা হবে।
- **টেস্ট = "কী"।** কোন ডেটা দেবেন, আর কী ফলাফল আশা করবেন।

এই ভাগের কারণে UI বদলালে শুধু page class-এ, আর ব্যবসার নিয়ম বদলালে শুধু টেস্টে হাত দিতে হয়।

~~~ts
// pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(private page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async goto() { await this.page.goto('/'); }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
~~~

**এই class কীভাবে পড়বেন**

- Constructor Playwright-এর **page** নেয় আর সেটা private রাখে — শুধু এই class-এই সেটা ব্যবহার হয়।
- তিনটে **readonly** field হলো locator, একবারেই এক জায়গায় তৈরি। Readonly মানে পরের কোড সেটি ভুল করে বদলাতে পারবে না।
- **login()** তিনটে কাজকে একটা অর্থবহ ধাপে বাঁধে। টেস্টে fill, fill, click বারবার লিখবার বদলে শুধু login(user, pass) লেখা হয়।
- **goto()**-ও এখানে আছে, কারণ এই পেজে যাওয়াও page object-এর একটা অংশ।

টেস্ট তখন এরকম হয়:

~~~ts
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
await expect(page).toHaveURL(/inventory/);
~~~

তুলনা করুন, POM ছাড়া টেস্টটা এরকম ছিল:

~~~ts
await page.goto('/');
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page).toHaveURL(/inventory/);
~~~

একই যাত্রা, তবে ওই চার লাইন এখন **await loginPage.login(...)**। placeholder বদলালে শুধু LoginPage-এ একবার এডিট করলেই সব টেস্ট চলবে।

### ভালো POM-এর নিয়ম

- Locator ও কাজ page class-এ থাকবে।
- Assertion (expect) সাধারণত টেস্টে থাকবে, page class-এ নয়। কারণ টেস্ট বলে "কী আশা করি", page class বলে "কীভাবে করি"।
- একটা পেজ = একটা class (LoginPage, InventoryPage, CartPage, CheckoutPage)।
- Method-এর নাম ব্যবহারকারীর ভাষায় (addToCart, fillShippingDetails)।

### কী কোথায় রাখবেন

| Page class-এ রাখুন | টেস্টে রাখুন |
| --- | --- |
| Locator (getByRole, getByTestId) | টেস্ট ডেটা (username, পণ্যের নাম) |
| কাজ (fill, click, goto) | Assertion (expect) |
| কয়েকটা টেস্টে ব্যবহৃত ছোট helper | এই scenario-র ধাপের ক্রম |

**Assertion টেস্টে কেন:** expect() page class-এ চলে গেলে প্রতিটা টেস্ট চুপচাপ একই চেক আবার ব্যবহার করে, আর টেস্ট পড়ে বোঝা যায় না সেটা আসলে কী প্রমাণ করছে।

**নতুনদের ভুল:** সবকিছু একটা বিশাল BasePage class-এ ঢুকিয়ে ফেলা। সব পেজে থাকা জিনিসের জন্য (যেমন header-এ logout বাটন) একটা ছোট shared base ঠিক আছে; কিন্তু সব locator সেখানে ঢেলে দিলে শুধু গন্ডগোলের জায়গা বদলায়। ছোট, নির্দিষ্ট class ভালো।

**সুবিধা:** POM জাদু করে টেস্ট ছোট করে না। সেটা করে UI-র একটা ছোট বদলকে ২০টা এডিট থেকে ১টায় নামিয়ে আনে।`,
    },
  },
  {
    id: "day4-fixtures-storage",
    title: {
      en: "Day 4 · Fixtures & storageState",
      bn: "চতুর্থ দিন · Fixture ও storageState",
    },
    content: {
      en: `### Fixture

**Example:** when you sit down at a restaurant, the waiter puts water and the menu on the table without you asking. You did not request it, but it is there before you need it. A fixture is exactly that: something prepared — and cleaned up — automatically for a test.

Playwright's **page** and **request** are built-in fixtures. Playwright creates a fresh one for every test and closes it afterwards, so you never write that setup code yourself. You can build your own fixtures on top of them:

~~~ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
});
export { expect } from '@playwright/test';
~~~

Save this in **tests/fixtures.ts**. From then on, tests import **test** from that file instead of from '@playwright/test':

~~~ts
import { test, expect } from '../fixtures';

test('a logged-in user sees the inventory', async ({ page, loginPage }) => {
  // loginPage.goto() has already run before this line
  await expect(page).toHaveURL(/inventory/);
});
~~~

**The use() line is the key.** Code **before** use() is setup — it runs before the test. Code **after** use() is teardown — it runs afterwards, even if the test failed:

~~~ts
loginPage: async ({ page }, use) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await use(loginPage);          // the test runs here
  await page.close();            // teardown
},
~~~

A fixture lives for **one test** by default. Each test gets a fresh object, so state cannot leak from one test into another. In our fixture we only open the page; add loginPage.login(...) here if every test in the file needs a logged-in user — but for a large suite prefer storageState below.

### Which one solves which problem?

| Tool | Removes | Logs in per test? |
| --- | --- | --- |
| Helper function | Repeated code | Yes |
| Fixture | Repeated setup and teardown wiring | Yes, unless you add login to it |
| storageState | The login itself | No — tests start with a session |

### storageState

**Example:** make an ID card once at the office and show it every day instead of making a new one daily.

With a helper, every test still opens the login page and types credentials. That is a second or two, multiplied by 100 tests. With **storageState**, you log in **once**, save the session (cookies and localStorage) to a JSON file, and every later test starts already logged in — no login page, no typing.

**Step 1 — a setup test saves the session**

~~~ts
// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('log in and save the session', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: authFile });
});
~~~

That last line is the whole trick: it writes the browser's current cookies and localStorage to disk.

**Step 2 — other tests reuse the file**

~~~ts
{
  name: 'chromium-auth',
  testMatch: '**/authed/**/*.spec.ts',
  dependencies: ['setup'],
  use: {
    ...devices['Desktop Chrome'],
    storageState: 'playwright/.auth/user.json',
  },
},
~~~

**dependencies: ['setup']** makes Playwright run the setup project first, once, then run this project. Tests in the authed folder contain no login code at all — they simply arrive logged in.

**Three rules to remember**

- **Never commit the session file.** It holds a real cookie; anyone with it can enter as that user. Add **playwright/.auth/** to .gitignore.
- **Do not use it for login tests.** A wrong-password test or a "login page works" test must start with no session, or it proves nothing. Keep those in the normal project.
- **Sessions expire.** If authed tests suddenly report "not logged in", delete the file and rerun setup. For several roles (admin, buyer), save one file per role instead of sharing one.`,
      bn: `### Fixture

**উদাহরণ:** রেস্তোরাঁয় বসলে ওয়েটার নিজে থেকে টেবিলে পানি ও মেনু রেখে যায়। আপনি চাইতে হয় না, কিন্তু দরকারের আগেই সেটা থাকে। Fixture ঠিক তেমনি: টেস্টের জন্য আগে থেকে তৈরি — এবং শেষে পরিষ্কার — করা জিনিস।

Playwright-এর **page** ও **request** বিল্ট-ইন fixture। প্রতিটা টেস্টের জন্য নতুন করে তৈরি হয় আর শেষে বন্ধ হয়ে যায় — আপনাকে সেই কোড লিখতে হয় না। আপনি এগুলোর ওপর ভিত্তি করে নিজের fixture বানাতে পারেন:

~~~ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
});
export { expect } from '@playwright/test';
~~~

এই কোড **tests/fixtures.ts**-এ রাখুন। এরপর থেকে টেস্টে '@playwright/test' বদলে এই ফাইল থেকে **test** import করবেন:

~~~ts
import { test, expect } from '../fixtures';

test('লগইন করা ইউজার inventory দেখে', async ({ page, loginPage }) => {
  // এই লাইনের আগেই loginPage.goto() চলে গেছে
  await expect(page).toHaveURL(/inventory/);
});
~~~

**use() লাইনটা হলো মূল বিষয়।** use()-এর **আগের** কোড হলো setup — টেস্টের আগে চলে। use()-এর **পরের** কোড হলো teardown — টেস্ট শেষে চলে, এমনকি টেস্ট ফেল করলেও:

~~~ts
loginPage: async ({ page }, use) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await use(loginPage);          // টেস্ট এখানে চলে
  await page.close();            // teardown
},
~~~

Default-এ একটা fixture থাকে **একটা টেস্টের** জন্য। প্রতিটা টেস্ট নতুন object পায়, তাই একটার অবস্থা অন্যটাতে যেতে পারে না। আমাদের fixture শুধু পেজ খোলে; ফাইলের সব টেস্টের লগইন লাগলে এখানে loginPage.login(...) যোগ করতে পারেন — তবে বড় সুটে নিচের storageState ভালো।

### কোনটা কোন সমস্যার সমাধান করে?

| টুল | কী বাদ দেয় | প্রতি টেস্টে লগইন হয়? |
| --- | --- | --- |
| Helper ফাংশন | বারবার লেখা কোড | হ্যাঁ |
| Fixture | বারবার setup/teardown-এর কাঠামো | হ্যাঁ (লগইন যোগ না করলে) |
| storageState | লগইনটাই | না — টেস্ট সেশন নিয়েই শুরু হয় |

### storageState

**উদাহরণ:** অফিসে একবার আইডি কার্ড বানিয়ে প্রতিদিন দেখান, রোজ নতুন করে বানান না।

Helper-এর সাথে প্রতিটা টেস্ট আবার লগইন পেজ খুলে পাসওয়ার্ড টাইপ করে। ১০০টা টেস্টে সেটা কয়েক মিনিট হয়ে যায়। **storageState**-এ আপনি একবার লগইন করে সেশন (cookie ও localStorage) একটা JSON ফাইলে সেভ করুন; পরের সব টেস্ট লগইন করা অবস্থায় শুরু হয় — লগইন পেজও দেখে না।

**ধাপ ১ — setup টেস্ট সেশন সেভ করে**

~~~ts
// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('লগইন করে সেশন সেভ করুন', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: authFile });
});
~~~

শেষ লাইনেই কাজটা হয়: ব্রাউজারের বর্তমান cookie ও localStorage ফাইলে লেখা হয়।

**ধাপ ২ — বাকি টেস্ট সেই ফাইল ব্যবহার করে**

~~~ts
{
  name: 'chromium-auth',
  testMatch: '**/authed/**/*.spec.ts',
  dependencies: ['setup'],
  use: {
    ...devices['Desktop Chrome'],
    storageState: 'playwright/.auth/user.json',
  },
},
~~~

**dependencies: ['setup']** মানে Playwright আগে setup project একবার চালায়, তারপর এই project-এর টেস্টগুলো। authed ফোল্ডারের টেস্টে কোনো লগইন কোডই থাকে না — সরাসরি লগইন করা অবস্থায় পৌঁছে যায়।

**মনে রাখার তিনটি নিয়ম**

- **সেশন ফাইল কখনো commit করবেন না।** এতে আসল cookie থাকে — যার কাছে সেটা আছে সে সেই ইউজার হিসেবে ঢুকতে পারে। .gitignore-এ **playwright/.auth/** যোগ করুন।
- **লগইন টেস্টে ব্যবহার করবেন না।** ভুল পাসওয়ার্ড বা "লগইন পেজ কাজ করে" — এসব টেস্ট সেশন ছাড়া শুরু হতেই হবে, নাহলে কিছুই প্রমাণ হয় না। এগুলো সাধারণ project-এ রাখুন।
- **সেশনের মেয়াদ শেষ হয়।** হঠাৎ authed টেস্টে "লগইন নেই" বললে ফাইলটা মুছে setup আবার চালান। একাধিক রোলে (admin, buyer) এক ফাইল শেয়ার না করে প্রতি রোলে আলাদা ফাইল রাখুন।`,
    },
  },
  {
    id: "day4-cicd",
    title: {
      en: "Day 4 · CI/CD & GitHub Actions",
      bn: "চতুর্থ দিন · CI/CD ও GitHub Actions",
    },
    content: {
      en: `**Example:** at school the teacher checks every notebook when it is submitted, so mistakes are caught. But what if the teacher is on leave? CI is an automatic teacher that runs the tests every time someone submits code.

### Key words

| Word | Meaning |
| --- | --- |
| CI (Continuous Integration) | Build and tests run automatically on every push or pull request |
| CD (Continuous Delivery/Deployment) | After tests pass, deployment happens automatically |
| GitHub Actions | GitHub's built-in CI tool, usable on the free plan with limits |

**Why it matters:** it removes the "works on my machine" problem. Broken code gets a red signal before it is merged — provided the team actually treats a red check as a reason to block the merge (that is called branch protection).

### How the pieces fit

| Piece | What it is |
| --- | --- |
| Workflow | One YAML file in .github/workflows/ — the whole automation |
| Job | One independent machine (here: **test**) |
| Step | One command inside the job — checkout, install, test, upload |

A push triggers the workflow, the workflow starts the job, and the job runs its steps in order. If a step fails, the job turns red and later steps are skipped — except steps with an **if:** condition, such as the report upload below.

### Workflow file (.github/workflows/playwright.yml)

~~~yaml
name: Playwright Tests
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --project=chromium
      - uses: actions/upload-artifact@v4
        if: \${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
~~~

### What the lines mean

- **on:** when it runs (push or pull request).
- **runs-on:** which machine (GitHub's Linux server).
- **actions/checkout@v4** copies your repository onto that machine. Without it there is no code to test.
- **setup-node@v4** installs Node; keep the version in step with your local one.
- **npm ci:** installs exact versions from package-lock.json — more reliable in CI than npm install.
- **playwright install --with-deps** installs the browser **and** its system libraries. A fresh Linux machine has neither.
- **if: !cancelled()** on the upload step means "save the report even when tests fail" — exactly when you need it. Open the Actions tab, select the run, and download the artifact.
- **name/path** under upload-artifact decides what is stored and how the download is labelled.

### Good config for CI

~~~ts
// playwright.config.ts
forbidOnly: !!process.env.CI,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 1 : undefined,
~~~

**What each line protects**

| Line | Why it is there |
| --- | --- |
| forbidOnly | A forgotten test.only would skip every other test; in CI that must be refused outright |
| retries: 2 | CI machines are slower, so a retry separates a timing fluke from a real failure. It does **not** fix flakiness — investigate the trace |
| workers: 1 | One worker avoids CPU overload and database fights on a small CI machine |

**process.env.CI** is set automatically by GitHub Actions. Locally it is empty, so the same config behaves differently: zero retries and all workers. That is one reason a failure can appear only in CI.

**Secrets rule:** never write passwords or API keys in code. Store them in GitHub → Settings → Secrets and use \${{ secrets.NAME }} in the workflow. Secrets are masked in logs, but do not print them back yourself.

### When CI fails but your machine passes

1. Download the **playwright-report** artifact and open the failing trace — that is the fastest source of truth.
2. Check the obvious differences: timezone, locale, screen size, environment variables, external services.
3. Re-run locally with one worker: **npx playwright test --workers=1 --project=chromium**.
4. Only then call it flakiness — and fix the cause instead of raising retries.

**Popular interview question:** "Why do tests pass locally but fail in CI?" Give the list above, then add: "I would look at the trace from the artifact first, because it shows exactly what the browser saw on that machine."`,
      bn: `**উদাহরণ:** স্কুলে প্রতিটা খাতা জমা দেওয়ার সময় শিক্ষক নিজে চেক করেন, তাই ভুল ধরা পড়ে। কিন্তু শিক্ষক ছুটিতে গেলে? CI হলো একটা স্বয়ংক্রিয় শিক্ষক, যে প্রতিবার কেউ কোড জমা দিলে টেস্ট চালিয়ে দেখে।

### শব্দ

| শব্দ | মানে |
| --- | --- |
| CI (Continuous Integration) | প্রতিবার কোড push বা pull request করলে স্বয়ংক্রিয়ভাবে বিল্ড ও টেস্ট চলে |
| CD (Continuous Delivery/Deployment) | টেস্ট পাস করলে স্বয়ংক্রিয়ভাবে ডেপ্লয়ের ব্যবস্থা |
| GitHub Actions | GitHub-এর নিজস্ব CI টুল, ফ্রি প্ল্যানেও ব্যবহার করা যায় (সীমা সহ) |

**কেন দরকার?** "আমার পিসিতে চলে" সমস্যা দূর হয়। কেউ ভাঙা কোড মার্জ করতে গেলে আগেই লাল সংকেত পায় — তবে শর্ত হলো টিম সত্যিই সেই লাল চেককে মার্জ বন্ধ করার কারণ হিসেবে দেখবে (এটা বলা হয় branch protection)।

### অংশগুলো কীভাবে মিলে চলে

| অংশ | কী |
| --- | --- |
| Workflow | .github/workflows/-এ একটা YAML ফাইল — পুরো অটোমেশন |
| Job | একটা স্বাধীন মেশিন (এখানে **test**) |
| Step | job-এর ভেতরের একটা কমান্ড — checkout, install, test, upload |

push করলে workflow চলে, workflow job শুরু করে, job পর্যায়ক্রমে step গুলো চালায়। কোনো step ফেল করলে job লাল হয় পরের step গুলো এড়িয়ে যায় — তবে **if:** শর্তযুক্ত step (যেমন নিচের রিপোর্ট আপলোড) চলে।

### ওয়ার্কফ্লো ফাইল (.github/workflows/playwright.yml)

~~~yaml
name: Playwright Tests
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --project=chromium
      - uses: actions/upload-artifact@v4
        if: \${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
~~~

### লাইনগুলোর মানে

- **on:** = কখন চলবে (push বা pull request)।
- **runs-on:** কোন মেশিনে (GitHub-এর Linux সার্ভার)।
- **actions/checkout@v4** রেপোটাকে ওই মেশিনে নামিয়ে আনে। এটা না থাকলে টেস্ট করার কোডই নেই।
- **setup-node@v4** Node ইনস্টল করে; ভার্সন আপনার লোকালের সাথে মেলানো ভালো।
- **npm ci** = package-lock.json অনুযায়ী হুবহু একই ভার্সন ইনস্টল (npm install-এর চেয়ে CI-তে নির্ভরযোগ্য)।
- **playwright install --with-deps** ব্রাউজার **ও** তার সিস্টেম লাইব্রেরি ইনস্টল করে। নতুন Linux মেশিনে দুটোই থাকে না।
- **if: !cancelled()** মানে "টেস্ট ফেল করলেও রিপোর্ট সেভ কর" — যেটা আসলেই তখন দরকার। Actions tab → নির্দিষ্ট run → artifact ডাউনলোড করুন।
- **name/path** অংশ ঠিক করে কী সেভ হবে আর ডাউনলোডের নাম কী হবে।

### CI-এর জন্য ভালো config

~~~ts
// playwright.config.ts
forbidOnly: !!process.env.CI,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 1 : undefined,
~~~

**প্রতিটা লাইন কী বাঁচায়**

| লাইন | কারণ |
| --- | --- |
| forbidOnly | ভুল করে রেখে দেওয়া test.only বাকি সব টেস্ট এড়িয়ে যায়; CI-তে এটা আটকাতেই হবে |
| retries: 2 | CI মেশিন ধীর, তাই retry সময়জনিত হিড়ক আর আসল ফেলকে আলাদা করে। এটা flakiness ঠিক করে না — trace দেখে কারণ খুঁজুন |
| workers: 1 | ছোট CI মেশিনে CPU ও ডাটাবেসের চাপ কমায় |

**process.env.CI** GitHub Actions নিজে থেকে সেট করে। লোকালে এটা থাকে না, তাই একই config-এর আচরণ আলাদা: retry ০ আর সব worker চলে। কাজেই কোনো ফেল শুধু CI-তেই দেখা যেতে পারে।

**Secret রাখার নিয়ম:** পাসওয়ার্ড বা API key কোডে লিখবেন না। GitHub-এর Settings → Secrets-এ রাখুন, আর ওয়ার্কফ্লোতে \${{ secrets.NAME }} দিয়ে ব্যবহার করুন। লগে secret মাস্ক করা হয়, তবে নিজে সেটা আবার print করবেন না।

### লোকালে পাস, CI-তে ফেল — করণীয়

1. **playwright-report** artifact ডাউনলোড করে ফেল করা trace খুলুন — এটা সবচেয়ে নির্ভরযোগ্য তথ্য।
2. স্পষ্ট পার্থক্য দেখুন: সময়ক্ষেত্র, ভাষা, স্ক্রিন সাইজ, environment variable, বাইরের সার্ভিস।
3. এক worker দিয়ে লোকালে আবার চালান: **npx playwright test --workers=1 --project=chromium**।
4. তারপরই flakiness বলুন — retry বাড়ানোর বদলে কারণ ঠিক করুন।

**ইন্টারভিউয়ের জনপ্রিয় প্রশ্ন:** "টেস্ট লোকালে পাস করে কিন্তু CI-তে ফেল করে, কেন?" উপরের তালিকা দিন, তারপর যোগ করুন: "আমি আগে artifact-এর trace দেখব, কারণ সেটা ওই মেশিনে ব্রাউজার ঠিক কী দেখেছিল তা দেখায়।"`,
    },
  },
  {
    id: "day4-ai-testing",
    title: {
      en: "Day 4 · AI-assisted testing & self-healing",
      bn: "চতুর্থ দিন · AI-সহায়তায় টেস্টিং ও Self-healing",
    },
    content: {
      en: `**Example:** AI is a fast but new assistant. It makes a great draft, but it also makes mistakes. The final responsibility is yours, because you know the real business rules.

AI has never seen your application, your data, or your users. It predicts what a *typical* Playwright test looks like. That makes it excellent for the first 80% and unreliable for the last 20% — the part that decides whether the test actually proves anything.

### How AI helps with testing

| Task | How |
| --- | --- |
| Test case list | Give the feature description and ask for cases including edge cases |
| First draft | Ask it to write a Playwright test |
| Locator discovery | Give it the page HTML and ask for a good locator |
| Debugging | Share the error and trace, then ask for the cause |
| Test data | Ask for varied data sets |

Playwright also has AI-connected tools such as Playwright MCP, which lets an AI drive the browser. This area changes quickly, so check playwright.dev docs before the lab to see what exists now.

### Ask well, get well

| Vague prompt | Better prompt |
| --- | --- |
| Write a test for login | Write a Playwright test for saucedemo login: fill placeholders Username and Password, click the Login button, expect URL /inventory/. Use getByPlaceholder and getByRole; no waitForTimeout |
| Fix my test | This locator timed out after 30 s: [error]. Here is the HTML: [snippet]. Suggest a getByRole locator and explain why it is stable |
| Give me test data | Give five checkout data sets: one valid, two with a missing field, one very long name, one with special characters |

The better prompts contain **facts from the page** (labels, roles, URLs) and **your rules** (which locators are allowed, what to avoid). Garbage in, garbage out.

### Always verify in an AI draft

- **Real business rules:** AI may guess Total: $43.18. Check the real site.
- **Weak locators:** AI sometimes writes nth-child or CSS. Replace with getByRole.
- **waitForTimeout:** it often appears in AI code. Remove it.
- **Weak assertions:** a test may pass without checking anything meaningful.
- **Run it yourself:** never commit AI-written tests without running them.
- **Secrets:** do not give AI real passwords, company code, or user data.

### A real cleanup example

An AI draft often looks like this:

~~~ts
await page.locator('div.container > div:nth-child(3) > button').click();
await page.waitForTimeout(2000);
await expect(page.locator('.total')).toBeVisible();
~~~

What is wrong: the locator depends on position and CSS classes, the two-second sleep is a guess, and "is visible" does not check the amount. After your review:

~~~ts
await page.getByRole('button', { name: 'Checkout' }).click();
await expect(page.getByTestId('total')).toHaveText('Total: ' + expectedTotal);
~~~

Same intent, but now the test fails loudly when the total is wrong instead of passing silently. The **expectedTotal** comes from the real site — never from a number the AI invented.

### What is self-healing?

**Problem:** the UI changes, a locator breaks, the test fails, and a human has to fix it.

**Idea:** a self-healing tool tries alternatives when a locator is missing — text, position, nearby elements — and keeps the test running. Many paid tools claim this.

**Example:** if a postman cannot find the "Sabbir Villa" nameplate, he guesses from the blue gate and the corner shop. Usually right, but sometimes he reaches the wrong house.

**Risk (good to mention in interviews):** the tool may click the wrong element and report "pass", hiding a real bug. Self-healing results still need human review.

**Better approach:** use stable locators from the start (getByRole, getByTestId), so healing is rarely needed. If healing happens, a human verifies and makes a permanent fix.

### A healthy workflow with AI

1. **Draft** — ask for the test or locator, giving it real page details.
2. **Run** — execute it locally. If it fails, read the error yourself; do not just ask AI to "make it pass".
3. **Review** — replace weak locators, delete sleeps, strengthen assertions, verify real data.
4. **Commit** — only once it passes and you understand every line.

**Rule for healing:** if a tool silently swaps a locator, the run report should say so. A "pass" reached by guessing is not evidence. Treat every healed run as a signal to update the page object, not as a success to ignore.

**Interview answer:** "AI speeds up my test writing, but I run and review every test myself. Self-healing is convenient, but it can hide bugs by picking the wrong element, so I prefer stable locators first."`,
      bn: `**উদাহরণ:** AI হলো একজন দ্রুত কিন্তু নতুন সহকারী। সে খসড়া চমৎকার বানায়, কিন্তু ভুলও করে। চূড়ান্ত দায়িত্ব আপনার, কারণ আপনি জানেন ব্যবসার আসল নিয়ম কী।

AI কখনো আপনার অ্যাপ, ডেটা কিংবা ব্যবহারকারী দেখেনি। সে অনুমান করে একটা "সাধারণ" Playwright টেস্ট কেমন হয়। তাই প্রথম ৮০% কাজে সে দারুণ, কিন্তু শেষ ২০% — যেটা ঠিক করে টেস্টটা আসলে কিছু প্রমাণ করছে কি না — সেখানে বিশ্বস্ত নয়।

### AI টেস্ট লেখায় কীভাবে সাহায্য করে

| কাজ | কীভাবে |
| --- | --- |
| টেস্ট কেসের তালিকা | ফিচারের বিবরণ দিয়ে বলুন "edge case সহ টেস্ট কেস লেখো" |
| প্রথম খসড়া | Playwright টেস্টের কোড লিখিয়ে নেওয়া |
| Locator খোঁজা | পেজের HTML দিয়ে ভালো locator জিজ্ঞেস করা |
| Debugging | error মেসেজ ও trace দিয়ে কারণ জিজ্ঞেস করা |
| টেস্ট ডেটা | নানা ধরনের ডেটা তৈরি করানো |

Playwright-এর নিজস্ব AI-সংযোগের টুলও আছে (যেমন Playwright MCP, যা AI-কে ব্রাউজার চালাতে দেয়)। এই এলাকা দ্রুত বদলায়, তাই ল্যাবের আগে playwright.dev-এর ডকুমেন্টেশন দেখে নেবেন কোন ফিচার এখন আছে।

### ভালো প্রশ্ন, ভালো খসড়া

| অস্পষ্ট প্রশ্ন | ভালো প্রশ্ন |
| --- | --- |
| লগইনের একটা টেস্ট লেখো | saucedemo লগইনের জন্য Playwright টেস্ট লেখো: Username ও Password placeholder-এ টাইপ করো, Login বাটনে ক্লিক করো, URL /inventory/ আশা করো। getByPlaceholder ও getByRole ব্যবহার করো, waitForTimeout চাই না |
| টেস্ট ঠিক করে দাও | এই locator ৩০ সেকেন্ড পর timeout দিচ্ছে: [error]। HTML এখানে: [snippet]। একটা স্থিতিশীল getByRole locator প্রস্তাব করো এবং কারণ বুঝিয়ে বলো |
| টেস্ট ডেটা দাও | পাঁচটা checkout ডেটা সেট দাও: একটা বৈধ, দুটোতে ঘর খালি, একটা খুব লম্বা নাম, একটাতে স্পেশাল ক্যারেক্টার |

ভালো প্রশ্নে থাকে **পেজের আসল তথ্য** (লেবেল, role, URL) আর **আপনার নিয়ম** (কোন locator চলবে, কী এড়াতে হবে)। ভুল ইনপুটে ভুল আউটপুট।

### AI-র খসড়ায় সবসময় যা যাচাই করুন

- **আসল ব্যবসার নিয়ম:** AI আন্দাজে Total: $43.18 ধরে নিতে পারে। আপনি আসল সাইট দেখে নিশ্চিত হোন।
- **দুর্বল locator:** AI মাঝে মাঝে nth-child বা CSS লেখে। getByRole দিয়ে বদলান।
- **waitForTimeout:** এটা AI-র কোডে প্রায়ই আসে। সরিয়ে দিন।
- **দুর্বল assertion:** টেস্ট পাস করে কিন্তু কিছুই যাচাই করে না, এমন কোড।
- **নিজে চালিয়ে দেখুন:** AI-র লেখা টেস্ট না চালিয়ে কখনো commit করবেন না।
- **গোপন তথ্য:** আসল পাসওয়ার্ড, কোম্পানির কোড বা ব্যবহারকারীর ডেটা AI-কে দেবেন না।

### একটা বাস্তব পরিষ্কারের উদাহরণ

AI-র খসড়া প্রায়ই এরকম হয়:

~~~ts
await page.locator('div.container > div:nth-child(3) > button').click();
await page.waitForTimeout(2000);
await expect(page.locator('.total')).toBeVisible();
~~~

কী ভুল: locator-টা অবস্থান ও CSS class-এর ওপর নির্ভরশীল, ২ সেকেন্ডের অপেক্ষা একটা অনুমান, আর "visible" অঙ্কটা যাচাই করে না। আপনার পর্যালোচনার পর:

~~~ts
await page.getByRole('button', { name: 'Checkout' }).click();
await expect(page.getByTestId('total')).toHaveText('Total: ' + expectedTotal);
~~~

একই উদ্দেশ্য, কিন্তু এখন অঙ্ক ভুল হলে টেস্ট জোরে ফেল করবে — চুপচাপ পাস হবে না। **expectedTotal** আসবে আসল সাইট থেকে, AI-র বানানো সংখ্যা থেকে নয়।

### Self-healing টেস্ট কী?

**সমস্যা:** UI বদলালে locator ভাঙে, টেস্ট ফেল করে, মানুষকে ঠিক করতে হয়।

**ধারণা:** Self-healing টুল locator না পেলে নিজে বিকল্প খোঁজে (লেখা, অবস্থান, কাছের এলিমেন্ট দেখে) এবং টেস্ট চালিয়ে যায়। অনেক পেইড টুল এই দাবি করে।

**উদাহরণ:** ডাকপিয়ন "সাবিবর ভিলা" নামফলক না পেলে নীল গেট ও মোড়ের দোকান দেখে অনুমানে বাড়ি খুঁজে নেয়। সাধারণত ঠিক হয়, কিন্তু কখনো ভুল বাড়িতেও পৌঁছে যায়।

**ঝুঁকি (ইন্টারভিউতে এটা বললে ভালো ছাপ পড়ে):** ভুল এলিমেন্টে ক্লিক করে টেস্ট "পাস" দেখাতে পারে। অর্থাৎ আসল বাগ লুকিয়ে যেতে পারে। হিলিং ফলাফল মানুষকে পর্যালোচনা করতে হয়।

**ভালো পদ্ধতি:** শুরু থেকেই শক্ত locator (getByRole, getByTestId) ব্যবহার করুন, তাহলে হিলিংয়ের দরকারই কম পড়ে। হিলিং হলে মানুষ যাচাই করে স্থায়ী সমাধান করবে।

### AI-র সাথে সুস্থ কর্মপ্রবাহ

1. **খসড়া** — পেজের আসল তথ্য দিয়ে টেস্ট বা locator চান।
2. **চালান** — লোকালে রান করুন। ফেল করলে নিজে error পড়ুন; শুধু AI-কে "পাস করে দাও" বলবেন না।
3. **পর্যালোচনা** — দুর্বল locator বদলান, sleep বাদ দিন, assertion শক্ত করুন, আসল ডেটা মিলান।
4. **Commit** — সব লাইন বুঝে নিশ্চিত হওয়ার পরেই।

**হিলিংয়ের নিয়ম:** কোনো টুল চুপচাপ locator বদলে দিলে রান রিপোর্টে সেটা দেখা যেতে হবে। অনুমানে পাওয়া "পাস" কোনো প্রমাণ নয়। প্রতিটা হিল করা রানকে সফলতা হিসেবে না দেখে page object আপডেট করার সংকেত হিসেবে নিন।

**ইন্টারভিউর উত্তর:** "AI টেস্ট লেখায় আমার গতি বাড়ায়, কিন্তু আমি প্রতিটা টেস্ট নিজে চালাই ও পর্যালোচনা করি। Self-healing সুবিধাজনক, তবে ভুল এলিমেন্ট ধরে বাগ লুকাতে পারে, তাই আমি আগে স্থিতিশীল locator বেছে নিই।"`,
    },
  },
  {
    id: "day4-glossary-recap",
    title: {
      en: "Day 4 · Glossary & recap",
      bn: "চতুর্থ দিন · শব্দ ও সারাংশ",
    },
    content: {
      en: `| Word | Simple meaning |
| --- | --- |
| POM | Keeping each page's locators and actions in one class |
| Fixture | Something prepared in advance for a test |
| storageState | Saving a login session to a file and reusing it |
| CI | Automatic tests whenever code is submitted |
| Workflow | The written list of steps in GitHub Actions |
| Artifact | A saved file after a CI run (report, trace) |
| Self-healing | Finding an alternative when a locator breaks |
| SDET | An engineer skilled in both testing and coding |

### Remember this

- POM: locators in one place, assertions in the test.
- storageState saves login time, but never commit the session file (playwright/.auth/).
- CI means automatic tests on every change; save the report when it fails.
- Secrets belong in GitHub Secrets, not in code.
- AI makes drafts; you own the result. Run every test yourself.
- Self-healing is convenient but can hide real bugs.`,
      bn: `| শব্দ | সহজ মানে |
| --- | --- |
| POM | প্রতিটা পেজের locator ও কাজ একটা class-এ রাখা |
| Fixture | টেস্টের জন্য আগে থেকে তৈরি করা জিনিস |
| storageState | লগইন সেশন ফাইলে সেভ করে পুনরায় ব্যবহার |
| CI | কোড জমা দিলে স্বয়ংক্রিয় টেস্ট |
| Workflow | GitHub Actions-এ ধাপগুলোর লিখিত তালিকা |
| Artifact | CI চলার পর সেভ রাখা ফাইল (রিপোর্ট, trace) |
| Self-healing | locator ভাঙলে নিজে বিকল্প খুঁজে নেওয়া |
| SDET | টেস্টিং ও কোডিং দুটোতেই দক্ষ ইঞ্জিনিয়ার |

### সংক্ষেপে মনে রাখুন

- POM: locator এক জায়গায় রাখুন, assertion টেস্টে রাখুন।
- storageState লগইনের সময় বাঁচায়, কিন্তু সেশন ফাইল (playwright/.auth/) কখনো push করবেন না।
- CI মানে প্রতিটা পরিবর্তনে স্বয়ংক্রিয় টেস্ট, আর ফেল করলে রিপোর্ট সেভ রাখুন।
- Secret কোডে নয়, GitHub Secrets-এ।
- AI খসড়া বানায়, দায়িত্ব আপনার। প্রতিটা টেস্ট চালিয়ে যাচাই করুন।
- Self-healing সুবিধাজনক কিন্তু আসল বাগ লুকাতে পারে।`,
    },
  },
  {
    id: "day4-lab-repo-gitignore",
    title: {
      en: "Day 4 lab · Step 0: Check the repo",
      bn: "চতুর্থ দিনের ল্যাব · ধাপ ০: Git রেপো যাচাই",
    },
    content: {
      en: `### Goals

In this lab you will do four things:

1. Create page objects and rewrite the login and checkout tests with the Page Object Model.
2. Log in once with storageState and reuse the session in the authed tests.
3. Run tests automatically with GitHub Actions.
4. Review the setup checklist and the 15 interview questions at the end of this series.

It should take about 3 hours. The quiz, setup checklist and 15 interview questions are all in this lesson series.

### Step 0: check the repository (5 minutes)

The GitHub Actions file must live at the outer root of the repository (qa-automation-portfolio/). On Day 1 you may have run git init inside day1-jest-lab, so verify:

~~~bash
cd qa-automation-portfolio
git rev-parse --show-toplevel
~~~

- If the output ends with .../qa-automation-portfolio: correct, go to the next step.
- If it ends with .../day1-jest-lab: the repo is in the wrong place. Fix it:

~~~bash
cd day1-jest-lab
rm -rf .git
cd ..
git init
~~~

On Windows use **rmdir /s /q .git** in CMD, or **Remove-Item -Recurse -Force .git** in PowerShell. If you already pushed to GitHub, pause here — changing the repo root after pushing needs extra care.

Create .gitignore in the root folder:

~~~text
node_modules/
~~~

### Folder structure at the end of this lab

~~~text
qa-automation-portfolio/
├── .gitignore
├── .github/
│   └── workflows/
│       └── playwright.yml            ← new
├── day1-jest-lab/                    (as before)
└── day2-playwright-lab/
    ├── playwright.config.ts          ← change this
    ├── .gitignore                    ← add one line
    ├── pages/                        ← new (POM)
    │   ├── LoginPage.ts
    │   ├── InventoryPage.ts
    │   ├── CartPage.ts
    │   └── CheckoutPage.ts
    ├── fixtures/
    │   └── index.ts                  ← new
    └── tests/
        ├── (existing files stay)
        ├── auth.setup.ts             ← new
        ├── authed/
        │   └── session.spec.ts       ← new
        └── pom/
            ├── login.pom.spec.ts     ← new
            └── checkout.pom.spec.ts  ← new
~~~`,
      bn: `### লক্ষ্য

এই ল্যাবে চারটা কাজ করবেন:

1. Page Object তৈরি করে লগইন ও checkout টেস্ট Page Object Model-এ লিখবেন।
2. storageState দিয়ে একবার লগইন করে authed টেস্টে সেই সেশন ব্যবহার করবেন।
3. GitHub Actions-এ টেস্ট স্বয়ংক্রিয়ভাবে চালাবেন।
4. শেষে সেটআপ চেকলিস্ট ও ১৫টা ইন্টারভিউ প্রশ্ন দেখে নেবেন।

সময় লাগবে প্রায় ৩ ঘণ্টা। কুইজ, সেটআপ চেকলিস্ট ও ১৫টা ইন্টারভিউ প্রশ্ন একই ল্যাব সিরিজের নিচে আছে।

### ধাপ ০: Git রেপো ঠিক আছে কি না দেখুন (৫ মিনিট)

GitHub Actions-এর ফাইল রেপোর একদম বাইরের ফোল্ডারে (qa-automation-portfolio/) থাকতে হয়। প্রথম দিন আপনি day1-jest-lab-এর ভেতরে থেকে git init করেছিলেন কি না নিশ্চিত নই, তাই যাচাই করুন:

~~~bash
cd qa-automation-portfolio
git rev-parse --show-toplevel
~~~

- আউটপুট .../qa-automation-portfolio হলে: ঠিক আছে, পরের ধাপে যান।
- আউটপুট .../day1-jest-lab হলে: রেপো ভুল জায়গায় আছে। ঠিক করুন:

~~~bash
cd day1-jest-lab
rm -rf .git
cd ..
git init
~~~

Windows-এ CMD-তে **rmdir /s /q .git**, অথবা PowerShell-এ **Remove-Item -Recurse -Force .git** ব্যবহার করুন। আগে GitHub-এ push করে থাকলে এখানে থামুন — push-এর পর রেপোর root বদলালে অতিরিক্ত সতর্কতা দরকার।

রুট ফোল্ডারে .gitignore ফাইল বানান:

~~~text
node_modules/
~~~

### এই ল্যাব শেষে ফোল্ডার স্ট্রাকচার

~~~text
qa-automation-portfolio/
├── .gitignore
├── .github/
│   └── workflows/
│       └── playwright.yml            ← নতুন
├── day1-jest-lab/                    (আগের মতোই)
└── day2-playwright-lab/
    ├── playwright.config.ts          ← বদলাবেন
    ├── .gitignore                    ← এক লাইন যোগ
    ├── pages/                        ← নতুন (POM)
    │   ├── LoginPage.ts
    │   ├── InventoryPage.ts
    │   ├── CartPage.ts
    │   └── CheckoutPage.ts
    ├── fixtures/
    │   └── index.ts                  ← নতুন
    └── tests/
        ├── (আগের ফাইলগুলো যেমন ছিল তেমন)
        ├── auth.setup.ts             ← নতুন
        ├── authed/
        │   └── session.spec.ts       ← নতুন
        └── pom/
            ├── login.pom.spec.ts     ← নতুন
            └── checkout.pom.spec.ts  ← নতুন
~~~`,
    },
  },
  {
    id: "day4-lab-page-objects",
    title: {
      en: "Day 4 lab · Part 1: Create page objects",
      bn: "চতুর্থ দিনের ল্যাব · পার্ট ১: Page Object তৈরি",
    },
    content: {
      en: `Work inside day2-playwright-lab:

~~~bash
cd day2-playwright-lab
mkdir pages fixtures tests/pom tests/authed
~~~

**pages/LoginPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
~~~

**pages/InventoryPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(private page: Page) {
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async addToCart(productName: string) {
    await this.page
      .getByTestId('inventory-item')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
~~~

**pages/CartPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;

  constructor(private page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
~~~

**pages/CheckoutPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly zip: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly error: Locator;
  readonly thankYou: Locator;

  constructor(private page: Page) {
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.zip = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.error = page.getByTestId('error');
    this.thankYou = page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  async fillShipping(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.zip.fill(zip);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}
~~~

**Notice:** there is no expect in any page class. The page class says "how to do it"; the test says "what I expect".`,
      bn: `day2-playwright-lab ফোল্ডারে কাজ করুন:

~~~bash
cd day2-playwright-lab
mkdir pages fixtures tests/pom tests/authed
~~~

**pages/LoginPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
~~~

**pages/InventoryPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(private page: Page) {
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async addToCart(productName: string) {
    await this.page
      .getByTestId('inventory-item')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
~~~

**pages/CartPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;

  constructor(private page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
~~~

**pages/CheckoutPage.ts**

~~~ts
import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly zip: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly error: Locator;
  readonly thankYou: Locator;

  constructor(private page: Page) {
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.zip = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.error = page.getByTestId('error');
    this.thankYou = page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  async fillShipping(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.zip.fill(zip);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}
~~~

**লক্ষ্য করুন:** কোনো page class-এ expect নেই। Page class বলে "কীভাবে করি", টেস্ট বলে "কী আশা করি"।`,
    },
  },
  {
    id: "day4-lab-fixtures-pom-tests",
    title: {
      en: "Day 4 lab · Part 2: Fixtures & POM tests",
      bn: "চতুর্থ দিনের ল্যাব · পার্ট ২: Fixture ও POM টেস্ট",
    },
    content: {
      en: `### Part 2: fixture (15 minutes)

**fixtures/index.ts**

~~~ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect } from '@playwright/test';
~~~

Now writing { loginPage, inventoryPage } in a test parameter gives you ready-made objects.

### Part 3: tests with POM (30 minutes)

**tests/pom/login.pom.spec.ts**

~~~ts
import { test, expect } from '../../fixtures';

test.describe('Login (POM)', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('logs in with correct credentials', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('shows an error with a wrong password', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  test('a locked user cannot log in', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.error).toContainText('locked out');
  });
});
~~~

**tests/pom/checkout.pom.spec.ts**

~~~ts
import { test, expect } from '../../fixtures';

test.describe('Checkout (POM)', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('full journey: complete the order', async ({
    page, inventoryPage, cartPage, checkoutPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);

    await cartPage.checkout();
    await checkoutPage.fillShipping('Sabbir', 'Chowdhury', '1000');
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.getByText('Total: $43.18')).toBeVisible();

    await checkoutPage.finish();
    await expect(checkoutPage.thankYou).toBeVisible();
  });

  test('shows an error when First Name is empty', async ({
    inventoryPage, cartPage, checkoutPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillShipping('', 'Doe', '1000');
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
~~~

Compare the Day 3 checkout.spec.ts with this file side by side. No locator is scattered, and the tests read like plain sentences.

Run it:

~~~bash
npx playwright test tests/pom --project=chromium
~~~

Expected output: **5 passed**.`,
      bn: `### পার্ট ২: Fixture (১৫ মিনিট)

**fixtures/index.ts**

~~~ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect } from '@playwright/test';
~~~

এখন টেস্টের প্যারামিটারে { loginPage, inventoryPage } লিখলেই তৈরি object পেয়ে যাবেন।

### পার্ট ৩: POM দিয়ে টেস্ট (৩০ মিনিট)

**tests/pom/login.pom.spec.ts**

~~~ts
import { test, expect } from '../../fixtures';

test.describe('Login (POM)', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('সঠিক তথ্যে লগইন হয়', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('ভুল পাসওয়ার্ডে error দেখায়', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  test('locked user লগইন করতে পারে না', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.error).toContainText('locked out');
  });
});
~~~

**tests/pom/checkout.pom.spec.ts**

~~~ts
import { test, expect } from '../../fixtures';

test.describe('Checkout (POM)', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('পুরো যাত্রা: অর্ডার সম্পন্ন', async ({
    page, inventoryPage, cartPage, checkoutPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);

    await cartPage.checkout();
    await checkoutPage.fillShipping('Sabbir', 'Chowdhury', '1000');
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.getByText('Total: $43.18')).toBeVisible();

    await checkoutPage.finish();
    await expect(checkoutPage.thankYou).toBeVisible();
  });

  test('First Name খালি হলে error দেখায়', async ({
    inventoryPage, cartPage, checkoutPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillShipping('', 'Doe', '1000');
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
~~~

তুলনা করুন: Day 3-এর checkout.spec.ts আর এই ফাইল পাশাপাশি দেখুন। কোনো locator ছড়িয়ে নেই, আর টেস্ট পড়লে মনে হয় সাধারণ বাংলা বা ইংরেজি বাক্য।

চালান:

~~~bash
npx playwright test tests/pom --project=chromium
~~~

প্রত্যাশিত আউটপুট: **5 passed**।`,
    },
  },
  {
    id: "day4-lab-storage-state",
    title: {
      en: "Day 4 lab · Part 4: storageState",
      bn: "চতুর্থ দিনের ল্যাব · পার্ট ৪: storageState",
    },
    content: {
      en: `### Part 4: storageState (30 minutes)

**1) Fix .gitignore first.** Add one line to day2-playwright-lab/.gitignore so the session file never reaches GitHub:

~~~text
playwright/.auth/
~~~

**2) Replace playwright.config.ts with this:**

~~~ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\\.setup\\.ts/ },
    {
      name: 'chromium',
      testIgnore: ['**/authed/**', '**/*.setup.ts'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'chromium-auth',
      testMatch: '**/authed/**/*.spec.ts',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
    },
  ],
});
~~~

open: 'never' stops the terminal from hanging when a test fails. Use npx playwright show-report to view the report.

**3) tests/auth.setup.ts**

~~~ts
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('log in and save the session', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: authFile });
});
~~~

**4) tests/authed/session.spec.ts**

~~~ts
import { test, expect } from '../../fixtures';

test('the saved session opens inventory without login', async ({ page, inventoryPage }) => {
  await page.goto('/inventory.html');
  await expect(inventoryPage.title).toHaveText('Products');
});

test('a product can be added with the saved session', async ({ page, inventoryPage }) => {
  await page.goto('/inventory.html');
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
});
~~~

Run it:

~~~bash
npx playwright test --project=chromium-auth
~~~

Expected: **3 passed** — setup runs once, then the two authed tests start without login.

Open playwright/.auth/user.json and look at the cookie. That is why it must never be pushed.

Run everything:

~~~bash
npx playwright test
~~~

Expected final line: **28 passed** (Day 3 tests 20 + POM 5 + setup 1 + authed 2).

If an authed test fails, check that playwright/.auth/user.json was created, then delete it and let setup rebuild it: **rm -rf playwright/.auth** (Windows CMD: **rmdir /s /q playwright\\.auth**, PowerShell: **Remove-Item -Recurse -Force playwright\\.auth**). If it still fails, run **npx playwright test --project=setup** on its own and read that error first.`,
      bn: `### পার্ট ৪: storageState (৩০ মিনিট)

**১) আগে .gitignore ঠিক করুন।** day2-playwright-lab/.gitignore ফাইলের শেষে এক লাইন যোগ করুন, যাতে সেশন ফাইল কখনো GitHub-এ না যায়:

~~~text
playwright/.auth/
~~~

**২) playwright.config.ts পুরোটা এভাবে বদলান:**

~~~ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\\.setup\\.ts/ },
    {
      name: 'chromium',
      testIgnore: ['**/authed/**', '**/*.setup.ts'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'chromium-auth',
      testMatch: '**/authed/**/*.spec.ts',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
    },
  ],
});
~~~

reporter-এ open: 'never' দেওয়ায় টেস্ট ফেল করলে টার্মিনাল আটকে থাকবে না। রিপোর্ট দেখতে npx playwright show-report চালাবেন।

**৩) tests/auth.setup.ts**

~~~ts
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('লগইন করে সেশন সেভ করি', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: authFile });
});
~~~

**৪) tests/authed/session.spec.ts**

~~~ts
import { test, expect } from '../../fixtures';

test('সেশন থাকায় লগইন ছাড়াই inventory খোলে', async ({ page, inventoryPage }) => {
  await page.goto('/inventory.html');
  await expect(inventoryPage.title).toHaveText('Products');
});

test('সেশন নিয়ে কার্টে পণ্য যোগ করা যায়', async ({ page, inventoryPage }) => {
  await page.goto('/inventory.html');
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
});
~~~

চালান:

~~~bash
npx playwright test --project=chromium-auth
~~~

প্রত্যাশিত: **3 passed**। setup একবারই চলেছে, আর বাকি টেস্ট লগইন ছাড়াই শুরু হয়েছে।

playwright/.auth/user.json ফাইলটা খুলে cookie দেখুন। এই কারণেই এটা GitHub-এ push করা বিপজ্জনক।

সব একসাথে চালান:

~~~bash
npx playwright test
~~~

প্রত্যাশিত শেষ লাইন: **28 passed** (Day 3-এর ২০ + POM ৫ + setup ১ + authed ২)।

যদি authed টেস্ট ফেল করে: playwright/.auth/user.json তৈরি হয়েছে কি না দেখুন, তারপর ফাইলটা মুছে setup-কে আবার বানাতে দিন — **rm -rf playwright/.auth** (Windows CMD: **rmdir /s /q playwright\\.auth**, PowerShell: **Remove-Item -Recurse -Force playwright\\.auth**)। এতেও ঠিক না হলে আগে **npx playwright test --project=setup** আলাদাভাবে চালান ও তার error পড়ুন।`,
    },
  },
  {
    id: "day4-lab-github-actions",
    title: {
      en: "Day 4 lab · Part 5: GitHub Actions CI",
      bn: "চতুর্থ দিনের ল্যাব · পার্ট ৫: GitHub Actions CI",
    },
    content: {
      en: `### Part 5: GitHub Actions (45 minutes)

Create the workflow at the repository root. From day2-playwright-lab, go one level up first:

~~~bash
cd ..
mkdir -p .github/workflows
~~~

On Windows: **mkdir .github\\workflows** in CMD, or **New-Item -ItemType Directory -Force .github/workflows** in PowerShell.

**.github/workflows/playwright.yml**

~~~yaml
name: Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  unit:
    name: Jest unit and integration
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: day1-jest-lab
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: day1-jest-lab/package-lock.json
      - run: npm ci
      - run: npm test

  e2e:
    name: Playwright E2E
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: day2-playwright-lab
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: day2-playwright-lab/package-lock.json
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --project=chromium --project=chromium-auth
      - uses: actions/upload-artifact@v4
        if: \${{ !cancelled() }}
        with:
          name: playwright-report
          path: day2-playwright-lab/playwright-report/
          retention-days: 14
~~~

**Why working-directory?** Your repo has two projects in different folders, so each job is told where to work. package-lock.json must be committed in both folders, because npm ci needs it.

The test command names only chromium and chromium-auth, yet the setup project still runs — because chromium-auth declares **dependencies: ['setup']** in playwright.config.ts. That is how the auth file gets created on a fresh CI machine.

Push it:

~~~bash
git add .
git status
git commit -m "Add Day 3-4 labs: POM, storageState, GitHub Actions"
git branch -M main
git remote -v
git push -u origin main
~~~

If git remote -v shows nothing, add your own remote first:

~~~bash
git remote add origin https://github.com/YOUR_USERNAME/qa-automation-portfolio.git
~~~

On GitHub, open the Actions tab. You will see two jobs: Jest unit and integration, and Playwright E2E. Green checkmarks mean success; it usually takes 2–4 minutes.

### Troubleshooting

| Problem | Solution |
| --- | --- |
| Nothing runs in Actions | Check the branch is main; if it is master, change the yml. |
| npm ci fails: no lock file | Commit package-lock.json. |
| working-directory not found | Match the folder name exactly. |
| E2E fails but passes locally | Download the playwright-report artifact and read the trace. |
| Authed tests say "not logged in" | Check that setup ran first and that dependencies: ['setup'] is in the config. Never commit the auth file from your machine — CI must generate its own. |
| jest: not found | Check jest is in devDependencies in day1-jest-lab/package.json. |

### CI badge in README

~~~markdown
# QA Automation Portfolio

![Tests](https://github.com/YOUR_USERNAME/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)

Jest (unit, integration, mocking) and Playwright (API, E2E, POM, a11y) test suite.

## Run locally
cd day1-jest-lab && npm ci && npm test
cd day2-playwright-lab && npm ci && npx playwright install chromium && npx playwright test
~~~`,
      bn: `### পার্ট ৫: GitHub Actions CI (৪৫ মিনিট)

রেপোর রুট ফোল্ডারে ফাইল বানান। প্রথমে day2-playwright-lab থেকে এক ধাপ উপরে যান:

~~~bash
cd ..
mkdir -p .github/workflows
~~~

Windows-এ CMD-তে **mkdir .github\\workflows**, অথবা PowerShell-এ **New-Item -ItemType Directory -Force .github/workflows** চালান।

**.github/workflows/playwright.yml**

~~~yaml
name: Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  unit:
    name: Jest unit and integration
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: day1-jest-lab
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: day1-jest-lab/package-lock.json
      - run: npm ci
      - run: npm test

  e2e:
    name: Playwright E2E
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: day2-playwright-lab
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: day2-playwright-lab/package-lock.json
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --project=chromium --project=chromium-auth
      - uses: actions/upload-artifact@v4
        if: \${{ !cancelled() }}
        with:
          name: playwright-report
          path: day2-playwright-lab/playwright-report/
          retention-days: 14
~~~

**কেন working-directory?** আপনার রেপোতে দুটো প্রজেক্ট আলাদা ফোল্ডারে। তাই প্রতিটা job-কে বলে দিচ্ছি কোন ফোল্ডারে কাজ করবে। package-lock.json দুই ফোল্ডারেই commit করা থাকতে হবে, কারণ npm ci সেটা ছাড়া চলে না।

কমান্ডে শুধু chromium ও chromium-auth-এর নাম আছে, তবুও setup project চলে — কারণ chromium-auth playwright.config.ts-এ **dependencies: ['setup']** ঘোষণা করেছে। নতুন CI মেশিনে auth ফাইলটা এভাবেই তৈরি হয়।

Push করুন:

~~~bash
git add .
git status
git commit -m "Add Day 3-4 labs: POM, storageState, GitHub Actions"
git branch -M main
git remote -v
git push -u origin main
~~~

git remote -v কিছু না দেখলে নিজের remote যোগ করুন:

~~~bash
git remote add origin https://github.com/YOUR_USERNAME/qa-automation-portfolio.git
~~~

GitHub-এ Actions ট্যাবে যান। দুটো job চলতে দেখবেন। সব সবুজ হলে ✅ আসবে। সাধারণত ২-৪ মিনিট লাগে।

### সমস্যা হলে

| সমস্যা | সমাধান |
| --- | --- |
| Actions ট্যাবে কিছু চলছে না | ব্রাঞ্চের নাম main কি না দেখুন। master হলে yml-এ বদলান। |
| npm ci ফেল: lock file নেই | package-lock.json commit হয়েছে কি না দেখুন। |
| working-directory পাওয়া যাচ্ছে না | ফোল্ডারের নাম হুবহু মিলিয়ে দেখুন। |
| E2E ফেল কিন্তু লোকালে পাস | playwright-report artifact ডাউনলোড করে trace দেখুন। |
| Authed টেস্টে "লগইন নেই" বলছে | setup আগে চলেছে কি না দেখুন, আর config-এ dependencies: ['setup'] আছে কি না। নিজের মেশিনের auth ফাইল কখনো commit করবেন না — CI নিজেরটা নিজে বানাবে। |
| jest: not found | day1-jest-lab/package.json-এ jest আছে কি না দেখুন। |

### README-তে CI badge

~~~markdown
# QA Automation Portfolio

![Tests](https://github.com/YOUR_USERNAME/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)

Jest (unit, integration, mocking) and Playwright (API, E2E, POM, a11y) test suite.

## Run locally
cd day1-jest-lab && npm ci && npm test
cd day2-playwright-lab && npm ci && npx playwright install chromium && npx playwright test
~~~`,
    },
  },
  {
    id: "day4-lab-challenges-quiz",
    title: {
      en: "Day 4 lab · Challenges & quiz",
      bn: "চতুর্থ দিনের ল্যাব · চ্যালেঞ্জ ও কুইজ",
    },
    content: {
      en: `### Try it yourself (challenges)

1. **No assertion in the page object:** do not write expectLoggedOut() in LoginPage; keep the assertion in the test. Explain in your own words why this is better.
2. **Break CI on purpose:** change 'Total: $43.18' to 'Total: $43.19' in one test and push. CI turns red. Download the playwright-report artifact, open the trace, find the cause, then fix and push again.
3. **Test forbidOnly:** add test.only(...) to one test and push. Why does CI fail while local runs may not?
4. **New Page Object:** add a sortBy(option) method to InventoryPage and move the price-sorting test into the POM suite.
5. **In your own Next.js project:** create a LoginPage class and write two tests.
6. **Complete the README:** add the folder structure and a list of what is tested.

### Quiz (5 questions)

Write your answers first, then check below.

**Q1.** In POM, where are assertions usually kept, and why?

**Q2.** Why must playwright/.auth/user.json be in .gitignore?

**Q3.** Why use npm ci instead of npm install in CI?

**Q4.** Why should storageState not be used in a wrong-password login test?

**Q5.** What is the biggest risk of self-healing tests?

⬇️ ⬇️ ⬇️ Answers below. Try yourself first. ⬇️ ⬇️ ⬇️

.

.

.

.

.

### Answers

1. **In the test.** The page class says "how to do it" (click, fill); the test says "what I expect". Keeping assertions in tests lets one page method serve many different expectations.
2. The file contains the login session cookie. Anyone who gets it can enter the site as that user. With a real session, that is a security risk.
3. npm ci installs the exact versions written in package-lock.json and always starts with a clean node_modules. Local and CI then use the same versions, and it fails if the lock file and package.json disagree.
4. With storageState the test starts already logged in, so the login page itself cannot be tested. Login tests must start without a session.
5. A test may "pass" after clicking the wrong element. The real bug stays hidden and the team feels falsely safe. Human review is needed after healing, and stable locators are better from the start.`,
      bn: `### নিজে করুন (চ্যালেঞ্জ)

1. **POM-এ নতুন পেজ:** LoginPage-এ expectLoggedOut() না লিখে বরং টেস্টে assertion রাখুন। কেন এটা ভালো, নিজের ভাষায় লিখুন।
2. **CI ইচ্ছা করে ভাঙুন:** একটা টেস্টে 'Total: $43.18' বদলে 'Total: $43.19' করে push করুন। CI লাল হবে। Actions থেকে playwright-report artifact ডাউনলোড করে খুলুন এবং trace দেখে কারণ বের করুন। তারপর ঠিক করে push করুন।
3. **forbidOnly পরীক্ষা:** কোনো টেস্টে test.only(...) লিখে push করুন। CI কেন ফেল করে, আর লোকালে কেন করে না?
4. **নতুন Page Object:** InventoryPage-এ sortBy(option) method যোগ করে দাম সাজানোর টেস্টটা POM-এ আনুন।
5. **নিজের Next.js প্রজেক্টে:** একটা LoginPage class বানিয়ে ২টা টেস্ট লিখুন।
6. **README পূর্ণ করুন:** ফোল্ডার স্ট্রাকচার ও কী কী টেস্ট আছে লিখুন।

### কুইজ (৫টি প্রশ্ন)

নিজে উত্তর লিখে তারপর নিচে মিলিয়ে দেখুন।

**প্রশ্ন ১:** Page Object Model-এ expect (assertion) সাধারণত কোথায় রাখা হয় এবং কেন?

**প্রশ্ন ২:** playwright/.auth/user.json কেন .gitignore-এ থাকা জরুরি?

**প্রশ্ন ৩:** CI-তে npm install-এর বদলে npm ci ব্যবহার করা হয় কেন?

**প্রশ্ন ৪:** লগইনের ভুল পাসওয়ার্ড পরীক্ষা করা টেস্টে storageState ব্যবহার করা উচিত নয় কেন?

**প্রশ্ন ৫:** Self-healing টেস্টের সবচেয়ে বড় ঝুঁকি কী?

⬇️ ⬇️ ⬇️ উত্তর নিচে। আগে নিজে চেষ্টা করুন। ⬇️ ⬇️ ⬇️

.

.

.

.

.

### কুইজের উত্তর

১. টেস্টের ভেতরে। Page class বলে "কীভাবে করি" (ক্লিক, লেখা), আর টেস্ট বলে "কী আশা করি"। assertion টেস্টে থাকলে একই page method অনেক ভিন্ন আশার জন্য ব্যবহার করা যায়।

২. এই ফাইলে লগইন সেশনের cookie থাকে। কেউ পেলে ওই ব্যবহারকারীর হয়ে সাইটে ঢুকতে পারে। আসল সাইটের সেশন হলে এটা নিরাপত্তা ঝুঁকি।

৩. npm ci package-lock.json-এ লেখা হুবহু ভার্সন ইনস্টল করে এবং সব সময় পরিষ্কার node_modules দিয়ে শুরু করে। এতে লোকাল ও CI-তে একই ভার্সন চলে, আর lock ফাইল ও package.json না মিললে ফেল করে।

৪. storageState থাকলে টেস্ট আগে থেকেই লগইন করা অবস্থায় শুরু হয়, তাই লগইন পেজ নিজেই পরীক্ষা করা যায় না। লগইন টেস্ট অবশ্যই সেশন ছাড়া শুরু হতে হবে।

৫. ভুল এলিমেন্ট ধরে টেস্ট "পাস" করে ফেলা। তখন আসল বাগ লুকিয়ে যায়, আর টিম ভুল নিরাপত্তাবোধ পায়। তাই হিলিং হলে মানুষের যাচাই দরকার, আর শুরু থেকেই শক্ত locator ব্যবহার করা ভালো।`,
    },
  },
  {
    id: "day4-setup-checklist",
    title: {
      en: "Day 4 lab · 10-minute setup checklist",
      bn: "চতুর্থ দিনের ল্যাব · ১০ মিনিটের সেটআপ চেকলিস্ট",
    },
    content: {
      en: `For a new computer or a new project.

### Jest (4 minutes)

- [ ] Run node -v — 18 or higher (20 LTS is good).
- [ ] mkdir my-jest && cd my-jest && npm init -y
- [ ] npm install --save-dev jest
- [ ] Add "test": "jest" to scripts in package.json.
- [ ] Create sum.js and sum.test.js (Day 1 example).
- [ ] Run npm test — 1 passed means setup is correct.
- [ ] Run npx jest --coverage to see coverage.

### Playwright (6 minutes)

- [ ] mkdir my-pw && cd my-pw
- [ ] npm init playwright@latest — TypeScript, tests folder, GitHub Actions No (or Yes), install browsers Yes.
- [ ] Set baseURL in playwright.config.ts.
- [ ] Run npx playwright test --project=chromium.
- [ ] Open the report with npx playwright show-report.
- [ ] See UI Mode with npx playwright test --ui.
- [ ] Check .gitignore contains node_modules/, playwright-report/, test-results/, playwright/.auth/.

### Common problems

| Problem | Solution |
| --- | --- |
| Executable doesn't exist | npx playwright install |
| Jest: Cannot use import statement | Use require, or configure Babel/ts-jest |
| Timeout 30000ms exceeded | Check internet and URL; use --workers=1 |
| No browser in CI | npx playwright install --with-deps chromium |`,
      bn: `নতুন কম্পিউটারে বা নতুন প্রজেক্টে শুরু করার জন্য।

### Jest (৪ মিনিট)

- [ ] node -v চালান, ১৮ বা তার বেশি হতে হবে (২০ LTS ভালো)।
- [ ] mkdir my-jest && cd my-jest && npm init -y
- [ ] npm install --save-dev jest
- [ ] package.json-এর scripts-এ "test": "jest" লিখুন।
- [ ] sum.js ও sum.test.js বানান (Day 1-এর উদাহরণ)।
- [ ] npm test চালান, 1 passed দেখলে সেটআপ ঠিক।
- [ ] npx jest --coverage চালিয়ে coverage দেখুন।

### Playwright (৬ মিনিট)

- [ ] mkdir my-pw && cd my-pw
- [ ] npm init playwright@latest, তারপর TypeScript, tests, GitHub Actions: No (বা Yes), ব্রাউজার ইনস্টল: Yes।
- [ ] playwright.config.ts-এ baseURL বসান।
- [ ] npx playwright test --project=chromium চালান।
- [ ] npx playwright show-report দিয়ে রিপোর্ট খুলুন।
- [ ] npx playwright test --ui দিয়ে UI Mode দেখুন।
- [ ] .gitignore-এ node_modules/, playwright-report/, test-results/, playwright/.auth/ আছে কি না দেখুন।

### সাধারণ সমস্যা

| সমস্যা | সমাধান |
| --- | --- |
| Executable doesn't exist | npx playwright install |
| Jest-এ Cannot use import statement | require ব্যবহার করুন বা Babel/ts-jest কনফিগ করুন |
| Timeout 30000ms exceeded | ইন্টারনেট ও URL দেখুন, --workers=1 দিন |
| CI-তে browser নেই | npx playwright install --with-deps chromium |`,
    },
  },
  {
    id: "day4-interview-questions",
    title: {
      en: "Day 4 lab · 15 interview questions",
      bn: "চতুর্থ দিনের ল্যাব · ১৫টি ইন্টারভিউ প্রশ্ন",
    },
    content: {
      en: `Do not memorise the answers word for word. Practise saying them in your own words.

### Easy (5)

**1. What is the difference between unit, integration and E2E tests?**
Unit checks one function or component alone (fast, many tests). Integration checks several parts together. E2E checks the whole user journey in a browser (slow, fewer tests).
⚠️ Mistake: only giving definitions. Also say how many of each the pyramid has and why.

**2. What is a flaky test?**
A test that sometimes passes and sometimes fails without code changes. The team loses trust in the suite.
⚠️ Mistake: "running it again fixes it." Talk about finding and fixing the cause.

**3. What is the difference between mock and spy?**
A mock replaces the real code and controls its response. A spy lets the real code run but records how it was called (jest.spyOn).
⚠️ Mistake: mocking everything. Mock only outside things such as network or payments.

**4. Which locators do you prefer in Playwright and why?**
getByRole, getByLabel, getByTestId. They find elements the way a user sees the page, so tests survive CSS or HTML changes.
⚠️ Mistake: div > div:nth-child(3).

**5. What is auto-waiting in Playwright?**
Before clicking or filling, Playwright waits until the element is visible, enabled and stable. Web-first assertions retry until the condition is met.
⚠️ Mistake: waitForTimeout(3000).

### Medium (5)

**6. What is POM and why use it?**
Keeping each page's locators and actions in one class. When UI changes, only one file needs fixing, and tests read easily. I keep assertions in the test.
⚠️ Mistake: one huge BasePage, or filling page classes with assertions.

**7. What is storageState and when should you not use it?**
Logging in once, saving the session to a file and reusing it makes tests fast. Do not use it in tests that check login itself. Keep the file in .gitignore.
⚠️ Mistake: pushing the session file to GitHub.

**8. Why is checking only 200 not enough for an API test?**
Verify payload fields and values too. Add negative cases: 404 for a wrong ID, 400 for bad data, 401 without a token.
⚠️ Mistake: only the happy path.

**9. When should you mock the network, and when not?**
Mock to control server errors, empty data, slow network, or third-party services. The purpose of E2E is the real system, so do not mock everything.
⚠️ Mistake: setting page.route() after goto — the mock will not work.

**10. Does 100% code coverage mean everything is correct?**
No. Coverage only shows which lines ran, not whether they were verified meaningfully. 70% with good assertions beats 100% with weak ones.
⚠️ Mistake: writing meaningless tests to chase coverage.

### Situational / debugging (5)

**11. A test fails intermittently in CI. What do you do?**
(1) Reproduce with --repeat-each=20. (2) Read the CI trace and screenshot. (3) Look for timing, weak locators, test interdependence or an external API. (4) Fix the root cause. (5) Verify with repeat again.
⚠️ Mistake: hiding it by increasing retries.

**12. A test passes locally but fails in CI. Why?**
CI is slower; screen size, timezone, locale, environment variables, secrets or data may differ; an external service may block CI's IP. Use trace and screenshot to find out.
⚠️ Mistake: saying "CI problem" and stopping.

**13. A design change broke 20 tests. What now, and how do you prevent it next time?**
First confirm it is a locator change, not a real bug. Fix the locator in the Page Object so one edit fixes all tests. Next time use getByRole/getByTestId and agree with developers on data-testid.
⚠️ Mistake: editing each test separately.

**14. What would you test for a PayPal/Razorpay payment feature?**
In sandbox mode with no real money: successful payment, failed payment, timeout, double click (double charge), duplicate renewal, and correct subscription state afterwards. Mock third-party errors and timeouts in E2E; keep a few real sandbox checks.
⚠️ Mistake: testing with a real card, or only the happy path.

**15. All tests are green, but a bug reached production. What do you do?**
Reproduce it and write a failing regression test, then fix the bug. Then ask why the test missed it: weak assertion, too much mocking, environment difference, or missing case. Adjust the test strategy.
⚠️ Mistake: fixing the bug without adding a test, or blaming someone.`,
      bn: `উত্তরগুলো মুখস্থ করবেন না, নিজের ভাষায় বলার অভ্যাস করুন।

### সহজ (৫টি)

**১. Unit, Integration ও E2E টেস্টের পার্থক্য কী?**
Unit একটা ফাংশন বা কম্পোনেন্ট আলাদা করে দেখে (দ্রুত, বেশি লেখা হয়)। Integration কয়েকটা অংশ একসাথে ঠিক চলে কি না দেখে। E2E ব্রাউজারে ব্যবহারকারীর পুরো যাত্রা দেখে (ধীর, অল্প লেখা হয়)।
⚠️ ভুল: শুধু সংজ্ঞা বলা। সাথে বলুন Testing Pyramid-এ কোনটা কত লেখেন ও কেন।

**২. Flaky test কী?**
কোড না বদলালেও যে টেস্ট কখনো পাস, কখনো ফেল করে। এতে টিম টেস্টের ওপর আস্থা হারায়।
⚠️ ভুল: "আবার চালালেই ঠিক হয়ে যায়" বলা। কারণ খুঁজে ঠিক করার কথা বলুন।

**৩. Mock আর Spy-এর পার্থক্য কী?**
Mock আসল কোডের জায়গায় নকল বসায় এবং উত্তর নিয়ন্ত্রণ করে। Spy আসল কোড চলতে দেয় কিন্তু কে কতবার কীভাবে ডাকল তা রেকর্ড করে (jest.spyOn)।
⚠️ ভুল: সবকিছু mock করা। শুধু বাইরের জিনিস (নেটওয়ার্ক, পেমেন্ট) mock করুন।

**৪. Playwright-এ কোন locator পছন্দ করেন এবং কেন?**
getByRole, getByLabel, getByTestId। এগুলো ব্যবহারকারী যেভাবে পেজ দেখে সেভাবে খোঁজে, তাই CSS বা HTML গঠন বদলালেও টেস্ট টেকে।
⚠️ ভুল: div > div:nth-child(3) ধরনের locator।

**৫. Playwright-এর auto-waiting কী?**
ক্লিক বা লেখার আগে Playwright নিজে অপেক্ষা করে এলিমেন্ট দৃশ্যমান, সক্রিয় ও স্থির হওয়া পর্যন্ত। expect(locator) সংক্রান্ত web-first assertion শর্ত পূরণ না হওয়া পর্যন্ত আবার চেষ্টা করে।
⚠️ ভুল: waitForTimeout(3000) ব্যবহার করা।

### মাঝারি (৫টি)

**৬. Page Object Model কী এবং কেন ব্যবহার করেন?**
প্রতিটা পেজের locator ও কাজ একটা class-এ রাখা। UI বদলালে শুধু একটা ফাইল ঠিক করতে হয়, আর টেস্ট পড়তে সহজ হয়। Assertion টেস্টে রাখি।
⚠️ ভুল: একটা বিশাল BasePage-এ সবকিছু ঢোকানো, বা page class-এ assertion ভরে দেওয়া।

**৭. storageState কী এবং কখন ব্যবহার করবেন না?**
একবার লগইন করে সেশন ফাইলে সেভ করে সব টেস্টে ব্যবহার করা, ফলে টেস্ট দ্রুত হয়। লগইন নিজে পরীক্ষা করা টেস্টে ব্যবহার করব না। ফাইলটা .gitignore-এ রাখি।
⚠️ ভুল: সেশন ফাইল GitHub-এ push করা।

**৮. একটা API টেস্টে শুধু 200 যাচাই করলে কেন যথেষ্ট নয়?**
Payload-এর ফিল্ড ও মানও যাচাই করা দরকার। সাথে negative case: ভুল ID-তে 404, ভুল ডেটায় 400, টোকেন ছাড়া 401।
⚠️ ভুল: শুধু happy path পরীক্ষা করা।

**৯. Network mocking কখন করবেন, কখন করবেন না?**
Server error, ফাঁকা ডেটা, ধীর নেটওয়ার্ক বা তৃতীয় পক্ষের সেবার মতো অবস্থা নিয়ন্ত্রণ করতে চাইলে করব। E2E-র মূল উদ্দেশ্য আসল সিস্টেম পরীক্ষা, তাই সবকিছু mock করব না।
⚠️ ভুল: page.route() goto-এর পরে সেট করা, তাতে mock কাজ করে না।

**১০. ১০০% code coverage মানে কি সব ঠিক?**
না। Coverage শুধু বলে কোন লাইন চলেছে, সেগুলো ঠিকমতো যাচাই হয়েছে কি না নয়। দুর্বল assertion সহ ১০০% coverage-এর চেয়ে অর্থপূর্ণ assertion সহ ৭০% ভালো।
⚠️ ভুল: Coverage-কে লক্ষ্য বানিয়ে অর্থহীন টেস্ট লেখা।

### পরিস্থিতি / Debugging (৫টি)

**১১. CI-তে একটা টেস্ট মাঝে মাঝে ফেল করছে। কী করবেন?**
(১) ফেল পুনরায় ঘটাই (--repeat-each=20)। (২) CI-র trace ও screenshot দেখি। (৩) কারণ খুঁজি: সময়ের ওপর নির্ভর, দুর্বল locator, টেস্টগুলোর পরস্পর নির্ভরতা, বা বাইরের API। (৪) মূল কারণ ঠিক করি। (৫) আবার repeat দিয়ে যাচাই করি।
⚠️ ভুল: retries বাড়িয়ে সমস্যা ঢেকে দেওয়া।

**১২. টেস্ট লোকালে পাস করে কিন্তু CI-তে ফেল করে। কেন হতে পারে?**
CI মেশিন ধীর, স্ক্রিন সাইজ বা টাইমজোন আলাদা, environment variable বা secret নেই, ডেটা আলাদা, বা বাইরের সার্ভিস CI-র IP ব্লক করছে। Trace ও screenshot দেখে কারণ ধরি।
⚠️ ভুল: "CI-র সমস্যা" বলে ছেড়ে দেওয়া।

**১৩. UI ডিজাইন বদলে ২০টা টেস্ট ভেঙে গেল। কী করবেন এবং ভবিষ্যতে কীভাবে ঠেকাবেন?**
আগে নিশ্চিত হই এটা আসল বাগ নাকি শুধু locator বদল। তারপর Page Object-এ locator ঠিক করি, ফলে এক জায়গায় ঠিক হলেই সব ঠিক হয়। ভবিষ্যতে getByRole/getByTestId ব্যবহার করি এবং ডেভেলপারের সাথে data-testid নিয়ে সমঝোতা করি।
⚠️ ভুল: প্রতিটা টেস্টে আলাদা আলাদা ঠিক করা।

**১৪. পেমেন্ট (PayPal/Razorpay) ফিচারের জন্য কী কী টেস্ট করবেন?**
Sandbox/টেস্ট মোডে আসল টাকা ছাড়াই। সফল পেমেন্ট, ব্যর্থ পেমেন্ট, timeout, ডুপ্লিকেট ক্লিক (দুবার চার্জ), ডুপ্লিকেট রিনিউয়াল, এবং পেমেন্টের পর সঠিক সাবস্ক্রিপশন অবস্থা। তৃতীয় পক্ষের সার্ভার E2E-তে mock করে error ও timeout অবস্থা বানাই, আর আসল গেটওয়েতে অল্প কিছু sandbox টেস্ট রাখি।
⚠️ ভুল: আসল কার্ড দিয়ে টেস্ট করা, বা শুধু সফল পথ দেখা।

**১৫. টেস্ট সব সবুজ, কিন্তু প্রোডাকশনে বাগ পাওয়া গেল। কী করবেন?**
আগে বাগটা পুনরায় ঘটিয়ে একটা ফেল করা টেস্ট লিখি (regression test), তারপর ঠিক করি। এরপর বুঝি কেন টেস্ট ধরেনি: দুর্বল assertion, বেশি mock, টেস্ট পরিবেশ ও প্রোডাকশনের পার্থক্য, বা কেসটাই কভার হয়নি। প্রয়োজনে টেস্ট কৌশল বদলাই।
⚠️ ভুল: শুধু বাগ ঠিক করে টেস্ট না যোগ করা, বা কাউকে দোষ দেওয়া।`,
    },
  },
];
