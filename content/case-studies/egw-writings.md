---
title: "EGW Writings"
headline: "EGW Writings: modernizing a legacy reading platform *without losing what users loved.*"
summary: "A digital reading and devotional platform for LNO, a Christian faith-based organization. I joined in Discovery and managed the project for more than three years, through beta and towards its production release."
client: "LNO"
industry: "Faith and publishing"
role: "Project Manager"
platforms: "Mobile, web, TV and wearables"
cover: "egwphoto"
coverPosition: "50% 85%"   # keeps the logo, tagline and phone; trims the photo's rounded bottom corners
order: 1
tags:
  - Product discovery
  - Cross-platform
  - Distributed delivery
facts:
  Client: "LNO"
  Role: "Project Manager"
  Involvement: "3+ years"
  Platforms: "Mobile, web, TV and wearables"
  Beta release: "December 8, 2025"
  Production release: "January 7, 2027 (planned)"
  Delivery model: "Distributed engineering teams"
  Technology: "Flutter · Dart · .NET / C# · Swift · Firebase Analytics · Google Analytics · Figma"
---

{/* Images live in public/case-studies/egw-writings/. Guide: docs/case-studies.md */}

<Gallery layout="bento" caption="EGW Writings on phone, web, TV and watch.">
<Shot src="hero-photo" alt="A reader using EGW Writings on a phone" />
<Note tag="3+ years" meta="Discovery to release">

A reading and devotional platform, rebuilt for mobile, web, TV and wearables.

</Note>
<Shot src="hero-phone" frame="phone" tall alt="EGW Writings home screen on a phone" />
<Shot src="hero-desktop" frame="screen" alt="The redesigned EGW Writings website" />
<Shot src="hero-watch" alt="EGW Writings on a watch" />
</Gallery>

<Section label="01 · Overview" title="Not just another reading app.">

EGW Writings is a digital reading and devotional platform developed for LNO, a Christian faith-based organization. It helps users access religious writings, study materials and devotional content through digital reading and audio.

By the time our team became involved, EGW Writings already had an established user base, a history of multiple app versions and significant website traffic. The challenge wasn't simply to build another reading application. It was to modernize an established product while preserving the features and interactions that made it valuable to its audience.

<Aside label="My role">

I joined during the initial Discovery phase and stayed for more than three years, overseeing product discovery, technical coordination, design and development delivery, and release planning.

My job was to translate the client's vision and users' needs into a product the design and engineering teams could actually deliver.

</Aside>

</Section>

<Section label="02 · The challenge" title="Modernization without losing familiarity.">

Before our involvement, EGW Writings had two generations of apps. The older one, released around 2012, had a loyal following. Users valued its research capabilities, search above all, alongside familiar reading tools such as bookmarks, highlights and notes.

A newer app, released around 2017, tried to offer an updated experience, but its reader suffered from usability and performance problems. Maintaining both versions also added technical complexity.

</Section>

<Points cols="3">
<Point title="An experience to protect">Users had built habits around the original app's reading and research tools. Replacing them without understanding why they mattered could damage the experience.</Point>
<Point title="A reader that needed work">The reader was the product's central feature, but inconsistencies and performance problems in the newer app hurt its usability.</Point>
<Point title="A cluttered interface">The apps and website had become cluttered. The aim was to simplify without stripping away what users depended on.</Point>
<Point title="Too many stacks">Apps built on different technology stacks made future development and maintenance harder.</Point>
<Point title="A diverse audience">Everyday devotional readers, researchers, students and people with different accessibility needs.</Point>
</Points>

<Quote by="The central product challenge">

How do we build a modern, accessible and maintainable reading ecosystem *without losing the familiarity* and functionality existing users value?

</Quote>

<Section label="03 · Discovery" title="Understanding users before defining the solution.">

I worked closely with the design team and the client during Discovery to understand the existing product and find opportunities to improve it. Rather than rely on stakeholder assumptions alone, we combined several research methods.

We reviewed app store reviews, interviewed more than 50 users and gathered broader feedback from over 200 through direct and indirect engagement. The client also arranged in-person conversations at community events, where users could show us how they used the app. It became clear that different users expected very different things from the same product.

