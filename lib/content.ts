// All copy and assets are taken verbatim from https://ecube.club/
const U = "https://ecube.club/wp-content/uploads";
const S = "https://ecube.club";

export const site = {
  url: S,
  title: "eCube Club Management Software India for Easy Operations",
  description:
    "Looking for the best club management software to simplify your club operations? Then eCube is a one-stop solution for membership management to club activity management.",
  logo: `${U}/2018/12/ecube_logo.png`,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "eCube Enterprise", href: `${S}/leisure-club-management-software-ecube-enterprise/` },
  { label: "eCube Lite", href: `${S}/society-management-system-ecube-lite/` },
  { label: "Benefits", href: `${S}/benefit/` },
  { label: "Customers", href: `${S}/customers/` },
  { label: "Blog", href: `${S}/blog/` },
  { label: "Contact Us", href: `${S}/contact-us/` },
];
export const demo = { label: "Request Demo", href: `${S}/request-demo/` };

export const hero = {
  desktop: `${U}/2025/10/eCube-Web-Banner-01.jpg`,
  mobile: `${U}/2026/05/eCube-Mobile-Banner.jpg`,
  kicker: "Optimize Operations & Enhance Member Experience with",
  title: "Fully Automated Club Management Software",
  cta: [demo, { label: "Know More", href: nav[1].href }],
};

export const about = {
  heading: "About Product",
  text: "Simplify your club operations and amplify your revenue with eCube – fully integrated centralized web-based club management software, categorized into two sub-products: eCube Enterprise and eCube Lite. We make managing club, connecting with members, and syncing club operations easier.",
};

export const products = [
  {
    name: "eCube Enterprise",
    tagline: "Leisure Club Management Solution",
    text: "Enjoy a fully automated leisure club management solution that is ready to tackle all your management needs, including members, operations, amenities, billing, booking, inventory, reports, and more. Ideal for resorts, hotels, leisure clubs, etc.",
    image: `${U}/2023/04/Homepage_ecube-enterprice-section.png`,
    alt: "eCube Enterprise",
    href: nav[1].href,
  },
  {
    name: "eCube Lite",
    tagline: "Society Club Management Solution",
    text: "Our best-in-class residential club management solution enables residential communities or townships to easily manage and coordinate their in-house clubs. We make managing club members, daily operations, accounts, payments, and more, easy and efficient.",
    image: `${U}/2023/04/eCube-Lite_Banner.png`,
    alt: "eCube Lite - Residential Clubs",
    href: nav[2].href,
  },
];

export const video = {
  kicker: "Check Out Our Video",
  title: "Socializing Made Simple",
  text: "Check out the video presentation of eCube – An industry leading truly integrated and automated club management software that drives productivity, reduces cost, and saves time.",
  id: "6OvU4iZPfdk",
};

export const hardware = {
  title: "IT Hardware Integrated Solutions",
  text: "The key to our exceptional solution is the integration of powerful hardware. We optimize the software on reliable, branded, and customized platforms enabling the software to run smoothly.",
  items: [
    { name: "Turnstile", icon: `${U}/2019/03/turnstile-ico.png`, alt: "Illustration of a turnstile with three horizontal bars, symbolizing entry control or access restriction mechanisms." },
    { name: "Boom Barriers", icon: `${U}/2019/03/boombarriers-cio.png`, alt: "Illustration of a barrier with a warning sign, indicating restricted access or a roadblock." },
    { name: "Biometrics", icon: `${U}/2019/03/biometrics-ico.png`, alt: "Illustration of a hand pressing a button on a calculator, symbolizing interactive or digital engagement." },
    { name: "EPABX Systems", icon: `${U}/2019/03/epbxsystems-ico.png`, alt: "An illustration of a traditional landline telephone combined with a calculator, both in orange and black." },
    { name: "Room Locks", icon: `${U}/2019/03/roomlocks-ico.png`, alt: "Illustration of a door lock with a wireless card reader, indicating keyless entry technology." },
    { name: "Elevator Controls", icon: `${U}/2019/03/elevatorcontrols-ico.png`, alt: "Icon of a simple orange elevator with doors and up/down buttons set against a soft beige background." },
  ],
};

export const benefits = {
  title: "Benefits",
  text: "Save time and stay organized with eCube that allows you and your staff to spend less time on administrational tasks. Get your operations synchronized in this digital world!",
  cta: { label: "View all", href: `${S}/benefit` },
  items: [
    { title: "Operational Efficiency", text: "A single-point dashboard view makes everyday activities/operations efficient.", icon: `${U}/2019/04/operational-effciency.png` },
    { title: "Easy User Navigation and Interfacing", text: "eCube is an intuitive and user-friendly software with easy adaptability.", icon: `${U}/2019/04/easy-user-navigation-interfacing.png` },
    { title: "Saves Time & Money", text: "Reduces material and cost pilferages with better planning of the required club inventory and resource management.", icon: `${U}/2019/04/cost-saving.png` },
    { title: "Support & Maintenance", text: "We provide 24×7 support services for all technical and operational issues.", icon: `${U}/2019/04/support-maintenance-ico.png` },
  ],
};

