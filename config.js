/* ==========================================================
   Apun Kilik — site configuration
   Edit this file to change forms, WhatsApp number, samples
   and package labels. No need to touch script.js.
   ========================================================== */

const CONFIG = {

  /* WhatsApp number (country code, no + or spaces) */
  whatsappNumber: '60147910595',
  whatsappCustomMessage: 'Hi, I would like to order the Customise invitation package.',

  /* Google Form links */
  forms: {
    basic:    'https://docs.google.com/forms/d/e/1FAIpQLSf4P1Jbx2g80QMsoXwhn5J3emOzCr7tpSfSONFYpGk1vt1stg/viewform?usp=publish-editor',
    standard: 'https://docs.google.com/forms/d/e/1FAIpQLScGGG2mzFb1DEQqwqac162CFKsaZ9-PO16F7lvQoXKT2P6Eng/viewform?usp=publish-editor',
    premium:  'https://docs.google.com/forms/d/e/1FAIpQLSeym50hN8d3M8x2fmiW8nlxvyC1JU105MqUWMkhGE_Jy45GNQ/viewform?usp=publish-editor',

    /* Fallback prefilled form (used for any level without its own link above) */
    base: 'https://docs.google.com/forms/d/e/1FAIpQLSc3-W7-pIC0PZ7N-SFdekKKv24_FubxsVRLObf4XxydqCwDLg/viewform?usp=pp_url',
    entryOption: 'entry.111479760',
    entryPackage: 'entry.375695566'
  },

  /* Package levels */
  levels: {
    basic:    { label: 'Basic',     tag: 'Ready-made template',  theme: 't-basic' },
    standard: { label: 'Standard',  tag: 'RSVP and gallery',     theme: 't-standard' },
    premium:  { label: 'Premium',   tag: 'Video and guestbook',  theme: 't-premium' },
    custom:   { label: 'Customise', tag: 'Fully custom',         theme: 't-custom', formValue: 'Custom' }
  },

  /* Real samples. One line per sample: occasion -> package -> title, live link, image */
  realSamples: {
    wedding: {
      standard: [
        { title: 'Standard wedding sample', url: 'https://aisahyap.github.io/sample-wedding-/', img: 'image/Screenshot WS1.png' }
      ]
    },
    birthday: {},
    festive: {}
  },

  /* Placeholder sample cards (shown when there are fewer than 2 real samples) */
  placeholderSamples: {
    wedding: [
      { k: 'Wedding', n: 'Amira &amp; Daniel', m: 'request the pleasure of your company', d: '14 · 03 · 2027', v: 'Dewan Serbaguna, Kuala Lumpur' },
      { k: 'Wedding', n: 'Nur &amp; Hafiz', m: 'together with their families', d: '21 · 11 · 2027', v: 'Ballroom Hotel, Putrajaya' }
    ],
    birthday: [
      { k: 'Birthday', n: 'Aina turns 30', m: 'come and celebrate with us', d: '08 · 05 · 2027', v: 'Rooftop Lounge, Petaling Jaya' },
      { k: 'Anniversary', n: 'Ten years of us', m: 'a night to remember together', d: '17 · 09 · 2027', v: 'Garden Terrace, Ipoh' }
    ],
    festive: [
      { k: 'Open house', n: 'Hari Raya open house', m: 'please join us for kuih and kindness', d: '10 · 04 · 2027', v: 'Family Home, Shah Alam' },
      { k: 'Festive gathering', n: 'Deepavali celebration', m: 'light, colour and a warm welcome', d: '05 · 11 · 2027', v: 'Community Hall, Klang' }
    ]
  }
};