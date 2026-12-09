---
# Copy this file to content/case-studies/<slug>.md (the file name is the URL).
# Files starting with "_" are never published. Full guide: docs/case-studies.md
title: "Project name"
headline: "Project name is a *short accent phrase* that says what it does and for whom."
summary: "Two or three sentences for the Project overview: who it's for, what was made, and on which platforms."
client: "Client name"
industry: "Industry"
role: "What the team did"
platforms: "Mobile, web"
year: ""
cover: "cover"
order: 10
tags:
  - Tag
---

{/* Images go in public/case-studies/<slug>/. Name them as the src values below; the extension is optional. */}

{/* 1. Hero mosaic: photo, note, tall phone, two more tiles (filled column by column). */}

<Gallery layout="bento" caption="One line about what these images show.">
<Shot src="hero-photo" alt="Describe the photo" />
<Note tag="Short tag" meta="Small meta">

One sentence that sums up the product.

</Note>
<Shot src="hero-phone" frame="phone" tall alt="Describe the screen" />
<Shot src="hero-desktop" frame="screen" alt="Describe the screen" />
<Shot src="hero-detail" alt="Describe the image" />
</Gallery>

{/* 2. The problem, with what you did on the side. */}

<Section label="The challenge" title="One sentence that names the problem.">

Two short paragraphs: the situation, and what people needed.

### Solution

One paragraph on the answer, in plain words.

<Aside label="What we did">

- One line per piece of work
- Start each with a verb

</Aside>

</Section>

{/* 3. The big idea as three or four short points. */}

<Points>
<Point title="Idea one">One line.</Point>
<Point title="Idea two">One line.</Point>
<Point title="Idea three">One line.</Point>
</Points>

<Quote by="Where the insight came from">

The one sentence a reader should remember, with *the key words* in the accent colour.

</Quote>

{/* 4. One chapter per feature area: section, a row of screens, then what each screen does. Repeat. */}

<Section label="01 · Feature area" title="What this part of the product does for people.">

One paragraph.

</Section>

<Gallery layout="row" frame="phone" caption="A line under the screens.">
<Shot src="feature-one" label="Step one" alt="Describe the screen" />
<Shot src="feature-two" label="Step two" alt="Describe the screen" />
<Shot src="feature-three" label="Step three" alt="Describe the screen" />
</Gallery>

<Points>
<Point title="What it does">One or two lines.</Point>
<Point title="What it does">One or two lines.</Point>
<Point title="What it does">One or two lines.</Point>
</Points>

{/* 5. Charts, diagrams, research: plain frame, never cropped. */}

<Section label="Results" title="What changed.">

One paragraph on the outcome.

</Section>

<Gallery frame="plain" cols="2">
<Shot src="chart-retention" label="Retention" caption="What the chart shows, in one line." alt="Describe the chart" />
<Shot src="chart-usage" label="Usage" caption="What the chart shows, in one line." alt="Describe the chart" />
</Gallery>

{/* 6. How it was delivered, as steps. */}

<Points cols="4">
<Point label="Discover" title="Step title">What happened.</Point>
<Point label="Define" title="Step title">What happened.</Point>
<Point label="Design" title="Step title">What happened.</Point>
<Point label="Deliver" title="Step title">What happened.</Point>
</Points>

{/* 7. The numbers. */}

<Stats label="In numbers">
<Stat value="3×" label="faster">What the number measures.</Stat>
<Stat value="50k+" label="users">What the number measures.</Stat>
</Stats>
