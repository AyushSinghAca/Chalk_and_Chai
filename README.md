# Chalk & Chai

The website for **Chalk & Chai**, an independent, student-run research talk series at BIT Mesra.
It is plain HTML/CSS/JS, so there is no build step and nothing to install. It is hosted free on GitHub Pages.

This README is the **guide for whoever runs the series**. If you are taking over from the previous organisers, this is all you need.

---

## How a talk goes from email to website

1. A speaker opens **Give a talk** on the site (`give-a-talk.html`) and emails you using the format there.
2. They suggest several dates. You pick one, then agree on the **time** (and time zone for online speakers) and the **room** by email.
3. On GitHub, open **`talks.js`** and click the ✏️ pencil icon.
4. Copy the template at the top of the file and paste it into the `TALKS` list.
5. Fill it in. The email headings match the fields one-to-one:

   | Email heading | Field in `talks.js` |
   |---|---|
   | Title of the talk | `title` |
   | Speaker's name | `speaker` |
   | Who you are + Institute / university | `about` (e.g. "Professor, Physics, IISc Bengaluru") |
   | Your website | `website` (optional, shown as a "Website ↗" link next to the name; leave `""` to hide) |
   | In person or online | `online` (`true` / `false`) and `link` (meeting link) |
   | One-line summary | `oneLine` |
   | Short description | `abstract` |
   | *(what you agreed)* | `date` (`YYYY-MM-DD`), `time` (`HH:MM`, 24-hour), `venue` |

6. Click **Commit changes**. The site updates within a minute or two.

**Online talks:** speakers from other institutes, anywhere in the world, give their talks online, because the series has no funding for travel. Set `online: true`, add the meeting link in `link`, and still give a `venue` where people here gather to watch together.

The site moves talks from **Upcoming** to **Past** on its own, using the date. Old talks stay listed, so never delete them.

## After a talk: slides and summary

1. Ask the speaker to email their slides (PDF is best) and a short summary, and to confirm they are happy for both to be public.
2. On GitHub, open the **`slides`** folder, choose **Add file → Upload files**, and upload the PDF. Use a simple name such as `2027-01-15-dark-matter.pdf`. Browser uploads are limited to 25 MB per file; for anything bigger, use a Google Drive link.
3. In `talks.js`, fill in that talk's `slides: "slides/2027-01-15-dark-matter.pdf"` and put the summary between the backticks in ``summary: `...` ``. `recording` can hold a video link.

They appear when someone opens the talk under **Past talks**.


If the page shows *"The talk list could not be read"*, the last edit to `talks.js` has a typo. Usually it's a missing comma, quote or bracket.

## Open dates

List any dates with a free slot in `OPEN_DATES` in `talks.js`. They appear on the Give a talk page under "Dates we have free", and dates that have passed disappear on their own. Leave the list empty to hide the section.

## Handing over to new organisers

Everything is at the top of `talks.js`:

- **`ORGANISERS`**: names, programme/year and emails shown under "Currently run by". Edit this when the team changes.
- **`PAST_ORGANISERS`**: move people here when they step down. They appear under "Previously run by" on the home page.
- **`SITE.email`**: the main address that talk proposals go to.
- Add the new organisers as collaborators on the GitHub repository (**Settings → Collaborators**).

## Publishing on GitHub Pages (one time)

1. Create a GitHub repository and upload all the files in this folder.
2. Go to **Settings → Pages → Build and deployment**, pick **Deploy from a branch**, then choose `main` and `/ (root)`, and save.
3. The site will be at `https://<username>.github.io/<repo-name>/`.

## Files

| File | What it is |
|---|---|
| `talks.js` | **Talks, organisers and site details. The only file you normally edit.** |
| `index.html` | Home page: talks and the "About" text |
| `give-a-talk.html` | Email format for speakers |
| `style.css` | Look and layout |
| `slides/` | Slides from past talks |
| `script.js` | Builds the talk cards and organiser list |
| `images/hero-quantum-corral.jpg` | Top image: the NIST quantum-corral picture blended into a wide dark background |
| Other `images/hero-*.jpg` files | The rest of the slideshow, one image per field. To add or remove one, edit the `hero-art` lines and the "About the images" list in `index.html`. Always keep the credit: some images require it |
| `images/source/co-ellipse-nist.png` | The original NIST image (public domain) |
| `images/source/compose-hero.html` | The code that made the wide version from the original |

## Credits

Website by Ayush Singh & Claude.

Top image: *Co ellipse*, an STM image of cobalt atoms forming an elliptical quantum corral on Cu(111), by Joseph A. Stroscio, Robert J. Celotta, Steven R. Blankenship and Frank M. Hess, NIST. It is in the public domain as a work of the US government. Source: <https://commons.wikimedia.org/wiki/File:Co_ellipse.png>
