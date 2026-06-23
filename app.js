const topics = [
  {
    id: "intro",
    lecture: "Lecture 1",
    title: "Introduction and Definitions",
    reading: "Peter Brown, The Rise of Western Christendom",
    problem: "Marginality is not just being outside. It is produced by systems of belonging: legal status, rank, education, religion, and ritual.",
    terms: ["marginality", "center", "agency", "civis", "honestiores", "humiliores", "paideia"],
    sources: ["Lectures/Lecture 01 - Introduction and Definitions.md", "Narrativized Lectures/Lecture 01 - Introduction and Definitions_Narrativized.md"],
    summary: [
      "Roman society drew several lines at once: free/unfree, elite/non-elite, educated/barbarian, civic participant/religious outsider.",
      "Formal inclusion did not erase practical hierarchy. Citizenship could expand while inequality remained.",
      "The course question begins here: what does the center need the margin to be?"
    ],
    examMoves: [
      "Define the category before using it.",
      "Show that one person or group can be inside one system and outside another.",
      "Do not treat marginality as a fixed identity. Treat it as a relation."
    ],
    activity: "Pick one group from later lectures and map it across legal, social, religious, and source-representation axes."
  },
  {
    id: "pagans",
    lecture: "Lecture 3",
    title: "Pagans and Remnants of the Ancient World",
    reading: "Ramsay MacMullen, Christianizing the Roman Empire, chs. 2-3",
    problem: "Paganism was not one religion. It became a category because Christians needed a name for everything outside Christian identity.",
    terms: ["paganus", "do ut des", "polemic", "apologetics", "praxis", "polytheism", "false dichotomy"],
    sources: ["Lectures/Lecture 03 - Pagans and Remnants of the Ancient World.md", "Notion transcript, April 13, 2026"],
    summary: [
      "MacMullen's spongy paganism points to religious flexibility: practice mattered more than belief, and divine relations were often transactional.",
      "The term pagan creates a false unity. It lumps diverse practices into one outsider category.",
      "Christian sources are useful but hostile. They tell us how Christians described, attacked, and replaced older cults."
    ],
    examMoves: [
      "Explain why the category is imposed, not self-chosen.",
      "Use the Hermes prayer or do ut des as evidence for a different religious logic.",
      "Contrast Christian polemic with the diversity of actual practices."
    ],
    activity: "Write three sentences explaining why 'pagan' is a Christian category, then add one example that complicates it."
  },
  {
    id: "donatists",
    lecture: "Lecture 4",
    title: "The Donatist Church and the Apocalyptic Age",
    reading: "Jesse Hoover, The Donatist Church in an Apocalyptic Age, Introduction",
    problem: "The Donatists show how losing a conflict can mean losing your name, your archive, and your right to define yourself.",
    terms: ["Donatist", "traditor", "traditio", "Conference of Carthage", "archive of enemies", "Catholic"],
    sources: ["Lectures/Lecture 04 - The Donatist Church and the Apocalyptic Age.md", "Narrativized Lectures/Lecture 04 - The Donatist Church and the Apocalyptic Age_Narrativized.md"],
    summary: [
      "The opening courtroom exchange is about names. Petilian sees that the trial already names one side Catholic and the other Donatist.",
      "The underlying wound is the Diocletianic persecution and the status of clergy who handed over scriptures.",
      "Hoover's method matters beyond this topic: recover the losing side by reading through hostile labels."
    ],
    examMoves: [
      "Make naming part of the argument, not background detail.",
      "Explain how an imperial process turns a theological dispute into a political outcome.",
      "Show what historians can and cannot recover from a hostile archive."
    ],
    activity: "Turn the Carthage exchange into a thesis about power over language."
  },
  {
    id: "arianism",
    lecture: "Lecture 5",
    title: "What Was Arianism?",
    reading: "Marilyn Dunn, What Was Arianism?",
    problem: "Arianism is a winner's label. Homoian Christianity was not always marginal; it became heresy because power and doctrine shifted.",
    terms: ["Arianism", "Homoian", "homoousios", "Nicaea", "Constantinople 381", "orthodoxy", "heresy"],
    sources: ["Lectures/Lecture 05 - What Was Arianism. Heresy, Homoianism, and the Goths.md", "Narrativized Lectures/Lecture 05 - What Was Arianism. Heresy, Homoianism, and the Goths_Narrativized.md"],
    summary: [
      "The people called Arians did not generally call themselves Arians. The label comes from opponents.",
      "Between 325 and 381, imperial theology changed. What later looks like obvious orthodoxy was contested.",
      "The Goths and successor kingdoms inherited Homoian Christianity before it was legally marginalized by Nicene victory."
    ],
    examMoves: [
      "Avoid treating orthodoxy as inevitable.",
      "Use the timeline from Nicaea to Constantinople to show contingency.",
      "Compare with the Donatists: both cases are about names, power, and surviving evidence."
    ],
    activity: "Make a two-column chart: doctrine as belief vs doctrine as imperial policy."
  },
  {
    id: "law",
    lecture: "Lecture 6",
    title: "The Jews in Roman Imperial Legislation",
    reading: "Amnon Linder, The Jews in Roman Imperial Legislation",
    problem: "Law is normative evidence. It tells us what authorities wanted to regulate, not automatically what everyday life was like.",
    terms: ["normative source", "codex", "re-legislation", "legal exclusion", "religion/ethnicity boundary", "Justinian", "Theodosian Code"],
    sources: ["Lectures/Lecture 06 - The Jews in Roman Imperial Legislation.md", "Video: Reading Roman Law as Historical Evidence"],
    summary: [
      "Linder's archive shows a bureaucracy repeatedly trying to define Jews through legal categories.",
      "A law is not a transparent description of society. A ban may be evidence that the banned thing existed.",
      "Legal codices are later filters. They preserve laws through compilation, selection, and political memory."
    ],
    examMoves: [
      "Say what kind of source a law is before using it as evidence.",
      "Ask what category the law creates or reinforces.",
      "Explain the difference between written law, enforcement, and social practice."
    ],
    activity: "Take one Jewish law and write: what it commands, what behavior it implies, and what it cannot prove."
  },
  {
    id: "pohl",
    lecture: "Lecture 7",
    title: "Disputed Identifications: Jews, Gens, and Gregory",
    reading: "Walter Pohl, Disputed Identifications",
    problem: "In Christian writing, 'Jew' flickers between people, religion, ethnicity, biblical memory, and theological problem.",
    terms: ["gens", "secta haeretica", "spiritual Israel", "Priscus", "Phatyr", "Gregory of Tours", "identification"],
    sources: ["Lectures/Lecture 07 - Disputed Identifications - Jews, Gens, and Gregory.md", "Lectures/Lecture 07 - Activity Handout - Priscus and Phatir.md", "Video: Pohl, Ethnicity, and the Post-Roman West"],
    summary: [
      "The Old Testament makes Jews central to the Christian archive, while Christian theology needs contemporary Jews to be displaced from that centrality.",
      "Gregory's Priscus and Phatyr episode does more than narrate violence. It reveals elite Jewish status, networks, money, and vulnerability.",
      "The category Jew is not stable. It is used differently depending on the argument being made."
    ],
    examMoves: [
      "Use Priscus as evidence against a simple persecution story.",
      "Explain the contradiction: Jews are marginal and central at the same time.",
      "Show how Pohl gives a method for reading identification."
    ],
    activity: "List every social fact we can infer about Priscus, then mark which are evidence and which are inference."
  },
  {
    id: "merovingian",
    lecture: "Lecture 7 video extension",
    title: "Jews in Merovingian Gaul",
    reading: "Gregory of Tours, Ten Books of History, VI.17",
    problem: "Jewish life in Merovingian Gaul was not one continuous story of exclusion. Priscus forces us to see wealth, status, networks, and danger together.",
    terms: ["Merovingian", "Gaul", "Clovis", "Chilperic", "spiritual kinship", "sanctuary", "no glass ceiling"],
    sources: ["Notion transcript, June 1, 2026", "Video: Jews in Merovingian Gaul"],
    summary: [
      "Merovingian Gaul gives the political setting: Franks, Clovis, Catholic kingship, and Gregory's ecclesiastical history.",
      "Priscus is wealthy, connected to the king, linked to Marseille, and probably elite enough to carry a sword.",
      "The violent episode matters because it is exceptional. Long coexistence often leaves fewer traces than crisis."
    ],
    examMoves: [
      "Use the man-bites-dog principle: chronicles preserve disruptions, not normal coexistence.",
      "Do not flatten Jews into one social position.",
      "Use geography and networks as evidence."
    ],
    activity: "Write a paragraph beginning: 'Priscus matters because he breaks the stereotype that...'"
  },
  {
    id: "slavery",
    lecture: "Lecture 8",
    title: "Slaves and Serfs",
    reading: "Alice Rio, Slavery After Rome, Introduction",
    problem: "Unfreedom is not one stable institution. Rio asks what the status allows powerful people to do.",
    terms: ["servus", "colonus", "mancipium", "serfdom", "social death", "weregild", "local dependence"],
    sources: ["Lectures/Lecture 08 - Slaves and Serfs - The Flexible Boundaries of Marginality.md", "Notion transcript, June 8, 2026", "Video: Beyond Boundaries"],
    summary: [
      "The old evolution story from Roman slavery to medieval serfdom is too neat.",
      "The same legal term may mean different things across regions and centuries.",
      "Rio's key method is practical: ask what unfreedom lets someone do to another person's body, labor, family, or property."
    ],
    examMoves: [
      "Separate legal status from lived experience.",
      "Use social death carefully: it means blocked social bonds and dependence on the owner.",
      "Explain why silence in the sources is itself evidence of power."
    ],
    activity: "Compare free poor tenant, serf, and slave by rights, vulnerability, and source visibility."
  },
  {
    id: "gender-disability",
    lecture: "Lecture 9",
    title: "Gender, Disability, and Unhaelu",
    reading: "Karen Bruce Wallace, Intersections of Gender and Disability",
    problem: "Modern disability categories open questions, but the medieval term unhaelu does not map neatly onto modern disability.",
    terms: ["unhaelu", "hal", "intersection", "hagiography", "gender", "strategic resource", "category problem"],
    sources: ["Lectures/Lecture 09 - Gender, Disability, and Unhaelu in Early Medieval England.md", "Video: Unwhole Women and Unhaelu"],
    summary: [
      "Unhaelu means compromised wholeness, not simply disability, illness, or impairment.",
      "Gender and status change how unhaelu is experienced and represented.",
      "The methodological lesson repeats the course pattern: do not paste modern categories onto medieval evidence."
    ],
    examMoves: [
      "Define unhaelu before comparing it to disability.",
      "Show how gender changes the social meaning of bodily or spiritual vulnerability.",
      "Keep modern framework and medieval vocabulary separate."
    ],
    activity: "Write one sentence that uses disability studies as a question, not as an answer."
  }
];

