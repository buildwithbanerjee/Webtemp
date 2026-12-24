/* =====================================================================
   SITE CONFIG  —  edit this file to re-skin the template for any client.
   Every piece of text, link, price and list on the site comes from here.
   ===================================================================== */
window.SITE = {
  name: "Drakomine",
  titleParts: ["Drako", "mine"],            // hero title: [white part, red part]
  pageTitle: "Drakomine - Premium Minecraft Server | Economy Survival",
  description: "Drakomine is an Economy Survival SMP for Java + Bedrock. Fair play, no pay-to-win, active staff and a player-driven economy.",
  logo: "assets/img/logo.svg",
  heroImage: "assets/img/dragon.svg",
  liveBadge: "Server is LIVE!",
  tagline: "Economy Survival SMP",
  subtitle: "Java + Bedrock • Fair Play • No Pay-to-Win",
  heroButtons: { primary: "Start Playing Now", secondary: "See Game Modes" },
  currency: "₹",
  discord: "https://discord.gg/pw5Huw8cKB",
  storeUrl: "https://discord.gg/pw5Huw8cKB", // where the "Get <rank>" buttons go
  email: "",                                  // optional, e.g. "support@drakomine.fun"
  year: 2026,

  server: {
    ip: "play.drakomine.fun",
    port: 5049,                 // set to null to hide the port
    version: "1.20+",
    maxPlayers: 100,
    label: "Drakomine Economy Survival",
    editions: ["Java", "Bedrock"]
  },

  nav: [
    { label: "Home", href: "/", page: "home" },
    { label: "About", href: "/about", page: "about" },
    { label: "Lore", href: "/lore", page: "lore" },
    { label: "Rules", href: "/rules", page: "rules" },
    { label: "How to Join", href: "/how-to-join", page: "how-to-join" },
    { label: "Gallery", href: "/gallery", page: "gallery" },
    { label: "Staff", href: "/staff", page: "staff" },
    { label: "Hiring", href: "/hiring", page: "hiring" },
    { label: "Contact", href: "/contact", page: "contact" }
  ],

  modes: {
    title: "Game Modes",
    subtitle: "Multiple ways to play, one community.",
    items: [
      { icon: "coins",    color: "red",  title: "Economy Survival", text: "Player-driven economy with land claims and shops." },
      { icon: "bed",      color: "blue", title: "BedWars",          text: "Protect your bed, destroy enemies. Fast-paced team battles." },
      { icon: "swords",   color: "red",  title: "PvP Arenas",       text: "1v1 and team battles with ranked matchmaking." },
      { icon: "calendar", color: "blue", title: "Events",           text: "Seasonal competitions with exclusive rewards." }
    ]
  },

  ranks: {
    title: "Premium Ranks",
    subtitle: "Support the server, unlock exclusive perks.",
    philosophy: "Ranks offer convenience features like extra homes and daily bonuses — not combat advantages. Free players can earn everything through gameplay. Ranks just save time.",
    items: [
      { name: "Aura+", price: "59",  period: "month", perks: ["In-game & Discord tag", "2 homes, +2 hearts", "Priority queue", "₹1,000 start + ₹50/day", "Backpack L3"] },
      { name: "ALPHA", price: "99",  period: "month", badge: "Popular", highlight: "red",
        perks: ["3 homes, +5 hearts", "/nv, /back commands", "High priority queue", "₹3,000 start + ₹300/day", "Backpack L4"] },
      { name: "Gen-Z", price: "199", period: "month", badge: "Best Value", highlight: "blue",
        perks: ["5 homes, +10 hearts", "All commands unlocked", "Best priority queue", "₹5,000 start + ₹500/day", "Backpack L6 + VIP support"] }
    ]
  },

  quickRules: {
    title: "Quick Rules",
    subtitle: "Keep it fun and fair for everyone.",
    items: [
      { icon: "users", title: "Conduct",     rules: ["Respect all players", "Keep chat appropriate", "No spam or advertising"] },
      { icon: "ban",   title: "Prohibited",  rules: ["No hacking or exploits", "No scamming", "No real-money trading"] },
      { icon: "gamepad", title: "Gameplay",  rules: ["Respect claim boundaries", "Report bugs, don't exploit", "No AFK automation"] },
      { icon: "gavel", title: "Enforcement", rules: ["Proportional punishments", "Appeals via Discord", "Staff decisions are final"] }
    ]
  },

  features: {
    title: "Why Drakomine",
    subtitle: "Built for players who value fairness and quality.",
    items: [
      { icon: "scale",   title: "Fair Economy",   text: "Anti-inflation systems with player shops. No admin-spawned items." },
      { icon: "shield",  title: "Anti-Cheat",     text: "Advanced detection keeps gameplay fair for everyone." },
      { icon: "monitor", title: "Cross-Platform", text: "Java and Bedrock players together seamlessly." },
      { icon: "users",   title: "Active Staff",   text: "Dedicated team across multiple time zones." },
      { icon: "zap",     title: "Low Latency",    text: "Optimized servers with 99.9% uptime." },
      { icon: "message", title: "Player-Driven",  text: "Your feedback shapes updates and features." }
    ]
  },

  join: {
    title: "How to Join",
    subtitle: "Four steps to start playing.",
    steps: [
      { title: "Copy Server IP", text: "Click below to copy the address.", copy: true },
      { title: "Open Minecraft", text: "Java or Bedrock Edition." },
      { title: "Add Server",     text: "Multiplayer → Add Server → Paste." },
      { title: "Play",           text: "Join and start your adventure." }
    ],
    note: "Bedrock: Same address, port 5049 works for both editions."
  },

  discordCta: {
    title: "Join Discord",
    text: "Get support, event updates, and connect with players.",
    button: "Join Discord Server",
    stats: ["Active community", "24/7 Support"]
  },

  /* ---------------- Inner pages ---------------- */
  about: {
    title: "About Drakomine",
    subtitle: "A survival server built around fairness, community and a real economy.",
    paragraphs: [
      "Drakomine is an Economy Survival SMP where everything you own is earned. Prices are set by players, shops are run by players, and the land you claim is yours to build on.",
      "We run Java and Bedrock on the same world, so you can play with friends on any device. Our staff team works across time zones to keep the server safe and the community friendly.",
      "No pay-to-win, ever. Ranks only add convenience, and every item in the game can be earned through gameplay."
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
      { title: "The Age of Dragons", text: "Long before the first settlers, the skies belonged to the dragons. Their fire carved the valleys and their hoards seeded the land with ore." },
      { title: "The Great Silence", text: "One winter the dragons vanished. Their caves went cold and their treasure lay buried, waiting for anyone brave enough to dig." },
      { title: "The Settlers", text: "Traders, miners and builders arrived from every corner of the realm. They claimed land, opened shops, and the first markets of Drakomine were born." },
      { title: "Your Chapter", text: "The dragons are stirring again. Build your empire, defend your claim and write your name into the next chapter of Drakomine." }
    ]
  },

  rulesFull: {
    title: "Server Rules",
    subtitle: "By joining Drakomine you agree to follow these rules.",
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
      { title: "Java Edition", icon: "monitor", steps: ["Open Minecraft Java (1.20+).", "Click Multiplayer → Add Server.", "Paste the server address and click Done.", "Select Drakomine and click Join Server."] },
      { title: "Bedrock Edition", icon: "gamepad", steps: ["Open Minecraft Bedrock.", "Go to Play → Servers → Add Server.", "Enter the address and port 5049.", "Save and join."] }
    ]
  },

  gallery: {
    title: "Gallery",
    subtitle: "Builds, events and moments from the community.",
    // Add images to assets/img/gallery/ and set src. Empty src shows a placeholder tile.
    items: [
      { src: "", caption: "Spawn City" },
      { src: "", caption: "Player Market" },
      { src: "", caption: "Dragon's Peak" },
      { src: "", caption: "BedWars Arena" },
      { src: "", caption: "Winter Event" },
      { src: "", caption: "Community Builds" }
    ]
  },

  staff: {
    title: "Our Staff",
    subtitle: "The team keeping Drakomine running.",
    // ign = Minecraft username (used for the player head avatar)
    groups: [
      { role: "Owner", color: "red", members: [{ name: "Owner", ign: "Notch" }] },
      { role: "Admins", color: "blue", members: [{ name: "Admin", ign: "Steve" }, { name: "Admin", ign: "Alex" }] },
      { role: "Moderators", color: "red", members: [{ name: "Moderator", ign: "Herobrine" }, { name: "Moderator", ign: "Dinnerbone" }, { name: "Moderator", ign: "jeb_" }] }
    ]
  },

  hiring: {
    title: "We're Hiring",
    subtitle: "Help us build the best server around.",
    applyUrl: "https://discord.gg/pw5Huw8cKB",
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
