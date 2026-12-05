/* =====================================================================
   YOUR CONTENT. Edit these lists to add log entries and My Take posts.
   ===================================================================== */
const SITE = {
  /* My Take: your posts, newest first.
     Separate paragraphs with "\n\n". These are samples: replace them! */
  takes: [
    { date:"Dec 2026", title:".....",
      text:"Hi! This is My Take, the part of my site where I just talk.\n\nJourney Log is the tidy version of my story. This is the messy one: opinions, half-finished thoughts, things I learned the hard way.\n\nUse the arrows to flip between posts. Press Esc to leave." },
    { date:"Jul 2026", title:".....",
      text:"Our line follower kept seeing crop stalks that weren't there.\n\nTurns out the IR sensors were picking up noise every time the motors kicked in. The fix was not smarter vision. It was a debounce filter and some patience.\n\nLesson: before you blame the algorithm, check the wiring." },
    { date:"Jun 2026", title:".....",
      text:"A finished breadboard circuit is a little sculpture. Colored wires, careful bends, LEDs blinking on cue.\n\nI will die on this hill." }
  ],
  /* Journey log, newest first. Add a picture or video to any entry with media:
       media:{ type:"image", src:"assets/media/chip.jpg", alt:"what the photo shows" }
       media:{ type:"video", src:"assets/media/robot.mp4", poster:"assets/media/robot.jpg" }
       media:{ type:"youtube", id:"VIDEO_ID" }   (YouTube plays on your live site, not in this preview)
     An entry without media shows an empty "add media" frame. */
  log: [
    { date:"Present", tag:"Work in progress", work:true, title:".....",
      body:["PSU College of Engineering.", "Using VLSI CAD tools to design, implement, and analyze an 8-bit RISC microprocessor datapath comprising an 8-bit 4-to-1 multiplexer, dual-port RAM, and an adder/subtractor circuit.", "Expected result: a 50,000-transistor chip integrating multilevel logic design and CMOS implementation techniques, to be sent for fabrication."] },
    { date:"Sep 2026", tag:"Intro", title:".....",
      body:["Welcome to my corner of the internet. This is where I'll log what I'm building, breaking and painting.","Expect chips, robots, circuits and a lot of sketchbook pages."] },
    { date:"Ongoing", tag:"Work in progress", title:".....",
      body:["My current research: VHDL, logic optimization and test generation, working toward a CMOS chip that actually gets fabricated."] },
    { date:"May – Jul 2026", tag:"Work", title:".....",
      media:{ type:"video", src:"assets/media/robot-demo.mp4", poster:"assets/media/robot-poster.jpg" },
      body:["PSU College of Engineering.", "Built a line-following robot in C on RPi4, driving GPIO-controlled motors and LED indicators from real-time IR sensor feedback to autonomously track crop rows for the ASABE Robotics Competition.", "Designed an image processing pipeline that converts raw RGB camera input into an 8x8 pixel image via greyscale and binary thresholding to detect crop stalks using a LiDAR sensor.", "Built a confirmation/debounce algorithm to filter sensor noise, reliably classifying single stalk, double stalk, or empty ground for automated crop counting across a field."] },
    { date:"Jul 2026", tag:"Robotics", title:".....",
      body:["For ASABE Robotics we built a line-following car in C that tracks crop rows and counts stalks.","The camera frame gets squashed to 8×8 pixels and thresholded to black and white. That's enough to tell one stalk from two, once a debounce filter stops the IR noise from lying to you."] },
    { date:"2026", tag:"Robotics", title:".....",
      body:["The second half of our ASABE robot: a LiDAR perception system in C that picks plants out of the point cloud, so the car knows what it's driving past and not just where the line is.","Code is on my GitHub under Lidar_Detection."] },
    { date:"2026", tag:"Computer vision", title:".....",
      body:["A real-time detector that watches your eyes. Eye Aspect Ratio from facial landmarks tells it when they've been closed too long.","The alarm escalates in three stages and won't stop until you dismiss it by hand, so you have to actually be awake."] },
    { date:"Apr 2026", tag:"Cloud", title:".....",
      body:["Built a custom LLM chatbot for the AWS Cloud Architecture certification, using spec-driven, agentic development."] },
    { date:"Dec 2025", tag:"Circuits", title:".....",
      body:["Baxandall tone control, a mixer mode, comparators and a 4-level LED volume meter, simulated in Multisim and then built on a breadboard.","Picking 1% resistors to hold the output between 0.5 and 1 V was the unglamorous part that made it work."] },
    { date:"May – Aug 2025", tag:"Work", title:".....",
      body:["Technip Energies, Abu Dhabi.", "Developed an automated Python tool to extract tag numbers from hundreds of P&ID documents into an Excel database.", "Streamlined asset tracking, cutting weekly data processing from hours to minutes and reducing manual entry errors by 18%.", "Collaborated with cross-disciplinary engineering teams, data analysts, and the client to streamline documentation workflows across multiple project portfolios.", "Participated in cross-departmental workshops to identify bottlenecks in existing data management workflows."] },
    { date:"Aug 2025", tag:"Internship", title:".....",
      body:["At Technip Energies I wrote a Python tool that reads tag numbers off hundreds of piping and instrumentation diagrams and drops them into Excel.","Hours of weekly work became minutes, and manual errors fell by 18%."] }
  ]
};

/* ===================================================================== */
const BUNDLE = !!window.BUNDLE;
const ROOT = document.body.dataset.root || "./";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const href = p => BUNDLE ? "#" + p : ROOT + (p === "home" ? "" : p + "/");

