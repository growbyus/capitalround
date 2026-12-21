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
| thank-you.html | Shown after the form is sent; counts the lead conversion, then opens WhatsApp (noindex) |
| privacy.html | Privacy policy, linked from every form |
| assets/config.js | Settings: GHL webhook, GTM container, WhatsApp hand-off, optional prices and reviews |

Already set in config.js: the GHL Inbound Webhook URL and GTM container GTM-5VZDMFGT.

The logo loads from capitalround.ae automatically. If it can't load, the name "Capital Round" still shows.

## For the hosting team

- Upload the whole folder as it is. Keep the assets folder next to the pages.
- Plain static hosting with HTTPS, on a subdomain such as setup.capitalround.ae (or a folder such as capitalround.ae/setup/).
- index.html is the default page.
- Do not change, minify or rebuild anything, and do not add plugins, chat widgets or extra scripts.
- No server or database is needed. The form sends leads straight to GoHighLevel from the visitor's browser.
- If the pages go inside the capitalround.ae site template instead of being served as files, that template already loads GTM: then set gtmId to "" in assets/config.js, or GTM loads twice.
- Send back the live URL.

## 1. Before launch: client to confirm

These claims are on the pages. Confirm or correct each one before ads point here.

1. "1,580+ clients since 2018" (taken from the capitalround.ae homepage and footer). It is shown in the stat boxes at the top of every page.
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

Speed is part of the landing page experience score. After launch, test the main page in PageSpeed Insights and aim for 90+ on mobile.

## 3. GoHighLevel

The form posts every lead as JSON (application/json) to the Inbound Webhook in config.js. A browser test on 21 Dec 2026 returned "Success: test request received", and that test now sits in the trigger's samples as "TEST JSON format check (delete me)".

Fields sent:

first_name, last_name, full_name, phone (with country code, e.g. +971501234567), email, setup_type (Free zone / Mainland / Not sure yet), business_activity, lead_source, lead_page, page_url, submitted_at, utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, gbraid, wbraid, landing_page, referrer

The form only moves to the thank-you page after GHL confirms it received the lead. If the request fails, the visitor sees an error with a link to send the same details on WhatsApp instead.

Workflow "Google Ads LP leads":
1. In the Inbound Webhook trigger, use Fetch Sample Requests, select the test request and save the trigger.
2. Create custom contact fields (Settings > Custom Fields): Setup type, Business activity, Lead page, UTM source, UTM campaign, UTM term, GCLID.
3. Add action Create Contact. Map: First Name = first_name, Last Name = last_name, Phone = phone, Email = email, Source = lead_source, plus the custom fields.
4. Add actions: Add tag "google-ads-lp", Create Opportunity (pipeline "Company formation", stage "New lead"), Internal Notification to whoever answers leads.
5. Publish. Once the pages are live, submit a real test lead from the live URL and check the contact, tag, opportunity and notification. Delete the test contacts.

The webhook URL is visible in the page source, as with any form that posts straight to a CRM, so anyone could send it junk. The form has a hidden spam trap. If junk shows up, add an If/Else at the top of the workflow that stops when phone is empty.

## 4. WhatsApp hand-off

After GHL confirms the lead, the thank-you page counts the conversion and then opens WhatsApp with the lead's details typed in (name, setup type, business activity, email). The visitor still has to tap Send; the lead is already saved in GHL either way. Some phones show an "Open in WhatsApp" or "Continue to chat" step first.

It opens once per lead: reloading the thank-you page or coming back to it does not open WhatsApp again or count the lead twice. To turn it off, set redirectToWhatsApp to false in config.js.

## 5. Conversion tracking (Google Ads, through GTM)

The pages load GTM container GTM-5VZDMFGT with the standard loader and push these dataLayer events:
- lead_conversion: on the thank-you page, once per lead. The page waits for GTM's tags to finish (up to 3 seconds) before opening WhatsApp.
- whatsapp_click and phone_click, with link_location (floating widget, header, footer, thank you).
- lead_form_start, lead_form_step, lead_form_submit: for funnel reports.

In GTM:
1. Custom Event trigger lead_conversion > Google Ads conversion tag for "Submit lead form" (make it the primary conversion).
2. Custom Event trigger whatsapp_click > the "Whatsapp" conversion. If the container already has a WhatsApp click trigger (for example Click URL contains wa.me), keep only one of the two.
3. Custom Event trigger phone_click > a "Phone number clicks" conversion.
4. A Conversion Linker tag on All Pages.
5. The main site shows its own WhatsApp button and chat pop-up. If GTM loads those, block them on these pages with an exception trigger (Page Hostname equals setup.capitalround.ae, or Page Path starts with /setup/).
6. Check triggers limited to a hostname or path, test in GTM Preview on the live URL, then publish the container.

On a subdomain, no cross-domain setup is needed: Google's tags set their cookies on capitalround.ae by default.

Leave googleAdsId empty in config.js while GTM handles conversions, or every conversion counts twice.

## 6. Google Ads changes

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

## 7. Landing page experience: what is built in

- Keyword in the title, H1 and copy of each page (company formation, free zone, mainland, costs).
- Mobile first: about 97% of the clicks so far are on phones. Floating widgets on every page: Call at the bottom left, WhatsApp chat at the bottom right (round icons on phones, with labels on desktop). Hamburger menu on phones and tablets.
- Form: two slides, with the question as the heading. Where to set up (a tap moves on), then name and WhatsApp.
- Proof up front: stat boxes under the headline (1,580+ clients since 2018, plus two points per page).
- The WhatsApp icon is the official glyph from the Simple Icons library (version 16.41.0), loaded from cdn.jsdelivr.net. If it can't load, a plain chat icon shows instead.
- Light: no images except the logo, one font, about 50 KB of code per page.
- Transparency: address, phone, hours, privacy policy, a "private consultancy, not a government authority" line under every form and in the footer, and links to official sources (UAE Government portal, Dubai DET).
- Short, clean pages: free zone vs mainland comparison, the written plan, four-step process, cost breakdown and short FAQs.

Google scores landing page experience itself, so no page can guarantee "Above average". Each Quality Score component is rated against other advertisers whose ads showed for the exact same search over the last 90 days, so the status updates as new traffic comes in. "Average" already means no major problems.

## 8. Editing

Edit text directly in the .html files. config.js holds the settings. Keep the folder structure as it is.
