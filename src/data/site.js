// All text and images on the site live in this one file.
// Change a line here and the page changes. No database needed.
//
// Image paths are relative to public/images/work/

export const site = {
  name: "Daniel Kai",
  role: "UI/UX & Product Designer",
  // Text for search engines and link previews (scripts/seo.js reads it too).
  seo: {
    title: "Daniel Kai — UI/UX & Product Designer for freelance and contract work",
    description:
      "Daniel Kai is a UI/UX and product designer for hire. He designs multi-role platforms, back-office systems, AI tools and the design systems behind them. Open to freelance and contract projects.",
    caseLabel: "UI/UX case study",
  },
  email: "danielkai0107@gmail.com",
  intro:
    "I design products with many moving parts: marketplaces, back offices and the design systems that hold them together. I turn tangled rules and roles into screens people can use on day one. Open to freelance and contract projects.",
  workTitle: "Six products, each designed from the first flow to the last component.",
  moreTitle: "Shorter projects. Brand sites, marketing pages and app interfaces.",
  approachTitle: "Three habits behind every project.",
  principles: [
    {
      title: "Flow before screen",
      text: "I map who does what, and in what order, before I draw anything. Most design problems are order problems.",
    },
    {
      title: "One system, many roles",
      text: "My projects usually have several kinds of users. I design the rules once, then give each role its own view of them.",
    },
    {
      title: "Design what can be built",
      text: "I work inside the team's component library and hand over tokens, states and edge cases. Not just pictures.",
    },
  ],
  contactLine:
    "Have a product that needs clear thinking and careful screens? Tell me about it.",
};

