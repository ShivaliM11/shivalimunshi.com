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
    <div class="mt-deco" aria-hidden="true"><svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mtBase" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A1A8E"/><stop offset=".55" stop-color="#3A1278"/><stop offset="1" stop-color="#2A0E5E"/></linearGradient>
        <linearGradient id="mtW1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A43AB4"/><stop offset="1" stop-color="#7A2496"/></linearGradient>
        <linearGradient id="mtW2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A2FA8"/><stop offset="1" stop-color="#6E2298"/></linearGradient>
        <linearGradient id="mtW3" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#5C1E96"/><stop offset="1" stop-color="#3C1580"/></linearGradient>
        <pattern id="mtHatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="14" stroke="rgba(255,255,255,.28)" stroke-width="2"/></pattern>
        <pattern id="mtDots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.2" fill="rgba(255,255,255,.55)"/></pattern>
        <radialGradient id="mtGlow"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="rgba(255,255,255,.7)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#mtBase)"/>
      <g class="w w3"><path d="M-100 620 C 200 520 380 700 640 610 C 900 520 1020 300 1300 360 C 1500 400 1620 300 1700 260 L1700 1100 L-100 1100 Z" fill="url(#mtW3)" opacity=".9"/></g>
      <g class="w w1"><path d="M760 -60 C 700 80 820 200 980 220 C 1160 240 1220 360 1380 380 C 1520 400 1600 340 1700 300 L1700 -60 Z" fill="url(#mtW1)"/></g>
      <g class="w w2"><path d="M-120 520 C 60 470 200 560 300 650 C 420 760 600 720 760 800 C 900 870 960 1000 1000 1100 L-120 1100 Z" fill="url(#mtW2)"/></g>
      <g class="w w4"><path d="M1100 1100 C 1150 960 1280 900 1420 920 C 1540 940 1620 880 1700 820 L1700 1100 Z" fill="#8A2BA2" opacity=".85"/></g>
      <circle cx="210" cy="210" r="130" fill="url(#mtHatch)"/>
      <circle cx="1460" cy="640" r="120" fill="url(#mtHatch)"/>
      <rect x="30" y="660" width="200" height="200" fill="url(#mtDots)"/>
      <rect x="1080" y="840" width="260" height="22" fill="url(#mtDots)"/>
      <rect x="520" y="22" width="260" height="22" fill="url(#mtDots)"/>
      <g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2">
        <path d="M60 120 l14 -24 l14 24 z"/><path d="M1080 940 l16 -28 l16 28 z"/><path d="M1340 80 l12 -20 l12 20 z"/>
        <rect x="200" y="410" width="18" height="18"/><rect x="880" y="160" width="16" height="16"/>
        <circle cx="560" cy="700" r="16"/><circle cx="1380" cy="120" r="10"/><circle cx="980" cy="560" r="12"/>
      </g>
      <g class="sp"><circle cx="95" cy="95" r="22" fill="url(#mtGlow)"/><circle cx="1500" cy="560" r="26" fill="url(#mtGlow)"/><circle cx="1150" cy="330" r="12" fill="url(#mtGlow)"/><circle cx="420" cy="380" r="14" fill="url(#mtGlow)"/><circle cx="1480" cy="920" r="18" fill="url(#mtGlow)"/></g>
    </svg></div>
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
};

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

/* ===== Journey Log: 3D plexus network background ===== */
function startPlexus(){
  const cv=$("#plex"), ctx=cv.getContext("2d"), reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W,H,pts=[],raf,alive=true,px=0,py=0,tx=0,ty=0;
  function size(){ const d=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0);
    const n=Math.round(Math.min(170,W*H/9000));
    pts=Array.from({length:n},()=>{ const z=Math.random(); return {x:Math.random()*W,y:Math.random()*H,z,vx:(Math.random()-.5)*.25*(.4+z),vy:(Math.random()-.5)*.25*(.4+z),o:Math.random()<.12}; });
    pts.sort((a,b)=>a.z-b.z); }
  size(); addEventListener("resize",size);
  const mv=e=>{ tx=(e.clientX/W-.5); ty=(e.clientY/H-.5); }; addEventListener("pointermove",mv);
  function frame(){
    if(!alive) return;
    px+=(tx-px)*.04; py+=(ty-py)*.04;
    ctx.clearRect(0,0,W,H);
    const P=pts.map(p=>{ if(!reduce){ p.x+=p.vx; p.y+=p.vy; if(p.x<-40) p.x=W+40; if(p.x>W+40) p.x=-40; if(p.y<-40) p.y=H+40; if(p.y>H+40) p.y=-40; }
      const s=20+p.z*60; return {x:p.x-px*s,y:p.y-py*s,z:p.z,o:p.o}; });
    for(let i=0;i<P.length;i++){ const a=P[i];
      for(let k=i+1;k<P.length;k++){ const b=P[k]; if(Math.abs(a.z-b.z)>.35) continue;
        const d=Math.hypot(a.x-b.x,a.y-b.y), L=90+((a.z+b.z)/2)*90; if(d<L){
          const z=(a.z+b.z)/2, al=(1-d/L)*(.08+z*.55);
          ctx.strokeStyle=(a.o||b.o)?`rgba(255,120,60,${al})`:`rgba(235,235,240,${al})`; ctx.lineWidth=.5+z*.9;
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); } } }
    for(const p of P){ const r=.8+p.z*3.2, al=.18+p.z*.82;
      if(p.z>.75){ ctx.fillStyle=p.o?`rgba(255,106,43,${al*.25})`:`rgba(255,255,255,${al*.18})`; ctx.beginPath(); ctx.arc(p.x,p.y,r*3,0,7); ctx.fill(); }
      ctx.fillStyle=p.o?`rgba(255,130,70,${al})`:`rgba(255,255,255,${al})`; ctx.beginPath(); ctx.arc(p.x,p.y,r,0,7); ctx.fill(); }
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  return ()=>{ alive=false; cancelAnimationFrame(raf); removeEventListener("resize",size); removeEventListener("pointermove",mv); };
}