const videos = [
  {
    title: "Unwhole Women: Gender, Disability, and Unhaelu",
    file: "./media/unwhole-women.mp4",    connects: "Final lecture - gender, disability, and unhaelu",
    watchFor: ["unhaelu as un-wholeness", "gendered vulnerability", "hagiography as source type", "modern disability categories used carefully"],
    examUse: "Start here for the final lecture. Use this for essays about bodies, gender, source categories, and why modern analytical terms must be tested against medieval vocabulary."
  },
  {
    title: "Reading Roman Law as Historical Evidence",
    file: "./media/linder-roman-law.mp4",    connects: "Lecture 6 - Linder and Roman imperial legislation",
    watchFor: ["Law as normative evidence", "legal category-making", "codices as later filters", "Jewish exclusion as a legal process"],
    examUse: "Use this for any essay about law, source type, and the difference between regulation and reality."
  },
  {
    title: "Pohl, Ethnicity, and the Post-Roman West",
    file: "./media/pohl-ethnicity.mp4",    connects: "Lecture 7 - identification, ethnicity, Jews, and Gregory",
    watchFor: ["ethnicity as signs", "Roman/barbarian classification", "Old Testament models", "identity through the other"],
    examUse: "Use this to avoid simplistic identity language. It helps with essays on Jews, gens, and Christian classification."
  },
  {
    title: "Jews in Merovingian Gaul",
    file: "./media/jews-merovingian.mp4",    connects: "June 1 lecture - Gregory, Priscus, Phatyr, and elite Jewish networks",
    watchFor: ["Merovingian geography", "Clovis and Catholic kingship", "Priscus as financier", "violence as exceptional evidence"],
    examUse: "Use this as the best concrete case against a flat story of medieval Jewish marginality."
  },
  {
    title: "Beyond Boundaries: Slavery, Serfdom, and Unfreedom",
    file: "./media/slavery-unfreedom.mp4",    connects: "Lecture 8 - Alice Rio and the problem of unfreedom",
    watchFor: ["Roman slavery vs medieval serfdom", "local dependence", "terminology that shifts", "what power lets people do"],
    examUse: "Use this for essays on category instability, legal status, labor, and silence in the sources."
  },
  {
    title: "Midterm Video Position Paper Explainer",
    file: "./media/midterm-video-position-paper.mp4",    connects: "Assignment skills that also help exam writing",
    watchFor: ["focused argument", "page references", "opposing view", "honest doubt", "AI as preparation"],
    examUse: "Use this as a writing-method video: it teaches the shape of an argument even though it was made for the midterm."
  }
];