export const cases = [
  {
    slug: "decomock",
    name: "Decomock",
    year: "2026",
    claim: "One reference photo in. A whole scene out.",
    sub: "Decomock is an AI design tool for event decorators. It breaks one reference photo into separate pieces, sets them on a stage at real size, and renders the result like a photo taken on site. I designed the product end to end: marketing site, workspace, editor, onboarding and admin.",
    tags: ["Web app", "AI tool", "Design system"],
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Web app for desktop and phone, marketing site, admin" },
      { label: "Scope", value: "UX flows, UI, design system" },
      { label: "Year", value: "2026" },
    ],
    cover: {
      kind: "board",
      src: "decomock/cover.jpg",
      alt: "The deco logotype beside the project wall on a laptop and the editor on a phone",
    },
    hero: {
      kind: "screen",
      src: "decomock/hero.jpg",
      alt: "Decomock landing page with the line: One photo, a whole scene",
    },
    problem: [
      "Event decorators sell with pictures. A client sends one photo they like and asks three things: can you build this, will it fit my venue, and what will it look like there.",
      "Answering used to mean cutting the photo apart by hand, or sketching from zero. That is slow, and the sizes are a guess.",
      "The work was to make that one photo editable: pieces a decorator can move, measure and show, without learning design software.",
    ],
    ia: {
      title: "Five areas around one editor.",
      text: [
        "The editor is where the work happens. Every other area either brings a person to it or keeps their work around it.",
        "The landing page plays the same four steps the editor uses, so a visitor knows the product before signing up.",
      ],
      root: "Decomock",
      groups: [
        {
          name: "Marketing site",
          note: "For visitors",
          items: ["Landing", "Guide, 16 chapters", "Use-case pages", "Terms and privacy"],
        },
        {
          name: "Workspace",
          note: "Where designs live",
          items: ["Home", "Designs", "Asset library", "Templates", "Renders"],
        },
        {
          name: "Editor",
          note: "Where a scene is built",
          items: ["Canvas", "Assets and shapes", "Scene and people", "AI adjust", "AI render", "Export"],
        },
        {
          name: "Account",
          note: "Sign-in and credits",
          items: ["Sign-in", "Plans and credits", "Settings", "Feedback"],
        },
        {
          name: "Admin",
          note: "For the operations team",
          items: ["Overview and analytics", "Users and billing", "Curated assets", "System settings"],
        },
      ],
    },
    flows: [
      {
        title: "From one photo to a scene the client can see.",
        text: [
          "The whole product is one path. I kept it to eight steps and gave each step one screen or one panel.",
          "Rendering comes last on purpose. It is the slow step and it uses credits, so everything before it stays free to change.",
        ],
        lanes: [
          {
            who: "Decorator",
            where: "Editor",
            steps: [
              { title: "Upload a photo", note: "One reference image." },
              { title: "Split", note: "AI cuts each piece out." },
              { title: "Arrange", note: "Drag, resize, layer. Sizes in cm." },
              { title: "Check scale", note: "Stand a person on the stage." },
              { title: "Pick a venue", note: "Hotel hall, lawn, booth and more." },
              { title: "Adjust", note: "Ask for a change in one sentence." },
              { title: "Render", note: "A scene that looks photographed." },
              { title: "Export", note: "Download and send to the client." },
            ],
          },
        ],
        media: {
          kind: "board",
          src: "decomock/how.jpg",
          alt: "Four stages of the Decomock demo: reference photo, split into pieces, arranged on a stage, rendered in a venue",
          caption: "The four stages as the landing page plays them: reference, split, arrange, render.",
        },
      },
    ],
    decisions: [
      {
        title: "Start from the photo, not a blank canvas.",
        why: [
          "A blank canvas asks a decorator to think like a designer. A photo asks nothing. They already have one.",
          "So the home screen has one main action: upload a reference image. Recent designs sit right below it.",
        ],
        media: {
          kind: "screen",
          src: "decomock/home.jpg",
          alt: "Workspace home with one upload action and a row of recent designs",
          caption: "Workspace home. One question, one action.",
        },
      },
      {
        title: "Give every piece a real size.",
        why: [
          "A mockup that ignores size cannot be built or priced. Here the canvas is a venue measured in metres, and every piece carries its width and height in centimetres.",
          "The tools a decorator needs most sit on the edge of the canvas: version, scene, people and the sentence box.",
        ],
        media: {
          kind: "annotated",
          src: "decomock/editor.jpg",
          alt: "Decomock editor: a stage design on a venue backdrop, with tools around the canvas",
          caption: "Editor, front view.",
          pins: [
            { x: 43.5, y: 9.8, title: "A canvas in metres", text: "The stage is 6.4 by 3.6 metres on a 10 cm grid. Nothing is drawn at a made-up scale." },
            { x: 13, y: 82, title: "A floor line", text: "Pieces stand on the floor, the way they will on site." },
            { x: 92.5, y: 15.7, title: "Scene and people", text: "Put the design in a venue, and stand a person next to it." },
            { x: 58, y: 15.7, title: "Versions", text: "Every AI change is saved. Any earlier version is one menu away." },
            { x: 30, y: 93, title: "Change by sentence", text: "Type what to change. The AI edits the canvas." },
            { x: 92.5, y: 93, title: "Render comes last", text: "One button turns the flat design into a scene photo." },
            { x: 2.7, y: 26, title: "Four sources", text: "Assets, shapes, templates and history feed the canvas." },
          ],
        },
      },
      {
        title: "Check it against a person.",
        why: [
          "Numbers alone do not tell a client how big something is. A person standing next to it does.",
          "People preview puts a couple, a group or a child on the stage. The height of the set reads at a glance.",
        ],
        media: {
          kind: "screen",
          src: "decomock/tutorial.jpg",
          alt: "A couple standing in front of a floral set, to show its height",
          caption: "People preview, shown here inside the guided tutorial.",
        },
      },
      {
        title: "Change it by sentence. Keep every version.",
        why: [
          "Some changes are easier to say than to drag. 'Too empty, add a group of flowers on each side' is one line in the box at the bottom.",
          "Every AI change is saved as a version. Going back is one menu, so trying an idea costs nothing.",
        ],
        media: {
          kind: "compare",
          items: [
            { src: "decomock/composer.jpg", alt: "The sentence box with a request typed in", label: "Ask" },
            { src: "decomock/versions.jpg", alt: "The version menu, with the original and the adjusted version", label: "Go back" },
          ],
        },
      },
      {
        title: "Render last, and show it beside the design.",
        why: [
          "Rendering turns the flat design into a scene that looks photographed. It takes 20 to 60 seconds, so the dialog names each stage of the work instead of showing a bare spinner.",
          "The result sits next to the design it came from, with a thumbs up or down. A weak render is one click from a retry.",
        ],
        media: {
          kind: "board",
          src: "decomock/render.jpg",
          alt: "Three steps of the AI render dialog: choose a venue, progress by stage, result beside the design",
          caption: "AI scene render: choose a venue, follow the stages, compare the result.",
        },
      },
      {
        title: "The phone is an editor too.",
        why: [
          "Decorators are often on site, not at a desk. The phone version is the same editor, rearranged: panels rise from the bottom and the main tools stay within reach of a thumb.",
          "Every main screen is also drawn at 390 pixels wide.",
        ],
        media: {
          kind: "phones",
          items: [
            { src: "decomock/m-editor.jpg", alt: "Editor on a phone" },
            { src: "decomock/m-select.jpg", alt: "A selected piece with its toolbar, on a phone" },
            { src: "decomock/m-assets.jpg", alt: "Asset panel rising from the bottom, on a phone" },
            { src: "decomock/m-scene.jpg", alt: "Scene picker on a phone" },
          ],
        },
      },
    ],
    walls: {
      title: "Every state of the editor, and the page that sells it.",
      text: [
        "The editor has many small states: panels, menus, modes and dialogs. Each one is drawn, so nothing is left to guess at build time.",
        "Hover to pause a board.",
      ],
      items: [
        {
          src: "decomock/wall-editor.jpg",
          alt: "Nine editor states: asset panel, selection, object menu, scene picker, people preview, export, annotate mode, variant dialog, versions",
          caption: "Editor: panels, menus, modes and dialogs",
          wide: true,
          seconds: 40,
        },
        {
          src: "decomock/wall-landing.jpg",
          alt: "The Decomock landing page at full length",
          caption: "Landing page, full length",
          seconds: 60,
        },
      ],
    },
    system: {
      title: "One set of names for design and code.",
      text: [
        "Each color variable in the file carries the name of its CSS variable. Screens are bound to those variables and to text styles, so changing a token changes every screen that uses it.",
        "Hover and disabled states are drawn as real variants, with the mixed colors written out.",
      ],
      stats: [
        { value: "48", label: "color variables, each mapped to a CSS variable" },
        { value: "118", label: "text styles across the product and the marketing site" },
        { value: "37", label: "components and component sets" },
        { value: "7", label: "effect styles: shadows, a focus ring and glass" },
      ],
      parts: [
        {
          label: "Color",
          title: "A purple that means action.",
          text: "One accent color drives buttons, links and selection. Ink and line greys do the rest.",
          src: "decomock/ds-color.jpg",
          alt: "Color variables of the product interface",
        },
        {
          label: "Type",
          title: "Four families, each with a job.",
          text: "DM Sans for the interface, Noto Sans TC for Chinese, Instrument Serif for display lines and DM Mono for numbers.",
          src: "decomock/ds-type.jpg",
          alt: "Text styles of the product interface, from 32 px down",
        },
        {
          label: "Radius",
          title: "Nine radii, small to full.",
          text: "From 8 px on small controls up to 22 px on large panels, plus a full pill.",
          src: "decomock/ds-radius.jpg",
          alt: "Radius scale",
        },
        {
          label: "Effects",
          title: "Seven effects, each named.",
          text: "Three shadow depths, one for dialogs, a glow for the accent button, a focus ring and dark glass.",
          src: "decomock/ds-shadow.jpg",
          alt: "Shadow and effect styles",
        },
        {
          label: "Buttons",
          title: "Five kinds, three states.",
          text: "Ghost, outline, primary, accent and danger. Each is drawn in default, hover and disabled.",
          src: "decomock/ds-button.jpg",
          alt: "Button variants by kind and state",
        },
        {
          label: "Menu",
          title: "One menu for a selected piece.",
          text: "Color swatches on top, then flip, layer order, copy and delete. Everything a piece can do is in one place.",
          src: "decomock/ds-menu.jpg",
          alt: "Object menu with color swatches and actions",
        },
        {
          label: "Picker",
          title: "Venues as pictures.",
          text: "The scene picker shows each venue as a thumbnail, with an opacity control on top.",
          src: "decomock/ds-scene.jpg",
          alt: "Scene picker with venue thumbnails",
        },
        {
          label: "Dialog",
          title: "The form asks for size.",
          text: "Uploading an asset asks for its real width and height, so it lands on the canvas at the right scale.",
          src: "decomock/ds-modal.jpg",
          alt: "Upload asset dialog with fields for width and height",
        },
      ],
    },
    numbers: [
      { value: "260+", label: "screens in the design file, for desktop and phone" },
      { value: "35", label: "steps in the guided first-run tutorial" },
      { value: "16", label: "chapters in the built-in guide" },
      { value: "2", label: "interface languages: Traditional Chinese and English" },
    ],
  },

  {
    slug: "gongxu-ai",
    name: "Gongxu AI",
    year: "2026",
    claim: "One work video in. Five standard documents out.",
    sub: "Gongxu AI reads a video of a job on the factory floor and writes the documents a factory runs on: work instructions, time study, ergonomic and safety assessments, and PFMEA. I designed the product across two sites, with personal and enterprise workspaces, a training system and a partner portal.",
    tags: ["Web app", "AI tool", "B2B SaaS"],
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Web app, down to phone width. China site and international site" },
      { label: "Scope", value: "UX flows, UI, design system" },
      { label: "Year", value: "2026" },
    ],
    cover: {
      kind: "board",
      src: "gongxu/cover.jpg",
      alt: "The Gongxu AI logotype over a factory photo, with the work instruction on a laptop and the upload screen on a phone",
    },
    hero: {
      kind: "board",
      src: "gongxu/hero.jpg",
      alt: "The work instruction on a laptop, with four more reports behind it and the phone upload screen in front",
    },
    problem: [
      "A factory runs on standard documents: how to do the job, how long it takes, where it can hurt someone and how it can fail.",
      "Writing them is slow. An engineer films the job, replays it step by step and types it all into a spreadsheet. So the documents fall behind the real work.",
      "The work was to make the video the source. Upload it once, get every document, and let the engineer correct the AI instead of starting from zero.",
    ],
    ia: {
      title: "One task at the centre, many ways in.",
      text: [
        "Everything hangs on a task: one video or one drawing. Reports, sharing, edit rights and training all point back to it.",
        "The China site is the full product. The international site offers the same six tools as single pages, one tool each.",
      ],
      root: "Gongxu AI",
      groups: [
        {
          name: "Public pages",
          note: "Before sign-up",
          items: ["Landing", "Pricing", "User guide", "Try without an account", "Shared report"],
        },
        {
          name: "Workspace",
          note: "Personal or enterprise",
          items: ["New task", "Process workspace", "Balloon workspace", "Task overview"],
        },
        {
          name: "Reports",
          note: "From one video",
          items: ["Work instruction", "Process analysis", "Ergonomics", "Safety", "PFMEA and control plan"],
        },
        {
          name: "Balloon drawing",
          note: "From one drawing",
          items: ["Balloons and items", "Inspection standard", "Check sheet"],
        },
        {
          name: "Enterprise",
          note: "For teams",
          items: ["Members", "Points", "Edit rights", "Training system"],
        },
        {
          name: "Partners",
          note: "For resellers",
          items: ["Overview", "Clients", "Commission", "Payout"],
        },
        {
          name: "International site",
          note: "Six tools, three languages",
          items: ["Work Instruction", "Time Study", "Job Safety Analysis", "Ergonomic Assessment", "PFMEA", "Balloon Drawing"],
        },
      ],
    },
    flows: [
      {
        title: "One video, every document.",
        text: [
          "A task starts with one upload. Each report after that is a single click, and they all share the same steps.",
          "In an enterprise workspace the task then belongs to the team. Who can edit and who can only read is set per task.",
        ],
        lanes: [
          {
            who: "Engineer",
            where: "Workspace",
            steps: [
              { title: "Upload", note: "A video of one job." },
              { title: "Analyse", note: "AI cuts the job into steps." },
              { title: "Generate", note: "Pick a report. It uses points." },
              { title: "Check", note: "Step by step, beside the video." },
              { title: "Correct", note: "Edit a step, or ask AI to redo it." },
              { title: "Export", note: "PDF, Excel or a share link." },
            ],
            handoff: "In an enterprise workspace, the team can now see the task.",
          },
          {
            who: "Team",
            where: "Enterprise workspace",
            steps: [
              { title: "Invite", note: "The owner adds members." },
              { title: "Give points", note: "Each member gets a share." },
              { title: "Set rights", note: "Who edits, who only reads." },
              { title: "Train", note: "Documents feed the skill matrix." },
            ],
          },
        ],
      },
      {
        title: "A drawing becomes an inspection sheet.",
        text: [
          "The second tool reads an engineering drawing. It finds each dimension, numbers it with a balloon and lists it as an inspection item.",
          "The engineer confirms what the AI was unsure about, then exports.",
        ],
        lanes: [
          {
            who: "Quality engineer",
            where: "Balloon workspace",
            steps: [
              { title: "Upload a drawing", note: "One part or one assembly." },
              { title: "Read", note: "AI finds and numbers each dimension." },
              { title: "Confirm", note: "Unsure items come first." },
              { title: "Fix", note: "Add or edit a balloon." },
              { title: "Export", note: "Balloon drawing, inspection standard, check sheet." },
            ],
          },
        ],
        media: {
          kind: "screen",
          src: "gongxu/sip.jpg",
          alt: "Preview of an exported inspection standard for a flange shaft",
          caption: "Export preview of the inspection standard. Demo data.",
        },
      },
    ],
    decisions: [
      {
        title: "Keep the video on screen.",
        why: [
          "An engineer trusts a document only after checking it against the job. So the video never leaves. It sits on the left of every report.",
          "The timeline under it is cut into the same steps as the list on the right. Pick a step and the video jumps to it.",
        ],
        media: {
          kind: "annotated",
          src: "gongxu/sop.jpg",
          alt: "Work instruction report with the video, a timeline cut into steps and the step list",
          caption: "Work instruction report. Demo data.",
          pins: [
            { x: 21.5, y: 23, title: "The job, always in view", text: "The video stays on the left of every report." },
            { x: 52.5, y: 51.5, title: "A timeline cut into steps", text: "Each block is one step. Drag an edge to move the cut." },
            { x: 91, y: 17, title: "Steps beside the footage", text: "Pick a step and the video jumps to that moment." },
            { x: 16.5, y: 19.7, title: "Five reports, one task", text: "The side list switches between the reports made from this video." },
            { x: 65, y: 9.5, title: "Add or reset", text: "Add a step by hand, or go back to the version the AI made." },
            { x: 75.5, y: 2.8, title: "Present and export", text: "Show it full screen on the floor, or export it as PDF or Excel." },
          ],
        },
      },
      {
        title: "One layout for five reports.",
        why: [
          "Process analysis, ergonomics, safety and PFMEA each ask a different question about the same job. I gave them one layout: video on the left, findings on the right.",
          "Only the right side changes: a time table, a body-load score, a list of hazards, a list of failure modes. Learn one report and you can read them all.",
        ],
        media: {
          kind: "board",
          src: "gongxu/reports.jpg",
          alt: "Four reports with the same layout: process analysis, ergonomics, safety and PFMEA",
          caption: "Process analysis, ergonomics, safety and PFMEA. One shell.",
        },
      },
      {
        title: "Correct the AI. Do not retype it.",
        why: [
          "The AI's draft is a start, not the answer. Every step opens in place, with its instruction, quality points, safety points and checks as separate lines.",
          "One step can be handed back to the AI on its own, so a small fix does not cost a full re-run.",
        ],
        media: {
          kind: "screen",
          src: "gongxu/sop-step.jpg",
          alt: "A step of the work instruction opened for editing",
          caption: "A step opened for editing: instruction, quality, safety, checks and pictures.",
        },
      },
      {
        title: "Show what the AI is unsure about.",
        why: [
          "Reading a drawing is never perfect. Hiding that would make every number suspect.",
          "So unsure items are counted in the header and can be filtered on their own. The engineer checks those few, not all of them.",
        ],
        media: {
          kind: "annotated",
          src: "gongxu/balloon.jpg",
          alt: "Drawing detail: a flange shaft drawing with numbered balloons and a list of inspection items",
          caption: "Drawing detail: balloons on the left, inspection items on the right. Demo data.",
          pins: [
            { x: 22, y: 32, title: "A balloon per dimension", text: "Each number on the drawing matches one row in the list." },
            { x: 62.5, y: 34.5, title: "Size, limits, gauge", text: "Every row shows the size, its tolerance and how to measure it." },
            { x: 62.5, y: 21.5, title: "Unsure items first", text: "A count of items to confirm, and a filter to see only those." },
            { x: 83, y: 15.2, title: "Assembly and parts", text: "Two tabs split the finished product from its components." },
            { x: 95.4, y: 9.8, title: "Add what was missed", text: "Place a new balloon by hand." },
            { x: 62.5, y: 2.8, title: "Three exports", text: "Balloon drawing, inspection standard and check sheet." },
          ],
        },
      },
      {
        title: "Separate rooms for me and for the company.",
        why: [
          "One person can work alone and also belong to a company. Mixing the two would mix their videos and their points.",
          "So there are two workspaces with a switch between them. Each has its own tasks and its own points. In the company room, a filter shows all tasks, mine or my colleagues'.",
        ],
        media: {
          kind: "screen",
          src: "gongxu/team.jpg",
          alt: "Enterprise workspace with task cards and buttons for members and settings",
          caption: "Enterprise workspace, card view.",
        },
      },
      {
        title: "Let people try before they sign up.",
        why: [
          "A new tool for the factory floor has to prove itself fast. Asking for an account first loses people.",
          "The trial page takes one video with no account and returns previews of the reports. Sign-up comes after the proof.",
        ],
        media: {
          kind: "screen",
          src: "gongxu/trial.jpg",
          alt: "Trial result page with previews of four reports",
          caption: "Trial result: four reports from one video, before any account.",
        },
      },
      {
        title: "Teach on the real screens.",
        why: [
          "A separate tutorial is easy to skip and easy to forget. Here the first run is a guided demo on the real product with a sample video: 15 steps for the basics, 7 more for enterprise.",
          "Finishing a tour pays out points, so the lesson ends with something to spend.",
        ],
        media: {
          kind: "screen",
          src: "gongxu/demo.jpg",
          alt: "Guided demo with the next button highlighted",
          caption: "Guided demo, step 2 of 15. The rest of the screen dims.",
        },
      },
      {
        title: "Readable on the shop floor.",
        why: [
          "Documents are written at a desk but used next to the machine.",
          "So every report, the drawing view and the training matrix also work on a phone, down to 320 pixels wide.",
        ],
        media: {
          kind: "phones",
          items: [
            { src: "gongxu/m-home.jpg", alt: "New task screen on a phone" },
            { src: "gongxu/m-sop.jpg", alt: "Work instruction on a phone" },
            { src: "gongxu/m-balloon.jpg", alt: "Drawing detail on a phone" },
            { src: "gongxu/m-train.jpg", alt: "Skill matrix on a phone" },
          ],
        },
      },
    ],
    walls: {
      title: "The same rules in every corner.",
      text: [
        "Dialogs, exports, empty states, edit rights and the training system follow the same rules as the main reports.",
        "Hover to pause a board.",
      ],
      items: [
        {
          src: "gongxu/wall-reports.jpg",
          alt: "Nine report screens: step editing, AI help, lean report, body-load map, control plan, drawing items, export preview, adding a balloon, sharing",
          caption: "Reports: editing, AI help, exports and sharing",
          wide: true,
          seconds: 40,
        },
        {
          src: "gongxu/wall-team.jpg",
          alt: "Nine screens: home, task list, task overview, members, guided tours and the training system",
          caption: "Workspaces, team, guided tours and training",
          wide: true,
          seconds: 40,
        },
        {
          src: "gongxu/wall-intl.jpg",
          alt: "A tool page of the international site at full length",
          caption: "International site: one tool page, full length",
          seconds: 50,
        },
      ],
    },
    system: {
      title: "Two sites, one set of rules.",
      text: [
        "The China site and the international site each have their own colors and type. Spacing, radius and the way components are built are shared.",
        "Colors come in two layers. Screens use semantic colors, which point at a raw scale and switch between light and dark.",
      ],
      stats: [
        { value: "112", label: "variables in four collections" },
        { value: "100", label: "text styles across both sites" },
        { value: "98", label: "icons, all at one stroke width" },
        { value: "34", label: "effect styles: shadows, rings and blur" },
      ],
      parts: [
        {
          label: "Color",
          title: "Raw scales, kept out of screens.",
          text: "Blue, grey, green, amber and red. They only feed the semantic colors. No screen uses them directly.",
          src: "gongxu/ds-prim.jpg",
          alt: "Primitive color scales",
        },
        {
          label: "Tokens",
          title: "Semantic colors with two modes.",
          text: "Surface, text, border and state colors. Each one has a light value and a dark value.",
          src: "gongxu/ds-sem.jpg",
          alt: "Semantic surface colors with their variable names",
        },
        {
          label: "Type",
          title: "Styles named by their numbers.",
          text: "Noto Sans SC. Each style name states size, weight, line height and tracking, so design and code read the same.",
          src: "gongxu/ds-type.jpg",
          alt: "Text styles of the China site",
        },
        {
          label: "Radius",
          title: "Ten radii, 4 px to a pill.",
          text: "8 px is the common one, for buttons and inputs. Cards and dialogs go larger. Tags are fully round.",
          src: "gongxu/ds-radius.jpg",
          alt: "Radius scale from 4 px to pill",
        },
        {
          label: "Icons",
          title: "98 icons, one stroke.",
          text: "All from the Lucide set, drawn at a 1.6 px stroke.",
          src: "gongxu/ds-icons.jpg",
          alt: "Grid of 98 line icons",
        },
        {
          label: "Buttons",
          title: "Pills for the main actions.",
          text: "Round pills are the main style. Blue gradient buttons mark enterprise features.",
          src: "gongxu/ds-buttons.jpg",
          alt: "Button types: primary, enterprise, secondary, outline, danger, small",
        },
        {
          label: "Inputs",
          title: "Two heights for inputs.",
          text: "42 px on the sign-in pages. 40 px with a grey fill inside dialogs.",
          src: "gongxu/ds-inputs.jpg",
          alt: "Inputs, theme choice, select, checkbox and a number stepper",
        },
        {
          label: "Menus",
          title: "Menus say what will happen.",
          text: "A menu item can carry one line of explanation. Destructive items are red.",
          src: "gongxu/ds-menus.jpg",
          alt: "Menu items with descriptions and a red delete item",
        },
        {
          label: "Cards",
          title: "A task as a row and as a card.",
          text: "The same task in list view and in card view, plus the feature cards on the home screen.",
          src: "gongxu/ds-cards.jpg",
          alt: "Task row, task card and feature card",
        },
        {
          label: "International",
          title: "A second palette.",
          text: "The international site has its own text, surface and blue scales.",
          src: "gongxu/ds-intl.jpg",
          alt: "Colors of the international site",
        },
        {
          label: "Dialogs",
          title: "One sentence, two buttons.",
          text: "A confirm dialog is one sentence and two buttons. Toasts are black. Small labels mark quality points and items to confirm.",
          src: "gongxu/ds-dialogs.jpg",
          alt: "Confirm dialogs, a toast and small labels",
          wide: true,
        },
      ],
    },
    numbers: [
      { value: "330+", label: "screens across the China site and the international site" },
      { value: "6", label: "tools: five reports from a video, one from a drawing" },
      { value: "3", label: "languages on the international site" },
      { value: "22", label: "guided steps: 15 for the basics, 7 for enterprise" },
    ],
  },

  {
    slug: "qport",
    name: "Qport",
    year: "2026",
    claim: "From upload to royalty, one clear path.",
    sub: "Qport is Rock Mobile's digital music distribution service. I designed the portal that labels use to release music, and the back office that delivers it to streaming platforms and settles the money.",
    tags: ["Web app", "Back office", "Design system"],
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Web portal, internal CMS" },
      { label: "Scope", value: "UX flows, UI, design system" },
      { label: "Year", value: "2026" },
    ],
    cover: {
      kind: "board",
      src: "qport/cover.jpg",
      alt: "The Qport logotype over a turntable, with the album list on a laptop",
    },
    hero: {
      kind: "screen",
      src: "qport/landing.jpg",
      alt: "Qport landing page",
    },
    problem: [
      "Releasing an album means many small facts: tracks, writers, rights, territories, dates.",
      "Each fact travels to a different streaming platform. Later it comes back as a line of income that has to be checked and paid out.",
      "The work was to make this chain readable for two groups: the people who upload music, and the staff who deliver, reconcile and report on it.",
    ],
    ia: {
      title: "Two products, one record of the album.",
      text: [
        "The label portal and the back office look at the same release from two sides. The portal collects the facts. The back office delivers them, then turns statements into royalties.",
        "I drew this map before any screen, so every field a label fills in has a place to land on the staff side.",
      ],
      root: "Qport",
      groups: [
        {
          name: "Label portal",
          note: "For labels and artists",
          items: ["Albums", "Contracts and royalties", "Analytics", "Accounts", "Notifications", "Announcements"],
        },
        {
          name: "Album record",
          note: "Five parts, each saved on its own",
          items: ["Album data", "Track list", "Publishing rights", "Territories", "Translations"],
        },
        {
          name: "Back office",
          note: "For Rock Mobile staff",
          items: ["Catalogue", "Contracts", "Vendors", "Reports"],
        },
        {
          name: "Reports",
          note: "Where statements become royalties",
          items: ["Master file upload", "Exchange rates and taxes", "Calculation and reconciliation", "Report search", "Settlement analysis"],
        },
      ],
    },
    flows: [
      {
        title: "One release, from draft to royalty.",
        text: [
          "A release crosses two products and two teams. I wrote the whole trip as one line of steps, then checked that each step has one owner and one clear status.",
          "The dashed step is the only way back. A returned release always comes with reasons.",
        ],
        lanes: [
          {
            who: "Label",
            where: "Label portal",
            steps: [
              { title: "Sign up", note: "Account, payee details, agreement." },
              { title: "Create album", note: "Album data and release date." },
              { title: "Add tracks", note: "Audio, lyrics, credits, ISRC." },
              { title: "Set rights", note: "Writers, platforms, regions." },
              { title: "Submit for review", note: "The album leaves draft." },
            ],
            handoff: "The release moves to the back office.",
          },
          {
            who: "Staff",
            where: "Back office",
            steps: [
              { title: "Review", note: "Staff check the release." },
              { title: "Return", note: "Sent back with reasons to fix.", branch: true },
              { title: "Deliver", note: "Out to the streaming platforms." },
              { title: "Import statements", note: "Monthly files, per platform." },
              { title: "Reconcile", note: "Statement against system amount." },
              { title: "Lock", note: "Checked reports cannot change." },
            ],
          },
        ],
      },
      {
        title: "Sign-up ends with a signed agreement.",
        text: [
          "A label cannot release music without an account, payee details and a distribution agreement. I put all three into one guided path instead of three separate chores.",
          "The form changes for a person or a company. Password reset and a resent verification mail branch off the login and come back to it.",
        ],
        media: {
          kind: "board",
          src: "qport/flow-signup.jpg",
          alt: "Flow of the Qport sign-up: login, account, payee details, agreement, with arrows between the screens",
          caption: "Sign-up flow as drawn in Figma. Login on top, the three-step registration below, dialogs on the right.",
        },
      },
    ],
    decisions: [
      {
        title: "Show where the release is.",
        why: [
          "After an upload, the first thing anyone wants to know is what happens next.",
          "So every album carries its status in the list: draft, in production, released, needs changes. Nobody has to open a release to learn its state.",
        ],
        media: {
          kind: "screen",
          src: "qport/albums.jpg",
          alt: "Album list with status labels",
          caption: "Album list. Status sits in its own column.",
        },
      },
      {
        title: "Split the form by who knows what.",
        why: [
          "One album needs data from several people. A label manager knows the release date. A publisher knows the writers' shares.",
          "I split the album into five parts: album data, tracks, publishing rights, territories and translations. Each person finishes their own part. A status line on top shows how far the release has come.",
        ],
        media: {
          kind: "annotated",
          src: "qport/tracks.jpg",
          alt: "Track list of an album, with one track opened for editing",
          caption: "Album page, track list. Demo data.",
          pins: [
            { x: 42.5, y: 5.3, title: "Status beside the title", text: "The state of the release is visible on every tab." },
            { x: 66.5, y: 8.9, title: "One tab per part", text: "Album data, tracks, rights, territories, translations. Each saves on its own." },
            { x: 70.8, y: 5.3, title: "Reasons for a return", text: "If staff send a release back, the reasons sit one click away, next to Submit." },
            { x: 91, y: 27.5, title: "Edit in place", text: "A track opens inside the list. The other tracks stay in view." },
            { x: 83.5, y: 52.3, title: "ISRC on request", text: "No code yet? Tick the box and Qport applies for one." },
            { x: 33, y: 76.2, title: "Credits as rows", text: "Arranger, producer, engineers. Add as many as the track needs." },
          ],
        },
      },
      {
        title: "Group territories the way deals are made.",
        why: [
          "Rights differ by market. A label rarely thinks in single countries. It thinks in Taiwan, China and the rest of the world.",
          "So platforms are grouped that way. Each row shows where the platform can sell, where the label grants rights and where it holds them back.",
        ],
        media: {
          kind: "screen",
          src: "qport/territory.jpg",
          alt: "Territory settings with platforms grouped into Taiwan, China and overseas",
          caption: "Territories. Three groups, one table pattern.",
        },
      },
      {
        title: "Put the difference in plain sight.",
        why: [
          "Every month the platforms send statements. Staff compare them with what the system calculated.",
          "The reconciliation table puts statement amount, system amount and the gap side by side for each platform. Red and green do the reading, so a mismatch is found in seconds.",
        ],
        media: {
          kind: "annotated",
          src: "qport/calc.jpg",
          alt: "Reconciliation table comparing statement and system amounts per platform",
          caption: "Calculation and reconciliation, by platform. Demo data.",
          pins: [
            { x: 43, y: 20.4, title: "Three jobs, three tabs", text: "Calculate by platform, calculate by contract, then review." },
            { x: 48.5, y: 29.5, title: "One month at a time", text: "Month and platform filters keep the table short." },
            { x: 20.5, y: 55, title: "Two kinds of income", text: "Each platform opens into recording and publishing." },
            { x: 63.5, y: 55, title: "The gap, in color", text: "Red is short. Green is over. Zero stays grey." },
            { x: 73.5, y: 71.7, title: "Status per platform", text: "Not calculated, waiting for review, done." },
            { x: 87.5, y: 46.6, title: "Recalculate one row", text: "A late statement does not force a full rerun." },
          ],
        },
      },
      {
        title: "Lock what has been checked.",
        why: [
          "Each row opens to a detail view with both currencies, the exchange rate and the calculation status.",
          "Once a report is verified it can be locked. A locked report cannot be recalculated or edited, which protects numbers that royalties depend on.",
        ],
        media: {
          kind: "screen",
          src: "qport/dialog.jpg",
          alt: "Report detail dialog with amounts in two currencies and a lock switch",
          caption: "Report detail, with a lock for verified numbers.",
        },
      },
    ],
    system: {
      title: "Built on the library the engineers use.",
      text: [
        "Both products run on PrimeNG, so I designed on top of its Aura theme instead of drawing a new kit. The portal and the back office share one structure of tokens and components. Each has its own primary color.",
        "Every component is drawn with its states and bound to variables. What I draw is what the team can ship.",
      ],
      stats: [
        { value: "92", label: "variables in the portal library: color, spacing, radius" },
        { value: "26", label: "component sets in the label portal" },
        { value: "23", label: "component sets in the back office" },
        { value: "7", label: "text styles, one type family" },
      ],
      parts: [
        {
          label: "Type",
          title: "Seven styles, one family.",
          text: "Noto Sans TC, from 22 px headings down to 12 px captions. Seven styles are enough for a tool made of tables and forms.",
          src: "qport/ds-type.jpg",
          alt: "Type scale with seven named styles and their sizes",
        },
        {
          label: "Tokens",
          title: "Colors with a job.",
          text: "Semantic tokens such as primary-hover, success-subtle and danger-subtle-text sit on top of the Aura scales. Screens use the job, never the raw color.",
          src: "qport/ds-tokens.jpg",
          alt: "Semantic color tokens for states, app surfaces, text and the sidebar",
        },
        {
          label: "Space",
          title: "Seven steps of space.",
          text: "4, 8, 12, 16, 20, 24 and 32 px, plus a short radius scale. They are stored as variables, so design and code share the numbers.",
          src: "qport/ds-spacing.jpg",
          alt: "Spacing scale from 4 to 32 pixels and radius sizes",
        },
        {
          label: "Buttons",
          title: "54 variants from one component.",
          text: "Filled, outlined and text. Primary, secondary and danger. Default, hover and disabled, with or without an icon.",
          src: "qport/ds-buttons.jpg",
          alt: "Button variants by style, color and state",
        },
        {
          label: "Inputs",
          title: "Every state is drawn.",
          text: "Default, focus, filled, invalid with its error text and disabled, in two sizes. Nobody has to guess what an error looks like.",
          src: "qport/ds-inputs.jpg",
          alt: "Text input in all its states and two sizes",
        },
        {
          label: "Pickers",
          title: "Select, date and time share a shell.",
          text: "21 variants with the same states as the text input, so mixed forms line up.",
          src: "qport/ds-select.jpg",
          alt: "Select, date and time pickers in their states",
        },
        {
          label: "Status",
          title: "Six tones for status.",
          text: "Primary, success, warn, danger, info and secondary, each in a soft and a strong version. These are the labels on every album and report.",
          src: "qport/ds-tags.jpg",
          alt: "Tag component in six tones, soft and strong",
        },
        {
          label: "Messages",
          title: "Four levels of message.",
          text: "Success, info, warn and danger. Each has its own icon, so color is never the only signal.",
          src: "qport/ds-message.jpg",
          alt: "Message component in four severities",
        },
        {
          label: "Navigation",
          title: "One nav item, three shapes.",
          text: "A side item with a count badge, an underlined tab and an icon-only item. Each has a default and an active state.",
          src: "qport/ds-nav.jpg",
          alt: "Navigation item variants",
        },
        {
          label: "Notices",
          title: "Empty is a state too.",
          text: "The notification panel is drawn full and empty. Both are part of the component.",
          src: "qport/ds-notify.jpg",
          alt: "Notification panel with notices and in its empty state",
        },
      ],
    },
    numbers: [
      { value: "190+", label: "screens across the label portal and the back office" },
      { value: "4", label: "back-office systems: catalogue, contracts, vendors, reports" },
      { value: "5", label: "sections per album, each saved on its own" },
      { value: "11", label: "steps from sign-up to a locked report" },
    ],
  },

  {
    slug: "time",
    name: "TiMe",
    year: "2025–2026",
    claim: "Time, treated as currency.",
    sub: "TiMe is a two-sided marketplace where people post, find and join activities and paid tasks by the hour. Over nine months I designed its structure, its flows and its interface, with trust as the starting point.",
    tags: ["Mobile app", "Admin", "Web"],
    meta: [
      { label: "Role", value: "Senior UX/UI Designer" },
      { label: "Platform", value: "Mobile app, admin console, web" },
      { label: "Scope", value: "UX research, flows, UI, design system" },
      { label: "Duration", value: "9 months, 2025–2026" },
    ],
    cover: {
      kind: "board",
      src: "time/cover.jpg",
      alt: "TiMe app screens on a yellow background with the brand mascots",
    },
    hero: {
      kind: "board",
      src: "time/hero.jpg",
      alt: "TiMe app screens",
    },
    problem: [
      "On TiMe one person can be two things: the host who posts an activity and the guest who joins one. Both roles live in the same system, and one in four users switches between them.",
      "That adds up to four primary roles, more than 30 flows and more than 50 states.",
      "The real risk was never a screen. When the states of two roles pile up, people lose track of where a deal stands, and trust in the transaction breaks. That was the problem to design for.",
    ],
    research: {
      title: "Two hundred answers before the first screen.",
      text: [
        "I ran a survey with 200 people. The aim was not to write personas. It was to find the real limits the system had to respect.",
        "Two things stood out: who the users are, and what worries them most.",
      ],
      stats: [
        { value: "72.8%", label: "are 25 to 44 years old" },
        { value: "75.8%", label: "work full time, so free time comes in small pieces" },
        { value: "72.3%", label: "found TiMe through social media" },
        { value: "83.7%", label: "of individual hosts depend on social channels" },
      ],
      insight:
        "I was not designing for people with time to spare. I was designing for people whose time is scarce. Matching speed became part of the structure, not an optional feature.",
      ranking: {
        title: "Risks, ranked by what users said.",
        items: [
          { tag: "P1", label: "Trust and payment", value: 63.8 },
          { tag: "P2", label: "Matching efficiency", value: 41.6 },
          { tag: "P2", label: "Information overload", value: 22.6 },
          { tag: "P3", label: "After the activity", value: 21.6 },
        ],
        note: "I did not start from a feature list. 63.8% said identity checks and payment protection matter most, so the first decision was clear: without trust, better matching means nothing.",
      },
    },
    ia: {
      title: "State logic first, interface second.",
      text: [
        "I did not start with the UI. I rebuilt the logic of states, then let the interface answer to that structure.",
        "Four layers came out of it. Each one owns its states, so two roles can never write over each other.",
      ],
      root: "TiMe",
      groups: [
        {
          name: "Role channels",
          note: "Host and guest no longer share one state layer",
          items: ["Host states", "Guest states", "Role switch"],
        },
        {
          name: "Transaction layer",
          note: "One owner for money and confirmation",
          items: ["Payment state", "Confirmation by both sides"],
        },
        {
          name: "Messages",
          note: "People and system kept apart",
          items: ["Chat", "System notices"],
        },
        {
          name: "Discovery",
          note: "Built around free time",
          items: ["Date and time range", "District", "Category"],
        },
      ],
    },
    flows: [
      {
        title: "One deal, seen from both sides.",
        text: [
          "I mapped four journeys end to end before any visual design: access, onboarding, compliance and payment, and posting an activity.",
          "Side by side, they showed where steps repeated and where a person could get stuck.",
        ],
        lanes: [
          {
            who: "Host",
            where: "Posts an activity",
            steps: [
              { title: "Sign up", note: "Phone number and a one-time code." },
              { title: "Verify", note: "Identity check and bank details, needed to be paid." },
              { title: "Post", note: "Time, place and price of the activity." },
            ],
            handoff: "The activity shows up for people who are free at that time.",
          },
          {
            who: "Guest",
            where: "Joins an activity",
            steps: [
              { title: "Set free time", note: "Date, time range, district." },
              { title: "Choose", note: "Every result already fits the schedule." },
              { title: "Pay", note: "Price, fee, total and rules on one sheet." },
              { title: "Join", note: "Confirmed and saved in My schedule." },
              { title: "Rate", note: "Ratings feed the next match." },
            ],
          },
        ],
        media: {
          kind: "wall",
          src: "time/flows.jpg",
          alt: "Four user flows laid out screen by screen",
          caption: "The four journeys, screen by screen. Hover to pause, click to open.",
          seconds: 36,
        },
      },
    ],
    decisions: [
      {
        title: "Rebuild the states before the screens.",
        why: [
          "In the first structure, host and guest shared one layer of states, notices were mixed into chat and payment states were spread over several modules.",
          "I separated them. Each role owns its states, one layer owns the transaction, and system notices no longer look like a reply from a person.",
        ],
        media: {
          kind: "pairs",
          rows: [
            ["Host and guest share one state layer", "Each role has its own state channel"],
            ["Notices and chat are mixed together", "System notices and chat are fully apart"],
            ["Payment states are spread over modules", "One transaction layer owns them all"],
          ],
        },
      },
      {
        title: "Search by time, not by keyword.",
        why: [
          "Most apps start with what you want. TiMe starts with when you are free, because free time is the scarce thing.",
          "The home screen opens on a date, a time range and a district. Every result already fits the schedule.",
        ],
        media: {
          kind: "annotated",
          phone: true,
          src: "time/app-home.jpg",
          alt: "TiMe home screen with a time and district search on top",
          pins: [
            { x: 50, y: 9.6, title: "Time comes first", text: "Date, time range and district sit above everything else." },
            { x: 80, y: 21.4, title: "Two kinds of supply", text: "Activities and quick services share one list pattern." },
            { x: 93, y: 28, title: "Structured filters", text: "Categories answer the users who said posts get buried in social feeds." },
            { x: 57, y: 35.3, title: "The slot leads the card", text: "Each card opens with its time, then the title and the price." },
            { x: 63, y: 83.5, title: "Post from anywhere", text: "One button switches the same person from guest to host." },
            { x: 60.5, y: 91, title: "Chat and notices apart", text: "Two tabs, so a system message never reads as a reply." },
          ],
        },
      },
      {
        title: "Earn trust before the first match.",
        why: [
          "People meet in person and money changes hands. Identity cannot be an afterthought.",
          "Sign-up uses a phone number and a one-time code. Hosts who want to be paid complete identity checks and bank details in a guided flow. Ratings close the loop after each activity.",
        ],
        media: {
          kind: "board",
          src: "time/signin.jpg",
          alt: "Sign-up with a one-time code and the login screen",
        },
      },
      {
        title: "Design for small payments.",
        why: [
          "89% of transactions are under NT$1,000. A general checkout would be too heavy, so I tuned every step for small amounts. Price, service fee, total and cancellation rules sit on one sheet.",
          "Before a real payment API was connected, I designed a simulated transaction flow. It let us test whether people understood the deal the way the system does, with no money at risk.",
        ],
        media: {
          kind: "board",
          src: "time/payment.jpg",
          alt: "Activity page, payment sheet and confirmation",
        },
      },
      {
        title: "Teach the idea one card at a time.",
        why: [
          "Trading time is a new habit. The onboarding explains it with one promise per card: post fast, reply at once, verified people, safe payment.",
          "The mascot does the talking, so the rules read as friendly rather than legal.",
        ],
        media: {
          kind: "board",
          src: "time/onboarding.jpg",
          alt: "Onboarding cards with the TiMe mascot",
        },
      },
    ],
    walls: {
      title: "Long jobs, cut into short screens.",
      text: [
        "Posting a job and signing up are the two longest paths in the app. Each screen asks for one thing and keeps the same footer, so a person always knows how to go on or go back.",
        "Hover to pause a board.",
      ],
      items: [
        {
          src: "time/wall-post.jpg",
          alt: "Eleven screens of posting a job in TiMe, side by side",
          caption: "Post a job: type, time, details, photos, price, review",
          wide: true,
          seconds: 40,
        },
        {
          src: "time/wall-login.jpg",
          alt: "Login, one-time code and the first-run questions in TiMe",
          caption: "Sign in, one-time code, first-run questions",
          wide: true,
          seconds: 40,
        },
      ],
    },
    tradeoffs: {
      title: "Every decision had a price.",
      text: [
        "Each structural choice cost something. I would rather show the cost than pretend it is not there.",
      ],
      rows: [
        ["Structured filters first", "Less noise in the list", "More to learn for new users", "Reveal options step by step"],
        ["Separate role channels", "No collisions between states", "A more complex back end", "Written rules for who owns each state"],
        ["Small payments first", "A higher conversion rate", "Game-like features postponed", "A roadmap in phases"],
      ],
    },
    system: {
      title: "A bright system with a face.",
      text: [
        "One yellow, one typeface and a short list of status colors. The mascot carries the tone, so the interface itself can stay quiet.",
        "Behind the look sits a library. Every component has its variants and states on one labelled board, so a developer can read the rules without asking.",
      ],
      stats: [
        { value: "39", label: "component sets" },
        { value: "622", label: "components, counting every variant" },
        { value: "33", label: "text styles" },
        { value: "37", label: "color variables" },
      ],
      parts: [
        {
          wide: true,
          label: "Foundations",
          title: "One yellow, one typeface.",
          text: "Type is Noto Sans TC throughout, which keeps Chinese and Latin text even on small screens.",
          src: "time/system.jpg",
          alt: "TiMe typography and color palette",
        },
        {
          label: "Type",
          title: "A scale with names.",
          text: "Each style has a token such as T16-R. Size, 160% line height and 2% letter spacing are written beside it.",
          src: "time/ds-type.jpg",
          alt: "Type scale with a token name and values for each style",
        },
        {
          label: "Buttons",
          title: "One button, 288 variants.",
          text: "Four colors, three sizes, an icon on the left or the right, rounded or circle, plain and disabled. All from one component.",
          src: "time/ds-buttons.jpg",
          alt: "Button matrix by color, size, icon and shape",
        },
        {
          label: "Inputs",
          title: "Seven kinds of input.",
          text: "Text, text area, number, copy, stepper, message and search. Each is drawn as default, filled, focus, error and disabled where it applies.",
          src: "time/ds-inputs.jpg",
          alt: "Input matrix: types in rows, states in columns",
        },
        {
          label: "Checkbox",
          title: "States in a labelled grid.",
          text: "Default, checked, check-all and the two disabled forms, with and without a label.",
          src: "time/ds-checkbox.jpg",
          alt: "Checkbox states with and without a label",
        },
        {
          label: "Tabs",
          title: "Two tab styles, two jobs.",
          text: "Underlined tabs switch sections. Pill tabs filter a list by status.",
          src: "time/ds-tabs.jpg",
          alt: "Underlined tabs and pill tabs with each active position",
        },
        {
          label: "Sheets",
          title: "Pickers come as sheets.",
          text: "A date picker by day, month and year, and option sheets for one to six choices, with or without a button.",
          src: "time/ds-popup.jpg",
          alt: "Date picker in three views and option sheets",
        },
        {
          label: "Cards",
          title: "Loading is designed.",
          text: "The list card has three variants: default, tagged and a skeleton shown while data loads.",
          src: "time/ds-card.jpg",
          alt: "Activity list card: default, tagged and skeleton",
        },
        {
          label: "Icons",
          title: "65 icons as components.",
          text: "One grid for the whole set, so an icon can be swapped without redrawing the screen.",
          src: "time/ds-icons.jpg",
          alt: "Grid of icons",
        },
      ],
    },
    numbers: [
      { value: "200", label: "survey answers behind the structure" },
      { value: "30+", label: "flows mapped and structured" },
      { value: "50+", label: "states given one clear owner" },
      { value: "340+", label: "app screens in the design file, across 13 modules" },
    ],
  },

  {
    slug: "on-live",
    name: "ON LIVE",
    year: "2026",
    claim: "Watch, buy and earn in one loop.",
    sub: "ON LIVE is a social commerce platform for creators and brands. I designed the mobile app and the responsive web product, from the feed to the tools creators use to earn.",
    tags: ["Mobile app", "Responsive web", "Design system"],
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Mobile app, responsive web" },
      { label: "Scope", value: "UX flows, UI, design system" },
      { label: "Year", value: "2026" },
    ],
    cover: {
      kind: "board",
      src: "onlive/cover.jpg",
      alt: "Four ON LIVE app screens around the ON LIVE logotype, on orange",
    },
    hero: {
      kind: "screen",
      src: "onlive/web-home.jpg",
      alt: "ON LIVE home feed in the browser",
    },
    problem: [
      "Creators often post in one app, sell in another and arrange brand deals by message.",
      "ON LIVE puts all three in one place: a content feed, a marketplace for products, courses and consultations, and a task board where brands hire creators.",
      "The design problem was keeping a product this wide from feeling like three apps glued together.",
    ],
    ia: {
      title: "One account, several jobs.",
      text: [
        "The same person can watch, sell, take brand tasks and hire creators. Each job has its own centre, and an account unlocks them one at a time.",
        "I kept the bottom bar the same for everyone. New roles add a centre. They never move what people already know.",
      ],
      root: "ON LIVE",
      groups: [
        {
          name: "Home",
          note: "Watch and follow",
          items: ["Feed", "Search", "Profiles", "Saved"],
        },
        {
          name: "Marketplace",
          note: "Buy",
          items: ["Products", "Courses", "Consultations", "Checkout"],
        },
        {
          name: "Task centre",
          note: "Work with brands",
          items: ["Task list", "My tasks", "Task search"],
        },
        {
          name: "Creator centre",
          note: "Earn",
          items: ["Levels and permissions", "Sales results", "Courses", "Consultations"],
        },
        {
          name: "Role upgrades",
          note: "Unlock more",
          items: ["Become a creator", "Become a brand", "LIVE entrepreneur", "Affiliate plan"],
        },
      ],
    },
    flows: [
      {
        title: "A brand task, from brief to payout.",
        text: [
          "Three kinds of people touch one task: the brand that pays, the creator who makes the content and the viewer who buys. I wrote their steps as one line to see every handover.",
          "Each handover became a status on the task page, so nobody has to ask where things stand.",
        ],
        lanes: [
          {
            who: "Brand",
            where: "Brand centre",
            steps: [
              { title: "Become a brand", note: "See what each role can do." },
              { title: "Choose a plan", note: "Swipe between four plans." },
              { title: "Post a task", note: "Brief, pay and deadline." },
              { title: "Select creators", note: "Pick from the applicants." },
            ],
            handoff: "The task opens in the task centre.",
          },
          {
            who: "Creator",
            where: "Task centre, creator centre",
            steps: [
              { title: "Become a creator", note: "Identity, bank account, contract." },
              { title: "Apply", note: "Level sets how many tasks, and how large." },
              { title: "Create and publish", note: "The content carries a product bar." },
            ],
            handoff: "The content reaches the feed.",
          },
          {
            who: "Viewer",
            where: "Home, marketplace",
            steps: [
              { title: "Watch", note: "Posts and videos in one feed." },
              { title: "Tap the product bar", note: "Without leaving the content." },
              { title: "Buy", note: "One checkout for every kind of product." },
            ],
            handoff: "Sales count toward the task.",
          },
          {
            who: "Brand and creator",
            where: "Task page",
            steps: [
              { title: "Track sales", note: "Both sides see the same step bar." },
              { title: "Settle", note: "Pay and commission are released." },
            ],
          },
        ],
      },
      {
        title: "Becoming a creator, one question per screen.",
        text: [
          "Earning money on the platform needs identity and bank checks. That is a lot to ask in an app people opened for fun.",
          "So each screen asks one thing, with a progress bar on top: role, basic details, ID, bank account, contract, signature. The bank picker and the leave warning branch off and return to the same step.",
        ],
        media: {
          kind: "board",
          src: "onlive/flow-creator-apply.jpg",
          alt: "Flow for applying as a creator, eight screens linked by arrows",
          caption: "Creator application, personal account. Flow as drawn in Figma.",
        },
      },
      {
        title: "Choosing a plan by swiping.",
        text: [
          "A brand picks between a free trial and three paid plans. A comparison table would not fit a phone.",
          "Each plan is a card with the same five rows. Swipe to compare. The button at the bottom always names the plan and the price it is about to confirm.",
        ],
        media: {
          kind: "board",
          src: "onlive/flow-brand-plan.jpg",
          alt: "Flow for choosing a brand plan, with swipe arrows between four plan cards",
          caption: "Brand plans. Swipe left and right between cards.",
        },
      },
    ],
    decisions: [
      {
        title: "Keep the shop inside the content.",
        why: [
          "A viewer who leaves a video to look for the product may not come back.",
          "Posts and videos can carry a product bar on the bottom edge: name, price, buy. The purchase starts without leaving the content.",
        ],
        media: {
          kind: "annotated",
          phone: true,
          src: "onlive/app-video-shop.jpg",
          alt: "Full-screen video with a product bar on the bottom edge",
          pins: [
            { x: 90, y: 89.5, title: "Product bar", text: "Name, price and Buy on one line. The video keeps playing above it." },
            { x: 57, y: 82, title: "Creator and follow", text: "Who is selling comes before what is sold." },
            { x: 76, y: 60.3, title: "Reactions on the thumb side", text: "Like, comment and save sit where the right thumb rests." },
            { x: 22, y: 9.2, title: "A quiet top bar", text: "Only back and search. Nothing competes with the content." },
          ],
        },
      },
      {
        title: "Three things to sell, one way to buy.",
        why: [
          "Creators sell goods, courses and one-to-one consultations. The details differ, but buyers should not have to learn three checkouts.",
          "The marketplace uses one card, one detail layout and one checkout pattern for all three.",
        ],
        media: {
          kind: "phones",
          items: [
            { src: "onlive/app-market.jpg", alt: "Marketplace" },
            { src: "onlive/app-product.jpg", alt: "Product page" },
            { src: "onlive/app-checkout.jpg", alt: "Checkout" },
          ],
        },
      },
      {
        title: "Make the next level visible.",
        why: [
          "Creators move through five levels. Each one changes the commission bonus, how many tasks they can run at once and whether brands can invite them.",
          "The level page shows this as a plain checklist, so the next step is never a mystery.",
        ],
        media: {
          kind: "annotated",
          phone: true,
          src: "onlive/app-level.jpg",
          alt: "Level and permissions page for a level three creator",
          pins: [
            { x: 36, y: 24, title: "The level, large", text: "A creator should know their level in one glance." },
            { x: 92, y: 31.5, title: "What it takes", text: "Tasks done, income earned and followers needed sit right under the level." },
            { x: 50, y: 42.3, title: "What is unlocked", text: "Open perks are in orange with their numbers." },
            { x: 50, y: 64.5, title: "What is still locked", text: "Grey rows show what the next levels add." },
            { x: 66, y: 79, title: "Five cards, one swipe", text: "Swipe to compare with the level above or below." },
            { x: 91, y: 85.5, title: "A second way up", text: "Creators with a large audience elsewhere can apply with that instead." },
          ],
        },
      },
      {
        title: "Give both sides the same timeline.",
        why: [
          "A brand task moves through six steps: apply, selected, create, publish, sell, settle.",
          "Creator and brand see the same step bar on the task page, with pay and deadline above it. Fewer messages asking where things stand.",
        ],
        media: {
          kind: "phones",
          items: [
            { src: "onlive/app-tasks.jpg", alt: "Task list" },
            { src: "onlive/app-task-detail.jpg", alt: "Task detail with a six-step bar" },
            { src: "onlive/app-my-tasks.jpg", alt: "My tasks" },
          ],
        },
      },
      {
        title: "Lead with the picture.",
        why: [
          "The first article page on the web was a wall of headlines. Every post looked the same.",
          "The redesign gives each article a cover image, a category label and room to breathe. Readers can choose at a glance.",
        ],
        media: {
          kind: "compare",
          items: [
            { src: "onlive/before.jpg", alt: "Article page before the redesign", label: "Before" },
            { src: "onlive/after.jpg", alt: "Article page after the redesign", label: "After" },
          ],
        },
      },
    ],
    walls: {
      title: "Every path, wired screen by screen.",
      text: [
        "Before handover I laid each area out as a flow board: every screen, every branch, every empty state and dialog, linked by arrows.",
        "These four boards hold 163 screens. Hover to pause one.",
      ],
      items: [
        {
          src: "onlive/wall-home.jpg",
          alt: "Flow board of the home feed, search, profiles and saved items",
          caption: "Home, search, profiles and saved. 31 screens",
          seconds: 36,
        },
        {
          src: "onlive/wall-tasks.jpg",
          alt: "Flow board of the task centre",
          caption: "Task centre: list, my tasks, search. 28 screens",
          seconds: 36,
        },
        {
          src: "onlive/wall-creator.jpg",
          alt: "Flow board of the creator centre",
          caption: "Creator centre: consultations, courses, payouts. 61 screens",
          seconds: 50,
        },
        {
          src: "onlive/wall-market.jpg",
          alt: "Flow board of the marketplace",
          caption: "Marketplace: product, checkout, shipping. 43 screens",
          seconds: 50,
        },
      ],
    },
    system: {
      title: "One system for phone and browser.",
      text: [
        "The app and the web product share the same colors, type scale and components. The web library adds a grid, breakpoints and variables on top.",
        "The orange-to-teal gradient is kept for brand moments, so buttons and prices stay easy to read.",
      ],
      stats: [
        { value: "74", label: "variables in the web library, from primitives to breakpoints" },
        { value: "33", label: "text styles" },
        { value: "31", label: "component sets for the web" },
        { value: "27", label: "component sets for the app" },
      ],
      parts: [
        {
          label: "Type",
          title: "Three weights, eleven sizes.",
          text: "Regular, medium and bold. Every row has a token name, a 160% line height and 2% letter spacing.",
          src: "onlive/ds-type.jpg",
          alt: "Type scale in regular and medium with token names",
        },
        {
          label: "Color",
          title: "Brand color, used sparingly.",
          text: "The gradient is for brand moments only. Text, prices and buttons use solid colors.",
          src: "onlive/colors.jpg",
          alt: "ON LIVE color palette",
        },
        {
          label: "Space",
          title: "Space, radius and elevation.",
          text: "Ten spacing steps from 4 to 64 px, six radius sizes and three shadow levels.",
          src: "onlive/ds-spacing.jpg",
          alt: "Spacing, radius and elevation scales",
        },
        {
          label: "Grid",
          title: "Four breakpoints, written down.",
          text: "393, 768, 1024 and 1440 px. Four, eight or twelve columns, with gutters of 16, 20 or 24 px.",
          src: "onlive/ds-grid.jpg",
          alt: "Responsive rules: breakpoints, containers, columns and gutters",
        },
        {
          label: "Buttons",
          title: "Sixteen buttons.",
          text: "Two sizes, primary and gray, filled and outline, enabled and disabled.",
          src: "onlive/ds-buttons.jpg",
          alt: "Button variants by size, color, style and state",
        },
        {
          label: "Inputs",
          title: "Inputs with their states.",
          text: "Typing with a clear button, default, error and disabled, plus a text area with a counter.",
          src: "onlive/ds-inputs.jpg",
          alt: "Input states and a text area",
        },
        {
          label: "Options",
          title: "Cards that act as choices.",
          text: "Selected or not, one or two lines of detail, with or without a price. For any place a person picks one of a few options.",
          src: "onlive/ds-options.jpg",
          alt: "Option cards in eight variants",
        },
        {
          label: "Top bar",
          title: "Thirteen top bars, one component.",
          text: "Back or close, title, subtitle, share and search, in the combinations the app needs.",
          src: "onlive/ds-topbar.jpg",
          alt: "Top bar variants",
        },
        {
          label: "Sheets",
          title: "Bottom sheets for short tasks.",
          text: "Info, date, time and option pickers, and text entry that sits above the keyboard.",
          src: "onlive/ds-sheets.jpg",
          alt: "Bottom sheet variants",
        },
        {
          label: "Chips",
          title: "Six chip tones.",
          text: "Selected, tonal, default, outline, neutral and white.",
          src: "onlive/ds-chips.jpg",
          alt: "Chip component in six tones",
        },
      ],
    },
    numbers: [
      { value: "2", label: "platforms: mobile app and responsive web" },
      { value: "4", label: "role centers: creator, brand, entrepreneur, tasks" },
      { value: "5", label: "creator levels, each with clear rules" },
      { value: "800+", label: "screens designed across the app and the web" },
    ],
  },

  {
    slug: "iteams",
    name: "iTEAMS",
    year: "2024",
    claim: "School operations on one calm screen.",
    sub: "iTEAMS is an education management system for organisations with many branches. I designed the admin console that runs accounts, classes, exams and video assignments.",
    tags: ["Web app", "Admin console", "Design system"],
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Web admin console" },
      { label: "Scope", value: "UX flows, UI, design system" },
      { label: "Year", value: "2024" },
    ],
    cover: {
      kind: "board",
      src: "iteams/cover.jpg",
      alt: "The iTEAMS dashboard on a laptop, beside the iTEAMS key art",
    },
    hero: {
      kind: "screen",
      src: "iteams/login.jpg",
      alt: "iTEAMS login screen",
    },
    problem: [
      "An education group runs on lists: branches, classes, teachers, students, exams, assignments.",
      "Different staff manage different lists, with different permissions, and the lists depend on each other.",
      "The console had to feel light even when the data is heavy.",
    ],
    ia: {
      title: "The menu mirrors the organisation.",
      text: [
        "An education group already has a shape: the enterprise on top, branches under it, classes under those. I used that shape as the menu.",
        "Twelve modules sit in three groups. Staff find things where the organisation already puts them.",
      ],
      root: "iTEAMS",
      groups: [
        {
          name: "System settings",
          note: "Who can do what",
          items: ["Enterprises", "Accounts", "Activity log"],
        },
        {
          name: "Administration",
          note: "The organisation itself",
          items: ["Branches", "Classes", "Staff", "Student records"],
        },
        {
          name: "Course centre",
          note: "What gets taught and tested",
          items: ["Exam papers", "Tasks", "Assigned tasks", "Course videos", "Question bank"],
        },
      ],
    },
    flows: [
      {
        title: "One list, four jobs.",
        text: [
          "Every module starts from the same list. From there a person can create, edit, view or delete. Only creating is long enough to need steps.",
          "For exam papers, creating takes four steps. Step three branches, because questions can be picked in more than one way. Both branches meet again at the confirmation.",
        ],
        lanes: [
          {
            who: "Teacher or admin",
            where: "Course centre, exam papers",
            steps: [
              { title: "Open the list", note: "Search, table, row menu." },
              { title: "Basics", note: "Enterprise, branch, grade, name." },
              { title: "Scope", note: "What the exam covers." },
              { title: "Pick questions", note: "Choose them from the bank." },
              { title: "Other picking mode", note: "A second way to fill the paper.", branch: true },
              { title: "Confirm", note: "Read everything once, then save." },
            ],
            handoff: "The paper is back in the list, ready to assign as a task.",
          },
        ],
        media: {
          kind: "board",
          src: "iteams/flow-exam.jpg",
          alt: "Flow of creating an exam paper: list, four dialog steps with a branch at step three",
          caption: "Create an exam paper. Flow as drawn in Figma.",
        },
      },
      {
        title: "The same four jobs in every module.",
        text: [
          "Student records work like exam papers: one list, then add, edit, view or delete. A delete always asks once before it happens.",
          "Adding a student is a single dialog, not a wizard, because one person knows all the answers. Class and course are picked from a search on the left and collected on the right.",
        ],
        media: {
          kind: "board",
          src: "iteams/flow-students.jpg",
          alt: "Flow of student records: the list leads to add, edit, view and a delete confirmation",
          caption: "Student records. Flow as drawn in Figma. Demo data.",
        },
      },
    ],
    decisions: [
      {
        title: "Follow the org chart.",
        why: [
          "The menu is ordered the way the organisation is: system settings first, then administration by branch, class, staff and student, then the course center.",
          "Staff find things where they expect them, because the structure is one they already know.",
        ],
        media: {
          kind: "annotated",
          src: "iteams/dashboard.jpg",
          alt: "iTEAMS dashboard with the side menu, key numbers, pending tasks and notices",
          pins: [
            { x: 15.5, y: 12.5, title: "Three groups in the menu", text: "System, administration, courses. The same order as the organisation." },
            { x: 37.5, y: 20, title: "Key numbers first", text: "Four counts answer the morning question: how are we doing?" },
            { x: 52.5, y: 43.4, title: "One date range for the page", text: "Today by default. A custom range is one step away." },
            { x: 26, y: 54.5, title: "Work that is waiting", text: "Pending tasks show progress, so the next job is obvious." },
            { x: 74.5, y: 78, title: "Shortcuts people choose", text: "Each person pins the modules they use most." },
            { x: 95, y: 42.3, title: "Notices at the side", text: "Permission changes and system news stay visible but out of the way." },
          ],
        },
      },
      {
        title: "One list pattern, everywhere.",
        why: [
          "Most screens are a search bar, a table and a row menu. I designed that pattern once and reused it for every module.",
          "Learn one screen and the rest come free. It also meant fewer components to build.",
        ],
        media: {
          kind: "screen",
          src: "iteams/enterprise.jpg",
          alt: "Enterprise management list with search, table and row menu",
        },
      },
      {
        title: "Break long jobs into four steps.",
        why: [
          "Creating an exam takes many choices. On one page it would read like a tax form.",
          "Exams and video tasks use the same four-step dialog: set the basics, choose the content, then confirm. A progress line shows what is done and what is left.",
        ],
        media: {
          kind: "annotated",
          src: "iteams/create-exam.jpg",
          alt: "Create exam dialog on step one of four",
          pins: [
            { x: 50, y: 16.5, title: "Four named steps", text: "Basics, scope, questions, confirm. The line fills as you go." },
            { x: 50.5, y: 27, title: "Scope before detail", text: "Enterprise and branch come first, because they decide what can be picked later." },
            { x: 21.5, y: 61.2, title: "Switches with a hint", text: "Sharing and publishing are on or off. The small icon explains what each one does." },
            { x: 80.5, y: 89, title: "One way forward", text: "Cancel is quiet. Next is the only strong button." },
          ],
        },
      },
      {
        title: "Show what has been picked.",
        why: [
          "When a teacher picks videos for a task, each choice appears in a second list on the right.",
          "They can check, remove and continue without losing their place in the catalogue.",
        ],
        media: {
          kind: "screen",
          src: "iteams/create-task.jpg",
          alt: "Create task dialog with available videos on the left and selected videos on the right",
        },
      },
    ],
    walls: {
      title: "Every screen, at two widths.",
      text: [
        "Dialogs and pages were drawn for a desktop and for a narrow screen, tab by tab and step by step.",
        "Engineers got the layout rules along with the pictures.",
      ],
      items: [
        {
          src: "iteams/wall-create-exam.jpg",
          alt: "The four steps of the create exam dialog, each in a wide and a narrow layout",
          caption: "Create exam: four steps, wide and narrow",
          wide: true,
          seconds: 30,
        },
        {
          src: "iteams/wall-student.jpg",
          alt: "The student page with five tabs, each in a wide and a narrow layout",
          caption: "Student page: five tabs, wide and narrow",
          seconds: 40,
        },
      ],
    },
    system: {
      title: "A soft brand on a strict grid.",
      text: [
        "The login and the dashboard carry the brand: blue-to-violet gradients and glass shapes. Inside the tools, color steps back and tables take over.",
        "The style guide writes the rules as numbers: type sizes, spacing, menu width, gutters. Components carry their spacing marks, so engineers do not have to measure.",
      ],
      stats: [
        { value: "44", label: "component sets" },
        { value: "553", label: "components, counting every variant" },
        { value: "70", label: "variables in two modes" },
        { value: "20", label: "text styles" },
      ],
      parts: [
        {
          label: "Type",
          title: "Nine levels of text.",
          text: "Six headings from 44 to 18 px and three body sizes, all in Noto Sans TC with 1.2 px letter spacing.",
          src: "iteams/ds-type.jpg",
          alt: "Type hierarchy table with size, weight and letter spacing",
        },
        {
          label: "Color",
          title: "Blue to violet.",
          text: "The gradient belongs to the brand moments. Working screens use the calm end of the scale.",
          src: "iteams/colors.jpg",
          alt: "iTEAMS color palette",
        },
        {
          label: "Space",
          title: "Spacing and radius.",
          text: "Ten steps from 8 to 120 px, and three corner sizes: 10, 16 and 20 px.",
          src: "iteams/ds-spacing.jpg",
          alt: "Spacing steps and border radius sizes",
        },
        {
          label: "Layout",
          title: "Layout rules in numbers.",
          text: "A fixed 260 px menu. Six columns with 16 px gutters on desktop, 20 px gutters on mobile. Dialog padding is written down too.",
          src: "iteams/ds-layout.jpg",
          alt: "Layout rules for menu, grid and dialogs",
        },
        {
          label: "Controls",
          title: "Buttons and small controls.",
          text: "Solid, outline, disabled, icon and danger buttons, with switch, checkbox, avatar and pagination beside them.",
          src: "iteams/ds-controls.jpg",
          alt: "Buttons, switch, checkbox, avatar and pagination",
        },
        {
          label: "Inputs",
          title: "Five inputs, four states.",
          text: "Text, date, text area, password and select. Each is drawn as default, focus, disabled and invalid.",
          src: "iteams/ds-inputs.jpg",
          alt: "Input matrix by type and state",
        },
        {
          label: "Dialog",
          title: "Spacing marked on the component.",
          text: "The dialog carries its own redlines. Padding and gaps are part of the handover.",
          src: "iteams/ds-dialog.jpg",
          alt: "Dialog component with spacing marks",
        },
        {
          label: "Icons",
          title: "Line and solid icons.",
          text: "Two sets, line and solid, kept side by side in the library.",
          src: "iteams/ds-icons.jpg",
          alt: "Line icons and solid icons",
        },
        {
          wide: true,
          label: "Tables",
          title: "The table, including when it is empty.",
          text: "An empty state with spacing marks and two table styles with pagination. Most of the product is this one component.",
          src: "iteams/ds-table.jpg",
          alt: "Table component: empty state and two styles",
        },
      ],
    },
    numbers: [
      { value: "3", label: "levels of organisation: enterprise, branch, class" },
      { value: "4", label: "steps in every creation flow" },
      { value: "12", label: "modules in one side menu" },
      { value: "130+", label: "desktop screens across those modules" },
    ],
  },
];

