/* =====================================================================
   SITE CONFIG  —  edit this file to set up the template for a client.
   Every piece of text, link, price and list on the site comes from here.
   ===================================================================== */
window.SITE = {
  name: "NOVA REALMS",
  titleParts: ["NOVA", "REALMS"],           // hero title: [white part, accent part]
  pageTitle: "NOVA REALMS | A Minecraft Community",
  description: "A world built by its players. Discover a community-first Minecraft network with Java and Bedrock support, fair play and unforgettable adventures.",
  logo: "assets/img/logo.svg",
  heroImage: "assets/img/hero.svg",
  liveBadge: "A WORLD OF YOUR OWN",
  tagline: "Your next chapter starts here.",
  subtitle: "Survival, creativity and community. All in one place.",
  heroButtons: { primary: "Start Playing Now", secondary: "See Game Modes" },
  currency: "₹",
  discord: "https://discord.gg/your-invite",
  storeUrl: "https://discord.gg/your-invite",  // where the "Get <rank>" buttons go
  email: "",                                    // optional, e.g. "support@yourserver.com"
  year: new Date().getFullYear(),
  theme: { default: "dark", accent: "#b6f36b" },
  announcement: { enabled: true, text: "A better world is built together.", href: "about.html" },

  server: {
    ip: "play.example.com",
    port: null,                 // e.g. 25565; null hides the port
    version: "1.20+",
    maxPlayers: 100,
    label: "NOVA REALMS NETWORK",
    editions: ["Java", "Bedrock"]
  },

  nav: [
    { label: "Home", href: "./index.html", page: "home" },
    { label: "About", href: "about.html", page: "about" },
    { label: "Lore", href: "lore.html", page: "lore" },
    { label: "Rules", href: "rules.html", page: "rules" },
    { label: "How to Join", href: "how-to-join.html", page: "how-to-join" },
    { label: "Gallery", href: "gallery.html", page: "gallery" },
    { label: "Staff", href: "staff.html", page: "staff" },
    { label: "Hiring", href: "hiring.html", page: "hiring" },
    { label: "Contact", href: "contact.html", page: "contact" }
  ],

  modes: {
    title: "Find your way to play",
    subtitle: "Different adventures. One world-class community.",
    items: [
      { icon: "coins",    color: "red",  title: "Survival",   text: "Classic survival with land claims, shops and a player economy." },
      { icon: "bed",      color: "blue", title: "BedWars",    text: "Protect your bed, destroy enemies. Fast-paced team battles." },
      { icon: "swords",   color: "red",  title: "PvP Arenas", text: "1v1 and team battles with ranked matchmaking." },
      { icon: "calendar", color: "blue", title: "Events",     text: "Seasonal competitions with exclusive rewards." }
    ]
  },

  ranks: {
    title: "A little extra. Never an unfair edge.",
    subtitle: "Optional ways to support the world you love.",
    philosophy: "Ranks offer convenience features like extra homes and daily bonuses — not combat advantages. Free players can earn everything through gameplay.",
    items: [
      { name: "VIP",    price: "49",  period: "month", perks: ["In-game & Discord tag", "2 homes", "Priority queue", "Daily coin bonus", "Small backpack"] },
      { name: "MVP",    price: "99",  period: "month", badge: "Popular", highlight: "red",
        perks: ["Everything in VIP", "4 homes", "/nv, /back commands", "Bigger daily bonus", "Medium backpack"] },
      { name: "Legend", price: "199", period: "month", badge: "Best Value", highlight: "blue",
        perks: ["Everything in MVP", "8 homes", "All cosmetic commands", "Best priority queue", "Large backpack + VIP support"] }
    ]
  },

  quickRules: {
    title: "Quick Rules",
    subtitle: "Keep it fun and fair for everyone.",
    items: [
      { icon: "users",   title: "Conduct",     rules: ["Respect all players", "Keep chat appropriate", "No spam or advertising"] },
      { icon: "ban",     title: "Prohibited",  rules: ["No hacking or exploits", "No scamming", "No real-money trading"] },
      { icon: "gamepad", title: "Gameplay",    rules: ["Respect claim boundaries", "Report bugs, don't exploit", "No AFK automation"] },
      { icon: "gavel",   title: "Enforcement", rules: ["Proportional punishments", "Appeals via Discord", "Staff decisions are final"] }
    ]
  },

  features: {
    title: "More than a server",
    subtitle: "The little things that make a world feel like home.",
    items: [
      { icon: "scale",   title: "Fair Economy",   text: "Anti-inflation systems with player shops. No admin-spawned items." },
      { icon: "shield",  title: "Anti-Cheat",     text: "Advanced detection keeps gameplay fair for everyone." },
      { icon: "monitor", title: "Cross-Platform", text: "Java and Bedrock players together seamlessly." },
      { icon: "users",   title: "Active Staff",   text: "A dedicated team across multiple time zones." },
      { icon: "zap",     title: "Low Latency",    text: "Optimized hardware for smooth, lag-free play." },
      { icon: "message", title: "Player-Driven",  text: "Your feedback shapes updates and features." }
    ]
  },

  join: {
    title: "Your adventure is four steps away",
    subtitle: "No complicated setup. Just you, Minecraft and a new world.",
    steps: [
      { title: "Copy Server IP", text: "Click below to copy the address.", copy: true },
      { title: "Open Minecraft", text: "Java or Bedrock Edition." },
      { title: "Add Server",     text: "Multiplayer → Add Server → Paste." },
      { title: "Play",           text: "Join and start your adventure." }
    ],
    note: "Bedrock: use the same address (default port 19132)."
  },

  discordCta: {
    title: "Your people are already here",
    text: "Meet fellow players, find a team, share your builds and hear what is coming next.",
    button: "Join Discord Server",
    stats: ["Active community", "24/7 Support"]
  },

  /* ---------------- Inner pages ---------------- */
  about: {
    title: "About Us",
    subtitle: "A survival server built around fairness, community and a real economy.",
    paragraphs: [
      "Write a short intro about the server here: what makes it different and who it's for.",
      "Mention supported editions, how long the server has been running, and what the community is like.",
      "Close with your promise to players — for example, no pay-to-win, ever."
    ],
    stats: [
      { value: "1.20+", label: "Version" },
      { value: "100", label: "Player slots" },
      { value: "99.9%", label: "Uptime" },
      { value: "24/7", label: "Support" }
    ]
  },

  lore: {
    title: "The Lore",
    subtitle: "Every world has a story. This is ours.",
    chapters: [
      { title: "The Beginning", text: "Describe how your world began — the myth, the ancient builders, the first spark." },
      { title: "The Fall", text: "What happened to the old world? Ruins, lost treasure and dangers to discover." },
      { title: "The Settlers", text: "How players arrived, claimed land and built the first towns and markets." },
      { title: "Your Chapter", text: "Invite players to write the next part of the story themselves." }
    ]
  },

  rulesFull: {
    title: "Server Rules",
    subtitle: "By joining the server you agree to follow these rules.",
    sections: [
      { title: "Conduct", icon: "users", rules: ["Respect all players and staff.", "No hate speech, harassment, threats or discrimination.", "Keep chat appropriate and in the allowed languages.", "No spam, flooding or advertising other servers."] },
      { title: "Prohibited", icon: "ban", rules: ["No hacked clients, x-ray, auto-clickers or other unfair mods.", "No exploiting bugs or duplication glitches.", "No scamming or misleading trades.", "No real-money trading of items, currency or accounts."] },
      { title: "Gameplay", icon: "gamepad", rules: ["Respect claim boundaries; no griefing or stealing.", "Report bugs to staff instead of using them.", "No AFK farms or automation that bypasses AFK checks.", "Keep builds tasteful; no offensive structures."] },
      { title: "Enforcement", icon: "gavel", rules: ["Punishments are proportional: warning, mute, temp-ban, ban.", "Appeals are handled through Discord tickets.", "Staff decisions are final once an appeal is reviewed.", "Rules can change; check this page and Discord for updates."] }
    ]
  },

  howToJoin: {
    title: "How to Join",
    subtitle: "Get in game in under a minute.",
    editions: [
      { title: "Java Edition", icon: "monitor", steps: ["Open Minecraft Java (1.20+).", "Click Multiplayer → Add Server.", "Paste the server address and click Done.", "Select the server and click Join Server."] },
      { title: "Bedrock Edition", icon: "gamepad", steps: ["Open Minecraft Bedrock.", "Go to Play → Servers → Add Server.", "Enter the address and port.", "Save and join."] }
    ]
  },

  gallery: {
    title: "Gallery",
    subtitle: "Builds, events and moments from the community.",
    // Put images in assets/img/gallery/ and set src. Empty src shows a placeholder tile.
    items: [
      { src: "", caption: "Spawn" },
      { src: "", caption: "Player Market" },
      { src: "", caption: "Mountain Base" },
      { src: "", caption: "BedWars Arena" },
      { src: "", caption: "Winter Event" },
      { src: "", caption: "Community Builds" }
    ]
  },

  staff: {
    title: "Our Staff",
    subtitle: "The team keeping the server running.",
    // ign = Minecraft username (used for the player head avatar)
    groups: [
      { role: "Owner", color: "red", members: [{ name: "Owner", ign: "Steve" }] },
      { role: "Admins", color: "blue", members: [{ name: "Admin", ign: "Alex" }, { name: "Admin", ign: "Steve" }] },
      { role: "Moderators", color: "red", members: [{ name: "Moderator", ign: "Alex" }, { name: "Moderator", ign: "Steve" }, { name: "Moderator", ign: "Alex" }] }
    ]
  },

  hiring: {
    title: "We're Hiring",
    subtitle: "Help us build the best server around.",
    applyUrl: "https://discord.gg/your-invite",
    positions: [
      { title: "Moderator", open: true, text: "Keep chat friendly, help new players and handle reports.", reqs: ["14+ years old", "Active on Discord", "Clean punishment history"] },
      { title: "Builder", open: true, text: "Design spawn areas, event maps and arenas.", reqs: ["Portfolio of builds", "WorldEdit experience", "Creative and reliable"] },
      { title: "Developer", open: false, text: "Work on plugins, configs and server performance.", reqs: ["Java / Spigot / Paper experience", "Git knowledge", "Can show past work"] }
    ]
  },

  contact: {
    title: "Contact Us",
    subtitle: "Questions, appeals, partnerships — we're here to help.",
    note: "The fastest way to reach us is a ticket on Discord."
  }
};