const terms = [
  ["method", "Center", "The group or institution with the power to define normality, preserve records, and label others."],
  ["method", "Margin", "A position created by relation to the center. It may be legal, social, religious, economic, or textual."],
  ["method", "Agency", "A group's capacity to act, resist, adapt, negotiate, or shape outcomes, even under constraint."],
  ["method", "Normative source", "A source that says what should happen. Laws and canons are normative; they are not simple descriptions of daily life."],
  ["method", "Hostile archive", "Evidence about a group preserved mainly by enemies, rivals, judges, or authorities."],
  ["religion", "paganus", "Originally linked to village or countryside; in Christian usage it becomes a broad label for non-Christian practices."],
  ["religion", "do ut des", "Latin for 'I give so that you give.' A useful phrase for transactional religious practice."],
  ["religion", "Homoian", "A Christian position saying the Son is like the Father, avoiding Nicene 'same substance' language."],
  ["religion", "homoousios", "The Nicene term meaning 'of the same substance.' It became a test of orthodoxy."],
  ["religion", "traditor", "A Christian who handed over scriptures during persecution. Central to the Donatist conflict."],
  ["jews", "gens", "A people or nation. In Christian writing, Jews can be described as gens, religion, or heretical group depending on the argument."],
  ["jews", "spiritual Israel", "Christian claim that the Church inherits Israel's scriptural role, leaving contemporary Jews in a contested position."],
  ["jews", "Priscus", "A wealthy Jewish financier in Gregory of Tours whose story reveals status, networks, vulnerability, and violence."],
  ["jews", "spiritual kinship", "A non-biological bond created through Christian rituals such as baptism and godparenthood."],
  ["unfreedom", "servus", "Latin term for slave or unfree man. Its practical meaning changes by region and period."],
  ["unfreedom", "colonus", "A tenant or dependent agricultural worker. Not automatically the same as a slave."],
  ["unfreedom", "mancipium", "A dependent person treated as transferable property in some legal contexts."],
  ["unfreedom", "social death", "A condition in which normal social bonds and public standing are blocked or controlled by an owner."],
  ["unfreedom", "weregild", "Compensation for injury or death. For an enslaved person, compensation goes to the owner, not the family."],
  ["body", "unhaelu", "Old English category of un-wholeness: physical, mental, spiritual, social, or moral impairment."],
  ["body", "hal", "Old English root meaning whole or healthy, important for understanding unhaelu."]
].map(([category, term, answer]) => ({ category, term, answer }));