// Shorter projects, shown as a gallery on the home page.
// Image paths are relative to public/images/more/
// "images" is a list of groups. Slices in one group are stacked with no gap.
const slices = (name, count) =>
  Array.from({ length: count }, (_, i) => `${name}-${i + 1}.jpg`);

export const gallery = [
  {
    slug: "ecommerce",
    group: "Web",
    name: "E-commerce store",
    type: "Web design",
    cover: "ecommerce-cover.jpg",
    images: [["ecommerce-cover.jpg"], ["ecommerce-pages.jpg"]],
  },
  {
    slug: "minimal",
    group: "Web",
    name: "MINIMAL",
    type: "Brand website",
    cover: "minimal-cover.jpg",
    images: [["minimal-cover.jpg"], ["minimal-pages.jpg"]],
  },
  {
    slug: "neutra",
    group: "Web",
    name: "Neutra",
    type: "Brand website",
    cover: "neutra-cover.jpg",
    images: [["neutra-cover.jpg"], ["neutra-pages.jpg"]],
  },
  {
    slug: "ponddy",
    group: "Web",
    name: "Ponddy",
    type: "Marketing page",
    cover: "ponddy-cover.jpg",
    images: [["ponddy-cover.jpg"], ["ponddy-pages.jpg"]],
  },
  {
    slug: "ai-english",
    group: "App",
    name: "AI English",
    type: "App UI design",
    cover: "aienglish-cover.jpg",
    images: [["aienglish-cover.jpg"], slices("aienglish", 6)],
  },
  {
    slug: "kids-english",
    group: "App",
    name: "Kids English",
    type: "Tablet app UI design",
    cover: "kids-cover.jpg",
    images: [["kids-cover.jpg"], slices("kids", 6)],
  },
  {
    slug: "device-check",
    group: "App",
    name: "Device check",
    type: "UI redesign",
    cover: "devicecheck-cover.jpg",
    images: [["devicecheck-cover.jpg"], slices("devicecheck", 3)],
  },
  {
    slug: "payment",
    group: "App",
    name: "Payment",
    type: "App UI design",
    cover: "payment-cover.jpg",
    images: [["payment-cover.jpg"], slices("payment", 3)],
  },
];
