# Capital Round: company formation landing pages

Prepared by Bilal, December 2026.

Plain static pages: no WordPress, no page builder. Upload the whole folder as it is.

| File | Use it for |
|---|---|
| index.html | Main landing page: generic "company formation" keywords |
| free-zone.html | Sitelink + final URL for free zone keywords |
| mainland.html | Sitelink + final URL for mainland keywords |
| costs.html | Sitelink: setup costs |
| consultation.html | Sitelink: free consultation |
| thank-you.html | Shown after the form is sent; counts the lead conversion (noindex) |
| privacy.html | Privacy policy, linked from every form |
| assets/config.js | The only file you need to edit: GHL webhook, Google Ads IDs, optional prices and reviews |

The logo loads from capitalround.ae automatically. If it can't load, the name "Capital Round" still shows.

## 1. Before launch: client to confirm

These claims are on the pages. Confirm or correct each one before ads point here.

1. "1,580+ clients since 2018" (taken from the capitalround.ae homepage and footer).
2. Free consultation offered by phone, WhatsApp or in person at the Business Bay office.
3. Full cost itemised in writing before payment, including year-two (renewal) costs, with authority fees listed apart from the service fee.
4. Scope: free zone or mainland advice, trade name and approvals, licence, establishment card and visas, bank account file (no promise of approval), corporate tax registration, optional accounting.
5. Jurisdictions listed: Dubai mainland, DMCC, Meydan, RAKEZ, SPC, DUQE. Add or remove any (IFZA, for example).
6. Email: pages use info@capitalround.co.uk (from the current site). Switch it if there is an .ae address.
7. Hours: Monday to Saturday, 9:00 am to 6:00 pm.
8. Privacy policy text (privacy.html): client to review.
9. Optional, but worth it: a real "from" price for free zone and mainland. Showing one usually lifts form conversions. Add it in config.js.
10. Optional: 2 to 3 real Google reviews, copied word for word. Add them in config.js. Never write reviews for them.
11. Is Capital Round a listed official partner/agent of any free zone? If yes, get the link to the authority's partner directory. That is what Google needs for the "Government documents and services" certification, the real fix for "limited by policy".
12. Who answers leads, and how fast. The pages promise contact on WhatsApp during working hours.

## 2. Hosting

Fastest option: a subdomain, for example setup.capitalround.ae, on Cloudflare Pages or Netlify (both free).
1. Create a project and upload this folder (Netlify also takes a drag-and-drop of the folder).
2. Add the custom domain setup.capitalround.ae and create the DNS record they show.
3. Final URLs become https://setup.capitalround.ae/ (index.html), /free-zone.html, /mainland.html, /costs.html, /consultation.html.

Or have the developer of capitalround.ae put the folder in the site's public files (for example /setup/), so pages load as capitalround.ae/setup/index.html.

Either way the ads' final URL stays on capitalround.ae, which Google requires to match the display URL.

Do not paste these pages into a slow theme or page builder, and do not add heavy chat widgets or extra pixels. Speed is part of the landing page experience score. After launch, test the main page in PageSpeed Insights and aim for 90+ on mobile.

## 3. Connect the form to GoHighLevel

The form sends every lead to a GHL Inbound Webhook (form-encoded POST), with these fields:

first_name, last_name, full_name, phone (with country code, e.g. +971501234567), email, setup_type (Free zone / Mainland / Not sure yet), business_activity, lead_source, lead_page, page_url, submitted_at, utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, gbraid, wbraid, landing_page, referrer

GHL's help describes JSON payloads, and the form sends standard form data. Check that the first test request shows these fields in the trigger; if it doesn't, switch the format before ads go live.

Steps:
1. In the Capital Round sub-account: Automation > Workflows > Create workflow > Start from scratch. Name it "Google Ads LP leads".
2. Add trigger: Inbound Webhook. It is a premium trigger. If it is locked, enable it in Agency Settings > Company > Workflow premium features.
3. Copy the webhook URL and paste it into assets/config.js as ghlWebhookUrl. Upload config.js again.
4. Submit one test lead from the live page (use your own number).
5. Back in the trigger, click "Fetch sample requests", pick the test request and save the trigger.
6. Add action Create/Update Contact. Map: First Name = first_name, Last Name = last_name, Phone = phone, Email = email.
7. Create custom contact fields and map them: Setup type, Business activity, Lead page, UTM source, UTM campaign, UTM term, GCLID.
8. Add actions: Add tag "google-ads-lp", Create opportunity in the sales pipeline, Internal notification (WhatsApp/SMS/email to whoever answers leads). Optional: an instant WhatsApp reply to the lead.
9. Publish the workflow and send a second test lead to check the mapping.