const activities = [
  {
    id: "category",
    title: "Category Autopsy",
    prompt: "Take one label from the course and dissect who benefits from it.",
    steps: [
      "Choose one label: pagan, Donatist, Arian, Jew, slave, serf, disabled.",
      "Write who uses the label and whether the group would use it for itself.",
      "Identify what the label hides.",
      "End with a sentence: 'This label is useful because..., but dangerous because...'"
    ],
    quote: "A category is never just a word. It is a tool."
  },
  {
    id: "source",
    title: "Source-Type Drill",
    prompt: "Practice using evidence without overclaiming.",
    steps: [
      "Pick one source type: law, sermon, hagiography, history, epistle, scholarship.",
      "Write one thing this source can show well.",
      "Write one thing it cannot prove on its own.",
      "Add one sentence explaining how you would combine it with another source."
    ],
    quote: "The first question is not 'what happened?' It is 'what kind of evidence is this?'"
  },
  {
    id: "counter",
    title: "Counterargument Upgrade",
    prompt: "Make a simple argument more exam-ready by complicating it.",
    steps: [
      "Write a simple claim, for example: 'Jews were marginalized in early medieval Gaul.'",
      "Add evidence that supports it.",
      "Add evidence that complicates it, such as Priscus' wealth and royal connections.",
      "Rewrite the claim so it can hold both pieces of evidence."
    ],
    quote: "A good answer does not avoid difficult evidence. It absorbs it."
  },
  {
    id: "compare",
    title: "Comparison Ladder",
    prompt: "Build an answer by comparing two cases.",
    steps: [
      "Choose two cases: Donatists and Homoians, Jews and slaves, pagans and crypto-pagans.",
      "State what they have in common.",
      "State the most important difference.",
      "Explain why the comparison changes the meaning of marginality."
    ],
    quote: "Comparison is not decoration. It is how you sharpen the argument."
  }
];

