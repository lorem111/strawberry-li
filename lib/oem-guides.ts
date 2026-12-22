export type OemBrandSlug =
  | "samsung"
  | "xiaomi"
  | "pixel"
  | "oneplus"
  | "nothing"
  | "motorola";

export interface OemStep {
  title: string;
  detail: string;
  menuPath?: string;
}

export interface OemGotcha {
  category: "Shortcut" | "Battery" | "Lockscreen" | "Bluetooth Car Mode";
  title: string;
  fix: string;
}

export interface OemFaq {
  q: string;
  a: string;
}

export interface OemGuide {
  slug: OemBrandSlug;
  brandName: string;
  shortName: string;
  osLabel: string;
  devices: string;
  cardSummary: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  quickMenuPath: string;
  steps: OemStep[];
  gotchas: OemGotcha[];
  faqs: OemFaq[];
}

export const OEM_GUIDES: OemGuide[] = [
  {
    slug: "samsung",
    brandName: "Samsung Galaxy",
    shortName: "Samsung",
    osLabel: "One UI 6, 7 & 8",
    devices: "Galaxy S25, S24, S23, Z Fold / Flip & A-Series",
    cardSummary:
      "Remap the Side Button away from Bixby and bind One UI's Digital Assistant slot to Strawberry.",
    title: "Replace Google Assistant & Bixby on Samsung Galaxy (One UI 6/7/8)",
    description:
      "Step-by-step guide to set Strawberry as your default digital assistant on Samsung Galaxy phones, remap the Side Button away from Bixby, and keep Bluetooth Car Mode running smoothly.",
    h1: "Replace Google Assistant & Bixby on Samsung Galaxy",
    intro:
      "Samsung Galaxy phones ship with both Bixby and Google Assistant competing for your Side Button. Follow these exact One UI menu paths to launch Strawberry's hands-free AI voice assistant with a single long-press.",
    quickMenuPath:
      "Settings → Apps → Choose default apps → Digital assistant app → Strawberry",
    steps: [
      {
        title: "Install Strawberry and allow microphone access",
        detail:
          "Download Strawberry from Google Play, open it once, and tap Allow when prompted for microphone permission. Free Guest Mode works right away without signing in.",
      },
      {
        title: "Set Strawberry as Samsung's Default Digital Assistant",
        detail:
          "Open Android Settings on your Galaxy phone, pick Digital assistant app, tap Device assistance app, and select Strawberry.",
        menuPath:
          "Settings → Apps → Choose default apps → Digital assistant app → Device assistance app → Strawberry",
      },
      {
        title: "Remap the Side Button away from Bixby",
        detail:
          "By default, holding the Galaxy Side Button wakes Bixby. Switch the Press and hold action to Digital assistant so it launches Strawberry instead.",
        menuPath:
          "Settings → Advanced features → Side button → Press and hold → Digital assistant",
      },
      {
        title: "Verify instant listening from any screen",
        detail:
          "Press and hold your Side Button (or swipe diagonally inward from a bottom corner). Strawberry opens on pure OLED black and starts listening immediately.",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Bixby still opens on long-press",
        fix: "Double-check Settings → Advanced features → Side button → Press and hold is set to Digital assistant rather than Wake Bixby. Optionally disable Voice wake-up inside Bixby Settings.",
      },
      {
        category: "Battery",
        title: "One UI auto-sleeping pauses background voice loops",
        fix: "Go to Settings → Apps → Strawberry → Battery → Unrestricted, and add Strawberry to Never auto sleeping apps under Device care → Battery → Background usage limits.",
      },
      {
        category: "Lockscreen",
        title: "Assistant asks to unlock on the lock screen",
        fix: "Open Settings → Apps → Choose default apps → Digital assistant app and make sure lock-screen access is enabled so hands-free questions work while mounted in your car.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Smooth Samsung Bluetooth car audio handoff",
        fix: "Pair your car stereo normally and tap Car Mode inside Strawberry. One UI's Media Output keeps spoken replies crisp over your car speakers even when Do Not Disturb is active.",
      },
    ],
    faqs: [
      {
        q: "Can Strawberry replace both Bixby and Google Assistant on Samsung Galaxy?",
        a: "Yes. Setting Strawberry as your Default Digital Assistant replaces Google Assistant, and switching the Side Button Press and hold action to Digital assistant replaces Bixby on One UI 6, 7, and 8.",
      },
      {
        q: "How do I turn off my Samsung phone if the Side Button launches Strawberry?",
        a: "Hold Side Button + Volume Down together, or swipe down the Quick Panel and tap the Power icon in the top-right corner.",
      },
      {
        q: "Does Strawberry work with Galaxy Buds and Samsung Car Mode?",
        a: "Yes. Strawberry streams audio cleanly over Galaxy Buds and car Bluetooth receivers, and its pure #000000 OLED screen avoids glare on AMOLED Galaxy displays at night.",
      },
    ],
  },
  {
    slug: "xiaomi",
    brandName: "Xiaomi, Redmi & POCO",
    shortName: "Xiaomi",
    osLabel: "HyperOS & MIUI",
    devices: "Xiaomi 15/14, Redmi Note & POCO F/X Series",
    cardSummary:
      "Bind the 0.5s Power Button shortcut in HyperOS / MIUI and disable battery throttling for Car Mode.",
    title: "Replace Google Assistant on Xiaomi, Redmi & POCO (HyperOS & MIUI)",
    description:
      "Exact HyperOS and MIUI steps to set Strawberry as your default digital assistant on Xiaomi, Redmi, and POCO phones — including Power Button gestures, Autostart, and lockscreen permissions.",
    h1: "Replace Google Assistant on Xiaomi, Redmi & POCO",
    intro:
      "Xiaomi's HyperOS and MIUI tuck the Digital Assistant menu and Power Button shortcut under different settings panels — and enforce strict background battery limits. Use this exact checklist for instant launches.",
    quickMenuPath:
      "Settings → Additional settings → Gesture shortcuts → Launch digital assistant",
    steps: [
      {
        title: "Install Strawberry and grant microphone permission",
        detail:
          "Download Strawberry from Google Play, launch it once, and allow microphone access so voice capture starts with zero delay.",
      },
      {
        title: "Select Strawberry as your Digital Assistant app",
        detail:
          "Open Manage apps, tap the three-dot menu in the top-right corner, choose Other settings → Default apps → Assist & voice input, and pick Strawberry.",
        menuPath:
          "Settings → Apps → Manage apps → ⋮ → Default apps → Assist & voice input → Strawberry",
      },
      {
        title: "Enable the 0.5s Power Button gesture",
        detail:
          "Turn on the half-second Power Button shortcut so holding the power key opens Strawberry instead of the reboot menu.",
        menuPath:
          "Settings → Additional settings → Gesture shortcuts → Launch digital assistant → Press and hold Power button for 0.5s",
      },
      {
        title: "Enable Autostart and No Restrictions battery mode",
        detail:
          "HyperOS aggressively kills background apps. Turning on Autostart and disabling Battery saver restrictions guarantees fast wake-ups and uninterrupted Bluetooth Car Mode.",
        menuPath:
          "Settings → Apps → Manage apps → Strawberry → Autostart (ON) & Battery saver → No restrictions",
      },
    ],
    gotchas: [
      {
        category: "Battery",
        title: "HyperOS closes Strawberry during long drives",
        fix: "Set Battery saver to No restrictions, turn on Background autostart, and optionally long-press Strawberry in the Recents switcher to tap the padlock icon.",
      },
      {
        category: "Shortcut",
        title: "Power button opens the shutdown slider instead",
        fix: "Verify Press and hold the Power button for 0.5s is enabled under Additional settings → Gesture shortcuts → Launch digital assistant. Hold for 3 seconds whenever you need the power menu.",
      },
      {
        category: "Lockscreen",
        title: "Voice overlay doesn't pop over the lock screen",
        fix: "Open App info → Other permissions for Strawberry and allow both Show on Lock screen and Display pop-up windows while running in the background.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Car Bluetooth mic routing on Redmi & POCO",
        fix: "Start Strawberry Car Mode after your phone connects to your car stereo. If your car uses older HFP Bluetooth, keep Media audio and Call audio enabled for the car device.",
      },
    ],
    faqs: [
      {
        q: "Does replacing Google Assistant work on both Xiaomi HyperOS and older MIUI?",
        a: "Yes. Both HyperOS and MIUI support Android's standard Digital Assistant API, so Strawberry works on Xiaomi flagships, Redmi Note phones, and POCO devices.",
      },
      {
        q: "Why do I need Autostart enabled on Xiaomi phones?",
        a: "HyperOS restricts background services by default. Enabling Autostart and setting Battery saver to No restrictions keeps Strawberry responsive when triggered from your power button or car Bluetooth.",
      },
      {
        q: "Can I launch Strawberry without changing my Xiaomi default assistant?",
        a: "Yes. You can add the 1-tap Strawberry Home Screen widget or the Quick Settings tile in the HyperOS Control Center.",
      },
    ],
  },
  {
    slug: "pixel",
    brandName: "Google Pixel",
    shortName: "Pixel",
    osLabel: "Android 14, 15 & 16",
    devices: "Pixel 10, 9, 8, 7, 6 & Pixel Fold / a-Series",
    cardSummary:
      "Swap Gemini or Google Assistant out of Pixel's Power Button and corner-swipe triggers in seconds.",
    title: "Replace Google Assistant & Gemini on Google Pixel (Android 14–16)",
    description:
      "How to replace Google Assistant or Gemini with Strawberry on Google Pixel phones running Android 14, 15, or 16 using Power Button hold and corner swipe gestures.",
    h1: "Replace Google Assistant & Gemini on Google Pixel",
    intro:
      "Google Pixel makes switching your default digital assistant straightforward — even if your phone recently switched to Gemini. Rebind your power button and bottom-corner swipe to Strawberry in under 30 seconds.",
    quickMenuPath:
      "Settings → Apps → Default apps → Digital assistant app → Strawberry",
    steps: [
      {
        title: "Install Strawberry from Google Play",
        detail:
          "Download Strawberry, open the app, and grant microphone permission. You can test hands-free replies immediately in Free Guest Mode.",
      },
      {
        title: "Switch Default Digital Assistant away from Google / Gemini",
        detail:
          "Open Pixel Settings and pick Strawberry as your Default digital assistant app — or simply tap Set as Default Assistant inside Strawberry's own settings.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Default digital assistant app → Strawberry",
      },
      {
        title: "Bind the Pixel Power Button to Digital Assistant",
        detail:
          "Ensure holding your power button launches your digital assistant rather than the power menu.",
        menuPath:
          "Settings → System → Gestures → Press & hold power button → Digital assistant",
      },
      {
        title: "Optional: Enable bottom-corner swipe gesture",
        detail:
          "If you prefer one-handed thumb swipes, keep Swipe to invoke assistant enabled in Gesture navigation settings.",
        menuPath:
          "Settings → System → Navigation mode → Gesture navigation (⚙) → Swipe to invoke assistant",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Gemini prompt returns after a Google app update",
        fix: "Occasionally a Google app update asks if you want to switch back to Gemini. Decline the prompt or re-select Strawberry under Settings → Apps → Default apps → Digital assistant app.",
      },
      {
        category: "Battery",
        title: "Adaptive Battery throttles extended Car Mode sessions",
        fix: "Go to Settings → Apps → Strawberry → App battery usage → Allow background usage → Unrestricted for uninterrupted voice loops on long drives.",
      },
      {
        category: "Lockscreen",
        title: "Triggering Strawberry while your Pixel is locked",
        fix: "Turn on lock-screen access under Digital assistant app settings so holding the power button launches Strawberry without unlocking first.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Hands-free audio with Pixel Buds and car stereos",
        fix: "Strawberry works cleanly with Pixel Buds and car Bluetooth hands-free kits. Note that the 'Hey Google' wake word stays exclusive to Google's app, so power-button hold or Car Mode loop is the fastest hands-free flow.",
      },
    ],
    faqs: [
      {
        q: "Can Strawberry replace Gemini on Google Pixel 9 and Pixel 10?",
        a: "Yes. Android 14, 15, and 16 let you replace Gemini or Google Assistant with Strawberry inside Settings → Apps → Default apps → Digital assistant app.",
      },
      {
        q: "Can Strawberry still set Pixel timers, alarms, and Google Maps directions?",
        a: "Yes. Strawberry triggers native Android voice actions for timers, alarms, Google Maps turn-by-turn navigation, media playback controls, and opening installed apps.",
      },
      {
        q: "How do I restart my Pixel after assigning the power button to Strawberry?",
        a: "Press Power + Volume Up together, or swipe down twice from the top of the screen and tap the Power icon in the bottom-right corner.",
      },
    ],
  },
  {
    slug: "oneplus",
    brandName: "OnePlus",
    shortName: "OnePlus",
    osLabel: "OxygenOS 14, 15 & 16",
    devices: "OnePlus 13, 12, 11, Open & Nord Series",
    cardSummary:
      "Assign OxygenOS's Power Button to Strawberry and keep background voice loops active during commutes.",
    title: "Replace Google Assistant on OnePlus Phones (OxygenOS Guide)",
    description:
      "Learn how to set Strawberry as your default digital assistant on OnePlus phones running OxygenOS, remap the Power Button, and configure battery settings for Bluetooth Car Mode.",
    h1: "Replace Google Assistant on OnePlus (OxygenOS)",
    intro:
      "OnePlus OxygenOS gives you fast hardware access via the Power Button and smooth gesture navigation. Configure these three settings so Strawberry opens straight into listening from any app.",
    quickMenuPath:
      "Settings → Accessibility & convenience → Power button → Voice assistant",
    steps: [
      {
        title: "Install Strawberry and enable microphone access",
        detail:
          "Download Strawberry on Google Play and complete the quick microphone permission prompt to start talking in Free Guest Mode.",
      },
      {
        title: "Choose Strawberry as your Default Digital Assistant",
        detail:
          "Open OnePlus Default apps settings and select Strawberry as your Digital assistant app.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Strawberry",
      },
      {
        title: "Set Press & Hold Power Button to Voice Assistant",
        detail:
          "Bind holding the power key to your digital assistant instead of the power menu (location varies slightly between OxygenOS 14 and 15/16).",
        menuPath:
          "Settings → Accessibility & convenience (or Additional settings) → Power button → Press and hold → Voice assistant",
      },
      {
        title: "Allow background activity for Bluetooth Car Mode",
        detail:
          "Allow foreground and background activity in Strawberry's battery panel so hands-free Car Mode never pauses mid-commute.",
        menuPath:
          "Settings → Apps → App management → Strawberry → Battery usage → Allow background activity",
      },
    ],
    gotchas: [
      {
        category: "Battery",
        title: "OxygenOS pauses background voice sessions",
        fix: "Under Settings → Apps → App management → Strawberry → Battery usage, enable both Allow foreground activity and Allow background activity, and turn off Pause app activity if unused.",
      },
      {
        category: "Shortcut",
        title: "Power button opens Power Off / Restart menu",
        fix: "Switch Press and hold the Power button to Voice assistant inside Accessibility & convenience → Power button. Use Power + Volume Up anytime you want to reboot.",
      },
      {
        category: "Lockscreen",
        title: "Using Strawberry without unlocking your OnePlus",
        fix: "Enable lock-screen access under Digital assistant app settings so holding the power button launches listening right from your dashboard mount.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Alert Slider on Silent while driving",
        fix: "Even with the OnePlus Alert Slider switched to Silent or Vibrate, Strawberry plays spoken answers over Bluetooth audio when connected to your car stereo or earbuds.",
      },
    ],
    faqs: [
      {
        q: "Does Strawberry work with OnePlus OxygenOS 15 and 16?",
        a: "Yes. Strawberry integrates cleanly with OxygenOS Default Digital Assistant and Power Button shortcuts across OnePlus flagships, OnePlus Open, and Nord devices.",
      },
      {
        q: "Will OnePlus battery optimization break hands-free Car Mode?",
        a: "Not once you enable Allow background activity under Strawberry's Battery usage settings — Car Mode stays responsive for your entire drive.",
      },
      {
        q: "Does Strawberry's OLED black theme save battery on OnePlus AMOLED displays?",
        a: "Yes. Strawberry uses a true #000000 black background so AMOLED pixels stay off, reducing glare and power draw during night driving.",
      },
    ],
  },
  {
    slug: "nothing",
    brandName: "Nothing Phone",
    shortName: "Nothing",
    osLabel: "Nothing OS 2.5, 3.0 & 3.5",
    devices: "Nothing Phone (3a), (2a), (2), (1) & CMF Phone",
    cardSummary:
      "Pair Strawberry's pure #000000 OLED look with Nothing OS power-button gestures and clean widgets.",
    title: "Replace Google Assistant on Nothing Phone (Nothing OS Guide)",
    description:
      "Set Strawberry as your default digital assistant on Nothing Phone and CMF Phone running Nothing OS — clean power-button setup, minimal OLED widget, and Bluetooth Car Mode tips.",
    h1: "Replace Google Assistant on Nothing Phone",
    intro:
      "Strawberry's minimal, pure-black OLED aesthetic feels right at home on Nothing OS. Follow these quick Nothing OS gesture steps to bind your power button directly to Strawberry.",
    quickMenuPath:
      "Settings → System → Gestures → Press & hold power button → Digital assistant",
    steps: [
      {
        title: "Install Strawberry from Google Play",
        detail:
          "Download Strawberry, open it once, and allow microphone permission — no login required to test Free Guest Mode.",
      },
      {
        title: "Set Strawberry as your Default Digital Assistant",
        detail:
          "Open Nothing OS Default apps settings (or tap Set as Default Assistant inside Strawberry) and choose Strawberry.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Strawberry",
      },
      {
        title: "Bind the Power Button gesture",
        detail:
          "Configure holding the Power button to trigger your digital assistant instantly from any app or home screen.",
        menuPath:
          "Settings → System → Gestures → Press & hold power button → Digital assistant",
      },
      {
        title: "Optional: Drop the minimal Strawberry Home Widget",
        detail:
          "Long-press your Nothing OS home screen → Widgets → Strawberry to place a distraction-free 1-tap voice launcher alongside your monochrome icons.",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Power button vs. Essential Key on newer models",
        fix: "Use the standard Power button under System → Gestures → Press & hold power button for your Android Digital Assistant slot.",
      },
      {
        category: "Battery",
        title: "Keep Bluetooth Car Mode alive on long trips",
        fix: "Open Settings → Apps → Strawberry → App battery usage and select Unrestricted so Nothing OS never sleeps Strawberry mid-conversation.",
      },
      {
        category: "Lockscreen",
        title: "Hands-free trigger from the lock screen",
        fix: "Allow assistant access while locked in Digital assistant app settings so holding the power button wakes Strawberry immediately.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Clean Bluetooth audio on Nothing Ear & car kits",
        fix: "Nothing OS uses a near-stock Android Bluetooth stack, making Nothing Ear buds and car stereos switch smoothly into Strawberry Car Mode.",
      },
    ],
    faqs: [
      {
        q: "Does Strawberry work on CMF Phone and Nothing Phone (2a) / (3a)?",
        a: "Yes. Every Nothing Phone and CMF Phone running Nothing OS supports Android's standard Digital Assistant API and Power Button gesture.",
      },
      {
        q: "Can I add Strawberry to Nothing OS Quick Settings?",
        a: "Yes. Edit your Quick Settings tiles and add the Strawberry tile for one-tap voice access from anywhere.",
      },
      {
        q: "Does Strawberry store my chat history on cloud servers?",
        a: "No. Your voice conversations and attached photos stay stored locally on your Nothing Phone and can be cleared anytime.",
      },
    ],
  },
  {
    slug: "motorola",
    brandName: "Motorola",
    shortName: "Motorola",
    osLabel: "Hello UI & My UX",
    devices: "Motorola Razr, Edge, Moto G Power & Stylus",
    cardSummary:
      "Replace Google Assistant on Motorola Hello UI and My UX via Gestures and Default Apps.",
    title: "Replace Google Assistant on Motorola Phones (Hello UI & My UX)",
    description:
      "How to set Strawberry as your default digital assistant on Motorola Razr, Edge, and Moto G phones running Hello UI or My UX — power button setup and Car Mode tips.",
    h1: "Replace Google Assistant on Motorola Phones",
    intro:
      "Motorola's Hello UI and My UX stay close to clean Android, making it effortless to swap out Google Assistant for Strawberry across Motorola Razr, Edge, and Moto G devices.",
    quickMenuPath:
      "Settings → Gestures → Press & hold power button → Digital assistant",
    steps: [
      {
        title: "Install Strawberry from Google Play",
        detail:
          "Download Strawberry, launch it once, and allow microphone permission to start immediately in Free Guest Mode.",
      },
      {
        title: "Choose Strawberry as your Default Digital Assistant",
        detail:
          "Open Default apps in Motorola Settings and set Strawberry as your Digital assistant app.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Strawberry",
      },
      {
        title: "Enable Press & Hold Power Button for Assistant",
        detail:
          "Open Motorola's Gestures menu and assign Press & hold power button to Digital assistant.",
        menuPath:
          "Settings → Gestures (or System → Gestures) → Press & hold power button → Digital assistant",
      },
      {
        title: "Set Battery usage to Unrestricted",
        detail:
          "Keep Strawberry unrestricted in battery settings so voice replies and Bluetooth Car Mode stay instant even after hours in standby.",
        menuPath:
          "Settings → Apps → Strawberry → App battery usage → Unrestricted",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Moto AI or Google Assistant intercepts your gesture",
        fix: "Re-open Settings → Apps → Default apps → Digital assistant app and confirm Strawberry is selected so both the power button and bottom-corner swipe launch Strawberry.",
      },
      {
        category: "Battery",
        title: "Adaptive Battery slows down wake-up after standby",
        fix: "Switch Strawberry to Unrestricted under Settings → Apps → Strawberry → App battery usage to guarantee instant microphone activation.",
      },
      {
        category: "Lockscreen",
        title: "Quick voice launch from Motorola Lock Screen & Razr external display",
        fix: "Enable assistant access on the lock screen in Digital assistant app settings so you can ask quick questions without unlocking.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Night-safe OLED dashboard driving",
        fix: "Open Strawberry Car Mode once paired to your car Bluetooth for hands-free continuous voice loops and a glare-free pure black interface.",
      },
    ],
    faqs: [
      {
        q: "Does Strawberry work on Motorola Razr, Edge, and Moto G phones?",
        a: "Yes. Strawberry supports Android 8.0+ and registers as a standard Digital Assistant across Motorola Hello UI and My UX devices.",
      },
      {
        q: "How do I power off my Motorola phone once the power button triggers Strawberry?",
        a: "Press Power + Volume Up together, or swipe down the Quick Settings shade and tap the Power icon.",
      },
      {
        q: "Can I use Strawberry without creating an account on Motorola?",
        a: "Yes. Free Guest Mode works instantly with zero sign-in, and signing in later unlocks all 46 studio HD voices plus 1 month free Strawberry Pro for 2026 signups.",
      },
    ],
  },
];

export const OEM_GUIDE_BY_SLUG = new Map<string, OemGuide>(
  OEM_GUIDES.map((guide) => [guide.slug, guide])
);