<Aside label="Who we heard from">

- Daily devotional readers
- Researchers working across the writings
- Adventist students
- Users with dyslexia
- People with visual impairments
- People with hearing difficulties

</Aside>

</Section>

### Key findings

<Points>
<Point title="Search was essential">Users relied on search, bookmarks, highlights and notes. They weren't conveniences; they were how people studied the content.</Point>
<Point title="Reading quality over visual polish">Users wanted a reliable, comfortable reader. A modern interface was worth little if reading stayed frustrating.</Point>
<Point title="Accessibility from the start">Users needed more control over typography and accessible reading, not one interface built around one type of reader.</Point>
<Point title="Familiarity was part of the value">The redesign had to keep recognizable interactions while improving navigation, organization and usability.</Point>
</Points>

<Section label="03 · Discovery" title="Translating research into requirements.">

I worked with the design team on user personas, user journeys, feature lists and product requirement documents. We then reviewed proposed changes with the client and validated design concepts with users.

It wasn't a one-time approval. We used iterative design reviews, prototypes and A/B tests to compare approaches. My part was to turn the findings into actionable requirements, facilitate decisions with the client, and make sure the proposed experience was feasible for engineering.

</Section>

<Gallery frame="plain" caption="Personas and journeys from Discovery.">
<Shot src="research-personas" label="Personas" alt="EGW Writings user personas" />
<Shot src="research-journey-map" label="User journeys" alt="EGW Writings user journey map" />
</Gallery>

<Section label="04 · Product strategy" title="Simplifying the experience.">

After Discovery, we set the direction around three priorities. I worked with the client and design team to decide which existing features to keep, improve or introduce.

I maintained the product roadmap and phased release plans, balancing client priorities, upcoming organizational events, delivery timelines, technical dependencies and development capacity.

</Section>

<Points>
<Point label="Preserve" title="Reading and research">Keep the essential reading and research capabilities.</Point>
<Point label="Improve" title="Usability and access">Raise usability, accessibility and overall reading quality.</Point>
<Point label="Introduce" title="Regular engagement">Add new experiences that bring people back regularly.</Point>
</Points>

<Section label="04 · Product strategy" title="Prioritizing what mattered most.">

We used an internal prioritization approach that weighed the nature and urgency of each requirement. It separated issues needing immediate attention from improvements that could wait for a later release.

Product decisions were collaborative. I worked with the client to understand the intended outcome, checked technical feasibility with engineering, and owned the product decisions on the delivery side.

<Aside label="What we weighed">

- Bug, improvement or new feature
- Whether users were already hitting the problem
- Severity and urgency
- Implementation complexity
- Delivery timelines and dependencies

</Aside>

</Section>

<Section label="05 · The reader" title="Designing the core reading experience.">

The reader was the heart of EGW Writings. Our goal wasn't just to redesign its interface. We wanted reading to be more comfortable, customizable and reliable.

<Aside label="Kept and improved">

- Search
- Bookmarks
- Highlights
- Notes
- Sharing
- Offline reading
- Audio playback
- Text-to-speech

</Aside>

</Section>

<Gallery layout="row" frame="phone" caption="The redesigned reader.">
<Shot src="read-page" label="Reader" alt="A page in the reader" />
<Shot src="read-typography" label="Typography" alt="Font and text size settings with a live preview" />
<Shot src="read-themes" label="Themes" alt="Reading theme options" />
<Shot src="read-along" label="Read Along" alt="Audio playing with the matching text highlighted" />
<Shot src="read-notes" label="Highlights and notes" alt="A highlighted passage with a note" />
</Gallery>

<Points>
<Point title="Reading customization">Users can adjust typography, change fonts and pick reading themes, and preview a font before applying it.</Point>
<Point title="Read Along">Audio plays in sync with the text, so users can follow the writing while they listen. Product, frontend and backend teams defined the sync behavior together and made sure the content structure supported it.</Point>
<Point title="Smoother interactions">We spent about a month refining scrolling and page swipes until transitions felt natural. A reader can support every feature and still feel frustrating to use, so the quality of the interactions mattered.</Point>
</Points>