const state = {
  currentTopicId: "intro",
  termCategory: "all",
  activityId: "category",
  tourIndex: 0,
  tourActive: false
};

const storageKey = "minorities-exam-prep-outline-v1";
const tourSteps = [
  {
    view: "landing",
    target: "[data-tour-target='intro']",
    title: "Start with the purpose",
    body: "This first page explains the point of the site: turn course material into usable exam arguments."
  },
  {
    view: "home",
    target: "[data-tour-target='start-actions']",
    title: "Choose a route",
    body: "Students can start from a topic or jump straight into building an answer. Either route leads back to evidence."
  },
  {
    view: "topics",
    target: "#topic-detail",
    title: "Study by problem",
    body: "Each topic gives a summary, exam moves, terms, and a practice activity. It is organized around what an essay needs to do."
  },
  {
    view: "videos",
    target: "#video-grid",
    title: "Watch with a task",
    body: "The video page tells students what to watch for and how each video can be used in an essay."
  },
  {
    view: "terms",
    target: "#term-board",
    title: "Turn words into arguments",
    body: "Terms are not just definitions. Click cards to see how a term should function inside an answer."
  },
  {
    view: "answer",
    target: ".builder",
    title: "Build the essay",
    body: "The Answer Lab converts a question into a thesis, evidence chain, counterargument, and final checklist."
  },
  {
    view: "activities",
    target: "#activity-panel",
    title: "Practice the moves",
    body: "Activities train the core habits: classify sources, complicate claims, compare cases, and separate evidence from inference."
  }
];