/* ===== shared bits ===== */
function social(){ return `<a class="soc icon" href="https://github.com/ShivaliM11" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a><a class="soc icon" href="https://www.linkedin.com/in/shivali-munshi" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.913 1.637-1.84 3.37-1.84 3.601 0 4.267 2.37 4.267 4.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a><a class="soc icon" href="https://www.researchgate.net/profile/Munshi-Shivali" target="_blank" rel="noopener" aria-label="ResearchGate" title="ResearchGate"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="2" fill="currentColor"/><text x="5" y="18" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="14" fill="#0A0C16">R</text><text x="14" y="11" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="8.5" fill="#0A0C16">G</text></svg></a>`; }
function bar(page){
  const l = (p, t, cls="") => `<a class="chip ${cls}" href="${href(p)}" ${p===page?'aria-current="page"':''}>${t}</a>`;
  return `<header class="bar"><a class="home-link" href="${href("home")}" aria-label="Shivali Munshi, home" title="Home"><svg class="sm-badge" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="2" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="3" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="4" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="5" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="6" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="7" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="8" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="9" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="11" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="12" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="13" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="0" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="1" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="1" width="1" height="1" fill="#0A1030"/><rect x="2" y="1" width="1" height="1" fill="#0A1030"/><rect x="3" y="1" width="1" height="1" fill="#0A1030"/><rect x="4" y="1" width="1" height="1" fill="#0A1030"/><rect x="5" y="1" width="1" height="1" fill="#0A1030"/><rect x="6" y="1" width="1" height="1" fill="#0A1030"/><rect x="7" y="1" width="1" height="1" fill="#0A1030"/><rect x="8" y="1" width="1" height="1" fill="#0A1030"/><rect x="9" y="1" width="1" height="1" fill="#0A1030"/><rect x="10" y="1" width="1" height="1" fill="#0A1030"/><rect x="11" y="1" width="1" height="1" fill="#0A1030"/><rect x="12" y="1" width="1" height="1" fill="#0A1030"/><rect x="13" y="1" width="1" height="1" fill="#0A1030"/><rect x="14" y="1" width="1" height="1" fill="#0A1030"/><rect x="15" y="1" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="2" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="2" width="1" height="1" fill="#0A1030"/><rect x="2" y="2" width="1" height="1" fill="#0A1030"/><rect x="3" y="2" width="1" height="1" fill="#0A1030"/><rect x="4" y="2" width="1" height="1" fill="#0A1030"/><rect x="5" y="2" width="1" height="1" fill="#0A1030"/><rect x="6" y="2" width="1" height="1" fill="#0A1030"/><rect x="7" y="2" width="1" height="1" fill="#0A1030"/><rect x="8" y="2" width="1" height="1" fill="#0A1030"/><rect x="9" y="2" width="1" height="1" fill="#0A1030"/><rect x="10" y="2" width="1" height="1" fill="#0A1030"/><rect x="11" y="2" width="1" height="1" fill="#0A1030"/><rect x="12" y="2" width="1" height="1" fill="#0A1030"/><rect x="13" y="2" width="1" height="1" fill="#0A1030"/><rect x="14" y="2" width="1" height="1" fill="#0A1030"/><rect x="15" y="2" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="3" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="3" width="1" height="1" fill="#0A1030"/><rect x="2" y="3" width="1" height="1" fill="#0A1030"/><rect x="3" y="3" width="1" height="1" fill="#0A1030"/><rect x="4" y="3" width="1" height="1" fill="#0A1030"/><rect x="5" y="3" width="1" height="1" fill="#0A1030"/><rect x="6" y="3" width="1" height="1" fill="#0A1030"/><rect x="7" y="3" width="1" height="1" fill="#0A1030"/><rect x="8" y="3" width="1" height="1" fill="#0A1030"/><rect x="9" y="3" width="1" height="1" fill="#0A1030"/><rect x="10" y="3" width="1" height="1" fill="#0A1030"/><rect x="11" y="3" width="1" height="1" fill="#0A1030"/><rect x="12" y="3" width="1" height="1" fill="#0A1030"/><rect x="13" y="3" width="1" height="1" fill="#0A1030"/><rect x="14" y="3" width="1" height="1" fill="#0A1030"/><rect x="15" y="3" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="4" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="4" width="1" height="1" fill="#0A1030"/><rect x="2" y="4" width="1" height="1" fill="#0A1030"/><rect x="3" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="4" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="5" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="6" y="4" width="1" height="1" fill="#FFFFFF"/><rect x="7" y="4" width="1" height="1" fill="#0A1030"/><rect x="8" y="4" width="1" height="1" fill="#0A1030"/><rect x="9" y="4" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="4" width="1" height="1" fill="#0A1030"/><rect x="11" y="4" width="1" height="1" fill="#0A1030"/><rect x="12" y="4" width="1" height="1" fill="#0A1030"/><rect x="13" y="4" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="4" width="1" height="1" fill="#0A1030"/><rect x="15" y="4" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="5" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="5" width="1" height="1" fill="#0A1030"/><rect x="2" y="5" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="5" width="1" height="1" fill="#0A1030"/><rect x="4" y="5" width="1" height="1" fill="#0A1030"/><rect x="5" y="5" width="1" height="1" fill="#0A1030"/><rect x="6" y="5" width="1" height="1" fill="#0A1030"/><rect x="7" y="5" width="1" height="1" fill="#0A1030"/><rect x="8" y="5" width="1" height="1" fill="#0A1030"/><rect x="9" y="5" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="5" width="1" height="1" fill="#FF6A2B"/><rect x="11" y="5" width="1" height="1" fill="#0A1030"/><rect x="12" y="5" width="1" height="1" fill="#FF6A2B"/><rect x="13" y="5" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="5" width="1" height="1" fill="#0A1030"/><rect x="15" y="5" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="6" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="6" width="1" height="1" fill="#0A1030"/><rect x="2" y="6" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="6" width="1" height="1" fill="#0A1030"/><rect x="4" y="6" width="1" height="1" fill="#0A1030"/><rect x="5" y="6" width="1" height="1" fill="#0A1030"/><rect x="6" y="6" width="1" height="1" fill="#0A1030"/><rect x="7" y="6" width="1" height="1" fill="#0A1030"/><rect x="8" y="6" width="1" height="1" fill="#0A1030"/><rect x="9" y="6" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="6" width="1" height="1" fill="#0A1030"/><rect x="11" y="6" width="1" height="1" fill="#FF6A2B"/><rect x="12" y="6" width="1" height="1" fill="#0A1030"/><rect x="13" y="6" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="6" width="1" height="1" fill="#0A1030"/><rect x="15" y="6" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="7" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="7" width="1" height="1" fill="#0A1030"/><rect x="2" y="7" width="1" height="1" fill="#0A1030"/><rect x="3" y="7" width="1" height="1" fill="#FFFFFF"/><rect x="4" y="7" width="1" height="1" fill="#FFFFFF"/><rect x="5" y="7" width="1" height="1" fill="#FFFFFF"/><rect x="6" y="7" width="1" height="1" fill="#0A1030"/><rect x="7" y="7" width="1" height="1" fill="#0A1030"/><rect x="8" y="7" width="1" height="1" fill="#0A1030"/><rect x="9" y="7" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="7" width="1" height="1" fill="#0A1030"/><rect x="11" y="7" width="1" height="1" fill="#FF6A2B"/><rect x="12" y="7" width="1" height="1" fill="#0A1030"/><rect x="13" y="7" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="7" width="1" height="1" fill="#0A1030"/><rect x="15" y="7" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="8" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="8" width="1" height="1" fill="#0A1030"/><rect x="2" y="8" width="1" height="1" fill="#0A1030"/><rect x="3" y="8" width="1" height="1" fill="#0A1030"/><rect x="4" y="8" width="1" height="1" fill="#0A1030"/><rect x="5" y="8" width="1" height="1" fill="#0A1030"/><rect x="6" y="8" width="1" height="1" fill="#FFFFFF"/><rect x="7" y="8" width="1" height="1" fill="#0A1030"/><rect x="8" y="8" width="1" height="1" fill="#0A1030"/><rect x="9" y="8" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="8" width="1" height="1" fill="#0A1030"/><rect x="11" y="8" width="1" height="1" fill="#0A1030"/><rect x="12" y="8" width="1" height="1" fill="#0A1030"/><rect x="13" y="8" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="8" width="1" height="1" fill="#0A1030"/><rect x="15" y="8" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="9" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="9" width="1" height="1" fill="#0A1030"/><rect x="2" y="9" width="1" height="1" fill="#0A1030"/><rect x="3" y="9" width="1" height="1" fill="#0A1030"/><rect x="4" y="9" width="1" height="1" fill="#0A1030"/><rect x="5" y="9" width="1" height="1" fill="#0A1030"/><rect x="6" y="9" width="1" height="1" fill="#FFFFFF"/><rect x="7" y="9" width="1" height="1" fill="#0A1030"/><rect x="8" y="9" width="1" height="1" fill="#0A1030"/><rect x="9" y="9" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="9" width="1" height="1" fill="#0A1030"/><rect x="11" y="9" width="1" height="1" fill="#0A1030"/><rect x="12" y="9" width="1" height="1" fill="#0A1030"/><rect x="13" y="9" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="9" width="1" height="1" fill="#0A1030"/><rect x="15" y="9" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="10" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="10" width="1" height="1" fill="#0A1030"/><rect x="2" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="3" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="4" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="5" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="6" y="10" width="1" height="1" fill="#0A1030"/><rect x="7" y="10" width="1" height="1" fill="#0A1030"/><rect x="8" y="10" width="1" height="1" fill="#0A1030"/><rect x="9" y="10" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="10" width="1" height="1" fill="#0A1030"/><rect x="11" y="10" width="1" height="1" fill="#0A1030"/><rect x="12" y="10" width="1" height="1" fill="#0A1030"/><rect x="13" y="10" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="10" width="1" height="1" fill="#0A1030"/><rect x="15" y="10" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="11" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="11" width="1" height="1" fill="#0A1030"/><rect x="2" y="11" width="1" height="1" fill="#0A1030"/><rect x="3" y="11" width="1" height="1" fill="#0A1030"/><rect x="4" y="11" width="1" height="1" fill="#0A1030"/><rect x="5" y="11" width="1" height="1" fill="#0A1030"/><rect x="6" y="11" width="1" height="1" fill="#0A1030"/><rect x="7" y="11" width="1" height="1" fill="#0A1030"/><rect x="8" y="11" width="1" height="1" fill="#0A1030"/><rect x="9" y="11" width="1" height="1" fill="#0A1030"/><rect x="10" y="11" width="1" height="1" fill="#0A1030"/><rect x="11" y="11" width="1" height="1" fill="#0A1030"/><rect x="12" y="11" width="1" height="1" fill="#0A1030"/><rect x="13" y="11" width="1" height="1" fill="#0A1030"/><rect x="14" y="11" width="1" height="1" fill="#0A1030"/><rect x="15" y="11" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="12" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="12" width="1" height="1" fill="#0A1030"/><rect x="2" y="12" width="1" height="1" fill="#0A1030"/><rect x="3" y="12" width="1" height="1" fill="#0A1030"/><rect x="4" y="12" width="1" height="1" fill="#0A1030"/><rect x="5" y="12" width="1" height="1" fill="#0A1030"/><rect x="6" y="12" width="1" height="1" fill="#0A1030"/><rect x="7" y="12" width="1" height="1" fill="#0A1030"/><rect x="8" y="12" width="1" height="1" fill="#0A1030"/><rect x="9" y="12" width="1" height="1" fill="#0A1030"/><rect x="10" y="12" width="1" height="1" fill="#0A1030"/><rect x="11" y="12" width="1" height="1" fill="#0A1030"/><rect x="12" y="12" width="1" height="1" fill="#0A1030"/><rect x="13" y="12" width="1" height="1" fill="#0A1030"/><rect x="14" y="12" width="1" height="1" fill="#0A1030"/><rect x="15" y="12" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="13" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="13" width="1" height="1" fill="#0A1030"/><rect x="2" y="13" width="1" height="1" fill="#0A1030"/><rect x="3" y="13" width="1" height="1" fill="#0A1030"/><rect x="4" y="13" width="1" height="1" fill="#0A1030"/><rect x="5" y="13" width="1" height="1" fill="#0A1030"/><rect x="6" y="13" width="1" height="1" fill="#0A1030"/><rect x="7" y="13" width="1" height="1" fill="#0A1030"/><rect x="8" y="13" width="1" height="1" fill="#0A1030"/><rect x="9" y="13" width="1" height="1" fill="#0A1030"/><rect x="10" y="13" width="1" height="1" fill="#0A1030"/><rect x="11" y="13" width="1" height="1" fill="#0A1030"/><rect x="12" y="13" width="1" height="1" fill="#0A1030"/><rect x="13" y="13" width="1" height="1" fill="#0A1030"/><rect x="14" y="13" width="1" height="1" fill="#0A1030"/><rect x="15" y="13" width="1" height="1" fill="#FF6A2B"/><rect x="0" y="14" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="14" width="1" height="1" fill="#0A1030"/><rect x="2" y="14" width="1" height="1" fill="#0A1030"/><rect x="3" y="14" width="1" height="1" fill="#0A1030"/><rect x="4" y="14" width="1" height="1" fill="#0A1030"/><rect x="5" y="14" width="1" height="1" fill="#0A1030"/><rect x="6" y="14" width="1" height="1" fill="#0A1030"/><rect x="7" y="14" width="1" height="1" fill="#0A1030"/><rect x="8" y="14" width="1" height="1" fill="#0A1030"/><rect x="9" y="14" width="1" height="1" fill="#0A1030"/><rect x="10" y="14" width="1" height="1" fill="#0A1030"/><rect x="11" y="14" width="1" height="1" fill="#0A1030"/><rect x="12" y="14" width="1" height="1" fill="#0A1030"/><rect x="13" y="14" width="1" height="1" fill="#0A1030"/><rect x="14" y="14" width="1" height="1" fill="#0A1030"/><rect x="15" y="14" width="1" height="1" fill="#FF6A2B"/><rect x="1" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="2" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="3" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="4" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="5" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="6" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="7" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="8" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="9" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="10" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="11" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="12" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="13" y="15" width="1" height="1" fill="#FF6A2B"/><rect x="14" y="15" width="1" height="1" fill="#FF6A2B"/></svg></a>
    <nav aria-label="Pages">${l("log","Journey log")}${l("mytake","My Take")}${social()}</nav></header>`;
}
function wall(kind){ return `<div class="wall game ${kind}" aria-hidden="true"></div>`; }
const mobile = () => matchMedia("(max-width:760px)").matches;

