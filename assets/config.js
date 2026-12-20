/*
  Capital Round landing pages: settings
  Edit this file only. Every page reads it.
*/
window.CR_CONFIG = {
  // GoHighLevel: Automation > Workflows > new workflow > trigger "Inbound Webhook" > copy the URL here.
  // Leave empty and the form runs in preview mode (nothing is sent).
  ghlWebhookUrl: "",

  // WhatsApp number in international format, digits only
  whatsappNumber: "971566650999",

  // Google Ads tag, e.g. "AW-123456789". Leave empty if Google Tag Manager handles tags.
  googleAdsId: "",
  // Conversion labels from Google Ads (Goals > Conversions > action > Tag setup), e.g. "AbCdEfGh123"
  conversionLabels: {
    lead: "",      // fires once on thank-you.html after a form submission
    whatsapp: "",  // fires on WhatsApp button clicks
    call: ""       // fires on phone number clicks
  },

  // Google Tag Manager container, e.g. "GTM-ABC1234". Optional.
  gtmId: "",

  // Optional "from" prices. Empty = the price line stays hidden.
  prices: {
    freezone: "",  // e.g. "AED 12,500"
    mainland: ""   // e.g. "AED 18,000"
  },

  // Optional real client reviews (copy them word for word from Google). Empty = section stays hidden.
  // Example: { quote: "…", name: "Ahmed K.", detail: "Google review" }
  reviews: []
};
