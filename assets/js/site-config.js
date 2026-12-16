/*!
 * CENTRAL CONFIGURATION — one entry per customer (tenant).
 *
 * Each customer gets a unique demo link:
 *   https://harrybobs-ctrl.github.io/photographydemo3/?c=<slug>
 *
 * The slug is the key of the entry below. When a visitor opens that link,
 * every page reads this file and fills in the business name, phone,
 * WhatsApp, email, address, city, social links and so on.
 * The chosen customer is remembered while the visitor moves between pages.
 *
 * To add a customer: copy an entry, give it a new slug, change the values.
 * Fields left out fall back to the values in DEFAULT_TENANT.
 * Phone and WhatsApp: write digits with country code, e.g. "919876543210".
 */
window.SITE_CONFIG = {
  /* Customer shown when no ?c= is given or the slug is unknown */
  defaultTenant: "demo-chennai",

  /* Your own canonical domain for SEO tags (no trailing slash). */
  siteUrl: "https://harrybobs-ctrl.github.io/photographydemo3",

  /* Optional: put a password-free "?c=" link list on the 404 page */
  showTenantListOn404: false,

  tenants: {
    "demo-chennai": {
      businessName: "Kalai Frames Studio",
      tagline: "Frame Your Feelings Forever!",
      photographerName: "Arun Prakash",
      phone: "919876543210",
      whatsapp: "919876543210",
      email: "hello@kalaiframes.in",
      address: "12, 2nd Main Road, Anna Nagar West, Chennai 600040",
      city: "Chennai",
      state: "Tamil Nadu",
      areasServed: ["Chennai", "Kanchipuram", "Chengalpattu", "Tiruvallur", "Mahabalipuram", "Pondicherry"],
      googleMapsUrl: "https://maps.google.com/?q=Anna+Nagar+West+Chennai",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      youtube: "https://www.youtube.com/",
      pinterest: "https://www.pinterest.com/",
      since: 2012,
      celebrations: "3,500+",
      teamSize: "40+",
      awards: "12+"
    },

    "murugan-studio-madurai": {
      businessName: "Sri Murugan Studio",
      tagline: "Your Story, Our Frames",
      photographerName: "Senthil Kumar",
      phone: "919894012345",
      whatsapp: "919894012345",
      email: "contact@srimuruganstudio.in",
      address: "45, West Masi Street, Madurai 625001",
      city: "Madurai",
      state: "Tamil Nadu",
      areasServed: ["Madurai", "Dindigul", "Theni", "Virudhunagar", "Sivaganga", "Kodaikanal"],
      googleMapsUrl: "https://maps.google.com/?q=West+Masi+Street+Madurai",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      youtube: "https://www.youtube.com/",
      pinterest: "https://www.pinterest.com/",
      since: 2009,
      celebrations: "5,000+",
      teamSize: "60+",
      awards: "18+"
    },

    "kovai-clicks": {
      businessName: "Kovai Clicks Photography",
      tagline: "Moments That Stay Forever",
      photographerName: "Deepa Ravi",
      phone: "919790011223",
      whatsapp: "919790011223",
      email: "studio@kovaiclicks.in",
      address: "88, DB Road, R.S. Puram, Coimbatore 641002",
      city: "Coimbatore",
      state: "Tamil Nadu",
      areasServed: ["Coimbatore", "Tiruppur", "Erode", "Pollachi", "Ooty", "Mettupalayam"],
      googleMapsUrl: "https://maps.google.com/?q=RS+Puram+Coimbatore",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      youtube: "https://www.youtube.com/",
      pinterest: "https://www.pinterest.com/",
      since: 2016,
      celebrations: "1,800+",
      teamSize: "25+",
      awards: "6+"
    }
  }
};

/* Values used for any field a tenant leaves out. */
window.DEFAULT_TENANT = {
  businessName: "Your Studio Name",
  tagline: "Frame Your Feelings Forever!",
  photographerName: "Lead Photographer",
  phone: "910000000000",
  whatsapp: "910000000000",
  email: "hello@example.com",
  address: "Your Street, Your City",
  city: "Chennai",
  state: "Tamil Nadu",
  areasServed: ["Chennai"],
  googleMapsUrl: "https://maps.google.com/",
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  youtube: "https://www.youtube.com/",
  pinterest: "https://www.pinterest.com/",
  since: 2010,
  celebrations: "1,000+",
  teamSize: "20+",
  awards: "5+"
};