function switchView(viewId) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === viewId);
  });
  document.querySelectorAll("[data-view-link]").forEach((link) => {
    link.classList.toggle("active", link.dataset.viewLink === viewId);
  });
  const viewUrl = viewId === "landing" ? `${location.pathname}${location.search}` : `#${viewId}`;
  history.replaceState(null, "", viewUrl);
  if (state.tourActive) {
    requestAnimationFrame(updateTourHighlight);
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function wireReactiveCards(root = document) {
  root.querySelectorAll("[data-reactive-card]").forEach((card) => {
    delete card.dataset.reactiveCard;
    card.style.transform = "";
  });
}

function loadArtworkPanels() {
  const frames = [...document.querySelectorAll("[data-artwork-panel]")];
  if (!frames.length) return;

  const revealPanels = () => {
    document.body.classList.add("has-artwork");
    frames.forEach((frame) => {
      const img = frame.querySelector("img[data-artwork-src]");
      if (img && !img.src) {
        img.src = img.dataset.artworkSrc;
      }
      frame.hidden = false;
    });
    wireReactiveCards();
  };

  const hidePanels = () => {
    document.body.classList.remove("has-artwork");
    frames.forEach((frame) => {
      frame.hidden = true;
    });
  };

  const firstImage = frames[0].querySelector("img[data-artwork-src]");
  if (!firstImage) {
    hidePanels();
    return;
  }

  const probe = new Image();
  probe.onload = revealPanels;
  probe.onerror = hidePanels;
  probe.src = firstImage.dataset.artworkSrc;

  if (probe.complete && probe.naturalWidth > 0) {
    revealPanels();
  }
}

function clearTourHighlight() {
  document.querySelectorAll(".tour-highlight").forEach((item) => {
    item.classList.remove("tour-highlight");
  });
}

function updateTourHighlight() {
  clearTourHighlight();
  if (!state.tourActive) return;
  const step = tourSteps[state.tourIndex];
  const target = document.querySelector(step.target);
  if (target) {
    target.classList.add("tour-highlight");
    target.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}

function showTourStep() {
  const step = tourSteps[state.tourIndex];
  switchView(step.view);
  document.querySelector("#tour-progress").textContent = `Step ${state.tourIndex + 1} of ${tourSteps.length}`;
  document.querySelector("#tour-title").textContent = step.title;
  document.querySelector("#tour-body").textContent = step.body;
  document.querySelector("#tour-next").textContent = state.tourIndex === tourSteps.length - 1 ? "Finish" : "Next";
  document.querySelector("#tour-overlay").hidden = false;
  requestAnimationFrame(updateTourHighlight);
}

function startTour() {
  state.tourActive = true;
  state.tourIndex = 0;
  showTourStep();
}

function closeTour(finalView = null) {
  state.tourActive = false;
  document.querySelector("#tour-overlay").hidden = true;
  clearTourHighlight();
  if (finalView) switchView(finalView);
}

function formatSource(source) {
  if (/^Video:/i.test(source)) return source.replace(/^Video:\s*/i, "Video — ");
  if (/^Notion transcript/i.test(source)) return source;
  let label = source.split("/").pop().replace(/\.md$/i, "");
  const narrativized = /_Narrativized$/i.test(label);
  label = label.replace(/_Narrativized$/i, "").replace(/\s-\s/g, " — ").trim();
  return narrativized ? `${label} (narrativized)` : label;
}

function renderTopics(filtered = topics) {
  const list = document.querySelector("#topic-list");
  list.innerHTML = filtered.map((topic) => `
    <button class="topic-button ${topic.id === state.currentTopicId ? "active" : ""}" data-topic-id="${topic.id}">
      <strong>${topic.title}</strong>
      <span>${topic.lecture} | ${topic.reading}</span>
    </button>
  `).join("");

  if (!filtered.some((topic) => topic.id === state.currentTopicId) && filtered.length) {
    state.currentTopicId = filtered[0].id;
  }

  const topic = topics.find((item) => item.id === state.currentTopicId) || filtered[0] || topics[0];
  document.querySelector("#topic-detail").innerHTML = `
    <p class="course-line">${topic.lecture}</p>
    <h2>${topic.title}</h2>
    <div class="tag-row">${topic.terms.map((term) => `<span class="tag">${term}</span>`).join("")}</div>
    <p><strong>Exam problem:</strong> ${topic.problem}</p>
    <div class="source-row">${topic.sources.map((source) => `<span class="source-pill">${formatSource(source)}</span>`).join("")}</div>
    <div class="detail-grid">
      <section class="mini-block">
        <h3>Summary</h3>
        <ul>${topic.summary.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>
      <section class="mini-block">
        <h3>Exam moves</h3>
        <ul>${topic.examMoves.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>
      <section class="mini-block">
        <h3>Practice activity</h3>
        <p>${topic.activity}</p>
      </section>
      <section class="mini-block">
        <h3>Fast thesis pattern</h3>
        <p>Although <strong>${topic.title}</strong> can look like a narrow case, it is really about how categories are made, preserved, and contested through power.</p>
      </section>
    </div>
  `;
  wireReactiveCards(document.querySelector("#topics"));
}

function renderVideos() {
  document.querySelector("#video-grid").innerHTML = videos.map((video, index) => `
    <article class="video-card">
      <div class="video-poster" aria-hidden="true">
        <span>${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="video-body">
        <p class="course-line">${video.connects}</p>
        <h2>${video.title}</h2>
        <p>${video.examUse}</p>
        <div class="mini-block">
          <h3>Watch for</h3>
          <ul>${video.watchFor.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div class="watch-row">
          <button data-video-index="${index}">Play here</button>
          <a href="${video.file}" target="_blank" rel="noreferrer">Open file</a>
        </div>
      </div>
    </article>
  `).join("");
  wireReactiveCards(document.querySelector("#videos"));
}

function renderTerms() {
  const categories = ["all", ...new Set(terms.map((term) => term.category))];
  document.querySelector("#term-filter").innerHTML = categories.map((category) => `
    <button class="${category === state.termCategory ? "active" : ""}" data-term-category="${category}">
      ${category}
    </button>
  `).join("");

  const visible = state.termCategory === "all" ? terms : terms.filter((term) => term.category === state.termCategory);
  document.querySelector("#term-board").innerHTML = visible.map((term) => `
    <article class="term-card cat-${term.category}">
      <p class="course-line">${term.category}</p>
      <h2>${term.term}</h2>
      <p class="definition">${term.answer}</p>
    </article>
  `).join("");
  wireReactiveCards(document.querySelector("#terms"));
}

function renderActivities() {
  document.querySelector("#activity-tabs").innerHTML = activities.map((activity) => `
    <button class="${activity.id === state.activityId ? "active" : ""}" data-activity-id="${activity.id}">
      ${activity.title}
    </button>
  `).join("");
  const activity = activities.find((item) => item.id === state.activityId) || activities[0];
  document.querySelector("#activity-panel").innerHTML = `
    <p class="course-line">${activity.title}</p>
    <h2>${activity.prompt}</h2>
    <blockquote>${activity.quote}</blockquote>
    <ol>${activity.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
  `;
  wireReactiveCards(document.querySelector("#activities"));
}

function outlineText() {
  const question = document.querySelector("#essay-question").value.trim();
  const thesis = document.querySelector("#essay-thesis").value.trim();
  const evidence = document.querySelector("#essay-evidence").value.trim();
  const counter = document.querySelector("#essay-counter").value.trim();
  return [
    "EXAM ANSWER OUTLINE",
    "",
    `Question/topic: ${question || "[add question]"}`,
    "",
    `Thesis: ${thesis || "[add thesis]"}`,
    "",
    `Evidence chain:\n${evidence || "[add evidence]"}`,
    "",
    `Counterargument / complication:\n${counter || "[add counterargument]"}`,
    "",
    "Final check: define the category, name the source type, separate evidence from inference, and return to the course question."
  ].join("\n");
}

function saveOutline() {
  const payload = {
    question: document.querySelector("#essay-question").value,
    thesis: document.querySelector("#essay-thesis").value,
    evidence: document.querySelector("#essay-evidence").value,
    counter: document.querySelector("#essay-counter").value
  };
  localStorage.setItem(storageKey, JSON.stringify(payload));
  document.querySelector("#outline-preview").textContent = outlineText();
}

function loadOutline() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    document.querySelector("#essay-question").value = saved.question || "";
    document.querySelector("#essay-thesis").value = saved.thesis || "";
    document.querySelector("#essay-evidence").value = saved.evidence || "";
    document.querySelector("#essay-counter").value = saved.counter || "";
  } catch {
    localStorage.removeItem(storageKey);
  }
  saveOutline();
}