<Section label="06 · Product innovation" title="Inspirational Moment.">

The concept came from the client. My role was to turn it into a practical product, working through its requirements, user flows, design direction and technical implementation with the design and engineering teams.

EGW Writings already offered extensive devotional content, but we saw a chance to help users build more consistent devotional habits. We studied how fitness and habit-tracking apps build routines through reminders, progress tracking and rewards, and brought the same principles into a devotional context.

<Aside label="My contribution">

- Clarified the client's vision and intended experience
- Defined product requirements and user flows
- Facilitated discussions between the client and design team
- Reviewed prototypes and explored design variations
- Coordinated implementation with engineering
- Gathered feedback from beta users

</Aside>

</Section>

<Gallery layout="row" frame="phone" caption="Reminders, prayer lists, progress and badges in one place.">
<Shot src="moments" label="Inspirational Moment" alt="Inspirational Moment overview" />
<Shot src="moment-reminders" label="Prayer reminders" alt="Scheduling prayer reminders" />
<Shot src="moment-prayer-list" label="Prayer list" alt="A personal prayer list" />
<Shot src="moment-progress" label="Progress" alt="Completed devotional activities" />
<Shot src="moment-badges" label="Achievements" alt="Badges earned for completed activities" />
</Gallery>

<Points cols="5">
<Point title="Prayer reminders">Scheduled throughout the day.</Point>
<Point title="Prayer lists">Personal lists to create and manage.</Point>
<Point title="Progress tracking">Activities marked as done.</Point>
<Point title="Achievements">Completed activities earn badges.</Point>
<Point title="Three reading modes">Devotional, EGW and Bible, each for a different devotional or study context.</Point>
</Points>

### Beta feedback

The response was encouraging. Beta users liked the concept, especially reminders and the help building a steadier devotional routine. For me, it showed how to take an existing product beyond its core features while staying true to its purpose.

<Section label="07 · Technical strategy" title="Building a unified ecosystem.">

EGW Writings wasn't just a mobile app. The scope covered a wider ecosystem of devices, and the client wanted to simplify future maintenance by building on a common technology wherever practical.

We used Flutter for the main cross-platform apps, with native Swift for Apple Watch and Apple TV, where Flutter's limits made native the better fit. The backend was built on .NET and C#, and the redesigned website shared the same backend ecosystem.

<Aside label="Technology">

- **Main apps:** Flutter / Dart
- **Apple Watch and Apple TV:** Swift
- **Backend:** .NET / C#
- **Design and prototyping:** Figma
- **Product analytics:** Firebase Analytics
- **Website analytics:** Google Analytics

</Aside>

</Section>

<Gallery cols="4">
<Shot src="platform-mobile" label="Mobile and tablets" caption="Android and iOS" alt="EGW Writings on a phone and a tablet" />
<Shot src="platform-tv" label="Television" caption="Apple TV and Android TV" alt="EGW Writings on a TV" />
<Shot src="platform-watch" label="Wearables" caption="Apple Watch and Android Watch" alt="EGW Writings on a watch" />
<Shot src="platform-web" label="Web" caption="The redesigned website" alt="The EGW Writings website" />
</Gallery>

<Section label="07 · Technical strategy" title="One design system, built for each device.">

A shared design system kept the ecosystem visually consistent. But we didn't force identical interactions onto every device. A phone, a television and a smartwatch work very differently, so we worked with the design team on platform-specific user journeys within one product identity.

</Section>

<Section label="07 · Technical strategy" title="My part in technical decisions.">

I was involved in technical discussions throughout. My job was to understand what the client wanted, work out with technical leads how to build it, and communicate the decisions clearly.

I didn't need to write every component to shape the technical direction. I needed to understand the systems well enough to ask the right questions, spot risks and make informed delivery decisions.

<Aside label="This meant">

- Discussing architecture and implementation constraints with engineering
- Checking whether proposed requirements were technically feasible
- Finding dependencies between frontend, backend and platform work
- Investigating bottlenecks when work stalled
- Explaining technical findings clearly to the client
- Helping teams see the product impact of technical decisions

