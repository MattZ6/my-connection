export const en = {
  translation: {
    app: {
      development: {
        name: "My Connection (Dev Client)",
      },
      preview: {
        name: "My Connection (Preview)",
      },
      production: {
        name: "My Connection",
      },
    },

    quick_actions: {
      details: "Details",
      network_updates: "Updates",
      whats_new: "What's new",
      feedback: {
        title: "Feedback",
        subject: "My Connection feedback",
      },
    },
    tabs: {
      home: { title: "Home" },
      settings: { title: "Settings" },
    },

    home: {
      toolbar: {
        settings: "Settings",
        settings_with_news: "Settings, there's something new",
      },
      simulation: {
        active: "Simulating: {{scenario}}",
        previous: "Previous network state",
        next: "Next network state",
      },
      header: {
        type: {
          wifi: "Wi-Fi",
          cellular: "Cellular",
          ethernet: "Ethernet",
          vpn: "VPN",
          bluetooth: "Bluetooth",
          other: "Other",
          wimax: "WiMAX",
          unknown: "Unknown connection",
          none: "No connection",
        },
        subtitle: {
          connected: "Connected",
          not_connected: "Not connected",
          show_network_name: "Show network name",
        },
      },
      quality: {
        no_signal: "No signal",
        weak: "Weak",
        fair: "Fair",
        good: "Good",
        excellent: "Excellent",
      },
      gauge: {
        a11y: "Signal strength {{ value }}%, {{ quality }}",
        mobile: "Mobile network",
        wired: "Wired",
        vpn: "VPN active",
        tethering: "Tethering",
        other: "Other network",
        unknown: "Unknown",
        offline: "Offline",
        not_connected: "Not connected",
        checking: "Checking",
      },
      status: {
        reachable: "Internet reachable",
        unreachable: "No internet access",
        offline: "No internet",
        checking: "Checking internet…",
      },
      link_speed: {
        title: "Wi-Fi speed",
        unit: "Mbps",
        download: "Download",
        upload: "Upload",
      },
      pills: {
        metered: "Metered connection · uses your data plan",
        vpn: "Signal details are hidden behind the VPN",
      },
      details: {
        button: "View details",
        title: "Connection details",
        copied: "Copied",
        sections: {
          network: "Network",
          wifi: "Wi-Fi",
          signal: "Signal",
          ip: "IP configuration",
          mobile: "Mobile network",
          properties: "Properties",
        },
        fields: {
          ssid: "Name (SSID)",
          bssid: "BSSID",
          band: "Band",
          channel: "Channel",
          standard: "Standard",
          security: "Security",
          strength: "Strength",
          rssi: "Signal",
          link_speed: "Wi-Fi speed",
          ip_address: "IP address",
          subnet: "Subnet mask",
          carrier: "Carrier",
          generation: "Generation",
          connection_type: "Connection type",
          metered: "Metered connection",
          internet: "Internet access",
          wifi_enabled: "Wi-Fi turned on",
        },
        values: {
          yes: "Yes",
          no: "No",
          unknown: "—",
          hidden: "Hidden",
          band: { "2_4": "2.4 GHz", "5": "5 GHz", "6": "6 GHz" },
          strength: "{{ value }}%",
          rssi: "{{ value }} dBm",
          security: {
            open: "Open",
            owe: "Enhanced Open (OWE)",
            wep: "WEP",
            wpa_wpa2: "WPA/WPA2",
            wpa3: "WPA3",
            wpa_wpa2_enterprise: "WPA/WPA2-Enterprise",
            wpa3_enterprise: "WPA3-Enterprise",
            passpoint: "Passpoint",
            wapi: "WAPI",
            dpp: "Wi-Fi Easy Connect",
            other: "Other",
          },
          link_speed: "{{ download }} / {{ upload }} Mbps",
        },
        info: {
          current: "Your network",
          ideal: "What's ideal",
          rssi: {
            title: "Signal in dBm",
            intro:
              "dBm measures how strong the router's signal is when it reaches your phone.\n\nIt's always negative, and the closer to zero, the stronger. Every 10 dBm closer to zero is a signal 10 times stronger.",
            ideal:
              "-67 dBm or higher, for video calls and streaming without hiccups. If yours is lower, try moving closer to the router or away from walls, mirrors and appliances.",
            items: {
              excellent: {
                label: "-55 dBm or higher",
                description:
                  "Excellent. Usually means you're close to the router.",
              },
              good: {
                label: "-56 to -67 dBm",
                description: "Good. Handles video calls, streaming and games.",
              },
              fair: {
                label: "-68 to -75 dBm",
                description:
                  "Fair. Fine for browsing and messages, but calls may stutter.",
              },
              weak: {
                label: "Below -75 dBm",
                description:
                  "Weak. Pages load slowly and the connection may drop.",
              },
            },
          },
          standard: {
            title: "Wi-Fi standard",
            intro:
              "The Wi-Fi generation your phone and router use to talk to each other. Each new one is faster and handles more devices at once.\n\nThe connection uses the newest standard that both support.",
            ideal:
              "Wi-Fi 6 or newer. Wi-Fi 5 still works well for most people. A newer standard only helps when both the router and the phone support it.",
            items: {
              wifi_7: {
                label: "Wi-Fi 7 (802.11be)",
                description:
                  "The newest. Uses several bands at once for more speed and lower latency.",
              },
              wifi_6e: {
                label: "Wi-Fi 6E (802.11ax)",
                description:
                  "Wi-Fi 6 on the 6 GHz band, which is faster and less crowded but has a shorter reach.",
              },
              wifi_6: {
                label: "Wi-Fi 6 (802.11ax)",
                description:
                  "Handles many connected devices well and saves your phone's battery.",
              },
              wifi_5: {
                label: "Wi-Fi 5 (802.11ac)",
                description:
                  "Still handles streaming and video calls well in most homes.",
              },
              wifi_4: {
                label: "Wi-Fi 4 (802.11n)",
                description:
                  "Older and slower, common on the 2.4 GHz band. Fine for browsing.",
              },
              legacy: {
                label: "802.11a/b/g",
                description: "Very old and slow, from before 2009.",
              },
              wigig: {
                label: "WiGig (802.11ad)",
                description:
                  "Uses the 60 GHz band. Very fast, but only within the same room.",
              },
            },
          },
          band: {
            title: "Band and channel",
            intro:
              "Wi-Fi travels on radio bands. Lower bands reach farther and go through walls better. Higher ones are faster, but reach less.\n\nEach band is split into channels. Nearby networks on the same channel share the air and slow each other down. The router usually picks the channel on its own.",
            ideal:
              "5 GHz or 6 GHz near the router, 2.4 GHz in rooms far from it. Many routers use one name for every band and switch for you.",
            items: {
              "2_4": {
                label: "2.4 GHz",
                description:
                  "Reaches farther and goes through walls better, but is slower and more crowded. Neighbors, Bluetooth and even microwaves use it.",
              },
              "5": {
                label: "5 GHz",
                description:
                  "Much faster and less crowded. Reaches less and loses strength through walls.",
              },
              "6": {
                label: "6 GHz",
                description:
                  "The newest, for Wi-Fi 6E and 7. Very fast and almost empty, but with the shortest reach.",
              },
            },
          },
          link_speed: {
            title: "Wi-Fi speed",
            intro:
              "How fast your phone and the router talk to each other over the air. It's not your internet speed.\n\nThe internet plan is a limit after the router, so a speed test usually shows less. This number changes all the time with distance, walls and interference.",
            ideal:
              "Above your internet plan's speed, so the Wi-Fi isn't what holds you back. If it's lower, move closer to the router or use the 5 GHz band.",
            items: {
              download: {
                label: "Download",
                description:
                  "From the router to your phone: loading pages, videos and downloads.",
              },
              upload: {
                label: "Upload",
                description:
                  "From your phone to the router: sending photos, backups and your video in calls.",
              },
            },
          },
          metered: {
            title: "Metered connection",
            intro:
              "Android marks a network as metered when it may use a data plan, like mobile data or a phone's hotspot. Nothing is wrong with it.\n\nOn metered networks, Android and many apps save data: big updates and backups wait, and videos may play in lower quality.",
            ideal:
              "No, on your home Wi-Fi. If it shows Yes there, open the network in Android's Wi-Fi settings and set it as unmetered.",
            items: {
              no: {
                label: "No",
                description: "No data limit. Updates and backups run as usual.",
              },
              yes: {
                label: "Yes",
                description:
                  "May use data from a plan. Large downloads wait for an unmetered network.",
              },
            },
          },
          security: {
            title: "Security",
            intro:
              "How the network protects the data between your phone and the router, so people nearby can't read it.",
            ideal:
              "WPA3, or WPA2 with a long password when the router or one of your devices doesn't support WPA3. You can change this in the router's settings.",
            risk: {
              open: "This network has no encryption. Most apps and sites still protect their own data, but avoid entering passwords or bank details here, or use a VPN.",
              wep: "WEP no longer protects the network. If the router is yours, switch to WPA2 or WPA3 in its settings.",
            },
            items: {
              wpa3: {
                label: "WPA3",
                description:
                  "The most recent and the hardest to break, even with a simple password.",
              },
              wpa_wpa2: {
                label: "WPA/WPA2",
                description:
                  "Common and safe with a long password. Android shows WPA and WPA2 together.",
              },
              enterprise: {
                label: "Enterprise",
                description:
                  "Used at work and universities. Each person signs in with their own account.",
              },
              owe: {
                label: "Enhanced Open (OWE)",
                description:
                  "No password, but the connection is encrypted. Seen in cafés and airports.",
              },
              wep: {
                label: "WEP",
                description: "Outdated. Can be broken in minutes.",
              },
              open: {
                label: "Open",
                description:
                  "No password and no encryption. People nearby can see what apps and sites don't protect themselves.",
              },
              passpoint: {
                label: "Passpoint",
                description:
                  "Joins partner networks automatically, with the same protection as Enterprise.",
              },
              dpp: {
                label: "Wi-Fi Easy Connect",
                description:
                  "Devices join with a QR code, with the same protection as WPA3.",
              },
              wapi: {
                label: "WAPI",
                description: "A Chinese standard, mostly used in China.",
              },
              other: {
                label: "Other",
                description: "A type Android doesn't describe in detail.",
              },
            },
          },
        },
        notes: {
          hidden_network:
            "Android only shares the Wi-Fi name and BSSID with apps that have location access. Your location is never stored or shared.",
          allow_access: "Allow access",
          cellular:
            "IP address and signal strength are not available for mobile data.",
          vpn: "The VPN hides the network underneath it, so only these properties are available.",
          bluetooth:
            "Internet shared from another device over Bluetooth. No other details are available for this connection.",
          other: "No other details are available for this connection type.",
        },
      },
      network_name: {
        dismiss: "Not now",
        footnote: "Your location is never stored or shared.",
        handling: {
          permission_request: {
            title: "Access Wi-Fi network name",
            message:
              "To show your Wi-Fi network name (SSID), this app requires location access. This is an Android system requirement.",
            action: { title: "Allow Access" },
          },
          permission_blocked: {
            title: "Permission required",
            message:
              "Location permission was denied.\nYou can enable it in your device settings.",
            action: { title: "Open Settings" },
          },
          precision_required: {
            title: "Precise location required",
            message:
              "To show detailed Wi-Fi information, precise location needs to be enabled.\nUpdate your location settings to continue.",
            action: { title: "Open Settings" },
          },
          location_off: {
            title: "Turn on location",
            message:
              "Location services need to be enabled to access Wi-Fi details.",
            action: { title: "Open Settings" },
          },
        },
      },
      hints: {
        dismiss: "Dismiss",
        actions: {
          open_network_settings: "Open network settings",
          choose_network: "Choose a network",
          turn_on_wifi: "Turn on Wi-Fi",
          learn_more: "Learn more",
        },
        offline: {
          title: "You're offline",
          message: "Turn on Wi-Fi or mobile data to get connected.",
        },
        wifi_disconnected: {
          title: "Not connected to a network",
          message: "Wi-Fi is on, but you are not connected to any network.",
        },
        wifi_no_internet: {
          title: "Connected, but no internet",
          message:
            "The network may need a sign-in, or the router has no internet right now.",
        },
        cellular_no_internet: {
          title: "Connected, but no internet",
          message:
            "Check if your data plan is active or if you have coverage here.",
        },
        weak_signal: {
          title: "Weak signal",
          message:
            "Move closer to your router or remove obstacles between you and it.",
        },
        slow_cellular: {
          title: "Slow mobile network",
          message:
            "You are on {{ generation }}. Pages and video may load slowly here.",
        },
        slow_link: {
          title: "Low Wi-Fi speed",
          message:
            "Your phone and the router are talking at a low speed. Moving closer or restarting Wi-Fi can help.",
        },
        open_network: {
          title: "Open network",
          message:
            "This Wi-Fi has no password or encryption. Avoid entering passwords or bank details here.",
        },
        wep_network: {
          title: "Outdated security",
          message:
            "This Wi-Fi uses WEP, which no longer protects the network. If the router is yours, switch to WPA2 or WPA3.",
        },
        fair_signal: {
          title: "Signal could be better",
          message:
            "Video calls may stutter. Moving a bit closer to the router can help.",
        },
        band_2_4: {
          title: "You're on the 2.4 GHz band",
          message:
            "If your router also has a 5 GHz network, it is usually faster when you are close.",
        },
        metered_wifi: {
          title: "This Wi-Fi is metered",
          message:
            "Android treats it like mobile data, so some apps may limit background use.",
        },
        mobile_data: {
          title: "Using mobile data",
          message: "Wi-Fi is off. Turning it on can save your data plan.",
        },
        vpn: {
          title: "VPN is on",
          message:
            "Speed and signal depend on the VPN server, so the numbers here may differ.",
        },
      },
    },

    settings: {
      meta: { title: "Settings" },
      sections: {
        environment_banner: {
          development: {
            title: "Development build",
            description:
              "This version is used for development and testing. Some features may be incomplete or unstable.",
          },
          preview: {
            title: "Preview build",
            description:
              "This is a preview version of the app. Some features may still be evolving.",
          },
        },
        testing: {
          title: "Testing",
          links: {
            network_simulation: {
              title: "Network simulation",
              off: "Off",
            },
          },
        },
        network: {
          title: "Network",
          links: {
            network_updates: {
              title: "Network updates",
              value: {
                enabled: "Every {{frequency}}",
                disabled: "Disabled",
              },
            },
            location: {
              title: "Location access",
              value: {
                allowed: "Allowed",
                approximate: "Approximate",
                not_allowed: "Not allowed",
              },
            },
          },
        },
        general: {
          title: "General",
          links: {
            appearance: {
              title: "Appearance",
              value: { system: "System", light: "Light", dark: "Dark" },
            },
            language: { title: "Language" },
            haptics: { title: "Haptic feedback" },
          },
        },
        privacy: {
          title: "Privacy",
          links: {
            crash_reports: {
              title: "Crash reports",
              value: { on: "On", off: "Off" },
            },
            privacy_policy: { title: "Privacy Policy" },
          },
        },
        about: {
          title: "About",
          links: {
            about: { title: "About" },
            changelog: { title: "Changelog", badge: "New" },
            licenses: { title: "Licenses" },
          },
        },
      },
      disclaimer: {
        title: "Your network stays yours",
        text: "The app reads your connection on your phone, and that's where it stays.",
      },
    },

    privacy: {
      meta: { title: "Crash reports" },
      sections: {
        crash_reports: {
          title: "Diagnostics",
          fields: {
            crash_reports: {
              title: "Send crash reports",
              description:
                "Anonymous error details that help fix bugs. Off by default.",
            },
          },
        },
        never_sent: {
          title: "Never sent",
          items: {
            network_name: "Network name (SSID)",
            bssid: "BSSID",
            ip_address: "IP address",
            location: "Location",
          },
        },
      },
    },

    preferences: {
      meta: { title: "Network updates" },
      sections: {
        automatic_updates: {
          title: "Automatic updates",
          fields: {
            automatic_updates: {
              title: "Automatic updates",
              description: "Refresh network information automatically.",
            },
            frequency: { title: "Update frequency" },
          },
        },
        status: {
          title: "Status",
          fields: {
            last_updated: {
              title: "Last updated",
              value: {
                now: "now",
                seconds_one: "{{count}} second ago",
                seconds_other: "{{count}} seconds ago",
                minutes_one: "{{count}} minute ago",
                minutes_other: "{{count}} minutes ago",
                hours_one: "{{count}} hour ago",
                hours_other: "{{count}} hours ago",
                days_one: "{{count}} day ago",
                days_other: "{{count}} days ago",
              },
            },
          },
          actions: {
            refresh: { title: "Refresh network status" },
          },
        },
      },
      frequency_sheet: {
        title: "Update frequency",
        description:
          "How often the app refreshes your network information while it is open.",
        default: "Default",
        options: {
          "5s": "Near real time. Useful to find the best spot for your signal.",
          "15s": "Shows changes sooner. Good when you are moving around.",
          "30s": "A balance between fresh data and fewer refreshes.",
          "60s": "Fewer refreshes. Good when you are staying in one place.",
        },
      },
    },

    permissions: {
      meta: { title: "Location access" },
      intro:
        "Android only shares the Wi-Fi name (SSID) and BSSID with apps that have location access. My Connection uses it only for that.",
      status: {
        visible: "Wi-Fi name is visible",
        hidden: "Wi-Fi name is hidden",
        progress: "{{done}} of {{total}} steps done",
      },
      sections: {
        steps: { title: "Steps" },
        manage: {
          title: "Manage",
          app_permissions: {
            title: "App permissions",
            description: "Change or remove access in Android settings.",
          },
        },
      },
      steps: {
        permission: {
          done_title: "Location access",
          done_description: "Allowed.",
          title: "Allow location access",
          description: "Needed to read the Wi-Fi name.",
          description_blocked:
            "Access was denied. Allow it in Android settings.",
          action: "Allow",
          action_blocked: "Open settings",
        },
        precision: {
          done_title: "Precise location",
          done_description: "On.",
          title: "Use precise location",
          description:
            "Approximate location is not enough to read the Wi-Fi name.",
          description_locked: "Available after step 1.",
          action: "Open settings",
        },
        services: {
          done_title: "Location services",
          done_description: "On.",
          title: "Turn on location services",
          description: "Location is off on this device.",
          action: "Turn on",
        },
      },
      disclaimer: "Your location is never stored or shared.",
    },

    appearance: {
      meta: { title: "Appearance" },
      sections: {
        theme: {
          title: "Theme",
          fields: {
            system: {
              title: "System",
              description: "Follows your device setting.",
            },
            light: { title: "Light" },
            dark: { title: "Dark" },
          },
        },
        android_dynamic_colors: {
          title: "Colors",
          fields: {
            dynamic_colors: {
              title: "Use system colors",
              description:
                "Adapt colors based on your device theme and wallpaper.",
              description_disabled:
                "Available when the theme is set to System.",
            },
          },
        },
      },
    },

    licenses: {
      meta: { title: "Licenses" },
      description: "{{count}} open source packages make {{app_name}} possible.",
    },

    about: {
      meta: { title: "About" },
      sections: {
        app: {
          title: "App",
          fields: {
            name: "Name",
            version: "Version",
            installed_at: "Installed",
            updated_at: "Last updated",
          },
        },
        device: {
          title: "Device",
          fields: {
            model: "Model",
            android: "Android",
          },
        },
        author: {
          title: "Author",
          fields: {
            message: {
              greeting: "Hi, I'm Matheus 👋",
              story:
                "I built {{app_name}} because I wanted to understand my home Wi-Fi better: where the signal was good, where it dropped, and why.",
              today: "Today it gives me that answer in a few seconds, no fuss.",
              closing:
                "I hope it helps you as much as it helps me. Thanks for using it!",
            },
            role: "Developer of {{app_name}}",
          },
        },
        explore: {
          title: "Explore",
          fields: {
            website: {
              title: "Website",
              description: "Learn more about the app",
            },
            play_store: {
              title: "Google Play",
              description: "Rate or share the app",
            },
          },
        },
        build: {
          title: "Build",
          fields: {
            package: "Package",
            build_id: "Build ID",
            fingerprint: "Build fingerprint",
          },
        },
      },
    },

    language: {
      meta: { title: "Language" },
      sections: {
        language: {
          title: "Language",
          fields: {
            language: {
              en: {
                title: "English",
                description: "English",
              },
              pt: {
                title: "Português (Brasil)",
                description: "Brazilian Portuguese",
              },
              es: {
                title: "Español",
                description: "Spanish",
              },
            },
          },
        },
      },
    },

    network_simulation: {
      meta: { title: "Network simulation" },
      groups: {
        real: "Network",
        wifi: "Wi-Fi",
        wifi_issues: "Wi-Fi issues",
        cellular: "Mobile network",
        other: "Other connections",
      },
      real: {
        title: "Real network",
        description: "Shows what the phone reads right now",
      },
      scenarios: {
        wifi_excellent: "Excellent Wi-Fi",
        wifi_good: "Good Wi-Fi",
        wifi_fair: "Fair Wi-Fi",
        wifi_weak: "Weak Wi-Fi",
        wifi_2_4: "2.4 GHz Wi-Fi",
        wifi_6: "6 GHz Wi-Fi",
        wifi_7: "Wi-Fi 7",
        wifi_near_router: "Next to the router",
        wifi_no_internet: "Wi-Fi without internet",
        wifi_slow_link: "Slow link",
        wifi_metered: "Metered Wi-Fi",
        wifi_hidden: "Without network name",
        wifi_open: "Open network",
        wifi_wep: "WEP network",
        wifi_old_android: "Older Android",
        wifi_disconnected: "Wi-Fi on, not connected",
        cellular_5g: "5G",
        cellular_4g_wifi_off: "4G with Wi-Fi off",
        cellular_3g: "3G",
        cellular_no_internet: "Mobile without internet",
        ethernet: "Ethernet",
        vpn: "VPN",
        bluetooth: "Bluetooth tethering",
        other: "Other",
        offline: "Offline",
        unknown: "Unknown",
        checking: "Checking",
      },
      descriptions: {
        wifi_excellent: "92% · 5 GHz · 866 Mbps",
        wifi_good: "55% · 5 GHz · 433 Mbps",
        wifi_fair: "30% · 5 GHz · 144 Mbps",
        wifi_weak: "12% · 5 GHz · 24 Mbps",
        wifi_2_4: "78% · 2.4 GHz · 144 Mbps",
        wifi_6: "88% · 6 GHz · 1201 Mbps",
        wifi_7: "95% · 6 GHz · 2882 Mbps",
        wifi_near_router: "100% · -34 dBm",
        wifi_no_internet: "Connected, but the internet doesn't answer",
        wifi_slow_link: "70% · 5 GHz · 12 Mbps",
        wifi_metered: "Network marked as metered",
        wifi_hidden: "As if location access was not allowed",
        wifi_open: "No password · 2.4 GHz",
        wifi_wep: "Old security, easy to break",
        wifi_old_android: "No Wi-Fi standard or security",
        wifi_disconnected: "Wi-Fi turned on, no network joined",
        cellular_5g: "Wi-Fi on",
        cellular_4g_wifi_off: "Shows the turn on Wi-Fi tip",
        cellular_3g: "Shows the slow network tip",
        cellular_no_internet: "Connected, but the internet doesn't answer",
        ethernet: "Wired connection",
        vpn: "Traffic through a VPN",
        bluetooth: "Internet shared over Bluetooth",
        other: "Type the app doesn't know",
        offline: "Wi-Fi and mobile data off",
        unknown: "The system couldn't tell the type",
        checking: "Before the first reading",
      },
    },

    changelog: {
      meta: {
        title: "Changelog",
      },
      sections: {
        latest_version: {
          title: "Latest version",
          badge: "New",
          read_more: "Read more",
        },
        previous_versions: {
          title: "Previous versions",
        },
      },
      highlight_types: {
        features: "New",
        improvements: "Improvements",
        fixes: "Fixes",
        infrastructure: "Behind the scenes",
      },
      versions: {
        meta: {
          "v1.3.0": {
            title: "A new look to close the year",
            date: "2026-12-28",
            description:
              "Colors with a touch of green, a new font and a look back at the year. Happy holidays!",
          },
          "v1.2.0": {
            title: "Know your Wi-Fi",
            date: "2026-12-23",
            description:
              "The signal in dBm, the Wi-Fi standard and security, and a tap to understand each detail.",
          },
          "v1.1.0": {
            title: "Shortcuts and details",
            date: "2026-12-22",
            description:
              "Shortcuts on the app icon, the Wi-Fi band and channel, and a more polished look.",
          },
          "v1.0.1": {
            title: "Polish and fixes",
            date: "2026-12-21",
            description:
              "Small fixes, mostly when viewing the connection details, plus performance improvements.",
          },
          "v1.0.0": {
            title: "1.0 is here!",
            date: "2026-11-09",
            description:
              "My Connection reaches 1.0! Thank you to everyone who tested and sent feedback along the way.",
          },
          "v0.12.0": {
            title: "A fresh icon",
            date: "2026-11-04",
            description:
              "A new app icon, copying from the connection details is back, and small visual refinements across the app.",
          },
          "v0.11.0": {
            title: "Privacy first",
            date: "2026-11-04",
            description:
              "Redesigned settings and optional crash reports that are off by default. Network details never leave your device.",
          },
          "v0.10.0": {
            title: "A brand new home",
            date: "2026-11-03",
            description:
              "A redesigned home that shows your connection at a glance, with a signal ring, tips and connection details.",
          },
          "v0.9.3": {
            title: "Small improvements",
            date: "2026-08-25",
            description:
              "A small update with improvements to the preferences interface and release workflow.",
          },
          "v0.9.2": {
            title: "Small fixes, better foundations",
            date: "2026-08-23",
            description:
              "A small maintenance release with a privacy link fix and improvements to the project's foundation.",
          },
          "v0.9.1": {
            title: "Stability & quality improvements",
            date: "2026-06-02",
            description:
              "A small maintenance release focused on improving overall stability and release quality.",
          },
          "v0.9.0": {
            title: "Official website & refinements",
            date: "2026-06-02",
            description:
              "Introduces the official My Connection website while continuing to improve the overall product experience and platform integration.",
          },
          "v0.8.0": {
            title: "Ready for distribution",
            date: "2026-05-21",
            description:
              "Infrastructure, privacy, and platform improvements focused on preparing the app for broader distribution.",
          },
          "v0.7.1": {
            title: "Ready for publishing",
            date: "2026-05-08",
            description:
              "Small improvements focused on app publishing, permissions, and project organization.",
          },
          "v0.7.0": {
            title: "More refined",
            date: "2026-05-04",
            description:
              "This update focuses on polish, smoother interactions, and a more refined visual identity.",
          },
          "v0.6.0": {
            title: "Now telling its own story",
            date: "2026-04-29",
            description:
              "The app can now show what’s new — along with a few improvements behind the scenes.",
          },
          "v0.5.0": {
            title: "A bit more human",
            date: "2026-04-23",
            description:
              "This update adds more context and personality, making the app feel clearer and more complete.",
          },
          "v0.4.0": {
            title: "More control and feedback",
            date: "2026-04-23",
            description:
              "New network features, better feedback, and smoother interactions across the app.",
          },
          "v0.3.0": {
            title: "Smoother and more reliable",
            date: "2026-04-09",
            description:
              "Several fixes and refinements to make the app feel more stable and consistent.",
          },
          "v0.2.0": {
            title: "A more complete experience",
            date: "2026-04-06",
            description:
              "Themes, haptics, and multiple languages — this update brings key features that shape the app experience.",
          },
          "v0.1.7": {
            title: "Better organized settings",
            date: "2026-03-25",
            description:
              "Improved structure and layout to make settings clearer and easier to navigate.",
          },
          "v0.1.6": {
            title: "Better Android experience",
            date: "2026-03-25",
            description:
              "Improvements focused on Android, including device information and visual consistency.",
          },
          "v0.1.5": {
            title: "Stability fix",
            date: "2026-03-24",
            description:
              "Adjusted dependencies to keep things stable and working as expected.",
          },
          "v0.1.4": {
            title: "Easier navigation",
            date: "2026-03-24",
            description:
              "Added tab navigation to make moving around the app simpler and more intuitive.",
          },
          "v0.1.3": {
            title: "Keeping things safe",
            date: "2026-03-20",
            description:
              "Crash reporting is now in place to help catch issues and improve reliability over time.",
          },
          "v0.1.2": {
            title: "A clearer identity",
            date: "2026-03-19",
            description:
              "App icon and splash screen now adapt to each build, making environments easier to recognize.",
          },
          "v0.1.1": {
            title: "Small cleanup",
            date: "2026-03-19",
            description:
              "A small internal cleanup to keep things simpler and easier to evolve.",
          },
          "v0.1.0": {
            title: "A fresh start",
            date: "2026-03-19",
            description:
              "The beginning of a new phase — a simple idea evolving into a more structured and thoughtful app.",
          },
        },
        content: {
          "v1.3.0": {
            paragraphs: [
              "This is the last update of 2026, and it brings a new look: colors with a touch of green, to match the signal, and a new font across the whole app.",
              "It's also a good moment to look back: there were 28 versions this year. The year began with My Connection as a simple idea, seeing your Wi-Fi signal without the fuss. Along the way, it got ready for Google Play, got its own website and, in November, a brand new home screen with the signal ring and hints. Right after came redesigned settings, with privacy as a principle, a new icon and, at last, 1.0.",
              "In December, the focus was going beyond the numbers: shortcuts on the app icon, the Wi-Fi band and channel, the signal in dBm and explanations for every detail, so you can understand what your network is telling you. And, to close it out, the look you're seeing now.",
              "None of that would be as fun without everyone who tested it, sent ideas and followed each version along the way. Thank you, truly.",
              "Happy holidays! I hope 2027 brings you lots of health, joy and a strong signal in every room. See you next year!",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "New colors with a touch of green, in the light and dark themes.",
                  "A new font across the app: Google Sans, with Roboto Mono for numbers and codes.",
                  "The app icon's ring now matches the new colors.",
                  "The check mark animates when you pick an option in Settings.",
                ],
              },
            ],
          },
          "v1.2.0": {
            paragraphs: [
              "This version is about understanding your Wi-Fi, not just seeing it.",
              "The main connection details now come with an explanation: tap one to see what the value means and where your network stands. Exploring your connection got a lot more interesting.",
              'The home screen also got stricter with the signal: "Excellent" now only shows up close to the router. If your signal looks one level lower, your network didn\'t get worse.',
              "Found an explanation confusing? Tell me! I want them to make sense to everyone.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Signal in dBm in the connection details.",
                  "Wi-Fi standard, like Wi-Fi 6 or 7 (Android 11 or later).",
                  "Network security, like WPA3 (Android 12 or later).",
                  "Tap a detail to see what it means and how your network is doing.",
                  "Hints for open networks and outdated security.",
                  '"Learn more" on the hints opens the explanation.',
                  "A dot on Settings lets you know there's something new.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "One signal scale for the home screen, the hints and the details.",
                  "Network and Wi-Fi in separate groups in the details.",
                ],
              },
            ],
          },
          "v1.1.0": {
            paragraphs: [
              "This version brings shortcuts to the app icon and a few more details about your Wi-Fi.",
              "Touch and hold the app icon to jump straight to the connection details, network updates, what's new or feedback. In the connection details, the frequency gave way to the Wi-Fi band and channel, which are easier to compare with your router.",
              "Shortcuts on the app icon were something I'd wanted for a while, and it's great to finally see them out. Have an idea for another shortcut? Send it through the feedback shortcut itself.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Shortcuts on the app icon: connection details, network updates, what's new and feedback.",
                  "The connection details show the Wi-Fi band (2.4, 5 or 6 GHz) and channel in place of the frequency.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Lists and cards now have separated rows with rounded corners, closer to the Android look.",
                  "Sheets use the app's own icons and a drag handle that follows the theme.",
                ],
              },
              {
                type: "fixes",
                items: [
                  'If you turn on location from the quick settings with the sheet open, "Allow access" now notices it and shows the network name right away.',
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Pinned versions in the project's automated checks.",
                  "Code the app no longer used is gone, leaving the project leaner and easier to evolve.",
                ],
              },
            ],
          },
          "v1.0.1": {
            paragraphs: [
              "This version brings a few quality-of-life tweaks to the flows you already use.",
              "The connection details sheet now responds to taps and scrolls even when its content is taller than the screen, and showing the network name guides you through each step until it is ready.",
              "Thank you all for the feedback! As always, your use and feedback make the app better in every detail.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Both the licenses list and the versions list scroll more smoothly.",
                  'The "Not now" button in the network name sheet now gives a light vibration when tapped.',
                ],
              },
              {
                type: "fixes",
                items: [
                  "The connection details sheet responds to taps again, like copying the IP, SSID and BSSID or allowing access, and scrolls when the content is taller than the screen.",
                  "After you allow location access, the sheet moves on to the next step, like turning on location, and closes by itself once everything is ready.",
                  "The app colors now follow a change of the device wallpaper.",
                  "The text that shows the signal quality now changes color with the theme and the device wallpaper.",
                ],
              },
              {
                type: "infrastructure",
                items: ["React Native updated to 0.89 and Expo to SDK 59."],
              },
            ],
          },
          "v1.0.0": {
            paragraphs: [
              "My Connection reaches 1.0! What started as a simple idea to check your Wi-Fi signal is now a complete app, with a new home, redesigned Settings, privacy first and a fresh icon.",
              "Thank you to everyone who installed it, tested it and sent feedback along the way. This version exists because of you.",
              "1.0 also polishes the details: View details is more reliable, Settings has a new privacy note and About got small touches.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "New privacy note at the end of Settings.",
                  "The Google Play and website links in About now show the Google Play logo and the app icon.",
                  "The website link in About now has a short description.",
                  "External links now use an outward arrow.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Taps in View details keep working when the sheet expands, for example when the location note shows up.",
                  "The last lines in View details now scroll above the navigation bar.",
                  "Each row in View details shows its own Copied feedback, even when you copy several in a row.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Licenses and Changelog now render with a faster list.",
                ],
              },
            ],
          },
          "v0.12.0": {
            paragraphs: [
              "My Connection has a new icon: a signal ring around the Wi-Fi symbol, inspired by the ring you see on the home screen.",
              "Copying from the connection details is back. Tap the network name, BSSID or IP address in View details to copy it. This had been left out of the new home.",
              "This version also brings small visual refinements to the home, About and Settings screens.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "New app icon with a signal ring around the Wi-Fi symbol.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Copy the network name, BSSID and IP address from the connection details again.",
                  "The author section now sits at the end of the About screen.",
                  "Refined text sizes and spacing on the home tips, the details button and the settings screens.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Fixed the position of the author photo on the About screen.",
                ],
              },
            ],
          },
          "v0.11.0": {
            paragraphs: [
              "Privacy isn't a feature, it's a principle. Starting with this version, My Connection sends nothing without your consent.",
              "Crash reports are now optional and off by default. If you turn them on in Settings › Privacy, network names, BSSIDs and IP addresses are removed before anything is sent, and the screen is never recorded.",
              "Settings were also redesigned from top to bottom, with clearer screens for network updates, location access, appearance, language and more.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Redesigned Settings, organized in sections.",
                  "New Privacy section with optional crash reports, off by default.",
                  "Network updates can now refresh every 5 seconds.",
                  "New Changelog and version screens.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Redesigned Network updates, Location access, Appearance, Language, About and Licenses screens.",
                  "New switch design across the app.",
                  "The app background now follows the theme.",
                  "The author photo is bundled with the app, so the About screen no longer contacts GitHub.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Crash reports no longer include screen recordings and remove network details before sending.",
                  "Removed Expo Insights and Expo Observe.",
                ],
              },
            ],
          },
          "v0.10.0": {
            paragraphs: [
              "My Connection has a brand new home. Everything you need to understand your connection now fits on a single screen, without tabs.",
              "A signal ring shows how strong your Wi-Fi is, next to internet access and link speed. When something looks off, a short tip explains what is going on and how to fix it.",
              "This release also moves the app to Expo SDK 58 and brings a new typeface, Geist, across the whole app.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Redesigned home screen with a signal strength ring.",
                  "Tips for weak signal, no internet access, slow links and more.",
                  "Connection details sheet for each connection type.",
                  "Guided flow to show your Wi-Fi network name.",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Removed the tab bar: settings are one tap away from the home screen.",
                  "New Geist typeface across the app.",
                  "Smoother animations when the connection changes.",
                  "The app now stays in portrait orientation.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Upgraded to Expo SDK 58.",
                  "Updated project dependencies.",
                ],
              },
            ],
          },
          "v0.9.3": {
            paragraphs: [
              "This update brings a few small improvements to the app.",
              "The preferences interface has been refined, along with some release and project maintenance updates.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Refined the preferences interface.",
                  "Improved the placement of settings controls.",
                  "Updated the Android release workflow.",
                ],
              },
            ],
          },
          "v0.9.2": {
            paragraphs: [
              "This is a small maintenance release focused on keeping My Connection reliable and ready for what comes next.",
              "The main user-facing change fixes an incorrect link on the privacy policy page, while the project also received dependency, CI, analytics, and code quality improvements.",
              "We also added the project's open-source foundations, including a README, contribution guidelines, Code of Conduct, and MIT license.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Improved project documentation and open-source guidelines.",
                  "Updated dependencies and development tooling.",
                  "Improved CI workflow configuration.",
                  "Improved application performance measurement.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Fixed an incorrect external link on the privacy policy page.",
                  "Fixed lint issues across the project.",
                ],
              },
            ],
          },
          "v0.9.1": {
            paragraphs: [
              "This update focuses on stability and quality improvements across the project.",
              "While there are no major user-facing features in this release, several improvements were made behind the scenes to make future updates more reliable and easier to maintain.",
              "The result is a healthier development workflow and a more stable foundation for upcoming releases.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Improved overall project stability.",
                  "Refined internal code quality and consistency.",
                  "Improved release preparation workflow.",
                ],
              },
              {
                type: "fixes",
                items: ["Fixed an issue affecting the author section."],
              },
            ],
          },
          "v0.9.0": {
            paragraphs: [
              "This release introduces the official My Connection website, bringing together the Privacy Policy, Changelog, and support resources in a single place.",
              "It also includes several refinements across the app experience, making settings easier to navigate and improving Dynamic Colors behavior on supported Android devices.",
              "Behind the scenes, observability and distribution workflows continue to evolve, helping prepare the project for its upcoming public release.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Reorganized Settings sections to improve navigation and discoverability.",
                  "Improved Dynamic Colors availability checks on supported Android devices.",
                  "Updated the Privacy Policy link to point to the official website.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Configured Expo Observe for app observability.",
                  "Improved Android production submission workflow diagnostics.",
                  "Updated Android release track configuration.",
                  "Updated project dependencies.",
                ],
              },
            ],
          },
          "v0.8.0": {
            paragraphs: [
              "This update focuses on infrastructure, platform upgrades, and overall app distribution preparation.",
              "A large part of the work in this version happened behind the scenes — improving the project's foundation, modernizing dependencies, and refining how the app behaves across Android and iOS.",
              "It also introduces direct access to the external Privacy Policy page from inside the app, helping make the experience more transparent and complete.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Expanded Android dynamic color support for SDK 31 and above.",
                  "Added missing cellular connection translations.",
                  "Improved permission handling flow when enabling location services.",
                  "Added a direct link to the external Privacy Policy page.",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Migrated the project to Expo SDK 56.",
                  "Migrated navigation imports from React Navigation to Expo Router.",
                  "Configured automated Android production build and submit workflow.",
                  "Updated the minimum EAS CLI version requirements.",
                  "Moved font loading logic into a dedicated hook.",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Removed unused descriptions from the cellular section.",
                  "Improved permission bottom sheet behavior after granting permissions.",
                ],
              },
            ],
          },
          "v0.7.1": {
            paragraphs: [
              "This update focuses on preparing the app for production distribution and store publishing.",
              "Some internal configurations and Android permissions were adjusted to keep the app cleaner and more aligned with platform requirements.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Removed unnecessary Android foreground location service permission",
                  "Updated project package name to the new namespace",
                  "General dependency updates and maintenance improvements",
                ],
              },
            ],
          },
          "v0.7.0": {
            paragraphs: [
              "This update brings a series of refinements to make the app feel smoother and more responsive.",
              "From subtle animations to visual improvements, everything was designed to feel more cohesive and polished.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Added animations to the refresh action",
                  "Added subtle entry animations to home cards",
                  "Improved BSSID copy interaction with animated feedback",
                  "Added a subtle indicator for new versions in the changelog",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Refined spacing in changelog items",
                  "Updated color palette for better visual consistency",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Revamped app icon and splash screen",
                  "Improved icon quality and sizing",
                  "Polished Android adaptive icon with better shadow",
                ],
              },
            ],
          },
          "v0.6.0": {
            paragraphs: [
              "This update introduces the in-app changelog, making it easier to follow how the app evolves over time.",
              "It also includes a few structural and visual improvements to keep things clean, consistent, and easier to maintain.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Added in-app changelog to track updates directly in the app",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Improved typography with better letter spacing",
                  "Refined changelog metadata structure",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Refactored providers into a single structure",
                  "Updated dependencies",
                ],
              },
            ],
          },
          "v0.5.0": {
            paragraphs: [
              "This update focuses on adding more context and personality to the app.",
              "Small but meaningful changes were made to improve clarity and make the experience feel more complete.",
            ],
            highlights: [
              {
                type: "features",
                items: ["Added author section in About screen"],
              },
              {
                type: "improvements",
                items: [
                  "Improved About screen sections",
                  "Added environment banner for dev and preview builds",
                  "Improved metadata translations by variant",
                ],
              },
              {
                type: "fixes",
                items: ["Improved network updates behavior using refresh"],
              },
            ],
          },
          "v0.4.0": {
            paragraphs: [
              "This update introduces more control over network data and improves interaction feedback across the app.",
              "It also brings better handling of permissions, animations, and real-time updates.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Added network updates manager",
                  "Added BSSID copy functionality",
                  "Introduced animated signal strength bar",
                  "Added location permission management on Android",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Improved pressable feedback on Android",
                  "Added haptics preference setting",
                  "Improved refresh button styles",
                  "Enhanced translation metadata",
                ],
              },
              {
                type: "fixes",
                items: ["Fixed download value display issues"],
              },
            ],
          },
          "v0.3.0": {
            paragraphs: [
              "This update focuses on refining the experience and improving stability across the app.",
              "Several UI improvements, bug fixes, and structural changes were introduced to make the app more reliable and consistent.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Added privacy disclaimer in settings",
                  "Added SSID display on Android",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Added refresh button to home screen",
                  "Improved theme system and selection colors",
                  "Refined About screen and dynamic color texts",
                  "Applied various UI and style refinements",
                ],
              },
              {
                type: "fixes",
                items: [
                  "Fixed broken translations on the home screen",
                  "Fixed download speed and display issues",
                  "Improved performance field values",
                ],
              },
            ],
          },
          "v0.2.0": {
            paragraphs: [
              "This update represents a major step forward, introducing core features that define the app experience.",
              "Themes, haptic feedback, and internationalization were added, along with several improvements to layout, performance, and overall consistency.",
            ],
            highlights: [
              {
                type: "features",
                items: [
                  "Added theme support with persistence",
                  "Introduced haptic feedback",
                  "Added internationalization (i18n)",
                ],
              },
              {
                type: "improvements",
                items: [
                  "Improved home screen layout and structure",
                  "Enhanced iOS headers and visual consistency",
                  "Added dividers and refinements to settings sections",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Migrated licenses list to a virtualized list",
                  "Improved app configuration and platform targeting",
                  "Updated dependencies and project setup",
                ],
              },
            ],
          },
          "v0.1.7": {
            paragraphs: [
              "This update improves the settings experience by refining layout, naming, and structure.",
              "It makes navigation clearer and ensures a more consistent visual experience across the app.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Improved settings naming and styles on Android",
                  "Refined settings structure and separation",
                  "Applied small layout and style fixes",
                ],
              },
            ],
          },
          "v0.1.6": {
            paragraphs: [
              "This update focuses on improving the Android experience and fixing minor issues in the About screen.",
              "It also introduces device information details for better visibility into the current device.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Adopted Material 3 dynamic colors on Android",
                  "Added Android device information details",
                ],
              },
              {
                type: "fixes",
                items: ["Fixed invalid color token import in About screen"],
              },
            ],
          },
          "v0.1.5": {
            paragraphs: [
              "This update fixes an issue related to the Sentry dependency by rolling back to a more stable version.",
            ],
            highlights: [
              {
                type: "fixes",
                items: ["Rolled back Sentry dependency to a stable version"],
              },
            ],
          },
          "v0.1.4": {
            paragraphs: [
              "This update introduces tab-based navigation, making it easier to move between different sections of the app.",
            ],
            highlights: [
              {
                type: "improvements",
                items: ["Added tabs navigation structure"],
              },
            ],
          },
          "v0.1.3": {
            paragraphs: [
              "This update introduces crash reporting using Sentry, allowing better tracking of unexpected issues and improving overall app stability.",
            ],
            highlights: [
              {
                type: "infrastructure",
                items: ["Added Sentry for crash reporting and error tracking"],
              },
            ],
          },
          "v0.1.2": {
            paragraphs: [
              "This update introduces visual improvements by configuring the app icon and splash screen based on the current build variant.",
              "This helps better differentiate development, preview, and production environments, making it easier to identify which version of the app is running.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Configured app icon based on build variant",
                  "Configured splash screen based on build variant",
                ],
              },
            ],
          },
          "v0.1.1": {
            paragraphs: [
              "This update focuses on a small cleanup in the app configuration to keep things simpler and easier to evolve moving forward.",
            ],
            highlights: [
              {
                type: "infrastructure",
                items: ["Removed color definitions from app configuration"],
              },
            ],
          },
          "v0.1.0": {
            paragraphs: [
              "This version marks the beginning of a new phase for My Connection.",
              "The project originally started back in March 2024 as a simple idea. After some time, I came back to it with a clearer direction and a more structured approach — introducing pull requests, versioning, and a proper development workflow.",
              "From here on, the goal is to evolve the app step by step, focusing on clarity, consistency, and a better overall experience.",
            ],
            highlights: [
              {
                type: "improvements",
                items: [
                  "Migrated to Expo SDK 55",
                  "Set up development and preview build pipelines",
                  "Introduced build variants (development, preview, production)",
                  "Configured dev client for local development",
                  "Added base UI structure using Expo UI",
                  "Improved project configuration and linting",
                ],
              },
              {
                type: "infrastructure",
                items: [
                  "Remote versioning setup via EAS",
                  "CI workflows for preview builds",
                  "Dependency updates and project cleanup",
                ],
              },
            ],
          },
        },
      },
    },
  },
};

export default en;
export type Translations = typeof en;
