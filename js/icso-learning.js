(() => {
  "use strict";

  const STORE_KEY = "princehacky-icso-learning-v1";
  const emptyProgress = { revisedLessons: [], reviewedMistakes: [], completedSessions: [], bestQuiz: null };
  let progress = loadProgress();

  function loadProgress() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!parsed || typeof parsed !== "object") return { ...emptyProgress };
      return {
        revisedLessons: Array.isArray(parsed.revisedLessons) ? parsed.revisedLessons : [],
        reviewedMistakes: Array.isArray(parsed.reviewedMistakes) ? parsed.reviewedMistakes : [],
        completedSessions: Array.isArray(parsed.completedSessions) ? parsed.completedSessions : [],
        bestQuiz: Number.isFinite(parsed.bestQuiz) ? parsed.bestQuiz : null
      };
    } catch (error) {
      return { ...emptyProgress };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(progress));
    } catch (error) {
      announce("Progress could not be saved in this browser. Check browser storage settings.");
    }
    updateDashboard();
    updateBestScore();
    updateMistakeCount();
  }

  function announce(message) {
    const live = document.getElementById("lesson-progress-message");
    if (live) live.textContent = message;
  }

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const lessons = [
    {
      id: 1, group: "computer", title: "Fundamentals of Computer", score: "10/10",
      summary: "A computer accepts data, processes it using instructions, produces information and stores results. Learn the difference between hardware and software, the CPU, input/output devices, algorithms and flowcharts.",
      points: [
        "Hardware is the physical part of a computer. Software is the set of programs and instructions.",
        "The CPU processes instructions. The Control Unit coordinates operations and the ALU performs arithmetic and logical work.",
        "An algorithm is a finite, ordered set of steps to solve a problem. A flowchart displays those steps using standard symbols.",
        "Common symbols: oval for start/end, rectangle for process, parallelogram for input/output, diamond for decision, hexagon for preparation and a pentagon for an off-page connector."
      ],
      tip: "Remember the flowchart symbols by their job: process = rectangle, decision = diamond, preparation = hexagon."
    },
    {
      id: 2, group: "computer", title: "Memory and Storage Devices", score: "9/10",
      summary: "Memory holds data and instructions. Primary memory supports active work, while secondary storage keeps files for later use.",
      points: [
        "RAM is volatile. Its contents are lost when power is switched off. ROM is non-volatile.",
        "HDDs store data magnetically using moving parts. SSDs and memory cards use flash memory.",
        "CDs and DVDs are optical storage. A DVD is not a hard disk drive.",
        "Capacity is commonly measured in bytes and larger units such as KB, MB, GB and TB."
      ],
      tip: "HDD = magnetic disk. CD/DVD = optical disk. Memory card and SSD = flash memory."
    },
    {
      id: 3, group: "computer", title: "Evolution of Computers", score: "10/10",
      summary: "Computer generations are linked to the main technology used to build their electronic circuits.",
      points: [
        "First generation: vacuum tubes. These computers were large, produced much heat and used substantial electricity.",
        "Second generation: transistors. They were smaller and more reliable than vacuum-tube computers.",
        "Third generation: integrated circuits (ICs). Many electronic components were combined on a chip.",
        "Fourth generation: microprocessors. Personal computers became smaller and more accessible.",
        "Modern developments include artificial intelligence, connected devices and powerful mobile computers."
      ],
      tip: "Memorise the core order: Vacuum tubes → Transistors → ICs → Microprocessors."
    },
    {
      id: 4, group: "computer", title: "Windows 11", score: "10/10",
      summary: "Windows 11 provides the desktop, Start menu, taskbar, Settings and tools for managing files and system tasks.",
      points: [
        "The Power User menu opens with Win + X and provides shortcuts to system administration and troubleshooting tools.",
        "Win + R opens the Run dialog. Win + D shows the desktop.",
        "Win + A opens Quick Settings in Windows 11. Some school material may use the older term Action Center.",
        "Use File Explorer to browse folders, copy, move, rename and search for files."
      ],
      tip: "Practise shortcuts as pairs: Win + R = Run, Win + D = Desktop, Win + X = Power User menu."
    },
    {
      id: 5, group: "computer", title: "MS Word 2016", score: "8/10",
      summary: "Word 2016 is a word-processing program. Your earlier test showed that Mail Merge needs extra revision.",
      points: [
        "Mail Merge combines a main document with a recipient list to create personalised letters, labels or messages.",
        "The Mail Merge wizard starts by choosing the document type. Then select or create the recipient list and insert merge fields.",
        "Match Fields connects column names in the recipient list with the fields Word expects.",
        "The Layout tab's Arrange group includes commands such as Align, Group and Wrap Text for objects."
      ],
      tip: "Mail Merge order: choose document type → choose recipients → insert fields → preview → finish and merge."
    },
    {
      id: 6, group: "computer", title: "MS PowerPoint 2016", score: "9/10",
      summary: "PowerPoint builds slide presentations. Learn Slide Master, themes, hyperlinks, actions, handouts and custom slide shows.",
      points: [
        "Slide Master controls the common design and layout for slides that use a particular master.",
        "A hyperlink connects to a webpage, file, email address or another place in the presentation. ScreenTip displays hover text.",
        "A Custom Slide Show presents a selected subset of slides.",
        "To make a Custom Slide Show the show used by F5, open Slide Show → Set Up Slide Show, choose the custom show under Show slides and confirm.",
        "In Handout Master view, use the Page Setup group for handout page setup options."
      ],
      tip: "ScreenTip = hover message. Custom Slide Show = selected slides. Slide Master = shared slide design."
    },
    {
      id: 7, group: "computer", title: "Introduction to MS Excel 2016", score: "9/10",
      summary: "Excel stores data in worksheets and uses formulas, functions, charts, sorting and filters to analyse it.",
      points: [
        "A formula begins with =. SUM adds values and AVERAGE calculates their arithmetic mean.",
        "The Name Box shows the active cell address or a named range. The Formula Bar shows or edits the active cell's contents.",
        "Sorting changes the order of records. Filtering shows only records that match conditions.",
        "A Timeline is a date-based filter for PivotTables and related PivotChart reports.",
        "Ctrl + Q opens Quick Analysis. Alt + Q opens the Search / Tell Me box."
      ],
      tip: "Timeline = date filtering. Ctrl + Q = Quick Analysis. Alt + Q = Search."
    },
    {
      id: 8, group: "computer", title: "HTML, CSS and Scratch", score: "10/10",
      summary: "HTML structures a webpage, CSS styles it and Scratch uses visual blocks to control sprites and animations.",
      points: [
        "A basic HTML page uses html, head, title and body elements. A comment is written between <!-- and --> and is not displayed as page content.",
        "The br element starts a new line. The sup element displays superscript text, such as the letters in 7th.",
        "CSS uses font-family for typeface, font-size for text size and color for text colour.",
        "Scratch Looks blocks control appearance. Motion blocks move sprites. The next costume block belongs to Looks."
      ],
      tip: "HTML = structure. CSS = appearance. Scratch Looks = sprite appearance."
    },
    {
      id: 9, group: "computer", title: "Networking and Cyber Safety", score: "9/10",
      summary: "Networks connect devices so they can exchange data and share resources. Cyber safety protects devices, accounts and information.",
      points: [
        "A modem helps connect a network to an internet service. A firewall monitors and filters network traffic using security rules.",
        "Encryption changes readable information into a protected form. Decryption changes it back into readable information.",
        "A broadcast network sends data from one node so the other nodes on that network receive it.",
        "Use strong unique passwords, multi-factor authentication and software updates. Check links and sender details before sharing information.",
        "Phishing messages try to trick people into revealing private information or opening unsafe links."
      ],
      tip: "Modem = connection. Firewall = traffic protection. Encryption = make data unreadable without the key."
    },
    {
      id: 10, group: "ai", title: "Artificial Intelligence and Robotics", score: "Next lesson",
      summary: "This is the next chapter to study. It connects computer systems with tasks such as recognising patterns, making predictions and controlling machines.",
      points: [
        "Artificial intelligence is the field of building systems that perform tasks associated with human intelligence, such as recognising patterns or generating responses.",
        "Machine learning finds patterns in data. Recommendation systems use signals such as viewing or listening history to suggest relevant items.",
        "A robot is a programmable machine that uses components such as sensors, controllers and actuators.",
        "Degree of freedom means an independent movement a robot or joint can make.",
        "Review real examples of AI apps, robotics, sensors and automation. Distinguish an AI feature from the device or app that provides it."
      ],
      tip: "Degree of freedom = an independent movement, not the number of sensors."
    },
    {
      id: 11, group: "ai", title: "Latest Developments in Information Technology", score: "Next lesson",
      summary: "This chapter covers changes in digital devices, software, apps and the ways people use connected technology.",
      points: [
        "Recognise examples of cloud services, online collaboration, video meetings and digital productivity tools.",
        "Distinguish application software, which helps users complete tasks, from utility software, which maintains or protects a computer.",
        "Identify common devices and services by what they do. Do not rely on a logo alone.",
        "For current technology examples, learn the purpose, benefits and limitations rather than memorising only brand names.",
        "Check the date and source of a claim when a question mentions a recent development."
      ],
      tip: "Application software helps you do a task. Utility software helps maintain, manage or protect the system."
    }
  ];

  const mistakes = [
    { q: 3, topic: "Clock angles", selected: "D · 180°", correct: "A · 165°", answer: "165°", lesson: "Logical Reasoning", why: "At 11:45, the minute hand is at 270° and the hour hand is at 352.5°. The smaller angle is 82.5°. At 12:15, the hands are at 90° and 7.5°, so the smaller angle is also 82.5°. Add them: 82.5° + 82.5° = 165°.", tip: "The minute hand moves 6° per minute. The hour hand moves 0.5° per minute." },
    { q: 4, topic: "Figure analogy", selected: "B", correct: "A", answer: "Option A", lesson: "Logical Reasoning", why: "The relationship between figures (1) and (2) is a left-right mirror change. Apply the same reflection to figure (4). Check the position and fill of every symbol, not only the centre arrow.", tip: "For a vertical mirror, swap left and right while keeping top and bottom positions." },
    { q: 9, topic: "Family relationships", selected: "D · Data inadequate", correct: "B · Mother", answer: "Mother", lesson: "Logical Reasoning", why: "Abhay's father's father-in-law is the father of Abhay's mother. That person is Abhay's maternal grandfather. His only daughter is Abhay's mother.", tip: "Turn long family sentences into a small family tree, one relationship at a time." },
    { q: 12, topic: "Flowchart symbols", selected: "D · Parallelogram", correct: "B · Hexagon", answer: "Hexagon · Preparation", lesson: "Computer Science · Fundamentals", why: "The hexagon is the preparation or initialisation symbol. A parallelogram represents input or output, not preparation.", tip: "Preparation = hexagon. Input/output = parallelogram. Decision = diamond." },
    { q: 25, topic: "Excel Timeline", selected: "A", correct: "B", answer: "Timeline", lesson: "Computer Science · Excel 2016", why: "The Timeline tool filters PivotTable data by dates and also works with related PivotChart reports and cube functions. The ordinary filter icon is not the date-based Timeline control.", tip: "Remember: Timeline = date-wise filtering." },
    { q: 34, topic: "Word Layout tab", selected: "B · Page Setup", correct: "C · Arrange", answer: "Arrange group", lesson: "Computer Science · Word 2016", why: "The Arrange group contains commands for aligning objects, grouping them so they move together and controlling text wrapping around objects.", tip: "Objects: Align, Group and Wrap Text → Arrange." },
    { q: 35, topic: "PowerPoint Handout Master", selected: "A · Placeholders", correct: "D · Page Setup", answer: "Page Setup group", lesson: "Computer Science · PowerPoint 2016", why: "In Handout Master view, the Page Setup group contains the page and slide-size setup controls. The Placeholders group is for displaying or hiding handout placeholders.", tip: "Handout page and size setup → Page Setup." },
    { q: 38, topic: "Memory cards", selected: "B · Optical memory", correct: "C · Flash memory", answer: "Flash memory", lesson: "Computer Science · Memory and Storage", why: "Memory cards in phones and digital cameras use flash memory. They do not use optical storage such as CDs or DVDs.", tip: "Memory card = flash memory." },
    { q: 39, topic: "Types of software", selected: "B · Utility software", correct: "D · Application software", answer: "Application software", lesson: "Computer Science · Software", why: "Video players, music streaming apps and games help users perform tasks. They are application software. Utility programs focus on maintaining, managing or protecting the computer.", tip: "User task = application. System maintenance = utility." },
    { q: 46, topic: "HTML output", selected: "C", correct: "A", answer: "Option A · The heading inside the comment is not displayed. The br tags create new lines and sup makes “th” superscript.", lesson: "Achievers · HTML", why: "The h1 element is inside an HTML comment, so it is not rendered. Each br creates a line break. The sup element raises “th” above the normal text line. The output is the paragraph text on separate lines, ending with 7th where “th” is superscript.", tip: "HTML comment = hidden from page output. br = line break. sup = superscript." },
    { q: 48, topic: "Custom Slide Show", selected: "B · View tab", correct: "C · Slide Show tab", answer: "Slide Show tab → Set Up group → Set Up Slide Show → Show slides → Custom show", lesson: "Achievers · PowerPoint", why: "To make the existing Custom Slide Show run as the default show when F5 is pressed, open Set Up Slide Show from the Slide Show tab. Under Show slides, choose the Custom show option, select the required show and confirm.", tip: "F5 setup for a custom show → Slide Show tab, Set Up group." }
  ];

  const earlierMistakes = [
    { id: "old-l2", topic: "Lesson 2 · HDD and DVD", selected: "DVD instead of HDD", correct: "HDD", why: "An HDD is a magnetic storage drive. A DVD is an optical disc. They are different storage technologies.", tip: "HDD = magnetic. DVD = optical." },
    { id: "old-l5", topic: "Lesson 5 · Mail Merge", selected: "Mail Merge step and Match Fields", correct: "Choose document type first; Match Fields maps data columns", why: "The first Mail Merge wizard step is to select the document type. Match Fields links recipient-list column names to the fields Word needs.", tip: "Choose type first. Match Fields connects names in your data source." },
    { id: "old-l7", topic: "Lesson 7 · Excel shortcuts", selected: "Mixed up Alt + Q and Ctrl + Q", correct: "Alt + Q = Search / Tell Me. Ctrl + Q = Quick Analysis.", why: "Alt + Q takes you to the Search or Tell Me feature. Ctrl + Q opens Quick Analysis for selected data.", tip: "Alt = Ask/search. Ctrl = Quick Analysis." },
    { id: "old-l9", topic: "Lesson 9 · Modem and Firewall", selected: "Modem", correct: "Firewall", why: "A firewall applies security rules to incoming and outgoing network traffic. A modem handles the connection between your network and the internet service.", tip: "Modem connects. Firewall protects." }
  ];

  const quiz = [
    { prompt: "At 11:45, what is the smaller angle between the clock hands?", options: ["82.5°", "90°", "270°", "352.5°"], answer: 0, explanation: "The minute hand is at 270°. The hour hand is at 352.5°. Their smaller difference is 82.5°." },
    { prompt: "Which flowchart symbol represents preparation or initialisation?", options: ["Parallelogram", "Hexagon", "Diamond", "Oval"], answer: 1, explanation: "A hexagon represents preparation or initialisation." },
    { prompt: "Which memory technology is used by common phone memory cards?", options: ["Magnetic", "Optical", "Flash", "Paper"], answer: 2, explanation: "Memory cards use flash memory." },
    { prompt: "A video-streaming app is an example of which software category?", options: ["System software", "Utility software", "Firmware", "Application software"], answer: 3, explanation: "It helps the user complete a task, so it is application software." },
    { prompt: "What is the process of converting readable information into a protected form called?", options: ["Decryption", "Encryption", "Formatting", "Compression"], answer: 1, explanation: "Encryption converts readable data into a protected form. Decryption reverses the process." },
    { prompt: "Which Windows shortcut opens the Run dialog?", options: ["Win + R", "Win + D", "Win + X", "Alt + F4"], answer: 0, explanation: "Win + R opens Run." },
    { prompt: "Which HTML element creates a line break?", options: ["<p>", "<sup>", "<br>", "<title>"], answer: 2, explanation: "The br element starts a new line." },
    { prompt: "Which tool filters PivotTable data by date using a visual time control?", options: ["Name Box", "Timeline", "Formula Bar", "WordArt"], answer: 1, explanation: "A Timeline is a date-based filter for PivotTable reports." },
    { prompt: "Which group in Word 2016 includes Align, Group and Wrap Text for objects?", options: ["Paragraph", "Links", "Arrange", "Clipboard"], answer: 2, explanation: "These object commands are in the Arrange group." },
    { prompt: "What does a firewall do?", options: ["Prints a document", "Filters network traffic using security rules", "Stores files on optical discs", "Changes a slide theme"], answer: 1, explanation: "A firewall monitors and filters network traffic according to security rules." }
  ];

  const sessions = [
    { id: "s1", title: "Session 1 · Logical Reasoning repair", work: "Solve 10 clock-angle, family-tree and figure-analogy questions. Explain your method for each answer.", result: "You should be able to solve Q3, Q4 and Q9 again without looking at the answer." },
    { id: "s2", title: "Session 2 · Computer fundamentals and storage", work: "Revise flowchart symbols, RAM and ROM, HDD, SSD, flash and optical storage.", result: "Draw the flowchart symbols from memory and explain HDD versus DVD." },
    { id: "s3", title: "Session 3 · Word and PowerPoint", work: "Revise Word Arrange and Mail Merge. Then revise Handout Master, Slide Master and Custom Slide Show.", result: "Explain the correct ribbon group or tab for each command." },
    { id: "s4", title: "Session 4 · Excel", work: "Practise SUM and AVERAGE, Name Box, Formula Bar, sorting, filters and Timeline.", result: "Identify a Timeline and solve one formula question without help." },
    { id: "s5", title: "Session 5 · HTML, CSS and Scratch", work: "Write a small HTML example with a comment, br and sup. Revise CSS properties and Scratch block categories.", result: "Predict the browser output and classify Scratch blocks." },
    { id: "s6", title: "Session 6 · Networking, AI and IT", work: "Revise modem versus firewall, encryption, network types, recommendation systems and robot degrees of freedom.", result: "Explain each term in one clear sentence and give one example." },
    { id: "s7", title: "Session 7 · Timed mixed test", work: "Take a fresh 50-question practice paper in 60 minutes. Review every wrong answer and every guess.", result: "Aim for 50/60, then make a new mistake list from the result." }
  ];

  function renderMistakes() {
    const list = document.getElementById("mistake-list");
    if (!list) return;
    mistakes.forEach((item) => {
      const details = make("details", "icso-mistake-card");
      const summary = make("summary");
      const top = make("div", "icso-mistake-top");
      top.append(make("span", "icso-question-tag", "PAPER QUESTION " + item.q));
      top.append(make("span", "icso-muted", item.lesson));
      summary.append(top);
      summary.append(make("span", "icso-mistake-title", item.topic));
      const choices = make("div", "icso-choice-line");
      choices.append(make("span", "", "Your tick: " + item.selected));
      choices.append(make("span", "", "Correct: " + item.correct));
      summary.append(choices);
      details.append(summary);

      const content = make("div", "icso-mistake-content");
      content.append(make("div", "icso-answer", "Answer: " + item.answer));
      content.append(make("p", "", item.why));
      content.append(make("p", "icso-memory-tip", "Remember: " + item.tip));
      const label = make("label", "icso-checkline");
      const checkbox = make("input");
      checkbox.type = "checkbox";
      checkbox.checked = progress.reviewedMistakes.includes("paper-" + item.q);
      checkbox.addEventListener("change", () => {
        toggleValue(progress.reviewedMistakes, "paper-" + item.q, checkbox.checked);
        saveProgress();
      });
      label.append(checkbox, make("span", "", "I understand and have corrected this mistake"));
      content.append(label);
      details.append(content);
      list.append(details);
    });

    const oldList = document.getElementById("lesson-mistake-list");
    earlierMistakes.forEach((item) => {
      const article = make("article", "icso-mistake-card");
      const content = make("div", "icso-mistake-content");
      content.style.paddingTop = "1rem";
      content.append(make("div", "icso-question-tag", "EARLIER LESSON TEST"));
      content.append(make("strong", "icso-mistake-title", item.topic));
      const choices = make("div", "icso-choice-line");
      choices.append(make("span", "", "Previous error: " + item.selected));
      choices.append(make("span", "", "Correct: " + item.correct));
      content.append(choices);
      content.append(make("p", "", item.why));
      content.append(make("p", "icso-memory-tip", "Remember: " + item.tip));
      const label = make("label", "icso-checkline");
      const checkbox = make("input");
      checkbox.type = "checkbox";
      checkbox.checked = progress.reviewedMistakes.includes(item.id);
      checkbox.addEventListener("change", () => {
        toggleValue(progress.reviewedMistakes, item.id, checkbox.checked);
        saveProgress();
      });
      label.append(checkbox, make("span", "", "I have revised this point"));
      content.append(label);
      article.append(content);
      oldList.append(article);
    });
    updateMistakeCount();
  }

  function toggleValue(array, value, shouldAdd) {
    const index = array.indexOf(value);
    if (shouldAdd && index === -1) array.push(value);
    if (!shouldAdd && index !== -1) array.splice(index, 1);
  }

  function renderLessons() {
    const list = document.getElementById("lesson-list");
    if (!list) return;
    lessons.forEach((lesson) => {
      const details = make("details", "icso-lesson-card");
      details.dataset.group = lesson.group;
      const summary = make("summary", "icso-lesson-summary");
      summary.append(make("span", "icso-lesson-number", String(lesson.id).padStart(2, "0")));
      const titleBox = make("span");
      titleBox.append(make("span", "icso-lesson-name", lesson.title));
      titleBox.append(make("span", "icso-lesson-meta", lesson.id <= 9 ? "Recorded chapter test" : "Upcoming chapter"));
      summary.append(titleBox);
      summary.append(make("span", "icso-lesson-score", lesson.score));
      details.append(summary);

      const body = make("div", "icso-lesson-body");
      body.append(make("p", "", lesson.summary));
      const ul = make("ul");
      lesson.points.forEach((point) => ul.append(make("li", "", point)));
      body.append(ul);
      body.append(make("p", "icso-memory-tip", "Key reminder: " + lesson.tip));
      const label = make("label", "icso-checkline icso-revise-button");
      const checkbox = make("input");
      checkbox.type = "checkbox";
      checkbox.checked = progress.revisedLessons.includes(lesson.id);
      checkbox.addEventListener("change", () => {
        toggleValue(progress.revisedLessons, lesson.id, checkbox.checked);
        saveProgress();
      });
      label.append(checkbox, make("span", "", "I have revised this lesson and can explain it"));
      body.append(label);
      details.append(body);
      list.append(details);
    });
    applyLessonFilters();
  }

  function applyLessonFilters() {
    const query = (document.getElementById("lesson-search")?.value || "").trim().toLowerCase();
    const active = document.querySelector("[data-lesson-filter].active-filter")?.dataset.lessonFilter || "all";
    const cards = document.querySelectorAll(".icso-lesson-card");
    cards.forEach((card) => {
      const groupMatch = active === "all" || card.dataset.group === active;
      const textMatch = !query || card.textContent.toLowerCase().includes(query);
      card.hidden = !(groupMatch && textMatch);
    });
  }

  function renderQuiz() {
    const holder = document.getElementById("quiz-questions");
    if (!holder) return;
    quiz.forEach((question, index) => {
      const fieldset = make("fieldset", "icso-quiz-question");
      const legend = make("legend", "", (index + 1) + ". " + question.prompt);
      fieldset.append(legend);
      const options = make("div", "icso-quiz-options");
      question.options.forEach((option, optionIndex) => {
        const label = make("label");
        const input = make("input");
        input.type = "radio";
        input.name = "quiz-" + index;
        input.value = String(optionIndex);
        label.append(input, make("span", "", option));
        options.append(label);
      });
      fieldset.append(options);
      holder.append(fieldset);
    });
    updateBestScore();
  }

  function submitQuiz(event) {
    event.preventDefault();
    const form = document.getElementById("icso-quiz");
    const results = document.getElementById("quiz-results");
    let score = 0;
    let unanswered = 0;
    const answers = [];
    quiz.forEach((question, index) => {
      const selected = form.querySelector('input[name="quiz-' + index + '"]:checked');
      if (!selected) {
        unanswered += 1;
        answers.push(null);
      } else {
        const value = Number(selected.value);
        answers.push(value);
        if (value === question.answer) score += 1;
      }
    });
    if (unanswered) {
      results.textContent = "Answer all " + quiz.length + " questions first. You have " + unanswered + " unanswered.";
      results.focus();
      return;
    }
    results.textContent = "";
    results.append(make("div", "icso-quiz-score", "Your score: " + score + " / " + quiz.length));
    results.append(make("p", "icso-muted", "Read each explanation. A wrong answer is a revision target, not a failure."));
    quiz.forEach((question, index) => {
      const correct = answers[index] === question.answer;
      const box = make("div", "icso-quiz-feedback");
      box.append(make("strong", "", (correct ? "✓ Correct · " : "Review · ") + (index + 1) + ". " + question.options[question.answer]));
      box.append(make("p", "", question.explanation));
      results.append(box);
    });
    if (progress.bestQuiz === null || score > progress.bestQuiz) {
      progress.bestQuiz = score;
      saveProgress();
    }
    results.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  }

  function updateBestScore() {
    const target = document.getElementById("quiz-best");
    if (target) target.textContent = progress.bestQuiz === null ? "Best score: not attempted" : "Best score: " + progress.bestQuiz + " / " + quiz.length;
  }

  function resetQuiz() {
    document.getElementById("icso-quiz")?.reset();
    const results = document.getElementById("quiz-results");
    if (results) results.textContent = "";
  }

  function renderPlan() {
    const holder = document.getElementById("study-plan-list");
    if (!holder) return;
    sessions.forEach((session) => {
      const article = make("article", "icso-plan-card");
      const label = make("label");
      const checkbox = make("input");
      checkbox.type = "checkbox";
      checkbox.checked = progress.completedSessions.includes(session.id);
      checkbox.addEventListener("change", () => {
        toggleValue(progress.completedSessions, session.id, checkbox.checked);
        article.classList.toggle("is-done", checkbox.checked);
        saveProgress();
      });
      label.append(checkbox);
      const text = make("div");
      text.append(make("strong", "", session.title));
      text.append(make("p", "", session.work));
      text.append(make("p", "icso-memory-tip", "Outcome: " + session.result));
      label.append(text);
      article.append(label);
      article.classList.toggle("is-done", checkbox.checked);
      holder.append(article);
    });
  }

  function updateDashboard() {
    const count = document.getElementById("lesson-progress-count");
    const bar = document.getElementById("lesson-progress-bar");
    const message = document.getElementById("lesson-progress-message");
    const completed = progress.revisedLessons.length;
    if (count) count.textContent = completed + "/11";
    if (bar) bar.style.width = ((completed / 11) * 100) + "%";
    if (message) message.textContent = completed === 11 ? "All lessons marked revised. Keep them fresh with mixed practice." : completed + " of 11 lessons marked revised. Only tick a lesson when you can explain its key points.";
  }

  function updateMistakeCount() {
    const count = document.getElementById("mistake-count");
    if (count) count.textContent = mistakes.length + " paper questions · " + progress.reviewedMistakes.filter((item) => item.indexOf("paper-") === 0).length + " reviewed";
  }

  function filterMistakes() {
    const query = (document.getElementById("mistake-search")?.value || "").trim().toLowerCase();
    const cards = document.querySelectorAll("#mistake-list .icso-mistake-card");
    cards.forEach((card) => {
      card.hidden = query.length > 0 && !card.textContent.toLowerCase().includes(query);
    });
    updateMistakeCount();
  }

  document.getElementById("lesson-search")?.addEventListener("input", applyLessonFilters);
  document.querySelectorAll("[data-lesson-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-lesson-filter]").forEach((item) => item.classList.remove("active-filter"));
      button.classList.add("active-filter");
      applyLessonFilters();
    });
  });
  document.getElementById("mistake-search")?.addEventListener("input", filterMistakes);
  document.getElementById("icso-quiz")?.addEventListener("submit", submitQuiz);
  document.getElementById("quiz-reset")?.addEventListener("click", resetQuiz);

  renderMistakes();
  renderLessons();
  renderQuiz();
  renderPlan();
  updateDashboard();
  updateBestScore();
})();