/* ===================== HOME HERO: typed name on moving blue background ===================== */
function startHero(){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv=$("#bg"), ctx=cv.getContext("2d"); let W,H,raf,alive=true,layer,traces=[],pulses=[];
  const R=()=>Math.random();
  function size(){
    const d=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; cv.width=W*d; cv.height=H*d; ctx.setTransform(d,0,0,d,0,0);
    layer=document.createElement("canvas"); layer.width=W*d; layer.height=H*d; const g=layer.getContext("2d"); g.setTransform(d,0,0,d,0,0);
    g.fillStyle="#040A1E"; g.fillRect(0,0,W,H);
    // chip floorplan: rows of translucent blocks with fine column lines
    const rowH=Math.max(70,Math.min(120,H/7)), gap=rowH*.32;
    for(let y=gap*.6;y<H;y+=rowH+gap){
      let x=-R()*60;
      while(x<W){ const w=60+R()*230; if(R()<.82){
          const a=.03+R()*.08; g.fillStyle=`rgba(52,92,200,${a})`; g.fillRect(x,y,w,rowH);
          g.strokeStyle=`rgba(110,150,255,${a*.9})`; g.lineWidth=1; g.strokeRect(x+.5,y+.5,w-1,rowH-1);
          g.strokeStyle=`rgba(140,175,255,${a*.55})`; const cw=6+R()*14;
          for(let cx=x+cw;cx<x+w;cx+=cw){ g.beginPath(); g.moveTo(cx+.5,y); g.lineTo(cx+.5,y+rowH); g.stroke(); }
          if(R()<.5){ const sx=x+w*(.3+R()*.4); g.strokeStyle=`rgba(20,30,70,${a})`; g.beginPath(); g.moveTo(sx,y); g.lineTo(sx,y+rowH); g.stroke(); }
        } x+=w+(R()<.3?20+R()*60:4); }
    }
    // traces
    traces=[];
    const nh=Math.round(H/26), nv=Math.round(W/70);
    for(let i=0;i<nh;i++){ const y=Math.round(R()*H)+.5, x1=R()<.4?0:R()*W*.5, x2=R()<.4?W:x1+W*(.2+R()*.6); traces.push({x1,y1:y,x2,y2:y}); }
    for(let i=0;i<nv;i++){ const x=Math.round(R()*W)+.5, y1=R()*H*.6, y2=y1+H*(.1+R()*.5); traces.push({x1:x,y1,x2:x,y2}); }
    traces.forEach(t=>{ g.strokeStyle=`rgba(96,140,240,${.1+R()*.15})`; g.lineWidth=R()<.2?2:1; g.beginPath(); g.moveTo(t.x1,t.y1); g.lineTo(t.x2,t.y2); g.stroke();
      const n=2+(R()*4|0); for(let k=0;k<n;k++){ const f=R(), px=t.x1+(t.x2-t.x1)*f, py=t.y1+(t.y2-t.y1)*f, s=3+(R()*3|0); g.fillStyle=`rgba(130,170,255,${.2+R()*.2})`; g.fillRect(px-s/2,py-s/2,s,s); } });
    // fade to navy at the bottom, like the original
    const fd=g.createLinearGradient(0,H*.72,0,H); fd.addColorStop(0,"rgba(4,10,30,0)"); fd.addColorStop(1,"rgba(4,10,30,.95)"); g.fillStyle=fd; g.fillRect(0,H*.72,W,H*.28);
    pulses=Array.from({length:Math.round(traces.length*.18)},spawn);
  }
  function spawn(){ const t=traces[(R()*traces.length)|0], len=Math.hypot(t.x2-t.x1,t.y2-t.y1);
    return {t,len,p:-R()*len,v:(.6+R()*1.6)*(R()<.5?1:-1),l:30+R()*70}; }
  size(); addEventListener("resize",size);
  function frame(){
    if(!alive) return;
    ctx.drawImage(layer,0,0,W,H);
    ctx.lineCap="round";
    pulses.forEach((q,i)=>{
      if(!reduce) q.p+=q.v;
      if(q.p>q.len+q.l||q.p<-q.l-q.len) { pulses[i]=spawn(); pulses[i].p=pulses[i].v>0?-pulses[i].l:pulses[i].len+pulses[i].l; return; }
      const {t}=q, dx=(t.x2-t.x1)/q.len, dy=(t.y2-t.y1)/q.len;
      const a=Math.max(0,Math.min(q.len,q.p)), b=Math.max(0,Math.min(q.len,q.p-Math.sign(q.v)*q.l));
      if(a===b) return;
      const x1=t.x1+dx*b, y1=t.y1+dy*b, x2=t.x1+dx*a, y2=t.y1+dy*a;
      const gr=ctx.createLinearGradient(x1,y1,x2,y2); gr.addColorStop(0,"rgba(255,255,255,0)"); gr.addColorStop(1,"rgba(235,242,255,.55)");
      ctx.strokeStyle=gr; ctx.lineWidth=2; ctx.shadowColor="rgba(200,220,255,.5)"; ctx.shadowBlur=5;
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    });
    ctx.shadowBlur=0;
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
