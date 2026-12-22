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
      "Point the Side Button away from Bixby and set Strawberry as your default assistant in One UI.",
    title: "Replace Google Assistant & Bixby on Samsung Galaxy (One UI 6/7/8)",
    description:
      "How to make Strawberry your default assistant on Samsung Galaxy phones, remap the Side Button off Bixby, and stop One UI from putting it to sleep.",
    h1: "Replace Google Assistant & Bixby on Samsung Galaxy",
    intro:
      "Samsung phones have both Bixby and Google Assistant fighting over your Side Button. Change two menus in One UI and a single long-press opens Strawberry instead.",
    quickMenuPath:
      "Settings → Apps → Choose default apps → Digital assistant app → Strawberry",
    steps: [
      {
        title: "Install Strawberry and allow mic access",
        detail:
          "Grab Strawberry from Google Play, open it once, and allow microphone permission. You can test it right away in Guest Mode without signing in.",
      },
      {
        title: "Set Strawberry as your default digital assistant",
        detail:
          "Open Settings on your Galaxy, go to Choose default apps, tap Digital assistant app → Device assistance app, and pick Strawberry.",
        menuPath:
          "Settings → Apps → Choose default apps → Digital assistant app → Device assistance app → Strawberry",
      },
      {
        title: "Remap the Side Button off Bixby",
        detail:
          "Out of the box, holding the Side Button usually wakes Bixby. Switch Press and hold to Digital assistant so it launches Strawberry instead.",
        menuPath:
          "Settings → Advanced features → Side button → Press and hold → Digital assistant",
      },
      {
        title: "Give it a quick test",
        detail:
          "Hold your Side Button (or swipe diagonally up from a bottom corner). Strawberry should pop open listening right away.",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Bixby keeps popping up on long-press",
        fix: "Check that Settings → Advanced features → Side button → Press and hold is set to Digital assistant rather than Wake Bixby. If you don't use Bixby at all, you can turn off Voice wake-up inside Bixby Settings too.",
      },
      {
        category: "Battery",
        title: "One UI puts Strawberry to sleep in the background",
        fix: "Samsung's battery manager is fairly aggressive. Go to Settings → Apps → Strawberry → Battery → Unrestricted, and add Strawberry to Never auto sleeping apps under Device care → Battery → Background usage limits.",
      },
      {
        category: "Lockscreen",
        title: "Phone asks you to unlock first",
        fix: "Open Settings → Apps → Choose default apps → Digital assistant app and make sure lock-screen access is toggled on so hands-free questions work while mounted in your car.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Car audio and Galaxy Buds routing",
        fix: "Pair your car stereo like usual and tap Car Mode inside Strawberry. One UI handles Bluetooth handoff reliably, and spoken replies still play over your car speakers even when Do Not Disturb is active.",
      },
    ],
    faqs: [
      {
        q: "Can Strawberry replace both Bixby and Google Assistant on Samsung Galaxy?",
        a: "Yes. Picking Strawberry as your Default Digital Assistant swaps out Google Assistant, and switching the Side Button Press and hold action to Digital assistant gets Bixby out of the way on One UI 6, 7, and 8.",
      },
      {
        q: "How do I turn off my Samsung if the Side Button launches Strawberry?",
        a: "Hold Side Button + Volume Down together, or swipe down the Quick Panel and tap the Power icon in the top-right corner.",
      },
      {
        q: "Does Strawberry work with Galaxy Buds and car Bluetooth?",
        a: "Yes. Voice input and spoken replies route cleanly over Galaxy Buds and car Bluetooth receivers, and the plain black screen stays easy on the eyes on AMOLED displays at night.",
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
      "Turn on the 0.5s Power Button shortcut in HyperOS or MIUI and stop Xiaomi from killing it in the background.",
    title: "Replace Google Assistant on Xiaomi, Redmi & POCO (HyperOS & MIUI)",
    description:
      "Exact HyperOS and MIUI steps to set Strawberry as your default digital assistant on Xiaomi, Redmi, and POCO phones—plus Autostart, battery, and lockscreen fixes.",
    h1: "Replace Google Assistant on Xiaomi, Redmi & POCO",
    intro:
      "HyperOS and MIUI tuck the default assistant picker and power-button shortcut into different corners of Settings—and Xiaomi's background battery killer is strict. Follow these steps so Strawberry actually stays awake.",
    quickMenuPath:
      "Settings → Additional settings → Gesture shortcuts → Launch digital assistant",
    steps: [
      {
        title: "Install Strawberry and allow mic access",
        detail:
          "Download Strawberry from Google Play, launch it once, and approve the microphone prompt.",
      },
      {
        title: "Select Strawberry as your default assistant",
        detail:
          "Open Manage apps, tap the three-dot menu in the top-right corner, go to Other settings → Default apps → Assist & voice input, and pick Strawberry.",
        menuPath:
          "Settings → Apps → Manage apps → ⋮ → Default apps → Assist & voice input → Strawberry",
      },
      {
        title: "Turn on the 0.5s Power Button shortcut",
        detail:
          "Enable the half-second Power Button hold so pressing it opens Strawberry instead of bringing up the reboot slider.",
        menuPath:
          "Settings → Additional settings → Gesture shortcuts → Launch digital assistant → Press and hold Power button for 0.5s",
      },
      {
        title: "Enable Autostart and turn off battery restrictions",
        detail:
          "HyperOS loves closing background apps. Flipping on Autostart and setting Battery saver to No restrictions keeps launches snappy and stops Car Mode from getting killed mid-drive.",
        menuPath:
          "Settings → Apps → Manage apps → Strawberry → Autostart (ON) & Battery saver → No restrictions",
      },
    ],
    gotchas: [
      {
        category: "Battery",
        title: "HyperOS closes Strawberry on longer drives",
        fix: "Set Battery saver to No restrictions and turn on Background autostart. If Xiaomi still closes it, open your Recents screen, long-press Strawberry's card, and tap the padlock icon to lock it in memory.",
      },
      {
        category: "Shortcut",
        title: "Holding Power still opens the shutdown menu",
        fix: "Double-check that Press and hold the Power button for 0.5s is enabled under Additional settings → Gesture shortcuts → Launch digital assistant. Hold for 3 seconds whenever you actually need the power menu.",
      },
      {
        category: "Lockscreen",
        title: "Nothing pops up over the lock screen",
        fix: "Open App info → Other permissions for Strawberry and allow both Show on Lock screen and Display pop-up windows while running in the background.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Car Bluetooth mic routing on Redmi & POCO",
        fix: "Wait until your phone connects to your car stereo before opening Car Mode. On older HFP head units, check your car's Bluetooth device settings and make sure both Call audio and Media audio are switched on.",
      },
    ],
    faqs: [
      {
        q: "Does this work on both Xiaomi HyperOS and older MIUI?",
        a: "Yes. Both HyperOS and MIUI use Android's standard Digital Assistant setting, so Strawberry works on Xiaomi flagships, Redmi Note phones, and POCO devices.",
      },
      {
        q: "Why does Xiaomi need Autostart enabled?",
        a: "HyperOS restricts background services by default to save standby battery. Turning on Autostart and No restrictions stops the system from freezing Strawberry when you trigger it from the power button or over car Bluetooth.",
      },
      {
        q: "Can I use Strawberry without changing my default assistant?",
        a: "Sure. You can drop the 1-tap Strawberry widget onto your home screen or add its Quick Settings tile in the HyperOS Control Center.",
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
      "Swap Gemini or Google Assistant off your Pixel's power button and corner-swipe gesture.",
    title: "Replace Google Assistant & Gemini on Google Pixel (Android 14–16)",
    description:
      "How to switch your Google Pixel from Gemini or Google Assistant to Strawberry on Android 14, 15, or 16—including power button and corner swipe setup.",
    h1: "Replace Google Assistant & Gemini on Google Pixel",
    intro:
      "Pixels keep the assistant settings right where you'd expect them, even if an update recently switched your phone over to Gemini. Rebinding the power button and corner swipe takes about half a minute.",
    quickMenuPath:
      "Settings → Apps → Default apps → Digital assistant app → Strawberry",
    steps: [
      {
        title: "Install Strawberry from Google Play",
        detail:
          "Download Strawberry, open it once, and allow microphone permission. Guest Mode works right away if you just want to try it first.",
      },
      {
        title: "Switch the default assistant off Google / Gemini",
        detail:
          "Open Pixel Settings and pick Strawberry as your Default digital assistant app—or just tap Set as Default Assistant inside Strawberry's settings to jump straight there.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Default digital assistant app → Strawberry",
      },
      {
        title: "Bind the Power Button to Digital Assistant",
        detail:
          "Make sure holding your power button launches your digital assistant rather than the power menu.",
        menuPath:
          "Settings → System → Gestures → Press & hold power button → Digital assistant",
      },
      {
        title: "Optional: Keep the bottom-corner swipe on",
        detail:
          "If you like one-handed thumb swipes, leave Swipe to invoke assistant enabled in Gesture navigation settings.",
        menuPath:
          "Settings → System → Navigation mode → Gesture navigation (⚙) → Swipe to invoke assistant",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Google app updates nag you to switch back to Gemini",
        fix: "Every so often a Google app update asks if you want to switch back to Gemini. Just dismiss the prompt, or re-select Strawberry under Settings → Apps → Default apps → Digital assistant app.",
      },
      {
        category: "Battery",
        title: "Adaptive Battery interrupts longer Car Mode sessions",
        fix: "Go to Settings → Apps → Strawberry → App battery usage → Allow background usage → Unrestricted if you notice it pausing on longer drives.",
      },
      {
        category: "Lockscreen",
        title: "Using Strawberry while your Pixel is locked",
        fix: "Turn on lock-screen access under Digital assistant app settings so holding the power button launches listening without unlocking first.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Pixel Buds, car stereos, and 'Hey Google'",
        fix: "Strawberry routes cleanly over Pixel Buds and car Bluetooth hands-free kits. One heads-up: Android reserves the 'Hey Google' wake word exclusively for Google's own app, so holding the power button or starting Car Mode is the fastest hands-free trigger.",
      },
    ],
    faqs: [
      {
        q: "Can Strawberry replace Gemini on Google Pixel 9 and Pixel 10?",
        a: "Yes. Android 14, 15, and 16 all let you swap Gemini or Google Assistant for Strawberry inside Settings → Apps → Default apps → Digital assistant app.",
      },
      {
        q: "Can Strawberry still set Pixel timers, alarms, and Google Maps directions?",
        a: "Yes. It triggers standard Android actions for timers, alarms, Google Maps turn-by-turn navigation, media playback controls, and opening installed apps.",
      },
      {
        q: "How do I restart my Pixel once the power button opens Strawberry?",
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
      "Bind OxygenOS's Power Button to Strawberry and keep background battery rules from pausing Car Mode.",
    title: "Replace Google Assistant on OnePlus Phones (OxygenOS Guide)",
    description:
      "How to set Strawberry as your default digital assistant on OnePlus phones running OxygenOS, remap the Power Button, and adjust battery settings for Bluetooth Car Mode.",
    h1: "Replace Google Assistant on OnePlus (OxygenOS)",
    intro:
      "OxygenOS makes it quick to map the power button to a third-party assistant, though OnePlus's background battery rules need a quick toggle if you use Car Mode on longer drives.",
    quickMenuPath:
      "Settings → Accessibility & convenience → Power button → Voice assistant",
    steps: [
      {
        title: "Install Strawberry and allow mic access",
        detail:
          "Grab Strawberry from Google Play, open it once, and approve the microphone prompt.",
      },
      {
        title: "Choose Strawberry as your default assistant",
        detail:
          "Open Default apps in OnePlus Settings and pick Strawberry as your Digital assistant app.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Strawberry",
      },
      {
        title: "Set Press & Hold Power Button to Voice Assistant",
        detail:
          "Map holding the power key to your digital assistant instead of the power menu. The parent menu name shifts slightly between OxygenOS 14 and 15/16.",
        menuPath:
          "Settings → Accessibility & convenience (or Additional settings) → Power button → Press and hold → Voice assistant",
      },
      {
        title: "Allow background activity for Car Mode",
        detail:
          "Turn on background activity in Strawberry's battery settings so OxygenOS doesn't pause your voice loop halfway through a commute.",
        menuPath:
          "Settings → Apps → App management → Strawberry → Battery usage → Allow background activity",
      },
    ],
    gotchas: [
      {
        category: "Battery",
        title: "OxygenOS pauses background voice sessions",
        fix: "Under Settings → Apps → App management → Strawberry → Battery usage, turn on both Allow foreground activity and Allow background activity, and switch off Pause app activity if unused.",
      },
      {
        category: "Shortcut",
        title: "Power button still opens Power Off / Restart",
        fix: "Switch Press and hold the Power button to Voice assistant inside Accessibility & convenience → Power button. Press Power + Volume Up together whenever you want to reboot.",
      },
      {
        category: "Lockscreen",
        title: "Launching without unlocking your OnePlus",
        fix: "Turn on lock-screen access under Digital assistant app settings so holding the power button works straight from a dash mount without unlocking first.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Alert Slider on Silent while driving",
        fix: "Even if you leave your OnePlus Alert Slider on Silent or Vibrate, Strawberry still plays spoken answers over Bluetooth when connected to your car stereo or earbuds.",
      },
    ],
    faqs: [
      {
        q: "Does Strawberry work on OxygenOS 15 and 16?",
        a: "Yes. It plugs into the standard OxygenOS Digital Assistant and Power Button settings across OnePlus flagships, the OnePlus Open, and Nord phones.",
      },
      {
        q: "Will OnePlus battery optimization break Car Mode?",
        a: "Not once you flip on Allow background activity under Strawberry's Battery usage panel—after that, it stays alive for the whole drive.",
      },
      {
        q: "Is the dark screen easy on OnePlus AMOLED displays at night?",
        a: "Yes. The background is plain black, so AMOLED pixels stay off—less glare on the windshield and a little less battery draw on night drives.",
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
      "Map the Nothing OS power button to Strawberry and drop a clean black widget onto your home screen.",
    title: "Replace Google Assistant on Nothing Phone (Nothing OS Guide)",
    description:
      "How to set Strawberry as your default digital assistant on Nothing Phone and CMF Phone running Nothing OS—power button setup, home screen widget, and Bluetooth tips.",
    h1: "Replace Google Assistant on Nothing Phone",
    intro:
      "Nothing OS sticks pretty close to stock Android, so swapping out Google Assistant takes less than a minute—and Strawberry's stripped-back black screen fits right next to Nothing's monochrome icons.",
    quickMenuPath:
      "Settings → System → Gestures → Press & hold power button → Digital assistant",
    steps: [
      {
        title: "Install Strawberry from Google Play",
        detail:
          "Download Strawberry, open it once, and allow microphone access—no account needed if you want to try Guest Mode first.",
      },
      {
        title: "Set Strawberry as your default assistant",
        detail:
          "Open Nothing OS Default apps (or tap Set as Default Assistant inside Strawberry) and choose Strawberry.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Strawberry",
      },
      {
        title: "Bind the Power Button gesture",
        detail:
          "Configure holding the Power button to launch your digital assistant from anywhere.",
        menuPath:
          "Settings → System → Gestures → Press & hold power button → Digital assistant",
      },
      {
        title: "Optional: Add the 1-tap Strawberry widget",
        detail:
          "Long-press your Nothing OS home screen → Widgets → Strawberry if you want a clean shortcut sitting beside your monochrome icons.",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Power button vs. Essential Key on newer models",
        fix: "On newer Nothing phones with an Essential Key, stick to the standard Power button under System → Gestures → Press & hold power button for your Android Digital Assistant slot.",
      },
      {
        category: "Battery",
        title: "Keep Car Mode awake on longer trips",
        fix: "Open Settings → Apps → Strawberry → App battery usage and pick Unrestricted so Nothing OS doesn't doze Strawberry mid-conversation.",
      },
      {
        category: "Lockscreen",
        title: "Launching from the lock screen",
        fix: "Allow assistant access while locked in Digital assistant app settings so holding the power button wakes Strawberry right away.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Nothing Ear and car Bluetooth",
        fix: "Nothing OS runs a near-stock Android Bluetooth stack, so Nothing Ear buds and car stereos generally hand off into Car Mode without much fuss.",
      },
    ],
    faqs: [
      {
        q: "Does Strawberry work on CMF Phone and Nothing Phone (2a) / (3a)?",
        a: "Yes. Every Nothing Phone and CMF Phone running Nothing OS supports Android's standard Digital Assistant setting and power-button gesture.",
      },
      {
        q: "Can I add Strawberry to Nothing OS Quick Settings?",
        a: "Yes. Edit your Quick Settings tiles and add the Strawberry tile for a one-tap shortcut from your notification shade.",
      },
      {
        q: "Where is my chat history stored?",
        a: "Locally on your phone. Your conversations and attached photos stay on-device, and you can delete them inside the app whenever you want.",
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
      "Swap Google Assistant out on Motorola Hello UI and My UX through Default Apps and Gestures.",
    title: "Replace Google Assistant on Motorola Phones (Hello UI & My UX)",
    description:
      "How to set Strawberry as your default digital assistant on Motorola Razr, Edge, and Moto G phones running Hello UI or My UX—including power button and battery settings.",
    h1: "Replace Google Assistant on Motorola Phones",
    intro:
      "Motorola's Hello UI and My UX don't bury Android's default settings, so swapping Google Assistant for Strawberry on a Razr, Edge, or Moto G is quick and painless.",
    quickMenuPath:
      "Settings → Gestures → Press & hold power button → Digital assistant",
    steps: [
      {
        title: "Install Strawberry from Google Play",
        detail:
          "Download Strawberry, launch it once, and allow microphone permission so you can jump straight into Guest Mode.",
      },
      {
        title: "Choose Strawberry as your default assistant",
        detail:
          "Open Default apps in Motorola Settings and pick Strawberry as your Digital assistant app.",
        menuPath:
          "Settings → Apps → Default apps → Digital assistant app → Strawberry",
      },
      {
        title: "Bind Press & Hold Power Button to Assistant",
        detail:
          "Open Motorola's Gestures menu and assign Press & hold power button to Digital assistant.",
        menuPath:
          "Settings → Gestures (or System → Gestures) → Press & hold power button → Digital assistant",
      },
      {
        title: "Set Battery usage to Unrestricted",
        detail:
          "Switching Strawberry to Unrestricted stops Adaptive Battery from slowing down wake-ups or cutting off Car Mode after your phone has been idle.",
        menuPath:
          "Settings → Apps → Strawberry → App battery usage → Unrestricted",
      },
    ],
    gotchas: [
      {
        category: "Shortcut",
        title: "Moto AI or Google Assistant still jumps in",
        fix: "Re-open Settings → Apps → Default apps → Digital assistant app and double-check that Strawberry is selected so both the power button and bottom-corner swipe launch it.",
      },
      {
        category: "Battery",
        title: "Slow wake-up after standby",
        fix: "Switch Strawberry to Unrestricted under Settings → Apps → Strawberry → App battery usage so the mic wakes up quickly even after hours in your pocket.",
      },
      {
        category: "Lockscreen",
        title: "Quick questions from the Lock Screen & Razr cover screen",
        fix: "Enable assistant access on the lock screen in Digital assistant app settings so you can ask quick questions without unlocking first.",
      },
      {
        category: "Bluetooth Car Mode",
        title: "Car Bluetooth and night driving",
        fix: "Once your Moto is paired to your car stereo, open Strawberry Car Mode for hands-free back-and-forth replies and a plain dark screen that won't glare on the dash.",
      },
    ],
    faqs: [
      {
        q: "Does Strawberry work on Motorola Razr, Edge, and Moto G phones?",
        a: "Yes. Strawberry runs on Android 8.0+ and plugs into the standard Digital Assistant slot across Motorola Hello UI and My UX devices.",
      },
      {
        q: "How do I turn off my Motorola once the power button launches Strawberry?",
        a: "Press Power + Volume Up together, or swipe down the Quick Settings shade and tap the Power icon.",
      },
      {
        q: "Do I need an account to try Strawberry on Motorola?",
        a: "No. Guest Mode works right after installing with no sign-in. Signing in with Google later unlocks 46 cloud voices, and new signups get 1 month of Strawberry Pro free during our 2026 promo.",
      },
    ],
  },
];

export const OEM_GUIDE_BY_SLUG = new Map<string, OemGuide>(
  OEM_GUIDES.map((guide) => [guide.slug, guide])
);