/* ===================== PAGES ===================== */
const PAGES = {};

/* ---------- HOME ---------- */
PAGES.home = (app) => {
  document.documentElement.classList.add("lock");
  document.title = "Shivali Munshi";
  app.innerHTML = `<canvas id="bg" aria-hidden="true"></canvas>
    <div class="hero"><h1 class="typed" aria-label="Shivali Munshi"><span id="typed"></span><span class="caret" aria-hidden="true"></span></h1>
    </div>
    <nav class="menu" aria-label="Pages">
      <a href="${href("log")}" class="gbx" data-key="1"><span class="k">1</span><span class="lbl">JOURNEY LOG<small>build notes + work timeline</small></span></a>
      <a href="${href("mytake")}" class="gbx" data-key="2"><span class="k">2</span><span class="lbl">MY TAKE<small>posts + thoughts</small></span></a>
      <div class="gbx-row">
        <a class="gbx sm icon" href="https://github.com/ShivaliM11" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
        <a class="gbx sm icon" href="https://www.linkedin.com/in/shivali-munshi" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.913 1.637-1.84 3.37-1.84 3.601 0 4.267 2.37 4.267 4.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
        <a class="gbx sm icon" href="https://www.researchgate.net/profile/Munshi-Shivali" target="_blank" rel="noopener" aria-label="ResearchGate" title="ResearchGate"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="2" fill="currentColor"/><text x="5" y="18" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="14" fill="#0A0C16">R</text><text x="14" y="11" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="8.5" fill="#0A0C16">G</text></svg></a>
        <button class="gbx sm" id="aboutBtn" data-key="3" aria-haspopup="dialog"><svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="4.6" r="3.2" fill="currentColor"/><path fill="currentColor" d="M1.5 15.5c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6z"/></svg><span class="lbl">ABOUT ME</span></button>
      </div>
    </nav>
    <dialog class="tw-pop about" id="about" aria-labelledby="aboutT"><div class="tw-sheet">
      <div class="tw-bar"><span></span><span>about_me.txt</span><button id="aboutX" aria-label="Close">×</button></div>
      <div class="tw-body">
        <div class="kicker">SHIVALI MUNSHI</div>
        <h2 id="aboutT">Hi, I'm Shivali.</h2>
        <p>I'm a Computer Engineering student at Penn State, graduating early in May 2027. I like working where hardware meets software: chips, embedded systems and robots that sense the world and react to it.</p>
        <p>Right now I'm a research intern in Microchip &amp; Embedded Systems, designing an 8-bit RISC datapath for a 50,000-transistor chip headed to fabrication. Before that I built a crop-counting, line-following robot for the ASABE Robotics Competition, and automated P&amp;ID data extraction at Technip Energies in Abu Dhabi.</p>
        <p>Outside the lab I draw and paint, and I'm always open to internships, research and collaborations.</p>
        <dl class="about-stats">
          <div><dt>Base</dt><dd>State College, PA</dd></div>
          <div><dt>Class</dt><dd>B.S. Computer Engineering, 2027</dd></div>
          <div><dt>Skills</dt><dd>Python · C · Verilog/VHDL · MATLAB · Raspberry Pi · Cadence</dd></div>
          <div><dt>Contact</dt><dd>smm9020@psu.edu<br>shivalim1973@gmail.com</dd></div>
        </dl>
      </div>
      <div class="tw-nav about-links">
        <a href="https://github.com/ShivaliM11" target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a>
        <a href="https://www.linkedin.com/in/shivali-munshi" target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.913 1.637-1.84 3.37-1.84 3.601 0 4.267 2.37 4.267 4.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> LinkedIn</a>
        <a href="https://www.researchgate.net/profile/Munshi-Shivali" target="_blank" rel="noopener"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="2" fill="currentColor"/><text x="5" y="18" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="14" fill="#0A0C16">R</text><text x="14" y="11" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="8.5" fill="#0A0C16">G</text></svg> ResearchGate</a>
        <a href="mailto:smm9020@psu.edu">✉ smm9020@psu.edu</a>
        <a href="mailto:shivalim1973@gmail.com">✉ shivalim1973@gmail.com</a>
      </div>
    </div></dialog>
    `;
  const about=$("#about");
  $("#aboutBtn").onclick=()=>{ if(!about.open) about.showModal(); };
  $("#aboutX").onclick=()=>about.close();
  about.addEventListener("click",e=>{ if(e.target===about) about.close(); });
  const keys=e=>{ if(e.target.closest("input,textarea")) return; if(!/^[1-3]$/.test(e.key)) return; if(about.open) return; const t=document.querySelector(`[data-key="${e.key}"]`); if(t){ t.focus(); t.click(); } };
  addEventListener("keydown",keys);
  const stop=startHero();
  return ()=>{ removeEventListener("keydown",keys); stop(); };
};