</Aside>

</Section>

<Section label="08 · Technical problem-solving" title="Removing engineering bottlenecks.">

Some of the most valuable work on this project happened when implementation didn't go to plan. Two examples show how I handled technical delivery problems.

</Section>

<Section label="Challenge 1" title="Resolving an API dependency delay.">

An API-dependent feature had been delayed by more than a month. The team struggled to make progress because the existing API documentation wasn't clear enough for the developers building it.

Rather than let the dependency keep blocking delivery, I proposed to the client that we bring an extra developer into our team to work on the feature. The aim was more control over the implementation, less uncertainty, and more direct ownership for our team.

### Outcome

The feature was completed, and the new communication process made later API work faster. More importantly, engineers now had a way to resolve technical questions without waiting on long coordination cycles.

<Aside label="What I did">

1. Identified the dependency and its effect on the timeline.
2. Raised it with the client, with a proposed fix.
3. Secured agreement to onboard another developer.
4. Worked directly with backend developers on API behavior and integration.
5. Set up dedicated groups where developers could ask technical questions and get answers directly.

</Aside>

</Section>

<Section label="Challenge 2" title="Syncing audio and text for Read Along.">

The reader's existing API represented content at paragraph level, but Read Along needed audio and text aligned sentence by sentence.

This wasn't a frontend animation problem. The underlying data structure and API behavior decided whether the experience could work at all.

### Outcome

The teams changed the API to better support synchronization, making it a better fit for the reader experience.

<Aside label="What I did">

- Investigated the mismatch between the API structure and the experience we needed
- Worked with engineering to understand the technical limits
- Clarified the expected synchronization behavior
- Gave the backend team detailed requirements
- Coordinated the API changes

</Aside>

</Section>

<Quote by="How I approach technical delivery">

Investigate the real cause, understand the implications, align stakeholders and work towards a solution, *rather than treating every delay as a scheduling problem.*

</Quote>

<Section label="09 · Distributed teams" title="Leading engineering teams across four countries.">

EGW Writings involved engineering teams in Nepal, Ukraine, Brazil and the United States. I was the primary Project Manager for the EGW Writings development team, and the central point of coordination between the client and teams with shared technical dependencies.

The complexity wasn't just geographical. Teams had different responsibilities, communication styles and development practices. I also worked with other project managers and technical leads when dependencies between teams affected delivery.

| Purpose | Tools |
| --- | --- |
| Task management | Project management platform |
| Communication | Slack, Signal |
| Documentation | Google Docs |
| Meetings | Google Meet |
| Scheduling | Google Calendar |
| Design collaboration | Figma |

<Aside label="Delivery framework">

- Weekly sprint planning, twice weekly when needed
- Daily stand-ups
- Sprint grooming and reviews
- Regular client demos
- Technical coordination meetings
- Dependency tracking and resolution
- Central documentation and communication

</Aside>

</Section>

<Section label="09 · Distributed teams" title="Managing cross-cultural collaboration.">

One challenge was agreeing consistent communication expectations across different working cultures. Rather than assume everyone would work the same way, I improved communication practices, clarified responsibilities and created channels where teams could raise questions and resolve issues.

Over time, the teams grew more comfortable working together and coordination became more structured.

</Section>

<Section label="10 · Resources and quality" title="Resource planning and quality management.">

My responsibilities went beyond sprints and stakeholder communication. I managed the project's delivery resources, including working out engineering needs and taking part in recruitment.

</Section>

<Points cols="3">
<Point title="Team building">I identified resource needs from the roadmap and, with technical leads, ran technical and behavioral interviews, evaluated candidates and coordinated onboarding.</Point>
<Point title="Quality assurance">I defined acceptance criteria with QA, reviewed test cases, prioritized bugs, coordinated QA across teams and supported release readiness and handover. When QA staffing changed mid-project, testing kept running.</Point>
<Point title="Requirements and documentation">I worked on PRDs, user stories, acceptance criteria, feature specs, technical clarifications, sprint docs and release plans, linking what the client wanted, what design proposed and what engineering would deliver.</Point>
</Points>