const logo = (name: string, path: string) => ({ name, src: `${U}/${path}` });
export const customers = {
  title: "Customers",
  text: "We pride ourselves in having worked with some of the most renowned brands of the Country. Check out our impressive list of customers spread across clubs.",
  image: `${U}/2019/01/clientele-left_new-img.jpg`,
  cta: { label: "View all", href: `${S}/customers` },
  logos: [
    logo("Aarya Club", "2018/12/aary-club.png"),
    logo("Arvind Smartspaces", "2026/04/Arvind-Smartspaces.png"),
    logo("Calicut Cosmopolitan Club", "2025/02/Cosmo-Calicut-Club.png"),
    logo("Club Madrid", "2018/12/club-madnid.png"),
    logo("Club O7", "2025/02/Club-O7.png"),
    logo("Ekana Club", "2023/11/Ekana.png"),
    logo("Gift International Centre", "2019/01/gift-international-center.png"),
    logo("Glade One", "2023/11/gladeone-logo.png"),
    logo("Gujarat Cricket Association", "2023/03/Gujarat-Cricket-Association.png"),
    logo("Iscon Platinum", "2019/01/iscon-platinum.png"),
    logo("ISCON The Fern Resort & Spa, Bhavnagar", "2025/02/Iscon-The-Fern-Bhavnagar.png"),
    logo("Jairaj Sports & Convention Centre", "2025/02/JSCC-Club.png"),
    logo("Karnavati Club Ltd.", "2019/01/karnavati-club.png"),
    logo("KBG Club", "2025/02/KBG-Club.png"),
    logo("MGM Sports & Health Club", "2025/02/MGM-Sports-Health.png"),
    logo("NSCI", "2025/02/NSCI.png"),
    logo("Piyush Palace", "2018/12/piyush-papace.png"),
    logo("Radisson", "2023/03/radisson.png"),
    logo("Rajpath Club", "2025/02/Rajpath-Club.png"),
    logo("Sardar Club", "2026/04/Sardar-Club.png"),
    logo("Savvy Swaraaj Sports Club", "2023/03/Savvy-Swaraaj-Sports-Club.png"),
    logo("Shakti Sports Club", "2023/11/shakti-club-logo-1.png"),
    logo("Shilton Hotels", "2025/02/Sinclairs-Shilton-Hotels.png"),
    logo("Starz Club", "2019/01/starz-club.png"),
    logo("Sun City Club & Resort", "2019/01/sun-city-club-resort.png"),
    logo("Suryam Repose", "2025/02/Suryam-Repose.png"),
    logo("The Bandra Gymkhana", "2026/04/The-Bandra-Gymkhana.png"),
    logo("The Emerald Resort, Club & Spa", "2019/01/emerald-resort-club-spa.png"),
    logo("The Fern Leo Resort & Club, Junagadh", "2025/02/The-Fern-Junagadh.png"),
    logo("The Iscon Club & Resort", "2025/02/The-Iscon-Club.png"),
    logo("Umed Club", "2023/03/Umed-Club.png"),
  ],
};

export const testimonial = {
  title: "Testimonial",
  text: "What our customers have to say about us. Don’t just take it from us, let our customers do the talking!",
  id: "zzfwLxOmwgQ",
};

export const blog = {
  title: "Latest Blog",
  text: "Get more details on our amazing solution! Read our blogs that will explain its benefits, uses, and more…",
  posts: [
    { title: "Unlock deeper insights into club performance with an integrated club management software", href: `${S}/unlock-deeper-insights-into-club-performance-with-an-integrated-club-management-software/` },
    { title: "Simplifying golf operations through integrated club management", href: `${S}/simplifying-golf-operations-through-integrated-club-management/` },
    { title: "The Impact of Member Self-Service on Front Desk Productivity", href: `${S}/the-impact-of-member-self-service-on-front-desk-productivity/` },
  ],
};

export const footer = {
  links: [
    { label: "Product by Rysun", href: "https://www.rysun.com/" },
    { label: "Brochure Download", href: `${U}/2026/10/eCube-Brochure-Final_Digital-Live.pdf` },
    { label: "Featured Case Study", href: `${U}/2024/06/eCube_Case_Study.pdf` },
  ],
  location: { title: "Location", name: "Rysun Labs Pvt Ltd", address: "4th Floor, Atal-Kalam Building, Opp. GUSEC, Gujarat University, Ahmedabad, Gujarat 380009", phone: "+91 9374552354", tel: "tel:+919374552354", email: "info@ecube.club" },
  main: [
    { label: "Home", href: "/" },
    { label: "Benefits", href: `${S}/benefit/` },
    { label: "eCube Enterprise", href: nav[1].href },
    { label: "Customers", href: `${S}/customers/` },
    { label: "eCube Lite", href: nav[2].href },
    { label: "Blog", href: `${S}/blog/` },
    { label: "Contact Us", href: `${S}/contact-us/` },
    { label: "Request Demo", href: demo.href },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100057319904975" },
    { label: "Twitter", href: "https://twitter.com/eCube_Software" },
    { label: "linkedIn", href: "https://www.linkedin.com/showcase/ecube-a-complete-club-management-software-solution/" },
    { label: "Instagram", href: "https://instagram.com/ecube.club" },
    { label: "Youtube", href: "https://www.youtube.com/playlist?list=PL62ahEN1sfWG-jm4Nz8ztWrAm-W4zfuHm" },
  ],
  copyright: "Copyright © 2026 All rights reserved by",
  legal: [
    { label: "Privacy Policy", href: `${S}/privacy-policy/` },
    { label: "Terms & Condition", href: `${S}/terms-condition/` },
    { label: "Sitemap", href: `${S}/sitemap/` },
  ],
};