/* ---------- MYTAKE ---------- */
PAGES.mytake = (app) => {
  document.title = "My Take | Shivali Munshi";
  const T = SITE.takes, n = T.length, num = i => String(n-i).padStart(2,"0");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  app.innerHTML = `${wall("mytake")}${bar("mytake")}
    <canvas id="mtbg" aria-hidden="true"></canvas>
    <main class="mt">
      <header class="mt-head">
        <div><h1 class="mt-title tt" data-type="MY_TAKE" aria-label="My Take"></h1>
          <p>My posts and thoughts. Pick a file.</p></div>
        <div class="mt-stats"><span>POSTS <b>${n}</b></span></div>
      </header>
      <ol class="mt-slots">${T.map((t,i)=>`<li><button data-i="${i}">
        <span class="slot">FILE ${num(i)}</span>
        <span class="mt-t">${esc(t.title)}</span>
        <span class="mt-m"><span>${esc(t.date)}</span></span>
        <span class="mt-go" aria-hidden="true">PRESS ▶</span></button></li>`).join("")}</ol>
    </main>
    <dialog class="dlg" id="dlg" aria-labelledby="dlgT"><div class="dlg-box" tabindex="-1">
      <div class="dlg-name" id="dlgN"></div>
      <button class="dlg-x" id="dlgX" aria-label="Close">×</button>
      <div class="dlg-k" id="dlgK"></div>
      <h2 id="dlgT"></h2>
      <div class="dlg-text" id="dlgP"></div>
      <div class="dlg-foot"><button id="dPrev">◀ PREV</button><button id="dNext">NEXT ▶</button></div>
    </div></dialog>`;
  const dlg=$("#dlg"); let cur=0, typer;
  function open(i){
    cur=i=Math.max(0,Math.min(n-1,i)); const t=T[i];
    $("#dlgN").textContent=`FILE ${num(i)}`; $("#dlgK").textContent=t.date;
    $("#dlgP").innerHTML=t.text.split(/\n\n+/).map(p=>`<p>${esc(p)}</p>`).join("");
    $("#dPrev").disabled=i===0; $("#dNext").disabled=i===n-1;
    clearInterval(typer); const h=$("#dlgT");
    if(reduce){ h.textContent=t.title; } else { let k=0; h.textContent=""; typer=setInterval(()=>{ h.textContent=t.title.slice(0,++k); if(k>=t.title.length) clearInterval(typer); },18); }
    if(!dlg.open) dlg.showModal(); $(".dlg-box").focus(); $("#dlgP").scrollTop=0;
    if(!BUNDLE) history.replaceState(null,"","#"+num(i));
  }
  const close=()=>{ clearInterval(typer); dlg.close(); if(!BUNDLE) history.replaceState(null,"",location.pathname); };
  document.querySelectorAll(".mt-slots button").forEach(b=>b.onclick=()=>open(+b.dataset.i));
  $("#dPrev").onclick=()=>open(cur-1); $("#dNext").onclick=()=>open(cur+1); $("#dlgX").onclick=close;
  dlg.addEventListener("click",e=>{ if(e.target===dlg) close(); });
  dlg.addEventListener("keydown",e=>{ if(e.key==="ArrowRight") open(cur+1); if(e.key==="ArrowLeft") open(cur-1); });
  dlg.addEventListener("cancel",e=>{ e.preventDefault(); close(); });
  const h = BUNDLE ? "" : location.hash.slice(1); if(h){ const i=T.findIndex((_,k)=>num(k)===h); if(i>=0) open(i); }
  return startMosaic();
};

