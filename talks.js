/* ==========================================================================
   CHALK & CHAI — THIS IS THE ONLY FILE YOU NEED TO EDIT.
   ==========================================================================

   HOW TO ADD A NEW TALK
   ---------------------
   1. On GitHub, open this file (talks.js) and click the pencil icon (Edit).
   2. Copy the TEMPLATE below and paste it inside the TALKS list
      (anywhere between  [  and  ]  — order does not matter).
   3. Fill in the details. Speakers send most of these in their email
      (the email format on give-a-talk.html uses the same headings).
      Keep the quotes "  " and the comma at the end.
   4. Click "Commit changes". The website updates in a minute or two.

   ONLINE TALKS: speakers from other institutes (anywhere in the world) can
   join online. Set  online: true  and paste the meeting link in  link: "".
   The card then shows "Online talk" and a "Join online" button.

   AFTER A TALK: upload the speaker's PDF to the "slides" folder, then fill in
   slides: "slides/file-name.pdf"  and  summary: `...`  for that talk.
   They appear when someone opens the talk under "Past talks".

   You never need to move a talk from "Upcoming" to "Past".
   The website does that on its own, using the date.

   TEMPLATE (copy everything from { to }, including the comma):

    {
      title:    "Title of the talk",
      speaker:  "Speaker's name",
      website:  "",                  // optional: personal or institute web page (leave "" to hide)
      about:    "Who they are, e.g. PhD scholar, Chemistry (add the institute only if it is not ours)  /  Professor, Physics, IISc Bengaluru",
      date:     "2027-02-14",        // YEAR-MONTH-DAY
      time:     "17:30",             // 24-hour clock
      venue:    "Room number, Building",   // where the audience gathers
      online:   false,               // true if the speaker joins online
      link:     "",                  // meeting link (Meet / Zoom) for online talks, optional
      oneLine:  "One short sentence: what is this talk about?",
      abstract: "A small description of the talk. A few sentences is plenty.",
      slides:   "",                  // after the talk, optional: "slides/file-name.pdf" or a web link
      recording: "",                 // after the talk, optional: link to a video
      summary:  ``,                  // after the talk, optional: speaker's summary (keep the ` ` marks; blank line = new paragraph)
    },

   ========================================================================== */


/* ---- Website details (change these once) ---- */
const SITE = {
  name:      "Chalk & Chai",
  tagline:   "Research explained in plain words. No jargon, no judgement: just respect for each other's work.",
  institute: "BIT Mesra",
  instituteFull: "Birla Institute of Technology, Mesra",
  since:     "Research talks since January 2027",
  email:     "iph10004.23@bitmesra.ac.in",   // main contact: where talk proposals go
};


/* ---- Who runs the series right now ----
   When the organisers change, just edit this list.
   name: full name   role: programme / year   email: their email          */
const ORGANISERS = [
  { name: "Ayush Singh", role: "Int. M.Sc. Physics, batch of 2023", email: "iph10004.23@bitmesra.ac.in" },
  // { name: "Second organiser", role: "Int. M.Sc. Physics, 2022 batch", email: "someone@bitmesra.ac.in" },
];


/* ---- Who ran the series before ----
   When someone steps down, move them here. Shown as "Previously run by" on
   the home page. The heading stays hidden while this list is empty.
   name: full name   role: programme / batch   years: when they ran it      */
const PAST_ORGANISERS = [
  // { name: "Full name", role: "Int. M.Sc. Physics, batch of 2023", years: "2027" },
];


/* ---- Open dates ----
   Dates on which we have a free slot for a talk. They are shown on the
   "Give a talk" page so speakers can pick from them. Dates that have passed
   disappear on their own. Leave the list empty  [ ]  to hide the section.
   Format: "YEAR-MONTH-DAY"                                                  */
const OPEN_DATES = [
  // "2027-02-12",
  // "2027-02-19",
];


/* ---- All talks (upcoming and past) ---- */
const TALKS = [

  {
    title:    "Dark Matter",
    speaker:  "Ayush Singh",
    website:  "",
    about:    "Bachelor's student (4th year), Department of Physics",
    date:     "2027-01-15",
    time:     "17:30",
    venue:    "Room 218, Main Building",
    online:   false,
    link:     "",
    oneLine:  "Most of the matter in the universe has never been seen. So how do we know it is there?",
    abstract: "Stars at the edges of galaxies orbit far too fast, galaxy clusters bend light far more than their visible matter can explain, and the oldest light in the universe carries the same message: there is much more mass out there than we can see. This talk walks through that evidence, from rotation curves and gravitational lensing to the Bullet Cluster and the cosmic microwave background, and explains how physicists infer something that gives off no light at all. We end with the leading ideas about what dark matter might be, and how experiments around the world are trying to catch it.",
    slides:   "",
    recording: "",
    summary:  ``,
  },

];