Until the webhook URL is set, the form runs in preview mode: it shows "nothing was sent" and goes to the thank-you page. Do not run ads before step 3 is done.

Fallback if premium triggers can't be enabled: GHL's External Tracking script (Settings > External Tracking > Copy script), pasted just before </body> on each page with a form. Test it with one lead first, because it maps fields by name.

## 4. Conversion tracking (Google Ads)

The pages push these events: lead_form_start, lead_form_step, lead_form_submit, lead_conversion (thank-you page, once per lead), whatsapp_click, phone_click.

Option A, direct tag (simplest):
1. Google Ads > Goals > Conversions. Open "Submit lead form" > Tag setup > Use Google tag manually. Copy the AW-ID (e.g. AW-123456789) and the conversion label.
2. Do the same for the existing "Whatsapp" action.
3. Create a new website action "Phone number clicks" (category: contact) and copy its label.
4. Put the AW-ID and the three labels into assets/config.js.
5. Check with Google Tag Assistant that the lead conversion fires on thank-you.html.

Option B, Google Tag Manager: put the container ID in gtmId and build the tags on the dataLayer events above.

Make "Submit lead form" the primary conversion. Keep WhatsApp and phone clicks too, but they are softer signals.

## 5. Google Ads changes

Final URLs:
- Generic "company formation" keywords: index.html
- Free zone keywords: free-zone.html (once they sit in their own ad group)
- Mainland keywords: mainland.html (once they sit in their own ad group)

Matching the page to the keyword is the single biggest lever on landing page experience.

Sitelinks (campaign level). Remove the disapproved RAK Freezone, DUQE Freezone, Meydan Freezone and SPC Sharjah sitelinks first.

| Sitelink text | Description 1 | Description 2 | Final URL |
|---|---|---|---|
| Free Zone Company Setup | Compare zones for your activity | Full cost upfront, in writing | /free-zone.html |
| Mainland Company Setup | Sell to customers across the UAE | Office and approvals handled | /mainland.html |
| Setup Costs Explained | Every fee itemised, year two too | Compare quotes line by line | /costs.html |
| Book a Free Consultation | Talk to a setup advisor today | Mon to Sat, Business Bay office | /consultation.html |

All within limits (25 / 35 / 35 characters). The wording avoids licence, visa and registration terms that got the old assets disapproved. Company formation itself falls under Google's Government documents and services policy, so some limiting can stay until certification (item 11 in section 1).

## 6. Landing page experience: what is built in

- Keyword in the title, H1 and copy of each page (company formation, free zone, mainland, costs).
- Mobile first: about 97% of the clicks so far are on phones. Floating widgets on every page: Call at the bottom left, WhatsApp chat at the bottom right (round icons on phones, with labels on desktop). Hamburger menu on phones and tablets.
- Form: two slides, with the question as the heading. Where to set up (a tap moves on), then name and WhatsApp.
- The WhatsApp icon is the official glyph from the Simple Icons library (version 16.41.0), loaded from cdn.jsdelivr.net. If it can't load, a plain chat icon shows instead.
- Light: no images except the logo, one font, about 40 KB of code per page.
- Transparency: address, phone, hours, privacy policy, a "private consultancy, not a government authority" line under every form and in the footer, and links to official sources (UAE Government portal, Dubai DET).
- Short, clean pages: free zone vs mainland comparison, the written plan, four-step process, cost breakdown and short FAQs. No long blocks of text.

Google scores landing page experience itself, so no page can guarantee "Above average". Each Quality Score component is rated against other advertisers whose ads showed for the exact same search over the last 90 days, so the status updates as new traffic comes in. "Average" already means no major problems.

## 7. Editing

Edit text directly in the .html files. config.js holds the settings. Keep the folder structure as it is.