/* ===== My Take: drifting pixel clouds on dark plum ===== */
function startMosaic(){
  const cv=$("#mtbg"), ctx=cv.getContext("2d"), reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SHADES=["#3B0E47","#4A1659","#5B2170","#6E2C88","#8240A6"];
  // small value-noise helper (no libraries)
  const PERM=Array.from({length:512},(_,i)=>i<256?(Math.random()*256)|0:0); for(let i=0;i<256;i++) PERM[i+256]=PERM[i];
  const h=(x,y)=>PERM[(PERM[x&255]+y)&511]/255, sm=t=>t*t*(3-2*t);
  const noise=(x,y)=>{ const xi=Math.floor(x), yi=Math.floor(y), xf=sm(x-xi), yf=sm(y-yi);
    const a=h(xi,yi), b=h(xi+1,yi), c=h(xi,yi+1), d=h(xi+1,yi+1); return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf; };
  let W,H,S,cols,rows,jit=[],raf,alive=true,last=0;
  function size(){ const d=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0);
    S=W<760?8:10; cols=Math.ceil(W/S)+1; rows=Math.ceil(H/S)+1; jit=Array.from({length:cols*rows},()=>Math.random()*.12-.06); draw(performance.now()); }
  function draw(now){
    const off=now/1000*.9; // clouds drift slowly to the right
    for(let y=0;y<rows;y++) for(let x=0;x<cols;x++){
      const nx=(x-off)/18, ny=y/5.5;   // stretched wide, like long streaky clouds
      let f=noise(nx,ny)*.65+noise(nx*2.3+7,ny*2.3+3)*.35+jit[y*cols+x];
      const lvl=f<.52?0:f<.6?1:f<.67?2:f<.74?3:4;
      ctx.fillStyle=SHADES[lvl]; ctx.fillRect(x*S,y*S,S,S);
    }
    ctx.fillStyle="rgba(255,255,255,.045)";
    for(let x=0;x<cols;x+=2) ctx.fillRect(x*S,0,1,H);
    for(let y=0;y<rows;y+=2) ctx.fillRect(0,y*S,W,1);
  }
  function frame(now){ if(!alive) return; if(now-last>110){ draw(now); last=now; } raf=requestAnimationFrame(frame); }
  size(); addEventListener("resize",size);
  if(!reduce) raf=requestAnimationFrame(frame);
  return ()=>{ alive=false; cancelAnimationFrame(raf); removeEventListener("resize",size); };
}

