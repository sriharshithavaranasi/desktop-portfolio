// The desktop viewer reflows this text for readability. Save always uses the supplied PDF.
export const resume = {
  name: 'Sri Harshitha Varanasi',
  nickname: 'Harshitha',
  tagline: 'Software engineering | AI security | Embedded systems',
  location: 'Athens, Georgia',
  summary: 'I study how language models respond to authority and build safeguards for AI agents. I’m a Computer Science student in the University of Georgia’s Morehead Honors College, with a minor in Statistics.',
  stats: [
    { n: '540', l: 'AI responses studied' }, { n: '40', l: 'researchers led' },
    { n: '<$40', l: 'Lumi build cost' }, { n: '27', l: 'hardware configurations' }
  ],
  education: [
    {title: 'B.S. Computer Science · Minor in Statistics', org: 'University of Georgia, Morehead Honors College', location: 'Athens, GA', dates: 'Expected May 2028', bullets: [
      'Certificates in Applied Data Science, Cybersecurity and Privacy, and AI – Computing.',
      'Google certifications in AI, Cybersecurity and Data Analytics.'
    ]}
  ],
  experience: [
    {title:'Incoming Software Development Engineer Intern', org:'Amazon', dates:'Summer 2027', location:'Seattle, WA'},
    {title:'Lead AI Security Engineer', org:'AgenTrust', dates:'Sep 2026 – Present', location:'Athens, GA', bullets:[
      'Build safeguards that evaluate each agent action and allow, escalate or block it.',
      'Score actions across four tools for authority, alignment, manipulation and reversibility.',
      'Apply our authority-bias research to tests of how agents respond to urgency and impersonation.'
    ]},
    {title:'Student Cybersecurity and Engineering Initiative Lead', org:'UGA LLM Lab', location:'Athens, GA', dates:'Oct 2026 – Present', bullets:[
      'Selected by the lab director to start the cybersecurity initiative. Recruited and lead a team of four students building security software and conducting research.',
      'Create opportunities for UGA students to enter cybersecurity through research projects and mentorship.'
    ]},
    {title:'Undergraduate Lead Researcher · LLM Sycophancy and Authority Bias',org:'University of Georgia, School of Computing',location:'Athens, GA', dates:'Jan 2026 – Present',bullets:[
      'Studied 540 GPT-5.1 and Gemini 3 responses. Changing tone alone increased answer length by 61.3%.',
      'Layperson framing preserved zero of six required formulas, while authoritative framing retained 88%.',
      'Led 40 undergraduate, graduate and PhD researchers to a CHI 2027 submission in nine months.'
    ]},
    {title:'Project Manager and Researcher · World Models at the Edge',org:'AI@UGA',location:'Athens, GA',dates:'Sep 2026 – Present',bullets:[
      'Lead a benchmark of open-weight world models across 27 configurations, testing four hypotheses.',
      'Track five metrics including latency and energy on GPUs, NVIDIA Jetson Orin and Qualcomm NPUs. Run weekly sprints and coordinate with the faculty advisor on the benchmark and paper.'
    ]},
    {title:'ML Researcher · RLHF Data',org:'Spoof',location:'Remote',dates:'Apr – May 2026',bullets:[
      'Completed 50 RLHF tasks and about 2,000 preference comparisons. Wrote a rationale for each judgment of model helpfulness and accuracy.',
      'Applied that experience to the scoring rubric for our 40-person study.'
    ]}
  ],
  projects: [
    {title:'Synthesis Quality Auditor',org:'Llama · Groq API · Vercel · LLM evaluation',dates:'2026',bullets:['Built and deployed a claim-by-claim auditor for AI research summaries. Verified 94.1% of claims and identified 29 cases of sycophantic drift.']},
    {title:'Lumi · Tactile Braille Tutor',org:'Hacklanta · Arduino · C++ · Python · Computer vision',dates:'Oct 2026',bullets:['Built a braille tutor for under $40. Wrote firmware for seven buttons, six LEDs and a stepper wheel, and added a computer vision layer that turns photos into lessons.']},
    {title:'VOLTra · EV Battery Recycling Platform',org:'Hackalytics at Georgia Tech · Python · Government APIs',dates:'2025',bullets:['Built a full-stack platform mapping recycling gaps across all 50 states. Estimated $8.2B to $28.3B in critical minerals lost each year.']}
  ],
  teaching: [
    {title:'Advanced Telugu Teacher',org:'SiliconAndhra Manabadi',dates:'Aug 2021 – Present',bullets:['Teach weekly classes for more than 20 students.']},
    {title:'Author and Investigative Journalist',org:'PGurus',dates:'May 2023 – Present',bullets:['Write geopolitical investigations reaching more than 100,000 readers.']}
  ],
  skills: [
    {label:'Languages',items:['Python','Java','C/C++','SQL (PostgreSQL)','JavaScript','R','HTML/CSS']},
    {label:'AI and ML',items:['LLM evaluation','AI agent security','Prompt injection','RLHF','Computer vision','World models','Edge AI']},
    {label:'Libraries',items:['pandas','NumPy','Matplotlib','Flask','FastAPI','React','Node.js','Anthropic API','Hugging Face']},
    {label:'Tools',items:['Git','Docker','GitHub Actions','CI/CD','GCP','NVIDIA Jetson Orin','Qualcomm NPU','Arduino']}
  ],
  highlights: [
    {key:'work',title:'Amazon · Summer 2027',text:'Incoming Software Development Engineer Intern in Seattle.'},
    {key:'research',title:'Authority bias at UGA',text:'I led 40 researchers through a study of 540 model responses and a submission to CHI 2027.'},
    {key:'hardware',title:'Lumi at Hacklanta',text:'I built a tactile braille tutor for under $40. It can turn photos into lessons.'},
    {key:'edge',title:'World Models at the Edge',text:'I lead a benchmark measuring latency and energy use across 27 hardware and model configurations.'}
  ],
  chips:['Python','C/C++','Java','JavaScript','SQL','R','AI agent security','LLM evaluation','RLHF','Computer vision','React','FastAPI','Docker','Jetson Orin','Arduino','ESP32']
};
export default resume;
