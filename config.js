/* ------------------------------------------------------------------
   DL Consultants Ltd — site settings.
   Change these in ONE place. (The email/phone shown in the page text
   itself are plain HTML; search & replace those if they ever change.)
   ------------------------------------------------------------------ */
window.DL_CONFIG = {
  companyName: "DL Consultants Ltd",
  email: "davidlokuria@gmail.com",      // swap for the business email when ready
  phone: "+254 716 014 596",
  whatsapp: "254716014596",             // digits only, with country code

  // Where the contact form posts to.
  // "/api/contact" is the Cloudflare Pages Function included in /functions
  // (needs the RESEND_API_KEY setting — see README). If that endpoint is not
  // available, the form automatically opens a ready-written email instead,
  // so no enquiry is ever lost.
  formEndpoint: "/api/contact"
};