/* journey log media */
const msrc = s => /^(https?:|data:|blob:)/.test(s) ? s : ROOT + s;
function thumb(m){
  if(!m) return `<span class="thumb empty" aria-hidden="true"><span>+ MEDIA</span></span>`;
  if(m.type==="image") return `<span class="thumb"><img src="${esc(msrc(m.src))}" alt="" loading="lazy"></span>`;
  if(m.type==="video") return `<span class="thumb vid" aria-hidden="true">${m.poster?`<img src="${esc(msrc(m.poster))}" alt="" loading="lazy">`:""}<b>▶</b></span>`;
  if(m.type==="youtube") return `<span class="thumb vid" aria-hidden="true"><img src="https://i.ytimg.com/vi/${encodeURIComponent(m.id)}/hqdefault.jpg" alt="" loading="lazy"><b>▶</b></span>`;
  return "";
}
function mediaHTML(m, title){
  if(!m) return `<div class="media-frame empty"><span>NO MEDIA YET</span><small>Add a photo or video to this entry in assets/app.js</small></div>`;
  if(m.type==="image") return `<figure class="media-frame"><img src="${esc(msrc(m.src))}" alt="${esc(m.alt||title)}"></figure>`;
  if(m.type==="video") return `<figure class="media-frame"><video src="${esc(msrc(m.src))}" ${m.poster?`poster="${esc(msrc(m.poster))}"`:""} controls playsinline preload="metadata"></video></figure>`;
  if(m.type==="youtube") return `<figure class="media-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.id)}" title="${esc(title)}" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></figure>`;
  return "";
}
/* ---------- JOURNEY LOG ---------- */
PAGES.log = (app) => {
  document.title = "Journey log | Shivali Munshi";
  const L = SITE.log, n = L.length, num = i => String(n-1-i).padStart(2,"0");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  app.innerHTML = `${wall("log")}<canvas id="plex" aria-hidden="true"></canvas>${bar("log")}
    <main class="tw">
      <header class="tw-head">
        <div><h1 class="mt-title tt" data-type="JOURNEY_LOG" aria-label="Journey Log"></h1><p>So what have I been up to? Select an entry<span class="cursor" aria-hidden="true"></span></p></div>
        <div class="tw-meta">Entries: <b>${n}</b></div>
      </header>
      <ol class="tw-menu tl">${L.map((e,i)=>`<li class="${e.tag==="Work"||e.work?"work":""}"><span class="tl-date">${esc(e.date)}</span><span class="tl-node" aria-hidden="true"></span><button data-i="${i}"><span class="no">No.${num(i)}</span><span class="t">${esc(e.title)}</span><span class="m"><em>${esc(e.tag)}</em><span>${esc(e.date)}</span></span>${thumb(e.media)}</button></li>`).join("")}</ol>
      <p class="tw-foot">— start of the journey —</p>
    </main>
    <dialog class="tw-pop" id="pop" aria-labelledby="popT"><div class="tw-sheet">
      <div class="tw-bar"><span></span><span id="popFile"></span><button id="popX" aria-label="Close">×</button></div>
      <div class="tw-body pop-grid" id="popBody"><div class="pop-text"><div class="kicker" id="popK"></div><h2 id="popT"></h2><div id="popP"></div></div><div class="pop-media" id="popM"></div></div>
      <div class="tw-nav"><button id="prev">← Newer</button><button id="next">Older →</button></div>
    </div></dialog>`;
  const pop=$("#pop"); let cur=0, typer;
  function show(i){
    cur=i=Math.max(0,Math.min(n-1,i)); const e=L[i];
    $("#popFile").textContent=`entry_${num(i)}`;
    $("#popM").innerHTML=mediaHTML(e.media, e.title);
    $("#popK").textContent=`No.${num(i)} / ${e.date} / ${e.tag}`;
    $("#popP").innerHTML=e.body.map(p=>`<p>${esc(p)}</p>`).join("");
    $("#popBody").scrollTop=0; $("#prev").disabled=i===0; $("#next").disabled=i===n-1;
    clearInterval(typer); const t=$("#popT");
    if(reduce){ t.textContent=e.title; } else { let k=0; t.textContent=""; typer=setInterval(()=>{ t.textContent=e.title.slice(0,++k); if(k>=e.title.length) clearInterval(typer); },28); }
    if(!pop.open) pop.showModal();
    if(!BUNDLE) history.replaceState(null,"","#"+num(i));
  }
  const close=()=>{ clearInterval(typer); pop.querySelectorAll("video").forEach(v=>v.pause()); pop.close(); if(!BUNDLE) history.replaceState(null,"",location.pathname); };
  document.querySelectorAll(".tw-menu button").forEach(b=>b.onclick=()=>show(+b.dataset.i));
  $("#prev").onclick=()=>show(cur-1); $("#next").onclick=()=>show(cur+1); $("#popX").onclick=close;
  pop.addEventListener("click",e=>{ if(e.target===pop) close(); });
  pop.addEventListener("close",()=>pop.querySelectorAll("video").forEach(v=>v.pause()));
  pop.addEventListener("cancel",e=>{ e.preventDefault(); close(); });
  const h = BUNDLE ? "" : location.hash.slice(1); if(h){ const i=L.findIndex((_,k)=>num(k)===h); if(i>=0) show(i); }
  return startPlexus();
};

/* ===== Journey Log: pixel constellation network ===== */
function startPlexus(){
  const cv=$("#plex"), ctx=cv.getContext("2d"), reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W,H,P,GW,GH,low,g,img,pts=[],sig=[],raf,alive=true,px=0,py=0,tx=0,ty=0,tick=0;
  function size(){
    const d=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0); ctx.imageSmoothingEnabled=false;
    P=2; GW=Math.ceil(W/P); GH=Math.ceil(H/P);
    low=document.createElement("canvas"); low.width=GW; low.height=GH; g=low.getContext("2d");
    img=g.createImageData(GW,GH);
    const n=Math.round(Math.min(170,W*H/8500));
    pts=Array.from({length:n},()=>{ const z=Math.random(); return {x:Math.random()*GW,y:Math.random()*GH,z,vx:(Math.random()-.5)*.16*(.4+z),vy:(Math.random()-.5)*.16*(.4+z),o:Math.random()<.1}; });
    pts.sort((a,b)=>a.z-b.z); sig=[];
  }
  // write one pixel into the low-res buffer (max-blend so overlaps stay bright)
  function put(x,y,r,gg,b,a){ if(x<0||y<0||x>=GW||y>=GH) return; const i=(y*GW+x)*4, d=img.data;
    d[i]=Math.max(d[i],r*a)|0; d[i+1]=Math.max(d[i+1],gg*a)|0; d[i+2]=Math.max(d[i+2],b*a)|0; d[i+3]=255; }
  function line(x0,y0,x1,y1,r,gg,b,a){ // stepped Bresenham line
    let dx=Math.abs(x1-x0), sx=x0<x1?1:-1, dy=-Math.abs(y1-y0), sy=y0<y1?1:-1, e=dx+dy;
    for(;;){ put(x0,y0,r,gg,b,a); if(x0===x1&&y0===y1) break; const e2=2*e; if(e2>=dy){ e+=dy; x0+=sx; } if(e2<=dx){ e+=dx; y0+=sy; } } }
  function pointOn(x0,y0,x1,y1,t){ return [Math.round(x0+(x1-x0)*t), Math.round(y0+(y1-y0)*t)]; }
  size(); addEventListener("resize",size);
  const mv=e=>{ tx=(e.clientX/W-.5); ty=(e.clientY/H-.5); }; addEventListener("pointermove",mv);
  function frame(){
    if(!alive) return; tick++;
    px+=(tx-px)*.04; py+=(ty-py)*.04;
    img.data.fill(0);
    const Q=pts.map(p=>{ if(!reduce){ p.x+=p.vx; p.y+=p.vy; if(p.x<-20) p.x=GW+20; if(p.x>GW+20) p.x=-20; if(p.y<-20) p.y=GH+20; if(p.y>GH+20) p.y=-20; }
      const s=(10+p.z*30); return {x:Math.round(p.x-px*s),y:Math.round(p.y-py*s),z:p.z,o:p.o}; });
    const edges=[];
    for(let i=0;i<Q.length;i++){ const a=Q[i];
      for(let k=i+1;k<Q.length;k++){ const b=Q[k]; if(Math.abs(a.z-b.z)>.35) continue;
        const d=Math.hypot(a.x-b.x,a.y-b.y), Lm=(52+((a.z+b.z)/2)*52); if(d<Lm){
          const z=(a.z+b.z)/2, al=(1-d/Lm)*(.14+z*.5);
          if(a.o||b.o) line(a.x,a.y,b.x,b.y,255,120,60,al); else line(a.x,a.y,b.x,b.y,235,235,240,al);
          edges.push([i,k]); } } }
    for(const p of Q){ const s=p.z>.7?1:0, al=.25+p.z*.7, c=p.o?[255,130,70]:[255,255,255];
      for(let dy=0;dy<=s;dy++) for(let dx=0;dx<=s;dx++) put(p.x+dx-(s>>1),p.y+dy-(s>>1),c[0],c[1],c[2],al); }
    // orange signals hopping along the network
    if(!reduce && edges.length && sig.length<6 && Math.random()<.05){ const [i,k]=edges[(Math.random()*edges.length)|0]; sig.push({i,k,t:0}); }
    sig=sig.filter(s=>{ const a=Q[s.i], b=Q[s.k]; if(!a||!b) return false; s.t+=.02; if(s.t>1) return false;
      for(let m=0;m<3;m++){ const [x,y]=pointOn(a.x,a.y,b.x,b.y,Math.max(0,s.t-m*.015)); put(x,y,255,106-m*20,43,1-m*.3); }
      return true; });
    g.putImageData(img,0,0);
    ctx.clearRect(0,0,W,H); ctx.drawImage(low,0,0,GW*P,GH*P);
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  return ()=>{ alive=false; cancelAnimationFrame(raf); removeEventListener("resize",size); removeEventListener("pointermove",mv); };
}

