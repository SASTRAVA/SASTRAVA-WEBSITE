# SASTRAVA client acquisition

## Website entry points

Use `https://sastrava.com/start` in relevant outreach and social profiles. The page links visitors to the enquiry form with their chosen service. Add campaign labels to distinguish channels, for example

`https://sastrava.com/start?utm_source=linkedin&utm_medium=organic_social&utm_campaign=business_growth`

Use `instagram` as the source for Instagram links. Keep labels free of personal data. The form records labels with the enquiry when submitted with consent. The site does not persist these labels across unrelated navigation. GA4 lead events remain subject to analytics consent.

## Sellbird workflow

Sellbird runs locally and can ingest form notification emails or leads added by an agent. SASTRAVA currently stores enquiries in its own database. There is no automatic Sellbird connection or notification email configured by this change. Review enquiries in the existing admin lead workflow. For a future integration, configure a dedicated notification mailbox or use the documented local `lead_add` tool with an approved data-sharing process.

For a small pilot, select a single audience and offer, such as local businesses seeking a website or marketing review. Research business-owned contact channels, verify relevance and address deliverability, and draft a short individual message linking to the relevant service or tagged start page. Review every draft before sending. Honour opt-outs and applicable outreach rules. Use a dedicated sending mailbox with SPF, DKIM and DMARC. Avoid buying data or enabling autopilot until the pilot and consent requirements are reviewed.

Track enquiries, qualified conversations and conversions in the admin lead workflow. Use Search Console and consented GA4 reporting to assess discovery and landing-page performance.

## Initial local research shortlist

These are public organizations to research, not confirmed buyers or existing clients. Verify fit and use official business channels before reaching out.

| Organization | Public starting point | Possible relevant offer |
| --- | --- | --- |
| Andhra Pradesh MSME Industries Association | https://apmsme.com/ | Digital growth or workflow workshop for member businesses |
| MSMECC | https://msmepc.in/ | Digital marketing or entrepreneurship learning collaboration |
| Siddhartha University | https://siddhartha.edu.in/contact-us/ | Technical workshops and institutional learning programs |
| PVPSIT | https://www.pvpsiddhartha.ac.in/contact_us_new.html | AI or cybersecurity awareness workshops through the placement office |
| RK College of Engineering | https://www.rkce.ac.in/ | Practical software and digital skills workshops |

Example draft for an institution, subject to checking its current priorities

> Hello, I’m Neeraj from SASTRAVA in Tadepalli. We offer practical technology and digital learning workshops for institutions. Would a short conversation about your upcoming training priorities be useful? You can explore our services at https://sastrava.com/start?utm_source=email&utm_medium=outreach&utm_campaign=education_pilot . If this is not relevant, please let me know and we will not follow up.

Review and personalize each draft before sending. No messages have been sent as part of this setup.

Reference: https://github.com/ethanplusai/sellbird and https://github.com/ethanplusai/sellbird/blob/main/docs/inbound-leads.md
