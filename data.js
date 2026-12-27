/* =========================================================
   SITE CONTENT. Edit this file to update the site.
   Items marked placeholder:true are temporary and show a
   "Coming soon" tag. A dashboard can edit this later.
   ========================================================= */
window.SITE = {
  name: "Abu Tauhid Md. Mobin Shuvro",
  short: "Mobin Shuvro",
  title: "Rotaractor · Marketer · Entrepreneur",
  typing: ["Rotaractor", "Marketer", "Entrepreneur", "CEO, Electro Tech", "CAD Specialist", "Speaker", "Youth leader", "Public Image Chair"],
  mission: "Turning young energy into community impact, one project at a time.",
  email: "atm.mobinshuvro@gmail.com",
  photo: "/img/shuvro-1200.webp",       // set to "" to show the monogram
  photoSmall: "/img/shuvro-600.webp",
  socials: {
    linkedin: "https://www.linkedin.com/in/abu-tauhid-md-mobin-shuvro/",
    facebook: "https://www.facebook.com/mobin.shuvro",
    instagram: "https://www.instagram.com/mobin__shuvro/"
  },

  /* His home club */
  club: {
    name: "Rotaract Club of Dhaka Dynamic",
    district: "RI District 3281, Bangladesh",
    sponsor: "Partner of Rotary Club of Dhaka Dynamic",
    chartered: "31 August 2021",
    logo: "club-logo",
    facebook: "https://www.facebook.com/racdkdm",
    story: "I'm one of the charter members of Rotaract Club of Dhaka Dynamic. I helped build the club from its first meeting, led it as President in 2023-24, guided the next board as Immediate Past President, and I still serve on its board today. We celebrated our 5th Charter Day on 31 August 2026.",
    path: [
      { y: "2021", t: "Charter Member" },
      { y: "2023-24", t: "President" },
      { y: "2024-25", t: "IPP & Membership Chair" },
      { y: "2025-26", t: "Rotaract Learning & Reference" },
      { y: "2026-27", t: "Public Image Chair" }
    ],
    wins: ["100% Registration Award, Spark 2025 Annual Rotaract Conference", "100% Registration Award, 37th Installation of Rotaract Club of Dhaka Udayan (22 Aug 2025)"]
  },

  /* Photos for the Rotaract page */
  rotaPhotos: ["rotasia-stage-group", "rotasia-coordinator-memento", "ryla-team-marine", "mr-conference-award", "rotasia-nepal-kopundol", "public-image-chair-2026", "dikkha-stage", "charter-day-5-cake", "meet-ri-president-2022", "spark-2025-awards", "be-clean-team", "sylhet-tour-river", "rcdd-6th-installation-stage"],

  /* Impact counters (PLACEHOLDER numbers, update later) */
  stats: [
    { n: 7,     suffix: "+", label: "Years in Rotaract" },
    { n: 50,    suffix: "+", label: "Projects delivered" },
    { n: 1200,  suffix: "+", label: "Volunteer hours" },
    { n: 10000, suffix: "+", label: "People reached" },
    { n: 9,     suffix: "",  label: "Leadership roles" }
  ],

  /* Leadership roles (from CV) */
  roles: [
    { lvl: "International", title: "Co-ordinator, Rotasia Bangladesh 2023", org: "Rotaract South Asia MDIO, hosted by RID 3281 & 3282", yrs: "2023",
      more: "Helped coordinate the biggest South Asian Rotaract conference in Cox's Bazar, welcoming delegates from Nepal, Sri Lanka, India and beyond." },
    { lvl: "Club", title: "President", org: "Rotaract Club of Dhaka Dynamic", yrs: "2023 - 2024", 
      more: "Led the club board, set the year's service plan and represented the club across the district." },
    { lvl: "Club", title: "IPP & Membership Chair", org: "Rotaract Club of Dhaka Dynamic", yrs: "2024 - 2025",
      more: "Guided the new board as Immediate Past President and led member recruitment and retention." },
    { lvl: "Club", title: "Public Image Chair", org: "Rotaract Club of Dhaka Dynamic", yrs: "2026 - 2027",
      more: "Board of Directors 2026-27. Shapes how the club tells its story, from social media to event branding." },
    { lvl: "Club", title: "Rotaract Learning & Reference", org: "Rotaract Club of Dhaka Dynamic", yrs: "2025 - 2026",
      more: "Executive Committee 2025-26. Ran learning sessions so new members understand Rotaract and how to lead projects." },
    { lvl: "Club", title: "Club Service Director", org: "Rotaract Club of Dhaka Commerce College", yrs: "2019",
      more: "Where my Rotaract journey started: ran club service for the college club while studying at Dhaka Commerce College." },
    { lvl: "Club", title: "Charter Member", org: "Rotaract Club of Dhaka Dynamic", yrs: "2021",
      more: "One of the founding members who chartered the club in August 2021." },
    { lvl: "District", title: "Liaison Officer, Debut 2023", org: "39th Rotaract District Installation, D3281", yrs: "July 2023",
      more: "Represented Rotaract Club of Dhaka Dynamic as liaison for the district installation in Narayanganj." },
    { lvl: "District", title: "Cultural Committee Member", org: "Rotaract District 3281", yrs: "2022 - 2023",
      more: "Helped plan district-level cultural programs that bring clubs from across the district together." },
    { lvl: "Club", title: "Club Service Director", org: "Rotaract Club of Dhaka Commerce College", yrs: "2021 - 2022",
      more: "My first board role: kept members engaged through fellowship, meetings and club activities." }
  ],

  /* Timeline (from CV and certificates) */
  ventures: {
    et: { name: "Electro Tech Inc", tag: "Innovative Solutions", logo: "electro-tech", role: "Founder & CEO", since: "Aug 2024", li: "https://www.linkedin.com/company/104795621/",
      intro: "An electrical and electronics supply company I started in Mirpur, Dhaka. We supply power and protection equipment for factories, offices and homes, backed by engineers who install and service what we sell.",
      facts: [["Est.", "2024"], ["Type", "Proprietorship, retail & wholesale trading"], ["Projects", "Completed many"], ["Base", "Mirpur-10, Dhaka"]],
      trust: "Registered with a Dhaka North City Corporation trade licence (renewed for 2026-27) and with the National Board of Revenue for VAT.",
      products: ["Automatic voltage stabilizers (1 to 3000 KVA)", "Online & offline UPS (1 to 1000 KVA)", "Instant Power Supply (IPS)", "Sub-station equipment", "Distribution transformers", "PFI plants", "HT/LT switchgear", "Lightning Protection Systems (LPS)", "Automatic battery chargers", "Generators"],
      email: "electrotechinc.bd@gmail.com", site: "" },
    edu: { name: "EduVerse Insights", role: "Co-Founder", since: "Jul 2024", url: "https://eduverseinsights.com/", intro: "A website built for students across the globe to understand subjects better and achieve more in their careers." },
    lps: { t: "Lightning Protection System for Debonair Ltd.", sub: "Master LPS drawing as per NFPA 780 · Ashulia, Savar · Dec 2023", role: "LPS architect (at Square Electronics)",
      d: "Designed the lightning protection layout for an extension of Debonair Ltd.'s site: air terminals and down conductors across the old building, a new high-rise block and two outbuildings, mapped in a top view and two isometric views. Drafted in CAD and checked by an electrical engineer.",
      imgs: [["lps-iso-front", "Isometric front view"], ["lps-top-view", "Top view with air terminals and conductors"], ["lps-iso-back", "Isometric back view"], ["lps-cover", "Master drawing cover sheet"]] }
  },
  timeline: [
    { y: "2019", t: "First steps in Rotaract", d: "Started my Rotaract journey as Club Service Director of Rotaract Club of Dhaka Commerce College. Finished SSC at Monipur High School and College." },
    { y: "2021", img: "legacy-award-group", t: "Became a charter member", d: "Became a charter member of Rotaract Club of Dhaka Dynamic, chartered in August 2021. Club Service Director, Rotaract Club of Dhaka Commerce College, which won Best Club at the District 3281 Legacy Award Program. Finished HSC at Dhaka Commerce College." },
    { y: "2022", img: "impact-installation-stage", t: "Stepped up to district level", d: "Cultural Committee Member, Rotaract District 3281. Celebrated the 1st Charter Day of Rotaract Club of Dhaka Dynamic and attended 'IMPACT', the district installation, and Meet the RI President Jennifer E. Jones at Sheraton Dhaka. Started as Sales & Marketing Executive at Square Electronics." },
    { y: "2023", img: "delight-best-promising", t: "Mr. Conference, then Club President", d: "Named Best Promising Rotaractor 2022-23 and Mr. Conference 2023 at Delight, the 39th Rotaract District Conference. Co-ordinator of Rotasia Bangladesh 2023, exchanging letterheads with clubs from Nepal, Sri Lanka and India. Attended Dikkha 2.0, the 40th District Training Assembly. President of Rotaract Club of Dhaka Dynamic, launching the year on 28 July 2023. Liaison Officer at Debut 2023, the 39th Rotaract District Installation." },
    { y: "2024", img: "ryla-best-camper-award", t: "RYLA Best Camper, and a business", d: "Joined the 6th Installation of Rotary Club of Dhaka Dynamic (18 Oct), ran a World Diabetes Day screening camp (14 Nov) and a Victory Day art competition with RAC Dhaka Udayan (16 Dec). Named Best Camper at RYLA 2024 (27-29 Jan, Team Marine). Joined the Dhaka Paramount club conference in June. IPP & Membership Chair. Founded Electro Tech Inc." },
    { y: "2025", img: "ekusher-hashi-team", t: "Club service and a supply chain certification", d: "Joined the club's 4-day Tour to Sylhet (8-11 Jan) and the Ekusher Hashi project for 32 children on 21 February. Performed a dance as IPP at Spark 2025, the Annual Rotaract Conference, where the club won the 100% Registration Award. Rotaract Learning & Reference. Certified Supply Chain Analyst (ISCEA). Scholarship winner, ISCEA Global Case Competition." },
    { y: "2026", img: "polio-rally-2026", t: "Graduate, global learner, Public Image Chair", d: "Public Image Chair on the 2026-27 board. Joined the four-club World Polio Day Rally and a communication workshop, and celebrated the club's 5th Charter Day. BBA in Marketing, BUBT. Selected for Harvard Business School's Aspire Leaders Program. IELTS 7.5, now teaching IELTS." }
  ],

  /* SDGs he has worked on (CONFIRM). Keys are goal numbers. */
  sdgWork: {
    1:  ["Blanket Distribution Projects for winter relief"],
    3:  ["World Diabetes Day screening campaign (Nov 2024)", "World Polio Day Rally 2026 with four Rotaract clubs", "Dengue Awareness Project"],
    4:  ["Victory Day art competition & educational materials at Notun Kuri Hate Khori School (Dec 2024)", "Ekusher Hashi: 32 children learned about Language Martyrs' Day (Feb 2025)", "Communication & employability workshop (Sep 2026)", "Rotaract learning sessions for members", "Dikkha 2.0 district training assembly", "RYLA 2024: Best Camper at the district youth leadership camp", "IELTS teaching"],
    8:  ["Communication & employability workshop for young people (Sep 2026)", "RYLA 2024: youth leadership and life-skills camp", "Dikkha 2.0: leadership training for district youth", "Running my own business as a young entrepreneur"],
    10: ["Art competition & free educational materials for children at Notun Kuri Hate Khori School (Dec 2024)", "Ekusher Hashi: celebrating Language Martyrs' Day with 32 children (Feb 2025)", "Free diabetes & blood pressure screening open to everyone (Nov 2024)"],
    11: ["Be Clean: Supporting the Environment, public clean-up drive"],
    12: ["Be Clean waste collection and anti-pollution message"],
    13: ["Be Clean: Supporting the Environment"],
    16: ["Ekusher Hashi: national heritage and identity for children", "Rotasia 2023 (Co-ordinator): friendship exchanges with clubs from Nepal, Sri Lanka and India"],
    17: ["Rotasia Bangladesh 2023, letterhead exchanges with partner clubs abroad", "Debut 2023, 39th Rotaract District Installation (Liaison Officer)", "50+ community and international projects with partner clubs"]
  },

  /* Featured projects */
  projects: [
    { title: "World Polio Day Rally 2026", cause: "Health", sdgs: [3, 17], img: "polio-rally-2026",
      problem: "Polio is nearly gone, but awareness and vaccination still need constant public support to keep Bangladesh polio-free.", action: "Rotaract Club of Dhaka Dynamic joined forces with Rotaract Clubs of Dhaka Udayan, Dhaka Paragon and Dhaka Community Medical College for a rally at BUBT on 24 October 2026.", result: "Four clubs, one message: Together for a Polio-Free Bangladesh. Immunize today, healthier children, brighter tomorrows." },
    { title: "Be Clean: Supporting the Environment", cause: "Environment", sdgs: [11, 12, 13], img: "be-clean-team",
      problem: "Litter and plastic waste piling up in shared public spaces.", action: "Rotaract Club of Dhaka Dynamic implemented the clean-up drive initiated by Rotary Club of Dhaka Dynamic, with Rotarians and Rotaractors working side by side.", result: "Bags of waste collected and a public message: go green, breathe clean." },
    { title: "Rotasia 2023: Building Bridges Across South Asia", cause: "International understanding", sdgs: [16, 17], img: "rotasia-nepal-kopundol", pos: "center 22%",
      problem: "Clubs in different countries rarely get to work together or learn from each other.", action: "Served as a Co-ordinator of Rotasia Bangladesh 2023 in Cox's Bazar, hosted by Districts 3281 and 3282, and exchanged official club letterheads with Rotaract clubs from Nepal, Sri Lanka and India.", result: "New partner clubs, including Rotaract Club of Kopundol (Nepal) and Rotaract Club of Geetanjali Kolkata (India), and friendships across borders." },
    { title: "Victory Day Art Competition: Freedom Through Children's Eyes", cause: "Education", sdgs: [4, 10, 17], img: "victory-day-art-group",
      problem: "Children at small community schools rarely get the materials, or the stage, to celebrate national days creatively.", action: "On 16 December 2024, Rotaract Club of Dhaka Dynamic and Rotaract Club of Dhaka Udayan ran a joint Victory Day art competition at Notun Kuri Hate Khori School in Mirpur-1, and handed out educational materials to the children.", result: "Children drew freedom, bravery and national pride, every participant went home with study materials, and two clubs proved how much a joint project can do." },
    { title: "Ekusher Hashi: Passing the Spirit of Ekushey On", cause: "Education", sdgs: [4, 10, 16], img: "ekusher-hashi-team",
      problem: "International Mother Language Day can feel distant to young children who don't yet know the story of 1952.", action: "On 21 February 2025, the club set up at the Shaheed Buddhijibi Shaheed Minar in Mirpur and painted the national flag, the Shaheed Minar, the National Memorial and flowers on children's cheeks, free of charge.", result: "More than 30 smiling children, families stopping to talk about the Language Movement, and a simple way to pass the spirit of Ekushey to the next generation." },
    { title: "World Diabetes Day: Free Screening for Everyone", cause: "Health", sdgs: [3, 10], img: "diabetes-campaign-2024",
      problem: "Many people in Dhaka live with high blood sugar or blood pressure without knowing it, because a check-up feels expensive or out of the way.", action: "On 14 November 2024, the club ran a free diabetes and blood pressure screening and awareness camp at Hal's Udayan Raktakarabi, from 9 AM to 12 PM.", result: "Free blood sugar and blood pressure checks for walk-in visitors, with awareness on prevention, open to anyone who came." }
  ],

  /* Volunteer work, filterable by cause */
  volunteer: [
    { title: "Victory Day Art Competition & Education Support", org: "With Rotaract Club of Dhaka Udayan", cause: "Education", sdgs: [4, 10, 17], yrs: "16 Dec 2024", img: "victory-day-art-group", video: "victory-day-art-2024", did: "A joint Victory Day art competition at Notun Kuri Hate Khori School, Mirpur-1, where children drew freedom, bravery and national pride, and received educational materials. A great success and a great collaboration between the two clubs." },
    { title: "World Diabetes Day Campaign", org: "Rotaract Club of Dhaka Dynamic", cause: "Health", sdgs: [3, 10], yrs: "14 Nov 2024", img: "diabetes-campaign-2024", did: "Free diabetes screening and awareness camp at Hal's Udayan Raktakarabi, 9 AM to 12 PM, with blood sugar and blood pressure checks." },
    { title: "Ekusher Hashi (Smiles of Ekushey)", org: "Rotaract Club of Dhaka Dynamic", cause: "Education", sdgs: [4, 10, 16], yrs: "21 Feb 2025", img: "ekusher-hashi-team", did: "On International Mother Language Day, the club painted the national flag, Shaheed Minar and National Memorial on the cheeks of 32 children for free at the Shaheed Buddhijibi Shaheed Minar, Mirpur, to pass the spirit of Ekushey to the next generation." },
    { title: "World Polio Day Rally 2026", org: "Rotaract Club of Dhaka Dynamic + 3 partner clubs", cause: "Health", sdgs: [3, 17], yrs: "24 Oct 2026", img: "polio-rally-banner", did: "Four-club awareness rally at BUBT for a polio-free Bangladesh." },
    { title: "Communication & Employability Workshop", org: "With RAC Mirpur Dhaka & M. Mohsin's Smart English Academy", cause: "Education", sdgs: [4, 8], yrs: "18 Sep 2026", img: "workshop-2026-session", did: "Workshop on effective communication and employability skills. Better communication, brighter future." },
    { title: "Be Clean: Supporting the Environment", org: "Rotaract Club of Dhaka Dynamic", cause: "Environment", sdgs: [11, 12, 13], yrs: "", img: "be-clean-banner", did: "Clean-up drive implemented by the club, initiated by Rotary Club of Dhaka Dynamic." },
    { title: "Debut 2023, 39th Rotaract District Installation", org: "Rotaract District 3281", cause: "Club & leadership", sdgs: [17], yrs: "14 July 2023", img: "debut-2023", did: "Liaison Officer for Rotaract Club of Dhaka Dynamic at the district installation in Narayanganj." },
    { title: "Dengue Awareness Project", org: "Rotaract Club of Dhaka Dynamic", cause: "Health", sdgs: [3], yrs: "", did: "Community awareness on dengue prevention. Details coming soon." },
    { title: "Blanket Distribution Projects", org: "Rotaract Club of Dhaka Dynamic", cause: "Poverty relief", sdgs: [1], yrs: "", did: "Winter blanket drives for people in need. Details coming soon." },
    { title: "Rotasia 2023: Co-ordinator & Exchange with Nepal, Sri Lanka, India", org: "Rotasia Bangladesh 2023, Rotaract South Asia MDIO", cause: "International understanding", sdgs: [17, 16], yrs: "2023", img: "rotasia-srilanka-letterhead", did: "Co-ordinator of the conference. Exchanged club letterheads with Rotaract Club of Kopundol (Nepal), a Sri Lankan club and Rotaract Club of Geetanjali Kolkata (India) at the biggest South Asian Rotaract conference." },
    { title: "Ecclesia, Club Installation & Charter Day", org: "Rotaract Club of Dhaka Dynamic", cause: "Club & leadership", sdgs: [17], yrs: "", img: "ecclesia-souvenir-launch", did: "Club installation and charter day celebration, including the souvenir launch." },
    { title: "Rotaract Learning & Reference", org: "Rotaract Club of Dhaka Dynamic", cause: "Education", sdgs: [4], yrs: "2025 - 2026", img: "learning-reference-2025", did: "Trains members on Rotaract knowledge and project leadership." },
    { title: "Dikkha 2.0, 40th District Training Assembly", org: "Rotaract District 3281", cause: "Education", sdgs: [4, 8, 17], yrs: "2023", img: "dikkha-team", did: "Took part in the district's leadership training assembly in Cox's Bazar." },
    { title: "Interviews with international personnel", org: "Rotaract", cause: "International understanding", sdgs: [17], yrs: "", did: "Held interviews with international guests and leaders." }
  ],

  /* Rotary areas of focus mapped to SDGs */
  causes: [
    { t: "Promoting peace", sdgs: [16, 17], d: "Building understanding across cultures, like the Nepal exchange." , ico: "peace"},
    { t: "Fighting disease", sdgs: [3], d: "Awareness work on threats like dengue that hit Dhaka every monsoon.", ico: "health" },
    { t: "Clean water & sanitation", sdgs: [6], d: "Safe water and hygiene as the base of community health.", ico: "water" },
    { t: "Mothers & children", sdgs: [3, 5], d: "Healthy families and safer childhoods.", ico: "heart" },
    { t: "Education & literacy", sdgs: [4], d: "Learning sessions, mentoring and teaching English.", ico: "book" },
    { t: "Local economies", sdgs: [1, 8], d: "Entrepreneurship and relief work that lifts people up.", ico: "growth" },
    { t: "Protecting the environment", sdgs: [13, 14, 15], d: "Rotary's newest area of focus. See the Be Clean drive.", ico: "leaf" }
  ],

  awards: [
    { t: "RYLA Best Camper", by: "RI District 3281", y: "2024" },
    { t: "Best Promising Rotaractor 2022-23", by: "Delight, 39th Rotaract District Conference, D3281", y: "2023" },
    { t: "Man of the Tournament (Football)", by: "RYLA 2024, District 3281", y: "2024" },
    { t: "Best Football Team", by: "RYLA 2024, District 3281", y: "2024" },
    { t: "3rd Place, Cultural Competition", by: "RYLA 2024, District 3281", y: "2024" },
    { t: "Mr. Conference 2023", by: "Delight & Rotaract District Award Excellence", y: "2023" },
    { t: "Co-ordinator Recognition", by: "Rotasia Bangladesh 2023", y: "2023" },
    { t: "Best Club (as member)", by: "Rotaract Club of Dhaka Commerce College, Legacy Award Program, D3281", y: "2022" },
    { t: "Dynamic Achiever", by: "Rotaract Club of Dhaka Dynamic", y: "2024" },
    { t: "Scholarship Winner", by: "ISCEA Global Case Competition", y: "2025" },
    { t: "Aspire Leaders Program (ALP'26)", by: "Harvard Business School", y: "2026" },
    { t: "3rd Place, Ad-Making Competition", by: "BUBT", y: "2024" }
  ],

  /* Certificates (no licence or certificate numbers on the site) */
  certificates: [
    { doc: "ryla-2024", logo: "ryla-2024", t: "Rotary Youth Leadership Awards (RYLA), Certificate of Graduation", by: "Rotary Club of Dhaka MahaNagar, District 3281", y: "2024", cat: "Rotary & Rotaract" },
    { doc: "rotasia-2023", logo: "rotasia-2023", t: "Rotasia Bangladesh 2023, Participation", by: "Rotasia 2023, Cox's Bazar", y: "2023", cat: "Rotary & Rotaract" },
    { doc: "ipp-chair", logo: "rac-dhaka-dynamic", t: "IPP & Membership Chair, Appreciation", by: "Rotaract Club of Dhaka Dynamic", y: "2024-25", cat: "Rotary & Rotaract" },
    { doc: "learning-reference", logo: "rac-dhaka-dynamic", t: "Rotaract Learning & Reference, Appreciation", by: "Rotaract Club of Dhaka Dynamic", y: "2025-26", cat: "Rotary & Rotaract" },
    { doc: "membership-2024-25", logo: "rac-dhaka-dynamic", t: "Rotaract Membership 2024-25", by: "Rotaract Club of Dhaka Dynamic", y: "2024-25", cat: "Rotary & Rotaract" },
    { doc: "membership-2025-26", logo: "rac-dhaka-dynamic", t: "Rotaract Membership 2025-26", by: "Rotaract Club of Dhaka Dynamic", y: "2025-26", cat: "Rotary & Rotaract" },
    { doc: "csca", logo: "iscea", t: "Certified Supply Chain Analyst (CSCA)", by: "ISCEA, conferred in Cleveland, Ohio", y: "2025", cat: "Professional" },
    { doc: "csca-letter", logo: "iscea", t: "CSCA Designation Letter", by: "ISCEA", y: "2025", cat: "Professional" },
    { doc: "iscea-prize", logo: "iscea", t: "2025 ISCEA Prize Scholarship", by: "ISCEA", y: "2025", cat: "Professional" },
    { doc: "egp", logo: "bppa-egp", t: "e-GP Training, Registered Tenderer", by: "BPPA, Ministry of Planning", y: "2024", cat: "Professional" },
    { doc: "ai-marketers", t: "AI for Marketers Summit featuring Philip Kotler", by: "iDEAN Consulting", y: "2026", cat: "Trainings & events" },
    { doc: "research-foundation", logo: "bubt", t: "Research Foundations to Quality Publication", by: "BUBT-TAFE", y: "2026", cat: "Trainings & events" },
    { doc: "tedx-uttara", t: "TEDxUttara 2025", by: "TEDxUttara", y: "2025", cat: "Trainings & events" },
    { doc: "ielts", t: "IELTS Academic, Overall Band 7.5 (CEFR C1)", by: "British Council, IDP, Cambridge English", y: "2026", cat: "Language" }
  ],

  albums: [
    { id: "rotasia-2023", t: "Rotasia Bangladesh 2023", d: "Cox's Bazar · 2023", y: "2023", type: "Events", c: "#26BDE2", m: ["rotasia-"], s: "The biggest South Asian Rotaract conference, and I was one of its Co-ordinators. Delegates from Nepal, India and Sri Lanka, letterhead exchanges, a cultural night and a beach full of new friends." },
    { id: "ryla-2024", t: "RYLA 2024", d: "CCULB Resort · 2024", y: "2024", type: "Awards", c: "#FCC30B", m: ["ryla-"], s: "District 3281's youth leadership camp. Team Marine, a lot of football, and I came home as Best Camper and Man of the Tournament." },
    { id: "delight-2023", t: "Delight & Debut 2023", d: "39th District Conference · 2023", y: "2023", type: "Awards", c: "#DD1367", m: ["delight-", "mr-conference-", "conference-", "debut-2023"], s: "The 39th Rotaract District Conference. I was crowned Mr. Conference, named Best Promising Rotaractor, and helped launch Debut 2023." },
    { id: "polio-2026", t: "World Polio Day Rally", d: "BUBT · 24 Oct 2026", y: "2026", type: "Projects", c: "#E5243B", m: ["polio-rally-"], s: "Four Rotaract clubs walking together for a polio-free Bangladesh." },
    { id: "sylhet-2025", t: "Tour to Sylhet", d: "8-11 Jan 2025", y: "2025", type: "Club life", c: "#3F7E44", m: ["sylhet-tour-"], s: "Tea gardens, waterfalls, Bholaganj Sada Pathor and a visit to the Rotary Club of Sylhet Pioneer. Four days of club fellowship." },
    { id: "dikkha-2023", t: "Dikkha 2.0", d: "40th District Training Assembly · 2023", y: "2023", type: "Events", c: "#4C9F38", m: ["dikkha-"], s: "The district's training assembly in Cox's Bazar, learning alongside Rotary leaders and fellow Rotaractors." },
    { id: "workshop-2026", t: "Communication & Employability Workshop", d: "18 Sep 2026", y: "2026", type: "Projects", c: "#A21942", m: ["workshop-2026-"], s: "A skills workshop for young people with RAC Mirpur Dhaka and M. Mohsin's Smart English Academy." },
    { id: "charter-5", t: "5th Charter Day", d: "Mirpur · 31 Aug 2026", y: "2026", type: "Club life", c: "#FD9D24", m: ["charter-day-5-"], s: "Five years of Rotaract Club of Dhaka Dynamic. Cake, fellowship and a lot of memories." },
    { id: "board-2026", t: "Annual Meeting & New Board", d: "2026", y: "2026", type: "Club life", c: "#19486A", m: ["annual-meeting-", "public-image-chair-"], s: "Voting at the Annual Meeting, and joining the 2026-27 Board of Directors as Public Image Chair." },
    { id: "collar-2025", t: "Collar Handover & Year Launching", d: "10 Aug 2025", y: "2025", type: "Club life", c: "#00689D", m: ["collar-handover-", "learning-reference-"], s: "Handing over to the 2025-26 team and launching a new Rotary year." },
    { id: "awards-2025", t: "Spark 2025 & 100% Registration", d: "2025", y: "2025", type: "Awards", c: "#F7A81B", m: ["spark-2025-", "registration-award-"], s: "Our club took home the 100% Registration Award." },
    { id: "ekusher-2025", t: "Ekusher Hashi", d: "21 Feb 2025", y: "2025", type: "Projects", c: "#C5192D", m: ["ekusher-hashi-"], s: "International Mother Language Day with 32 children at the Shaheed Buddhijibi Shaheed Minar, Mirpur." },
    { id: "meeting-49", t: "49th Regular Meeting", d: "24 Jan 2025", y: "2025", type: "Club life", c: "#0A97D9", m: ["regular-meeting-"], s: "Club business, plans and fellowship." },
    { id: "victory-2024", t: "Victory Day Art Competition", d: "16 Dec 2024", y: "2024", type: "Projects", c: "#E5243B", m: ["victory-day-art-"], s: "With RAC Dhaka Udayan at Notun Kuri Hate Khori School: an art competition and free educational materials for the children." },
    { id: "diabetes-2024", t: "World Diabetes Day Camp", d: "14 Nov 2024", y: "2024", type: "Projects", c: "#4C9F38", m: ["diabetes-campaign-"], s: "Free diabetes and blood pressure screening, open to everyone." },
    { id: "rcdd-2024", t: "Rotary Club of Dhaka Dynamic Installation", d: "18 Oct 2024", y: "2024", type: "Events", c: "#17458F", m: ["rcdd-"], s: "Standing with our sponsor Rotary club at its 6th installation." },
    { id: "rotary-family", t: "With the Rotary Family", d: "2022-2024", y: "2024", type: "Events", c: "#17458F", m: ["paramount-conference-", "magic-of-rotary", "rotary-event", "with-rotarian", "meet-ri-president-", "district-launching-"], s: "District events, conferences, and meeting RI President Jennifer E. Jones in Dhaka." },
    { id: "president-2023", t: "Club President Year", d: "2023-24", y: "2023", type: "Club life", c: "#FF0A78", m: ["year-launching-2023", "podium-", "ecclesia-"], s: "Launching my year as club President, Ecclesia and the souvenir launch." },
    { id: "legacy", t: "Legacy Award & Best Club", d: "2022-23", y: "2023", type: "Awards", c: "#F7A81B", m: ["legacy-award-", "best-club-trophy-"], s: "Best Club recognition at the District 3281 awards." },
    { id: "impact-2022", t: "IMPACT & 1st Charter Day", d: "2022", y: "2022", type: "Events", c: "#26BDE2", m: ["impact-installation-", "charter-day-2022-"], s: "The district installation at Sheraton Dhaka and our club's very first Charter Day." },
    { id: "be-clean", t: "Be Clean", d: "Environment project", y: "", type: "Projects", c: "#56C02B", m: ["be-clean-"], s: "A clean-up drive with Rotarians and Rotaractors, bags of waste off the streets." }
  ],
  gallery: [
    { cat: "Projects", video: "victory-day-art-2024", img: "victory-day-art-group", w: 1600, h: 1200, cap: "Video: Victory Day Art Competition with RAC Dhaka Udayan, 16 December 2024" },
    { cat: "Projects", img: "diabetes-campaign-2024", w: 1280, h: 960, cap: "World Diabetes Day screening camp, 14 November 2024" },
    { cat: "Events", img: "rcdd-6th-installation-stage", w: 2048, h: 1366, cap: "6th Installation Ceremony, Rotary Club of Dhaka Dynamic, 18 October 2024" },
    { cat: "Projects", img: "victory-day-art-poster", w: 1125, h: 913, cap: "Art Competition of the Victory Day, Notun Kuri Hate Khori School" },
    { cat: "Events", img: "rcdd-6th-installation-team", w: 2048, h: 1366, cap: "Rotaractors with the Rotary Club of Dhaka Dynamic President" },
    { cat: "Projects", img: "diabetes-campaign-poster", w: 920, h: 554, cap: "Diabetes Campaign, World Diabetes Day 2024" },
    { cat: "Events", img: "rcdd-installation-rotaractors", w: 2048, h: 1453, cap: "Rotaract Club of Dhaka Dynamic at the Rotary installation, Celebrity Convention Hall, Gulshan" },
    { cat: "Projects", img: "ekusher-hashi-shuvro", w: 590, h: 501, cap: "Ekusher Hashi, International Mother Language Day, 21 February 2025" },
    { cat: "Projects", img: "ekusher-hashi-team", w: 2048, h: 1536, cap: "Ekusher Hashi team at the Shaheed Buddhijibi Shaheed Minar, Mirpur" },
    { cat: "Fellowship", img: "sylhet-tour-river", w: 2048, h: 1536, cap: "Rotary in Action: arm in arm at Bholaganj Sada Pathor, Sylhet" },
    { cat: "Fellowship", img: "sylhet-tour-train", w: 2048, h: 1536, cap: "Tour to Sylhet, 8-11 January 2025" },
    { cat: "Fellowship", img: "sylhet-tour-rotary-pioneer", w: 2048, h: 1536, cap: "Meeting Rotary Club of Sylhet Pioneer on the Sylhet tour" },
    { cat: "Fellowship", img: "sylhet-tour-banner", w: 2048, h: 1536, cap: "Tour to Sylhet: tea gardens, waterfalls and more" },
    { cat: "Fellowship", img: "sylhet-tour-night", w: 2048, h: 1536, cap: "Night departure for the Sylhet tour" },
    { cat: "Fellowship", img: "sylhet-tour-tickets", w: 1536, h: 2048, cap: "Tickets in hand at Lawachara National Park" },
    { cat: "Events", img: "regular-meeting-49", w: 2048, h: 1536, cap: "49th Regular Meeting, 24 January 2025" },
    { cat: "Awards", img: "best-club-trophy-2023", w: 756, h: 1008, cap: "Best Club trophy, Rotaract District Award Excellence RY 2022-23" },
    { cat: "Projects", img: "polio-rally-2026", w: 2048, h: 1536, cap: "World Polio Day Rally 2026 with four Rotaract clubs, BUBT, 24 October 2026" },
    { cat: "Awards", img: "ryla-awards-poster", w: 526, h: 526, cap: "RYLA 2024: Best Camper, Man of the Tournament, Best Football Team, 3rd in Cultural Competition" },
    { cat: "Events", img: "public-image-chair-2026", w: 2048, h: 2048, cap: "Public Image Chair, Board of Directors 2026-27" },
    { cat: "Projects", img: "workshop-2026-session", w: 2048, h: 1536, cap: "Communication & employability workshop, 18 September 2026" },
    { cat: "Awards", img: "spark-2025-awards", w: 2048, h: 1644, cap: "Spark 2025: the club wins the 100% Registration Award" },
    { cat: "Events", img: "charter-day-5-cake", w: 2048, h: 1536, cap: "Cutting the cake at the club's 5th Charter Day, 31 August 2026" },
    { cat: "Projects", img: "polio-rally-selfie", w: 2048, h: 1536, cap: "Polio Day Rally team selfie" },
    { cat: "Events", img: "annual-meeting-voting", w: 1125, h: 817, cap: "Voting at the club's Annual Meeting, 15 April 2026" },
    { cat: "Events", img: "learning-reference-2025", w: 1080, h: 1080, cap: "Rotaract Learning & Reference, Executive Committee 2025-26" },
    { cat: "Projects", img: "workshop-2026-group", w: 2048, h: 1536, cap: "Workshop with RAC Mirpur Dhaka and M. Mohsin's Smart English Academy" },
    { cat: "Events", img: "collar-handover-certificate", w: 952, h: 714, cap: "Receiving a certificate at the Collar Handover Program" },
    { cat: "Projects", img: "polio-rally-banner", w: 2048, h: 1536, cap: "Together for a Polio-Free Bangladesh" },
    { cat: "Events", img: "charter-day-5-group", w: 2048, h: 1536, cap: "5th Charter Day celebration, Mirpur" },
    { cat: "Events", img: "collar-handover-2025", w: 1600, h: 1200, cap: "Collar Handover & Year Launching 2025-26, 10 August 2025" },
    { cat: "Events", img: "annual-meeting-2026", w: 1125, h: 814, cap: "Annual Meeting, Rotary Year 2025-26" },
    { cat: "Awards", img: "registration-award-2025", w: 720, h: 540, cap: "100% Registration Award, 2025" },
    { cat: "Events", img: "charter-day-5-table", w: 2048, h: 1536, cap: "Fellowship at the 5th Charter Day" },
    { cat: "Events", img: "collar-handover-gift", w: 764, h: 573, cap: "Collar Handover Program" },
    { cat: "Awards", img: "rotasia-coordinator-memento", w: 1536, h: 2048, cap: "Co-ordinator memento, Rotasia Bangladesh 2023, host districts RID 3281 & 3282" },
    { cat: "International", img: "rotasia-mr-miss", w: 1536, h: 2048, cap: "With Mr. Rotasia (Nepal) and Miss Rotasia (Sri Lanka) 2023" },
    { cat: "Events", img: "meet-ri-president-2022", w: 1200, h: 1200, cap: "Meet the RI President Jennifer E. Jones, Dhaka, 2022" },
    { cat: "Awards", img: "legacy-award-trophies", w: 540, h: 960, cap: "Best Club for Rotaract Club of Dhaka Commerce College, Legacy Award Program, D3281" },
    { cat: "International", img: "rotasia-stage-group", w: 2048, h: 1153, cap: "Rotasia Bangladesh 2023 organisers and delegates on stage" },
    { cat: "Events", img: "impact-installation-stage", w: 1200, h: 1200, cap: "Rotaract District Installation 'IMPACT', Sheraton Dhaka, 11 August 2022" },
    { cat: "International", img: "rotasia-cultural-stage", w: 2048, h: 1536, cap: "Bangladesh cultural showcase at Rotasia 2023" },
    { cat: "Events", img: "charter-day-2022-group", w: 768, h: 768, cap: "1st Charter Day celebration, Rotaract Club of Dhaka Dynamic, 2022" },
    { cat: "International", img: "rotasia-boat-frame", w: 2048, h: 1536, cap: "At Rotasia Bangladesh 2023, the biggest South Asian Rotaract conference" },
    { cat: "Awards", img: "legacy-award-group", w: 960, h: 540, cap: "Celebrating at the District 3281 Legacy Award Program" },
    { cat: "International", img: "rotasia-delegates-selfie", w: 2048, h: 1536, cap: "Delegates of Rotasia Bangladesh 2023" },
    { cat: "Events", img: "impact-installation-flag", w: 1020, h: 1020, cap: "At 'IMPACT', Rotaract District 3281 installation, 2022" },
    { cat: "International", img: "rotasia-district-placards", w: 2048, h: 1536, cap: "Rotasia 2023 stage with district placards from across South Asia" },
    { cat: "Events", img: "charter-day-2022-meeting", w: 1200, h: 1200, cap: "Charter Day meeting at VIP's Restaurant, Mirpur" },
    { cat: "International", img: "rotasia-team-beach", w: 960, h: 640, cap: "Rotasia Bangladesh 2023 team in Cox's Bazar" },
    { cat: "Events", img: "impact-installation-duo", w: 1200, h: 1200, cap: "With a fellow Rotaractor at 'IMPACT', 2022" },
    { cat: "International", img: "rotasia-mr-rotasia-selfie", w: 736, h: 1000, cap: "Celebrating Mr. Rotasia 2023" },
    { cat: "Awards", img: "legacy-award-selfie", w: 960, h: 540, cap: "Legacy Award Program, Rotaract District 3281" },
    { cat: "Events", img: "with-rotarian-2", w: 1440, h: 1440, cap: "With a Rotary leader" },
    { cat: "Awards", img: "delight-best-promising", w: 1280, h: 1280, cap: "Best Promising Rotaractor 2022-23, Delight, 39th Rotaract District Conference" },
    { cat: "International", img: "rotasia-nepal-kopundol", w: 1536, h: 2048, cap: "Letterhead exchange with Rotaract Club of Kopundol, Nepal, at Rotasia 2023" },
    { cat: "Awards", img: "mr-conference-award", w: 960, h: 960, cap: "Crowned Mr. Conference 2023 at Delight" },
    { cat: "International", img: "rotasia-srilanka-letterhead", w: 1536, h: 2048, cap: "Letterhead exchange with a Sri Lankan Rotaract club, Rotasia 2023" },
    { cat: "Events", img: "podium-speech", w: 800, h: 800, cap: "Speaking at a Rotaract Club of Dhaka Dynamic event" },
    { cat: "International", img: "rotasia-kolkata-letterhead", w: 1536, h: 2048, cap: "Letterhead exchange with Rotaract Club of Geetanjali Kolkata, India" },
    { cat: "Events", img: "rotasia-stage-3281", w: 1156, h: 867, cap: "Representing RI District 3281 at Rotasia Bangladesh 2023" },
    { cat: "International", img: "rotasia-nepal-delegate", w: 1536, h: 2048, cap: "With a Nepali delegate at Rotasia Bangladesh 2023" },
    { cat: "Awards", img: "mr-conference-night", w: 1440, h: 1440, cap: "Mr. Conference, Rotaract District Award Excellence RY 2022-23" },
    { cat: "Events", img: "dikkha-stage", w: 1200, h: 1200, cap: "On stage at Dikkha 2.0, the 40th Rotaract District Training Assembly 2023" },
    { cat: "International", img: "rotasia-srilanka-flag", w: 736, h: 1000, cap: "Exchanging flags and letterheads with Sri Lankan Rotaractors" },
    { cat: "Events", img: "delight-debut-flyer-launch", w: 2048, h: 1536, cap: "Launching the Debut 2023 flyer at Delight" },
    { cat: "Events", img: "dikkha-team", w: 1440, h: 1440, cap: "With fellow Rotaractors at Dikkha 2.0, Cox's Bazar" },
    { cat: "International", img: "rotasia-delegates", w: 1200, h: 1600, cap: "Meeting delegates from across South Asia at Rotasia 2023" },
    { cat: "Events", img: "dikkha-backdrop", w: 1440, h: 1440, cap: "Dikkha 2.0, 40th Rotaract District Training Assembly" },
    { cat: "Events", img: "delight-flyer", w: 1536, h: 2048, cap: "Promoting Debut 2023 at the Delight conference" },
    { cat: "International", img: "rotasia-selfie", w: 736, h: 1000, cap: "Fellowship night at Rotasia Bangladesh 2023" },
    { cat: "Events", img: "dikkha-rotarians", w: 1440, h: 1440, cap: "With Rotary leaders at Dikkha 2.0" },
    { cat: "Events", img: "delight-debut-promo", w: 1536, h: 2048, cap: "Debut 2023 promotion with fellow Rotaractors" },
    { cat: "Events", img: "with-rotarian", w: 960, h: 960, cap: "With a Rotary leader at a district event" },
    { cat: "Awards", img: "ryla-best-camper-award", w: 1440, h: 960, cap: "Receiving the RYLA Best Camper award, RYLA 2024, District 3281" },
    { cat: "Projects", img: "be-clean-team", w: 1200, h: 1200, cap: "Be Clean environment project with Rotarians and Rotaractors" },
    { cat: "Events", img: "ryla-team-marine", w: 2048, h: 1536, cap: "Team Marine at RYLA 2024, CCULB Resort" },
    { cat: "Awards", img: "ryla-medals-certificate", w: 1440, h: 959, cap: "RYLA 2024 medals, trophy and graduation certificate" },
    { cat: "Events", img: "year-launching-2023", w: 2048, h: 1024, cap: "Year Launching Meeting 2023-24 as club President, 28 July 2023" },
    { cat: "Projects", img: "be-clean-banner", w: 900, h: 900, cap: "Be Clean: Supporting the Environment, implemented by RAC Dhaka Dynamic" },
    { cat: "Events", img: "ecclesia-handshake", w: 720, h: 720, cap: "Ecclesia, club installation and charter day celebration" },
    { cat: "Awards", img: "conference-awards", w: 1440, h: 1440, cap: "Club awards at the Rotaract conference" },
    { cat: "Events", img: "debut-2023", w: 679, h: 880, cap: "Debut 2023, the 39th Rotaract District Installation, 14 July 2023" },
    { cat: "Events", img: "ryla-2024-group", w: 2048, h: 1536, cap: "RYLA 2024 participants, District 3281" },
    { cat: "Projects", img: "be-clean-bags", w: 1200, h: 1200, cap: "Waste collected during the Be Clean drive" },
    { cat: "Events", img: "ecclesia-souvenir-launch", w: 1080, h: 720, cap: "Souvenir launch at Ecclesia, Rotaract Club of Dhaka Dynamic" },
    { cat: "Events", img: "district-launching-rally", w: 1440, h: 1440, cap: "District Year Launching Rally, RI District 3281" },
    { cat: "Awards", img: "conference-sash", w: 1440, h: 1440, cap: "At the Rotaract conference" },
    { cat: "Events", img: "ryla-cculb", w: 1156, h: 867, cap: "At RYLA 2024, CCULB Resort & Convention Center" },
    { cat: "Events", img: "rotary-event-leaders", w: 1536, h: 2048, cap: "With Rotary leaders at a district event" },
    { cat: "Events", img: "rotary-event", w: 1200, h: 1600, cap: "At a Rotary District 3281 event" },
    { cat: "Events", img: "paramount-conference-2024", w: 1080, h: 1080, cap: "Greetings for the 9th Rotaract Club Conference, Dhaka Paramount, 1 June 2024" },
    { cat: "Events", img: "magic-of-rotary", w: 1080, h: 1080, cap: "The Magic of Rotary, RI theme 2024-25" }
  ],

  testimonials: [
    { q: "Shuvro has demonstrated remarkable leadership through his involvement with the Rotaract movement.",
      who: "Omar Faruck Ansari", img: "/img/people/omar-faruck.webp", role: "Assistant Professor & Chairman (Acting), Dept. of Marketing, BUBT" },
    { q: "I particularly appreciate his ability to balance academic responsibilities with professional and extracurricular commitments.",
      who: "Dr. Md. Aslam Uddin", img: "/img/people/aslam-uddin.webp", role: "Associate Professor, Dept. of Marketing, BUBT" }
  ],

  media: [
    { t: "Elation: 2nd Installation & Award Ceremony, with Rtr. Mobin Shuvro as Program Chairman", by: "Rotaract Club of Dhaka Dynamic", src: "Facebook", y: "7 Jan 2023", logo: "rac-dhaka-dynamic", url: "https://www.facebook.com/share/p/1ERo5zd7xe/" },
    { t: "Elation award winners announced", by: "Rotaract Club of Dhaka Dynamic", src: "Facebook", y: "7 Jan 2023", logo: "rac-dhaka-dynamic", url: "https://www.facebook.com/share/p/1Q2umDNbM2/" },
    { t: "Dhigbijoy: Victory Day program with Rotary Club of Dhaka Dynamic in Savar", by: "Rotaract Club of Dhaka Dynamic", src: "Facebook", y: "17 Dec 2022", logo: "rac-dhaka-dynamic", url: "https://www.facebook.com/share/p/1Cf8M3jJHn/" },
    { t: "Lightning Protection System CAD drawing for Debonair Group", by: "Abu Tauhid Md. Mobin Shuvro", src: "LinkedIn", y: "2024", img: "/img/work/lps-iso-front-600.webp", url: "https://lnkd.in/gQtSQGxv" },
    { t: "Electro Tech Inc is hiring: Diploma in Electrical", by: "Electro Tech Inc", src: "LinkedIn", y: "2026", logo: "electro-tech", url: "https://www.linkedin.com/company/104795621/" },
    { t: "Spark 2025, the Annual Rotaract Conference", by: "Abu Tauhid Md. Mobin Shuvro", src: "LinkedIn", y: "2025", img: "/img/gallery/spark-2025-awards-600.webp", url: "https://www.linkedin.com/in/abu-tauhid-md-mobin-shuvro/" }
  ],

  partners: [
    { n: "Rotary International", logo: "rotary" },
    { n: "Rotaract", logo: "rotaract" },
    { n: "Rotaract Club of Dhaka Dynamic", logo: "rac-dhaka-dynamic" },
    { n: "Rotary Club of Dhaka Dynamic", logo: "rotary-dhaka-dynamic" },
    { n: "Rotaract District 3281" },
    { n: "Rotary Club of Dhaka MahaNagar" },
    { n: "Rotaract Club of Dhaka Commerce College", logo: "rac-dhaka-commerce-college" },
    { n: "Rotaract Club of Dhaka Udayan", logo: "rac-dhaka-udayan" },
    { n: "Rotaract Club of Eskaton North", logo: "eskaton-north" },
    { n: "Rotaract Club of Dhaka Paramount" },
    { n: "Rotaract Club of Dhaka Paragon" },
    { n: "Rotaract Club of Dhaka Community Medical College" },
    { n: "Rotaract Club of Mirpur Dhaka" },
    { n: "Rotary Club of Sylhet Pioneer" },
    { n: "Rotaract Club of Kopundol, Nepal", logo: "rac-kopundol" },
    { n: "Rotaract Club of Geetanjali Kolkata", logo: "rac-geetanjali-kolkata" },
    { n: "Rotaract South Asia MDIO", logo: "south-asia-mdio" },
    { n: "Rotasia Bangladesh 2023", logo: "rotasia-2023" },
    { n: "Leo Club of Dhaka Green Bay", logo: "leo-dhaka-greenbay" },
    { n: "BUBT Business Club", logo: "bubt-business-club" },
    { n: "M. Mohsin's Smart English Academy", logo: "mohsins-academy" }
  ],
  events: [
    { n: "RYLA 2024, District 3281", logo: "ryla-2024", y: "27-29 Jan 2024" },
    { n: "Rotasia Bangladesh 2023", logo: "rotasia-2023", y: "2023" },
    { n: "Delight, 39th Rotaract District Conference", logo: "delight", y: "2023" },
    { n: "Debut 2023, 39th Rotaract District Installation", logo: "debut-2023", y: "14 Jul 2023" },
    { n: "Dikkha 2.0, 40th District Training Assembly", logo: "dikkha", y: "2023" },
    { n: "Ecclesia, Club Installation & Charter Day", logo: "ecclesia", y: "2023" },
    { n: "Spark 2025, Annual Rotaract Conference", logo: "spark-2025", y: "28 Feb 2025" }
  ],

  speakingPhotos: [
    { img: "/img/speaking/podium", cap: "Speaking at a Rotaract Club of Dhaka Dynamic event", text: "Behind the podium is where my Rotaract work becomes a conversation. Hosting, leading sessions and sharing what our club has learned is the part I enjoy most." }
  ],

  speaking: {
    past: [
      { t: "Ecclesia, Club Installation & Charter Day", role: "Host", y: "2023" },
      { t: "Year Launching Meeting 2023-24", role: "Club President", y: "28 July 2023" },
      { t: "Debut 2023, District Installation", role: "Liaison Officer", y: "14 July 2023" },
      { t: "Rotaract Club Assembly", role: "Host", y: "2023" },
      { t: "Interviews with international guests", role: "Interviewer", y: "2023" },
      { t: "Rotaract learning sessions", role: "Learning & Reference", y: "2025 - 2026" },
      { t: "6th Installation Ceremony, Rotary Club of Dhaka Dynamic", role: "Rotaract delegation", y: "18 Oct 2024" },
      { t: "49th Regular Meeting, RAC Dhaka Dynamic", role: "Member", y: "24 Jan 2025" },
      { t: "Spark 2025, Annual Rotaract Conference", role: "Dance performer", y: "28 Feb 2025" },
      { t: "Rotasia Bangladesh 2023", role: "Co-ordinator", y: "2023" },
      { t: "Meet the RI President Jennifer E. Jones", role: "Attendee", y: "2022" },
      { t: "Delight, 39th Rotaract District Conference", role: "Mr. Conference 2023", y: "2023" }
    ],
    upcoming: []
  },

  experience: [
    { when: "Sept 2026 - Present", role: "IELTS Instructor", at: "A2 English Academy", logo: "a2-english",
      pts: ["Teaches IELTS Listening and Reading through structured lessons and practice.", "Evaluates student performance and gives feedback to raise band scores."] },
    { when: "Aug 2024 - Present", role: "Owner & CEO", at: "Electro Tech Inc", logo: "electro-tech", link: "https://www.linkedin.com/company/104795621/",
      pts: ["Founded and run an electrical and electronics supply company in Mirpur, Dhaka: stabilizers, UPS, IPS, substation equipment, switchgear, LPS and generators.", "Lead a technical team of EEE engineers and diploma service engineers, and have completed many projects.", "Built B2B go-to-market strategies to grow the sales pipeline.", "Runs sourcing, vendor negotiation and procurement.", "Leads recruitment and team management.", "Delivered RMG sector projects: CAD drawing, LPS and wiring."] },
    { when: "Jul 2024 - Present", role: "Co-Founder", at: "EduVerse Insights", link: "https://eduverseinsights.com/",
      pts: ["Co-founded a learning website that helps students around the world understand subjects better and do better in their careers.", "Remote, startup leadership."] },
    { when: "May 2022 - Jul 2024", role: "Sales & Marketing Executive", at: "Square Electronics Inc",
      pts: ["Designed Lightning Protection System (LPS) CAD drawings to NFPA 780 for corporate clients, including Debonair Ltd.", "Worked on e-GP government tenders, after attending the official CPTU e-GP training run by Dohatec.", "Created digital marketing content for domestic and international clients.", "Led client communication and end-to-end project workflows.", "Used Meta Business Suite for scheduling, targeting and tracking."] }
  ],
  education: [
    { when: "2026", role: "BBA, Major in Marketing", at: "Bangladesh University of Business and Technology (BUBT)", logo: "bubt" },
    { when: "2025", role: "Certified Supply Chain Analyst (CSCA)", at: "International Supply Chain Education Alliance (ISCEA)", logo: "iscea" },
    { when: "2021", role: "Higher Secondary Certificate, Commerce", at: "Dhaka Commerce College" },
    { when: "2019", role: "Secondary School Certificate, Commerce", at: "Monipur High School and College" }
  ],
  skills: {
    "Growth & marketing": ["Brand strategy", "Market research", "Data analytics", "B2B lead generation", "Cold outreach", "Content marketing"],
    "Supply chain": ["Sourcing", "Procurement", "Vendor negotiation", "SCM"],
    "CAD & engineering": ["Rhino 3D", "AutoCAD", "Lightning Protection System design (NFPA 780)", "Electrical product sourcing"],
    "Tenders & business": ["e-GP tendering", "CPTU e-GP training (Dohatec)", "Proprietorship operations", "B2B sales"],
    "Tools": ["Salesforce", "Apollo.io", "LinkedIn Sales Navigator", "Illustrator", "Photoshop", "Canva", "AI tools"],
    "Leadership": ["Club governance", "Team mobilization", "Partnerships", "International projects", "Event hosting"],
    "Languages": ["Bangla (native)", "English (fluent, IELTS 7.5)"]
  },
  personal: {
    hobbies: [
      { t: "Travelling", d: "Tea gardens, waterfalls and rivers: the club's Tour to Sylhet in January 2025 covered Sreemangal, Lawachara, Bholaganj, Madhabkunda and more.", img: "sylhet-tour-river" },
      { t: "Dance", d: "On stage when it counts: I performed a dance at Spark 2025, the Annual Rotaract Conference." , img: "spark-2025-awards"}
    ],
    quote: "Service Above Self.",
    quoteBy: "Rotary International motto"
  },

  posts: [
    { slug: "register-small-business-dhaka-trade-licence-tin-bin", photo: "photo-1450101499163-c8848c66ca85", title: "Starting a Business in Dhaka: Trade Licence, TIN and BIN, Explained by Someone Who Did It", cat: "Business", date: "2026-12-22", read: 6, n: 6,
      excerpt: "The three registrations every small business in Dhaka needs, in the order that makes sense, from a founder who set up Electro Tech Inc in 2024." },
    { slug: "voltage-stabilizer-ups-ips-guide", photo: "photo-1544724569-5f546fd6f2b5", title: "Stabilizer, UPS or IPS? A Plain Guide to Power Protection for Bangladeshi Businesses", cat: "Business", date: "2026-12-21", read: 6, n: 7,
      excerpt: "What a voltage stabilizer, a UPS and an IPS actually do, and how to choose the right one for a factory, an office or a shop." },
    { slug: "from-sales-executive-to-ceo", photo: "photo-1521791136064-7986c2920216", title: "From Sales Executive to CEO: What Two Years in Sales Taught Me Before I Started Electro Tech", cat: "Entrepreneurship", date: "2026-12-20", read: 6, n: 8,
      excerpt: "Two years selling electronics at Square Electronics prepared me to found Electro Tech Inc. Here's what carried over, and what didn't." },
    { slug: "e-gp-tender-beginners-guide-bangladesh", photo: "photo-1541807084-5c52b6b3adef", title: "Government Tenders Through e-GP: A Beginner's Guide for Small Suppliers in Bangladesh", cat: "Entrepreneurship", date: "2026-12-19", read: 6, n: 9,
      excerpt: "How Bangladesh's e-GP system works, what you need before you register, and the mistakes small suppliers make on their first tenders." },
    { slug: "b2b-marketing-industrial-products-bangladesh", photo: "photo-1496247749665-49cf5b1022e9", title: "Marketing Industrial Products in Bangladesh: What Actually Works in B2B", cat: "Marketing", date: "2026-12-18", read: 6, n: 10,
      excerpt: "Industrial buyers don't scroll for fun. Here is how to market electrical and electronic products to factories and offices in Bangladesh." },
    { slug: "what-csca-taught-me-about-supply-chains", photo: "photo-1586528116311-ad8dd3c8310d", title: "What Becoming a Certified Supply Chain Analyst Taught Me (and Why Small Businesses Need It)", cat: "Supply chain", date: "2026-12-17", read: 6, n: 11,
      excerpt: "I earned ISCEA's Certified Supply Chain Analyst credential in 2025. Here is what it covers and how it changed the way I run a supply business." },
    { slug: "sourcing-electrical-products-lead-times-inventory", photo: "photo-1605745341112-85968b19335b", title: "Sourcing Electrical Products: Lead Times, Inventory and Supplier Relationships", cat: "Supply chain", date: "2026-12-16", read: 5, n: 12,
      excerpt: "How a small supplier can manage lead times, stock and supplier relationships without tying up all its cash." },
    { slug: "rotaract-membership-growth-recruit-retain", photo: "photo-1560220604-1985ebfe28b1", title: "Growing a Rotaract Club: How to Recruit Members, and Actually Keep Them", cat: "Rotaract", date: "2026-12-15", read: 6, n: 13,
      excerpt: "From my time as Membership Chair: why clubs lose new members, and a simple system to recruit the right people and keep them." },
    { slug: "ielts-listening-mistakes-instructor", photo: "photo-1610484826625-ac2be7f1c8c1", title: "IELTS Listening: 7 Mistakes I See as an Instructor, and How to Fix Them", cat: "IELTS", date: "2026-12-14", read: 6, n: 14,
      excerpt: "I teach IELTS Listening and scored Band 7.5 myself. These are the mistakes that cost my students the most marks, with simple fixes." },
    { slug: "ielts-reading-strategies-band-score", photo: "photo-1506880018603-83d5b814b5a6", title: "IELTS Reading Strategies That Actually Raise Your Band Score", cat: "IELTS", date: "2026-12-13", read: 6, n: 15,
      excerpt: "Time management, question-type tactics and the True/False/Not Given trap: practical IELTS Reading advice from an instructor." },
    { slug: "5-leadership-lessons-from-rotaract", photo: "photo-1790725673687-e1641269f06c", title: "From Club Service Director to President: 5 Leadership Lessons from Rotaract", cat: "Leadership", date: "2026-12-06", read: 5, n: 1,
      excerpt: "Five years, five roles, and the lessons that only come from leading volunteers who don't have to show up." },
    { slug: "what-is-ryla", photo: "photo-1591115765373-5207764f72e7", title: "What Is RYLA, and Why Every Young Leader Should Apply", cat: "Rotary programs", date: "2026-12-05", read: 5, n: 2,
      excerpt: "Rotary's youth leadership program is one of the best free leadership trainings a young person can get. Here's how it works." },
    { slug: "dengue-awareness-bangladesh", photo: "photo-1707943768453-7850f916ebde", title: "Dengue in Bangladesh: Why Awareness Projects Still Matter", cat: "Community health", date: "2026-12-04", read: 5, n: 3,
      excerpt: "2023 was Bangladesh's worst dengue year on record. Volunteers can't fix that alone, but awareness work still saves lives." },
    { slug: "ai-personalization-research", photo: "photo-1551288049-bebda4e38f71", title: "AI Personalization Isn't Enough: What My Research Found", cat: "Marketing research", date: "2026-12-03", read: 5, n: 4,
      excerpt: "My study on AI-based content marketing found something marketers don't want to hear, and one result they should." },
    { slug: "rotary-areas-of-focus-sdgs", photo: "photo-1589519160732-57fc498494f8", title: "Rotary's 7 Areas of Focus and the SDGs: A Map for Young Volunteers", cat: "SDGs", date: "2026-12-02", read: 5, n: 5,
      excerpt: "How Rotary's seven causes line up with the UN's 17 goals, and how to use that map to plan better projects." }
  ]
};

window.SDGS = [
  [1,"No poverty","#E5243B"],[2,"Zero hunger","#DDA63A"],[3,"Good health and well-being","#4C9F38"],
  [4,"Quality education","#C5192D"],[5,"Gender equality","#FF3A21"],[6,"Clean water and sanitation","#26BDE2"],
  [7,"Affordable and clean energy","#FCC30B"],[8,"Decent work and economic growth","#A21942"],
  [9,"Industry, innovation and infrastructure","#FD6925"],[10,"Reduced inequalities","#DD1367"],
  [11,"Sustainable cities and communities","#FD9D24"],[12,"Responsible consumption and production","#BF8B2E"],
  [13,"Climate action","#3F7E44"],[14,"Life below water","#0A97D9"],[15,"Life on land","#56C02B"],
  [16,"Peace, justice and strong institutions","#00689D"],[17,"Partnerships for the goals","#19486A"]
];