/* ===================== HOME HERO: typed name on a pixel circuit board ===================== */
function startHero(){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  // ---- pixel circuit board: drawn on a coarse grid, then scaled up with crisp pixels
  const cv=$("#bg"), ctx=cv.getContext("2d"); let W,H,P,GW,GH,raf,alive=true,layer,wires=[],packets=[],leds=[],tick=0;
  const R=()=>Math.random(), RI=n=>(Math.random()*n)|0;
  function size(){
    const d=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0); ctx.imageSmoothingEnabled=false;
    P=W<760?5:6; GW=Math.ceil(W/P); GH=Math.ceil(H/P);
    layer=document.createElement("canvas"); layer.width=GW; layer.height=GH; const g=layer.getContext("2d");
    const px=(x,y,c)=>{ g.fillStyle=c; g.fillRect(x,y,1,1); };
    g.fillStyle="#040A1E"; g.fillRect(0,0,GW,GH);
    // chip blocks in rows, with pin columns and a dithered fill
    const rowH=Math.max(10,Math.round(GH/7)), gap=Math.max(3,Math.round(rowH*.3));
    for(let y=gap;y<GH;y+=rowH+gap){
      let x=-RI(8);
      while(x<GW){ const w=8+RI(34);
        if(R()<.8){
          const dense=R()<.35;
          g.fillStyle="#08143A"; g.fillRect(x,y,w,rowH);
          if(dense) for(let yy=y+1;yy<y+rowH-1;yy++) for(let xx=x+1;xx<x+w-1;xx++) if((xx+yy)%2===0) px(xx,yy,"#0A1842");
          const pin=2+RI(3); for(let xx=x+pin;xx<x+w-1;xx+=pin) for(let yy=y+1;yy<y+rowH-1;yy+=2) px(xx,yy,"#0E1F50");
          g.fillStyle="#142A62"; g.fillRect(x,y,w,1); g.fillRect(x,y+rowH-1,w,1); g.fillRect(x,y,1,rowH); g.fillRect(x+w-1,y,1,rowH);
        }
        x+=w+(R()<.3?3+RI(8):1); }
    }
    // wires: L-shaped routes between two points, with vias at the ends and the bend
    wires=[];
    const n=Math.round((GW+GH)/12);
    for(let i=0;i<n;i++){
      const x0=RI(GW), y0=RI(GH), x1=RI(GW), y1=RI(GH), path=[];
      const sx=Math.sign(x1-x0)||1, sy=Math.sign(y1-y0)||1;
      if(R()<.5){ for(let x=x0;x!==x1;x+=sx) path.push([x,y0]); for(let y=y0;y!==y1+sy;y+=sy) path.push([x1,y]); }
      else { for(let y=y0;y!==y1;y+=sy) path.push([x0,y]); for(let x=x0;x!==x1+sx;x+=sx) path.push([x,y1]); }
      if(path.length<12) continue;
      path.forEach(([x,y])=>px(x,y,"#132D6C"));
      [path[0],path[path.length-1]].forEach(([x,y])=>{ g.fillStyle="#2E4E9E"; g.fillRect(x-1,y-1,2,2); });
      wires.push(path);
    }
    // LEDs that blink now and then
    leds=Array.from({length:Math.round(GW*GH/1600)},()=>({x:RI(GW),y:RI(GH),c:R()<.3?"#FF6A2B":"#6E93FF",on:R()<.5}));
    // dithered fade into navy at the bottom
    const f0=Math.round(GH*.75);
    for(let y=f0;y<GH;y++){ const t=(y-f0)/(GH-f0); for(let x=0;x<GW;x++){ const th=[0,.5,.25,.75][(x%2)+2*(y%2)]; if(t>th) px(x,y,"#040A1E"); } }
    packets=Array.from({length:Math.max(6,Math.round(wires.length*.5))},()=>spawn(true));
  }
  function spawn(anywhere){
    const w=wires[RI(wires.length)], rev=R()<.5;
    return { w, rev, i:anywhere?RI(w.length):0, speed:1+RI(3), hot:R()<.14, len:4+RI(4) };
  }
  const TAIL=["#EAF2FF","#A9C1FF","#6787DD","#3A57A8","#26407F","#1E3470","#1B2F66","#1A2C60"];
  const HOT=["#FFE0B8","#FF9A5C","#FF6A2B","#C74A16","#8E3510","#5E260D","#3E1A0B","#2A1308"];
  size(); addEventListener("resize",size);
  function frame(){
    if(!alive) return;
    tick++;
    ctx.drawImage(layer,0,0,GW*P,GH*P);
    for(const l of leds){ if(!reduce && R()<.004) l.on=!l.on; if(l.on){ ctx.fillStyle=l.c; ctx.fillRect(l.x*P,l.y*P,P,P); } }
    packets.forEach((q,k)=>{
      if(!reduce && tick%q.speed===0) q.i++;
      if(q.i-q.len>=q.w.length){ packets[k]=spawn(false); return; }
      const pal=q.hot?HOT:TAIL;
      for(let t=q.len-1;t>=0;t--){ const idx=q.i-t; if(idx<0||idx>=q.w.length) continue;
        const [x,y]=q.w[q.rev?q.w.length-1-idx:idx]; ctx.fillStyle=pal[Math.min(t,pal.length-1)]; ctx.fillRect(x*P,y*P,P,P); }
    });
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  // typing
  const NAME="Shivali Munshi.", el=$("#typed"); let i=0, timer;
  function type(){ clearTimeout(timer); i=0; el.textContent="";
    if(reduce){ el.innerHTML=esc(NAME).replace(/\.$/,'<span class="dot">.</span>'); return; }
    const step=()=>{ ++i; if(NAME[i-1]!==" ") SFX.key(); el.innerHTML=esc(NAME.slice(0,i)).replace(/\.$/,'<span class="dot">.</span>');
      if(i<NAME.length) timer=setTimeout(step, NAME[i-1]===" "?160:70+Math.random()*60); };
    timer=setTimeout(step,400); }
  type();
  return ()=>{ alive=false; cancelAnimationFrame(raf); clearTimeout(timer); removeEventListener("resize",size); };
}

