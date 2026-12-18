# Barakah Circle: App Store release kit

Everything Apple asks for, ready to copy into App Store Connect.

## 1. One-time setup (about 30 minutes, only you can do this)

1. **Join the Apple Developer Program** at developer.apple.com/programs ($99 a year). Wait for the approval email.
2. **Create the app record.** In App Store Connect, go to Apps → **+** → New App:
   - Platform: iOS
   - Name: `Barakah Circle` (if it's taken, try `Barakah Circle: Muslim Daily`)
   - Primary language: English (U.K.)
   - Bundle ID: register `app.barakahcircle.ios` first at developer.apple.com → Certificates, IDs & Profiles → Identifiers → **+** → App IDs. Then pick it here.
   - SKU: `barakahcircle-ios`
3. **Create an API key** so GitHub can upload for you. In App Store Connect, go to Users and Access → Integrations → App Store Connect API → Team Keys → **+**:
   - Name: `GitHub release`
   - Access: **Admin** (needed so the build can create its own signing certificate)
   - Download the `.p8` file. Apple lets you download it only once.
4. **Add four secrets to GitHub.** In this repository, go to Settings → Secrets and variables → Actions → New repository secret:

   | Secret | Where to find it |
   |---|---|
   | `APPLE_TEAM_ID` | developer.apple.com → Account → Membership details → Team ID |
   | `ASC_KEY_ID` | The Key ID next to your new API key |
   | `ASC_ISSUER_ID` | The Issuer ID shown above the keys list |
   | `ASC_KEY_P8` | Open the `.p8` file in a text editor and paste all of it, including the BEGIN and END lines |

5. **Make the privacy policy public.** In this repository, go to Settings → Pages and serve the `main` branch. The policy is then at
   `https://nizzyl.github.io/Barakah/support/`

## 2. Build and upload (one click, every release)

GitHub → **Actions** → **iOS release** → **Run workflow**, then enter the version (for example `1.0.0`).
A GitHub-hosted Mac builds the app and uploads it to App Store Connect in about 15–25 minutes.
The build then appears under the app's **TestFlight** tab after Apple processes it, which takes another 10–30 minutes.

## 3. App Store listing (copy and paste)

**Name** (30 max)
Barakah Circle

**Subtitle** (30 max)
Prayer, Quran & daily good

**Category**
Primary: Lifestyle · Secondary: Education

**Promotional text** (170 max)
Get ready for Ramadan: accurate prayer times, a khatam plan to finish the Quran by Eid, recitation checking, adhkar and a gentle way to beat the endless scroll.

**Description**
Barakah Circle is a calm, beautiful companion for every day of the Islamic year.

PRAYER
• Accurate prayer times for any city, calculated on your phone
• Choose your calculation method and Asr (Standard or Hanafi)
• Qibla direction and gentle prayer reminders

QURAN
• The full Quran in Uthmani script, with translations in more than 50 languages
• A daily khatam plan to finish the whole Quran by Eid
• Listen to recitations of Al-Fatihah, Yasin, Al-Mulk and Juz Amma

RECITE & CHECK
• Recite out loud and see every missed or mistaken word highlighted
• Typing and hifz tests to strengthen your memorisation
• Everything is analysed on your phone. Your voice is never uploaded

YOUR DAY
• Tick off prayers, dhikr, Quran pages and daily good deeds
• Morning and evening adhkar
• Islamic calendar with Ramadan, Arafah, Eid, Ashura and more
• Streaks and badges that stay private to you

TAZKIYAH
• A daily Name of Allah, verse and hadith to learn and live
• Habit tracker, muhasabah journal, intentions and tadabbur notes

FOCUS: BEAT THE ENDLESS SCROLL
• Set a daily intention for Reels, TikTok and Shorts
• A 5-second pause before you scroll, short timed sessions and breaks
• Step-by-step help to lock the apps with Screen Time once your time is up

PRIVATE BY DESIGN
No account, no ads, no trackers, no analytics. Your data stays on your phone.

**Keywords** (100 max, comma-separated, no spaces)
muslim,islam,salah,namaz,adhan,azan,quran,qibla,ramadan,dhikr,adhkar,dua,hadith,prayer times,hifz

**Support URL**
https://nizzyl.github.io/Barakah/support/

**Privacy policy URL**
https://nizzyl.github.io/Barakah/support/#privacy

**Copyright**
2026 Barakah Circle

**Screenshots** (iPhone 6.9" display, 1290 × 2796)
Upload `store/screenshots/appstore-1.png` to `appstore-6.png` in that order.

## 4. App Privacy ("nutrition label")

Answer **"No, we do not collect data from this app."**
Nothing leaves the phone: no account, no analytics, no ads, no server. The microphone and location are used on the device only and never transmitted, which Apple does not count as collection.

## 5. Age rating

Answer **None** to every question, and **No** to unrestricted web access, gambling, contests and user-generated content.
The result should be **4+**.

## 6. Pricing

Free. Leave in-app purchases off for version 1.0.
Pro, Family and friend trials need Apple's In-App Purchase set up before they can be sold in the iPhone app, so those parts are hidden in this build.

## 7. Notes for the reviewer (App Review Information → Notes)

> Barakah Circle is a fully offline Islamic daily companion. No sign-in is needed.
> The microphone is used only in Quran → Recite & check, to compare the user's recitation with the Quran text on the device.
> Location is optional: Me → "Use my current location" finds the city for prayer times. Users can type a city instead.
> The Focus tab (Me → Barakah Guard → Focus) offers an optional "barakah://pause" link that users can add to an iOS Shortcuts automation themselves. The app does not control or block other apps; it links to Apple's own Screen Time settings for that.

## 8. Before you press Submit

- [ ] Check that the Quran translations and recitation audio you ship allow use in an app on the App Store. Credit each source in the app.
- [ ] Install the TestFlight build on your own iPhone and try prayer times, the Quran, recitation (allow the microphone) and reminders.
- [ ] Add the build to version 1.0, then **Submit for Review**. Apple usually replies within 1–3 days.