document.addEventListener("click", async (event) => {
  const viewLink = event.target.closest("[data-view-link]");
  if (viewLink) {
    event.preventDefault();
    switchView(viewLink.dataset.viewLink);
  }

  if (event.target.closest("#start-tour")) {
    startTour();
  }

  if (event.target.closest("#tour-next")) {
    if (state.tourIndex === tourSteps.length - 1) {
      closeTour("home");
    } else {
      state.tourIndex += 1;
      showTourStep();
    }
  }

  if (event.target.closest("#tour-skip")) {
    closeTour("home");
  }

  const topicButton = event.target.closest("[data-topic-id]");
  if (topicButton) {
    state.currentTopicId = topicButton.dataset.topicId;
    renderTopics(getFilteredTopics());
  }

  const videoButton = event.target.closest("[data-video-index]");
  if (videoButton) {
    const video = videos[Number(videoButton.dataset.videoIndex)];
    document.querySelector("#modal-title").textContent = video.title;
    const player = document.querySelector("#modal-video");
    player.src = video.file;
    document.querySelector("#video-modal").showModal();
  }

  const closeButton = event.target.closest("#close-video");
  if (closeButton) {
    const player = document.querySelector("#modal-video");
    player.pause();
    player.removeAttribute("src");
    player.load();
    document.querySelector("#video-modal").close();
  }

  const categoryButton = event.target.closest("[data-term-category]");
  if (categoryButton) {
    state.termCategory = categoryButton.dataset.termCategory;
    renderTerms();
  }

  const revealButton = event.target.closest("[data-reveal-term]");
  if (revealButton) {
    revealButton.closest(".term-card").classList.toggle("revealed");
  }

  const activityButton = event.target.closest("[data-activity-id]");
  if (activityButton) {
    state.activityId = activityButton.dataset.activityId;
    renderActivities();
  }

  if (event.target.closest("#copy-outline")) {
    const text = outlineText();
    await navigator.clipboard.writeText(text);
    document.querySelector("#outline-preview").textContent = `${text}\n\nCopied.`;
  }

  if (event.target.closest("#clear-outline")) {
    localStorage.removeItem(storageKey);
    document.querySelectorAll("#essay-question, #essay-thesis, #essay-evidence, #essay-counter").forEach((field) => {
      field.value = "";
    });
    saveOutline();
  }
});

function getFilteredTopics() {
  const value = document.querySelector("#topic-search").value.trim().toLowerCase();
  if (!value) return topics;
  return topics.filter((topic) => [
    topic.title,
    topic.lecture,
    topic.reading,
    topic.problem,
    topic.terms.join(" "),
    topic.summary.join(" "),
    topic.examMoves.join(" ")
  ].join(" ").toLowerCase().includes(value));
}

document.querySelector("#topic-search").addEventListener("input", () => {
  renderTopics(getFilteredTopics());
});

document.querySelectorAll("#essay-question, #essay-thesis, #essay-evidence, #essay-counter").forEach((field) => {
  field.addEventListener("input", saveOutline);
});

document.querySelector("#video-modal").addEventListener("click", (event) => {
  if (event.target.id === "video-modal") {
    document.querySelector("#close-video").click();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.tourActive) {
    closeTour("home");
  }
});

renderTopics();
renderVideos();
renderTerms();
renderActivities();
loadOutline();
loadArtworkPanels();
wireReactiveCards();

const initialView = location.hash?.replace("#", "") || "landing";
if (document.getElementById(initialView)) {
  switchView(initialView);
} else {
  switchView("landing");
}