/* ===== card hover: 3D tilt toward the cursor ===== */
(function(){
  if(matchMedia("(hover: none)").matches) return;
  const SEL=".gbx,.tw-menu button,.mt-slots button";
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("pointermove",e=>{
    const el=e.target.closest(SEL); if(!el) return;
    const r=el.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    el.classList.add("fx");
    if(!reduce){ const amt=Math.max(2,Math.min(8,600/r.width)); el.style.setProperty("--ry",((x-.5)*2*amt)+"deg"); el.style.setProperty("--rx",((.5-y)*2*amt)+"deg"); }
  });
  document.addEventListener("pointerout",e=>{ const el=e.target.closest(SEL); if(el && !el.contains(e.relatedTarget)){ el.style.setProperty("--rx","0deg"); el.style.setProperty("--ry","0deg"); el.classList.remove("fx"); } });
})();

/* type page titles in, like the name on the cover */
function typeTitles(){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".tt[data-type]").forEach(el=>{
    const T=el.dataset.type, fmt=s=>esc(s).replace(/\.$/,'<span class="dot">.</span>')+'<span class="caret" aria-hidden="true"></span>';
    if(reduce){ el.innerHTML=fmt(T); return; }
    let i=0; el.innerHTML=fmt("");
    const step=()=>{ el.innerHTML=fmt(T.slice(0,++i)); if(T[i-1]!==" ") SFX.key(); if(i<T.length) setTimeout(step,T[i-1]===" "?150:65+Math.random()*55); };
    setTimeout(step,250);
  });
}

/* ===== keyboard-click sound effects (Web Audio, synthesized: no sound files) ===== */
const SFX=(()=>{
  let ctx=null, noise=null;
  function init(){
    if(ctx) return ctx;
    const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null;
    ctx=new AC();
    const len=Math.floor(ctx.sampleRate*.05); noise=ctx.createBuffer(1,len,ctx.sampleRate);
    const d=noise.getChannelData(0); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
    return ctx;
  }
  function click(){
    const c=init(); if(!c) return;
    if(c.state==="suspended") c.resume().catch(()=>{});
    const t=c.currentTime, v=.85+Math.random()*.3;
    // the "tick": filtered noise burst, like a key switch
    const n=c.createBufferSource(); n.buffer=noise; n.playbackRate.value=v;
    const bp=c.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=2600*v; bp.Q.value=1.4;
    const g1=c.createGain(); g1.gain.setValueAtTime(.55,t); g1.gain.exponentialRampToValueAtTime(.001,t+.045);
    n.connect(bp).connect(g1).connect(c.destination); n.start(t); n.stop(t+.05);
    // the "thock": short low body as the key bottoms out
    const o=c.createOscillator(); o.type="square"; o.frequency.setValueAtTime(190*v,t); o.frequency.exponentialRampToValueAtTime(70,t+.04);
    const lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=900;
    const g2=c.createGain(); g2.gain.setValueAtTime(.18,t); g2.gain.exponentialRampToValueAtTime(.001,t+.05);
    o.connect(lp).connect(g2).connect(c.destination); o.start(t); o.stop(t+.06);
  }
  // softer, quicker tick for typed-out text
  function key(){
    const c=init(); if(!c) return;
    if(c.state==="suspended"){ c.resume().catch(()=>{}); if(c.state==="suspended") return; }
    const t=c.currentTime, v=.9+Math.random()*.25;
    const n=c.createBufferSource(); n.buffer=noise; n.playbackRate.value=v*1.2;
    const bp=c.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=3200*v; bp.Q.value=1.6;
    const g=c.createGain(); g.gain.setValueAtTime(.32,t); g.gain.exponentialRampToValueAtTime(.001,t+.03);
    n.connect(bp).connect(g).connect(c.destination); n.start(t); n.stop(t+.035);
    const o=c.createOscillator(); o.type="square"; o.frequency.setValueAtTime(240*v,t); o.frequency.exponentialRampToValueAtTime(90,t+.025);
    const lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=1100;
    const g2=c.createGain(); g2.gain.setValueAtTime(.09,t); g2.gain.exponentialRampToValueAtTime(.001,t+.03);
    o.connect(lp).connect(g2).connect(c.destination); o.start(t); o.stop(t+.035);
  }
  const CLICKABLE='a,button';
  document.addEventListener("pointerdown",e=>{ if(e.button===0 && e.target.closest(CLICKABLE)) click(); });
  document.addEventListener("keydown",e=>{ if(e.repeat) return; if(/^[1-3]$/.test(e.key)||((e.key==="Enter"||e.key===" ")&&e.target.closest(CLICKABLE))) click(); });
  return { click, key };
})();

/* ===================== BOOT ===================== */
let cleanup=null;
function render(){
  if (cleanup) { cleanup(); cleanup=null; }
  document.documentElement.classList.remove("lock");
  const page = BUNDLE ? (location.hash.slice(1) || "home") : (document.body.dataset.page || "home");
  const app = $("#app"); window.scrollTo(0,0);
  cleanup = (PAGES[page] || PAGES.home)(app) || null;
  typeTitles();
}
if (BUNDLE) addEventListener("hashchange", render);
render();
