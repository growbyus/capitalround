/*
  Capital Round landing pages: settings
  Edit this file only. Every page reads it.
*/
window.CR_CONFIG = {
  // GoHighLevel Inbound Webhook (workflow "Google Ads LP leads"). The form posts JSON here.
  ghlWebhookUrl: "https://services.leadconnectorhq.com/hooks/lDROmLCyOJwOspmx8vMH/webhook-trigger/e0a63162-12d3-4297-954c-d4b088850dee",

  // After a lead is saved, the thank-you page opens WhatsApp with their details typed in. Set to false to turn off.
  redirectToWhatsApp: true,

  // WhatsApp number in international format, digits only
  whatsappNumber: "971566650999",

  // Google Tag Manager container (same container as capitalround.ae)
  gtmId: "GTM-5VZDMFGT",

  // Direct Google Ads tag. Leave empty while GTM handles conversions, or every conversion counts twice.
  googleAdsId: "",
  conversionLabels: {
    lead: "",
    whatsapp: "",
    call: ""
  },

  // Optional "from" prices. Empty = the price line stays hidden.
  prices: {
    freezone: "",  // e.g. "AED 12,500"
    mainland: ""   // e.g. "AED 18,000"
  },

  // Optional real client reviews (copy them word for word from Google). Empty = section stays hidden.
  // Example: { quote: "…", name: "Ahmed K.", detail: "Google review" }
  reviews: []
};