<Section label="11 · Release" title="Release early, then keep improving.">

We released iteratively rather than waiting for every planned feature. Throughout, I coordinated release planning, user validation, client demos and delivery priorities, with Firebase Analytics and Google Analytics supporting product and website analytics.

</Section>

<Points>
<Point label="December 8, 2025" title="Beta release">The first beta, to start validating the new product experience.</Point>
<Point label="Dec 2025 – Dec 2026" title="Iterative development">New features, user feedback, reviews and refinements across several releases.</Point>
<Point label="January 7, 2027" title="Production release">The planned main release, after beta validation and the development cycles that followed.</Point>
</Points>

<Section label="12 · Outcomes" title="A modernized reading ecosystem.">

The project produced a substantially modernized digital ecosystem, with improvements across the core reading experience, accessibility, platform coverage and product functionality.

</Section>

<Points cols="3">
<Point title="A better reader">Customizable typography, themes, offline access, audio playback and Read Along.</Point>
<Point title="More accessible reading">More font and accessibility options for different reading needs.</Point>
<Point title="A new devotional experience">Inspirational Moment: prayer reminders, personal lists, progress tracking and achievements.</Point>
<Point title="A broader platform">A redesigned website and apps across mobile, tablets, TVs and wearables.</Point>
<Point title="A maintainable foundation">Flutter where it fits, native Apple development where it doesn't, and a shared backend.</Point>
</Points>

<Section label="12 · Outcomes" title="What users and the client said.">

Beta users responded well to Inspirational Moment, especially the prayer reminders. The client singled out the smoother reader interactions, which took considerable design and engineering refinement, and accessibility improvements were another important part of what we delivered.

The project has moved through its beta and iterative development phases, with the client satisfied with delivery and handover. The main production release is scheduled for January 7, 2027.

</Section>

<Stats label="In numbers">
<Stat value="3+" label="years">From Discovery, through beta, towards the production release.</Stat>
<Stat value="50+" label="user interviews">Alongside broader feedback from over 200 users.</Stat>
<Stat value="4" label="countries">Engineering teams in Nepal, Ukraine, Brazil and the United States.</Stat>
<Stat value="4" label="platforms">Mobile, web, TV and wearables.</Stat>
</Stats>

<Section label="13 · My role" title="My role and ownership.">

I was involved from the first Discovery sessions through the beta releases and the planned production launch. As Project Manager, I owned the coordination of product requirements, technical delivery, resources, timelines, quality and client communication.

I worked directly with the client and engineering teams so requirements were understood from both the business and the technical side, and managed budgets and resource allocation as requirements evolved and scope grew.

</Section>

<Points cols="5">
<Point title="Product discovery">Research coordination, personas, journeys, requirements and product direction.</Point>
<Point title="Product management">Roadmaps, prioritization, user stories, PRDs and feature decisions.</Point>
<Point title="Technical management">Technical discussions, feasibility, API dependencies and bottlenecks.</Point>
<Point title="Delivery management">Resource planning, recruitment, sprints, QA and release coordination.</Point>
<Point title="Stakeholder management">Client communication, demos, approvals and cross-team coordination.</Point>
</Points>

<Section label="14 · Takeaways" title="What EGW Writings taught me.">

Looking back, the project reinforced three things about product and project management.

</Section>

<Points>
<Point title="Modernizing starts with what works">A redesign isn't a chance to discard everything. Established habits and familiar features can matter as much as new ones.</Point>
<Point title="Technical understanding changes delivery">When an API dependency stalled work, or audio sync exposed limits in the data structure, understanding the problem helped me find a fix and explain it.</Point>
<Point title="Delivery is continuous">Across platforms, teams and stakeholders, the work is keeping product requirements, engineering capability and delivery priorities aligned.</Point>
</Points>

<Quote by="Looking back">

Building products takes more than managing tasks. It takes *understanding people, asking the right technical questions,* making informed decisions and helping teams turn complex requirements into working products.

</Quote>

EGW Writings was an opportunity to bring all of those responsibilities together.
