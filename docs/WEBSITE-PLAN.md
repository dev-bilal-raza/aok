# Art of Freelancing website plan

Researched 25 December 2026.

## The short version

The site has one job: get a student in Karachi from "I saw your post" to a WhatsApp chat or a campus visit. Before that student messages, they want to know what is taught, what it costs, how long it takes, when the next batch starts and where the campus is. The live site answers only the last one.

The institute already has what it needs to answer the rest: full outlines, public fees, a real campus and regular batches. The work is mostly putting that on the page, in the institute's own brand.

## What the live site gets wrong

| Problem | Evidence | Fix |
|---|---|---|
| No fee, duration, class mode or batch date | Absent on the two live course pages checked | Show them on the course list and every course page |
| Syllabus does not match what is taught | Digital Marketing lists SEO and Google Ads. The institute's outline covers Facebook and Instagram ads | Rewrite all five from the outlines |
| Off brand | Rust and cream with a serif, no logo. The real brand is marigold, black and white | Rebuild the theme from the logo and campus |
| No sign of a real institute | No photos, opening hours or founder | Campus photos, hours, map, founder |
| Internal wording is public | "Ask the campus for approved intake details" | Rewrite for students |
| Weak link previews | No share image, sitemap or structured data | Add all three |
| Institute's own domain is dead | LinkedIn links to `artoffreelancing.org`, which does not resolve | Recover it or buy another, then update LinkedIn |

## What competitors do

"Not seen" means it was not on the pages read, not that it does not exist.

| Provider | Worth borrowing | Weakness to avoid |
|---|---|---|
| PNY Trainings (Pakistan) | Course page has class timings, a trainer, FAQs and an outline | Fee is on a separate page. The Amazon VA trainer shown is a mobile app developer |
| Ideoversity (Pakistan) | Public fee ranges, certificate checker | The same three testimonials repeat |
| Saylani IT (Pakistan) | Duration and "admission open" on each course card | "80% success rate" with no source |
| Bano Qabil (Pakistan) | Clear step-by-step admission process | Out-of-date "upcoming" dates |
| Enablers (Pakistan) | Awards, media and partner proof | No price or way to enrol on the homepage |
| Extreme Commerce (Pakistan) | Founder is visible, one clear call to action | Aimed at investors and sellers, not beginners |
| IBA CICT (Karachi) | Dates, timings and modules on one page | Two different fees and leftover placeholder text on the same page |
| IIDE (India) | Cards with duration and next intake; course page with fee, dates and syllabus | Pressure from a 24-hour fee deadline |
| CareerFoundry, General Assembly (overseas) | FAQs near the end of the page | CareerFoundry is closing; General Assembly has ended consumer courses. Do not copy job guarantees |
| Coursera, Simplilearn (overseas) | Clear course facts | Large category menus make no sense for five courses |

Not readable: DigiSkills, Udemy, BrainStation, Freelance University. Only some providers' course pages were read, so treat this as a review of patterns, not a market study.

**Where Art of Freelancing can win:** fee, duration, next batch and full syllabus together on one page. None of the Pakistani pages read did this cleanly. Its published fees (Rs 4,999 to 14,999) are also low beside IBA's Rs 75,000 and Ideoversity's "from Rs 15,000", though those programmes are longer or broader.

## Site structure

```text
/                     Offer, courses with fee and next batch, how to join, founder, student feedback, campus, FAQ
/courses              All five courses compared, with who each one suits
/courses/[slug]       Facts, full syllabus, WhatsApp button for that course
/campus               Address, map, hours, video tour, photos, contact
/about                Founder and all student feedback
```

Later, once the material exists:

```text
/success-stories      Named student results, with permission and proof
/guides               Articles answering real student questions
```

Decisions behind this:

- **WhatsApp is the enrolment route.** It is how the institute already works. A form would add a second inbox to watch.
- **No filters, login or online payment.** Five courses do not need them.
- **About is its own page.** It was part of Campus until the founder photo and student reviews arrived.
- **No earnings claims.** LinkedIn mentions $300 to $800 a month. Leave it off unless there is proof.
- **Supabase stays.** The owner can change a fee or date without a developer.

## Build order

**Phase 1: launch version (this branch)**

1. Brand theme, logo and campus photos
2. Course content rewritten from the outlines
3. Four page types above, designed for phones first
4. Share images, sitemap and structured data
5. SQL to update the live database

**Phase 2: go live (needs the owner)**

1. Owner confirms the list below
2. Run the SQL, deploy, connect the domain
3. Submit the sitemap to Google and link the site from the Google Business Profile and all social pages

**Phase 3: after launch**

1. Success stories
2. Original photos and trainer profiles
3. Enquiry tracking, to see which course pages lead to WhatsApp

## What the owner must confirm

**Confirmed, December 2026**

- Fees: Amazon VA 14,999; Digital Marketing 11,999; QuickBooks 7,999; Upwork 5,999; Data Entry 4,999
- Durations: 1.5 months for Amazon VA, Upwork and Data Entry; 2 months for QuickBooks
- Tariq Road address, opening hours and phone number
- Joining steps, founder and founding year, in-person classes, and Digital Marketing covering Facebook and Instagram ads
- Students in the flyer photos are happy to appear
- All 11 reviewers agreed to be quoted by name
- Campus video: its claims are accurate and the people in it agreed to appear

**Still open**

1. Students in the group photos agree to appear (photos held back until then)
2. Next batch date for each course
3. Digital Marketing duration
4. Whether there is a separate registration fee

The site shows "Ask the campus" for a missing date or duration, so these do not block launch.

**Improves the site**

1. Original photos. The current ones are cropped from flyers, about 500 px wide, and look soft on good screens.
2. Logo as SVG or a large transparent PNG
3. Class days and times for each course
4. Trainer names and backgrounds
5. Whether students get a certificate, need a laptop, or can pay in instalments
6. Three to six student stories, with permission

The flyers also misspell "Freelance" as "Feelance" in the tagline. Worth fixing before the next print or post.

## Sources

[PNY Trainings](https://www.pnytrainings.com/), [Ideoversity](https://ideoversity.com/), [Saylani IT](https://www.saylaniit.com/), [Bano Qabil](https://banoqabil.pk/), [Enablers](https://www.enablers.org/), [Extreme Commerce](https://extremecommerce.com/), [IBA CICT](https://cict.iba.edu.pk/?p=3120), [IIDE](https://iide.co/short-term-digital-marketing-course/), [CareerFoundry](https://www.careerfoundry.com/), [General Assembly](https://generalassemb.ly/), [Coursera](https://www.coursera.org/), [Simplilearn](https://www.simplilearn.com/), [Art of Freelancing on LinkedIn](https://pk.linkedin.com/company/art-of-freelancing), [Instagram](https://www.instagram.com/artoffreelancing/), [Karachi campus Instagram](https://www.instagram.com/aofkarachicampus/). Facebook showed no content without signing in.
