export interface Project {
  id: string;
  title: string;
  category: string;
  role: string;
  stack: string[];
  url?: string;
  demo?: boolean;
  repo?: boolean;
  tint: string;
  mobile?: "service" | "pair";
  sections?: number[];
  second?: boolean;
  artwork?: boolean;
  video?: string;
  status?: string;
  intro: string;
  brief: string;
  approach: string;
  metric: string;
  measure: string;
  result: string;
  flow?: [string, string][];
}
// Gallery positions are vertical percentages of the original full-page screenshots.
export const projects: Project[] = [
  {
    id: "clean-slate",
    title: "Clean Slate Co.",
    category: "Cleaning services",
    role: "Web design and development",
    stack: ["React", "Vite", "Tailwind CSS"],
    url: "https://cleaningsitedemo.vercel.app",
    demo: true,
    tint: "#c8e5e4",
    mobile: "pair",
    sections: [21, 39, 55, 73, 87, 100],
    intro:
      "A cleaning service demo for Austin homes and offices, with service comparisons, before-and-after photos and a short path to a quote.",
    brief:
      "Help someone moving out of a flat or arranging an office clean work out which service to book and how to get a price.",
    approach:
      "I put the quote button beside the service list so returning customers can go straight to booking. For first-time visitors, I grouped the cleaning options into cards and paired them with a three-step guide. Before-and-after photos show what a deep clean covers.",
    metric: "3",
    measure: "steps in the booking guide",
    result:
      "Customers can compare cleaning options, see examples of the work and request a quote. On a phone, call, WhatsApp and booking links stay within reach.",
  },
  {
    id: "auto-skin-wraps",
    title: "Auto Skin Wraps",
    category: "Automotive styling",
    role: "Web design and development",
    stack: ["Next.js", "Tailwind CSS", "Responsive UI"],
    url: "https://autoskinwraps.com/",
    tint: "#c9d8cb",
    mobile: "service",
    sections: [14, 37, 49, 64, 78, 94],
    intro:
      "An automotive styling site where drivers can compare finishes, see completed vehicles and ask for a quote.",
    brief:
      "A driver choosing a finish needs to see how it looks on a real car and understand what it protects. Put those answers close to the quote form.",
    approach:
      "I used a dark background to keep the reflections and contours of each car visible. Bright green accents mark actions. I separated colour wraps, paint protection, tinting, headliners and ceramic coatings into cards, then grouped close-ups in a gallery.",
    metric: "5",
    measure: "featured vehicle treatments",
    result:
      "Drivers can compare the treatments, inspect the finish in the gallery and describe the job they want when they contact the shop.",
  },
  {
    id: "doctor-website",
    title: "Doctor Website",
    category: "Healthcare",
    role: "Web design and development",
    stack: ["Next.js", "Tailwind CSS", "Responsive UI"],
    url: "https://doctor-website-beta-flame.vercel.app/",
    tint: "#cfe3da",
    mobile: "pair",
    sections: [100, 79],
    intro:
      "A website for Vitalis Care that helps patients and employers find the right medical service and request an appointment.",
    brief:
      "Make it clear where a family looking for a doctor and a company arranging workplace health checks should start.",
    approach:
      "I split services by audience. Patients see primary care, screening and lifestyle support together. Employers get a separate card for workplace services. The appointment button sits near the introduction and remains easy to find in the compact phone layout.",
    metric: "2",
    measure: "paths into care",
    result:
      "Patients and employers each have a clear starting point, a short list of relevant services and a direct route to contact the practice.",
  },
  {
    id: "wispwish",
    title: "WispWish AI",
    category: "Personalised gifts",
    role: "Full-stack development",
    stack: ["Node.js", "OpenAI", "React", "MongoDB"],
    url: "https://www.wispwish.com/",
    tint: "#edd6e5",
    sections: [100, 65],
    intro:
      "A gifting platform that turns a personal message into a poem, image, voice recording or song.",
    brief:
      "Help someone make a thoughtful gift even if they have never written a poem or used an AI tool.",
    approach:
      "I organised the experience around the gift format and the person receiving it. React guides the sender through the choices. The Node.js backend connects the creation flow to AI services, with MongoDB storing the gift data.",
    metric: "4",
    measure: "gift formats",
    result:
      "A sender can start with the same personal details and choose the format that suits the occasion, from a written poem to a song.",
  },
  {
    id: "service-business",
    title: "Service Business",
    category: "Home services",
    role: "WordPress development",
    stack: ["WordPress", "Elementor"],
    url: "https://mediumaquamarine-yak-187193.hostingersite.com/",
    tint: "#dbe3cc",
    sections: [20, 39, 51, 70, 80, 97],
    intro:
      "An editable WordPress site for a cleaning business, with a service comparison and answers to common booking questions.",
    brief:
      "Give customers a way to compare cleaning packages and let the business update its offer without editing code.",
    approach:
      "I built the service cards, comparison table and frequently asked questions as editable sections in Elementor. I used short descriptions to introduce each package, then put the detailed checklist further down for visitors who want to compare inclusions.",
    metric: "1",
    measure: "shared package comparison",
    result:
      "Customers can check what each service includes before reaching out. The team can update package details and common questions directly in WordPress.",
  },
  {
    id: "ai-voice-agent",
    title: "AI Voice Agent",
    category: "Voice automation",
    role: "AI engineering",
    stack: ["Next.js", "OpenAI", "Twilio", "Bland AI", "MongoDB"],
    url: "https://calling-agent-omega.vercel.app",
    demo: true,
    tint: "#f7dfbb",
    mobile: "service",
    sections: [20, 41, 55, 69, 80, 98],
    intro:
      "A Dutch-language voice assistant demo for businesses that take bookings and answer customer questions over the phone.",
    brief:
      "Let callers ask questions in their own words and get a useful response while the team is busy with other customers.",
    approach:
      "I connected the phone call to a speech-to-text workflow. The agent interprets each request and responds by voice. On the Next.js site, visitors can try the assistant, watch the demo or explore examples of the calls it handles.",
    metric: "2",
    measure: "ways to try the demo",
    result:
      "The live call and recorded walkthrough give teams a way to hear the assistant handle questions before deciding where it fits into their booking process.",
  },
  {
    id: "smartledger",
    title: "SmartLedger",
    category: "Personal productivity",
    role: "AI and full-stack development",
    stack: ["Next.js", "OpenAI", "MongoDB", "TypeScript"],
    tint: "#c4daec",
    intro: "A conversational assistant that records expenses and turns tasks into reminders.",
    brief:
      "Capture a purchase or a future task while it is still fresh, without making the user fill out a different form for each one.",
    approach:
      "I separated the two actions behind a single chat interface. An expense message becomes a record with an amount and a description. A task with a date goes to the reminder workflow. Both use MongoDB so the details survive the conversation.",
    flow: [
      ["Message", "“Spent 700 on dinner.”"],
      ["Interpret", "Expense · Dinner · 700"],
      ["Save", "Record the expense in MongoDB."],
    ],
    metric: "2",
    measure: "types of entry in one chat",
    result:
      "One conversation handles expense logging and follow-ups. The assistant stores purchases and brings tasks back when they are due.",
  },
  {
    id: "rudan-roofing",
    title: "Rudan Roofing",
    category: "Roofing",
    role: "Frontend development",
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    url: "https://rudanroofingdemo.vercel.app/",
    demo: true,
    tint: "#f2d7c6",
    mobile: "service",
    sections: [26, 49, 65, 82, 100],
    second: true,
    intro:
      "A metal roofing demo that brings product options, installation services and estimate requests together for Canadian homeowners.",
    brief:
      "Help a homeowner compare roof panels, see an installation and request an estimate with enough detail for the team to respond.",
    approach:
      "I paired the opening roof photograph with a prominent estimate link. Visitors can start the form immediately or scroll through service cards, completed work and panel profiles. I used the same high-contrast controls across phone and desktop.",
    metric: "3",
    measure: "panel profiles shown together",
    result:
      "Homeowners can compare the panel shapes and see a finished roof before sending their project details through the estimate form.",
  },
  {
    id: "nextjs-commerce",
    title: "Next.js Commerce",
    category: "E-commerce",
    role: "Full-stack development",
    stack: ["Next.js", "Stripe", "TypeScript"],
    tint: "#f3e3c1",
    video: "/assets/work/commerce-demo.mp4",
    intro:
      "An online clothing store with customer accounts, a product catalogue, a shopping cart and Stripe checkout.",
    brief: "Let shoppers find a product, choose a variation and review their cart before paying.",
    approach:
      "I put categories above the catalogue and kept colour choices and prices on the product cards. I connected the shopping cart to the account flow and Stripe checkout so the items a shopper chooses carry through to payment.",
    metric: "3",
    measure: "stages from browsing to payment",
    result:
      "The store connects product discovery, cart review and payment in one flow. The walkthrough shows how the storefront behaves beyond the first screen.",
  },
  {
    id: "stone-and-frame",
    title: "Stone & Frame",
    category: "Construction",
    role: "Web design and development",
    stack: ["Responsive web", "UI design", "Enquiry form"],
    url: "https://construction-demosite.vercel.app/",
    demo: true,
    tint: "#c6dfdc",
    mobile: "pair",
    sections: [15, 32, 50, 67, 83, 96],
    intro:
      "A construction studio demo that connects a portfolio of homes and developments to a project enquiry form.",
    brief:
      "Show owners and developers what the studio builds, how it works and what to share when starting a conversation.",
    approach:
      "I gave building photography room beside the introduction and split the next section by client type. A homeowner can explore renovations while a developer can look at delivery services. Both routes lead to the same project form.",
    metric: "2",
    measure: "client journeys",
    result:
      "The studio can present residential and development work together while giving each audience a relevant starting point for an enquiry.",
  },
  {
    id: "wombat-post",
    title: "The Wombat Post",
    category: "News publishing",
    role: "Migration and plugin development",
    stack: ["WordPress", "Archive search", "Automation"],
    url: "https://thewombatpost.com.au/",
    tint: "#d0deef",
    mobile: "service",
    sections: [0, 100],
    second: true,
    intro:
      "A newspaper archive with two custom WordPress plugins that keep older articles searchable from the main publication.",
    brief:
      "Separate the publication’s back catalogue from its current news while keeping older stories easy for readers to find.",
    approach:
      "I moved the existing articles to a dedicated archive. The first plugin brings archive search results into the main site. The second transfers each post once it reaches six months old, taking a recurring migration task off the editors’ hands.",
    metric: "2",
    measure: "custom WordPress plugins",
    result:
      "Readers can search older coverage from the current website. New articles move into the archive automatically after six months.",
  },
  {
    id: "chatbot-saas",
    title: "Embeddable Chatbot SaaS",
    category: "Conversational AI",
    role: "Product development",
    stack: ["SaaS", "Chatbot", "Embed code"],
    tint: "#e1d6f5",
    artwork: true,
    status: "Unreleased",
    intro: "A self-service tool for website owners to add a chatbot with a short piece of embed code.",
    brief:
      "Give a site owner a way to install a chat assistant without building a custom chat interface.",
    approach:
      "I made the embed snippet the handoff between the setup screen and the customer’s website. The owner copies it into the site editor. The widget then provides the visitor-facing chat interface.",
    flow: [
      ["Set up", "Prepare the assistant."],
      ["Copy", "Get the embed code."],
      ["Install", "Paste it into the site editor."],
    ],
    metric: "1",
    measure: "embed snippet",
    result:
      "The installation flow comes down to copying one snippet. The project is still unreleased, so the artwork illustrates the concept.",
  },
  {
    id: "web3-platform",
    title: "Web3 Crypto Platform",
    category: "Financial technology",
    role: "Platform development",
    stack: ["Web3", "Market data", "Custom payments"],
    tint: "#b6d8d5",
    artwork: true,
    intro:
      "A Web3 application combining market and investment data, wallet transactions and custom payment handling.",
    brief:
      "Bring market information and wallet activity into the same application and handle payments without a separate payment provider.",
    approach:
      "I separated the data people read from the actions that move funds. One part of the platform handles market and investment information. The wallet layer handles transactions, and custom payment logic manages the payment flow.",
    flow: [
      ["Market data", "Read market and investment information."],
      ["Wallet", "Handle wallet transactions."],
      ["Payments", "Process payments within the platform."],
    ],
    metric: "3",
    measure: "connected areas of the platform",
    result:
      "The application brings market data, wallet activity and payment processing together. The visual is a project illustration.",
  },
  {
    id: "realstateback",
    title: "Real estate matching engine",
    category: "Property search",
    role: "Backend development",
    stack: ["Python", "Listing comparison"],
    tint: "#c3ded4",
    artwork: true,
    repo: true,
    url: "https://github.com/Haseeb467/realstateback",
    intro:
      "A Python engine that compares homes for sale with rental listings using photos, descriptions and property details.",
    brief:
      "Help someone recognise the same property across two listings, even when the photos or wording differ.",
    approach:
      "I treated the two listings as sets of clues. The photos show the property, the descriptions provide context and the structured details give the comparison a third point of reference.",
    flow: [
      ["Sale listing", "Collect photos and property details."],
      ["Comparison", "Check images, text and attributes."],
      ["Rental listing", "Identify a possible match."],
    ],
    metric: "3",
    measure: "sources of comparison",
    result:
      "The Python project brings three kinds of information into a single comparison between a home for sale and a rental listing.",
  },
  {
    id: "class8agent",
    title: "AI chatbot",
    category: "Conversational AI",
    role: "AI development",
    stack: ["Python", "FastAPI", "Streamlit"],
    tint: "#d9d5f0",
    artwork: true,
    repo: true,
    url: "https://github.com/Haseeb467/class8agent",
    intro: "A Python chatbot with a Streamlit interface and a FastAPI backend.",
    brief:
      "Give people a simple place to try the chatbot in a browser while keeping the conversation logic separate from the interface.",
    approach:
      "I built the chat screen in Streamlit and used FastAPI to handle requests. The screen sends a message to the backend and displays the response in the same conversation.",
    flow: [
      ["Streamlit", "Enter a question in the browser."],
      ["FastAPI", "Handle the request in Python."],
      ["Conversation", "Display the reply in the chat."],
    ],
    metric: "2",
    measure: "parts of the application",
    result:
      "The chat interface and the backend can be worked on separately, with a single request and response connecting them.",
  },
];
