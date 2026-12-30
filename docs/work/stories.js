// Keyed by the stable IDs in data/site.json.
export const stories = {
  agentrust: {
    context:'Lead AI Security Engineer · AgenTrust', question:'Who actually asked the agent to do that?',
    paragraphs:[
      'A message can sound urgent and official without having the authority to change what a user asked for. At AgenTrust, I work on the decision an AI agent has to make before it takes an action.',
      'For each proposed action, we ask four questions. Who authorized it? Does it match the user’s goal? Is something trying to manipulate the agent? Can the action be undone?',
      'I apply that check across four tools. The system can let the action proceed, ask for a decision, or block it. The design grew out of our UGA research on how models respond to authority.'
    ], tags:['Agent security','LLM evaluation','Human oversight'], related:'authority'
  },
  lumi: {
    context:'Hacklanta · October 2026', question:'What if a photo could become a braille lesson?',
    paragraphs:[
      'I wanted to build something a learner could use with their hands while keeping the cost within a student budget. Lumi’s parts came in under $40.',
      'I wrote the firmware that connects seven buttons, six LEDs and a stepper wheel. The physical controls give the learner a way to interact with a lesson, and a computer vision layer turns photos into new lesson material.',
      'My favorite part is the handoff between the two. The software starts with an image and the hardware gives the learner something tangible to explore.'
    ], tags:['Arduino','C++','Python','Computer vision'], related:'bomma'
  },
  authority: {
    context:'Undergraduate Lead Researcher · UGA School of Computing', question:'Does sounding confident change the answer?',
    paragraphs:[
      'We studied what happens when the tone of a question changes. Across 540 responses from GPT-5.1 and Gemini 3, tone alone increased answer length by 61.3%.',
      'The difference I keep coming back to is what disappeared. With layperson framing, the answers dropped all six required formulas. With authoritative framing, the models retained 88%. Two people asking for the same information could walk away with very different explanations.',
      'I led a team of 40 undergraduate, graduate and PhD researchers. We developed a shared scoring rubric and submitted the study to CHI 2027 after nine months.'
    ], tags:['Sycophancy','Authority bias','GPT-5.1','Gemini 3'], related:'auditor'
  },
  bomma: {
    context:'Personal build · ESP32 camera', question:'Could I make a digital disposable camera for my backpack?',
    paragraphs:[
      'Bomma was my first hardware project. I wanted the simplicity of a disposable camera. One physical button takes a photo, and I can check the pictures on my phone later.',
      'I connected an OV2640 camera to an ESP32, saved photos to a microSD card and built a little web gallery with a live view. The first time I unplugged the USB cable and saw the camera feed keep going on battery power, it finally felt like a camera.',
      'Getting it small enough to carry meant transferring everything to a tiny breadboard, fixing loose jumper wires and making a case.'
    ], tags:['ESP32','OV2640','microSD','Web gallery'], related:'lumi'
  },
  auditor: {
    context:'Independent project · 2026', question:'Which parts of an AI summary can I trace back to the paper?',
    paragraphs:[
      'When a model summarizes a paper, a single unsupported sentence can change the conclusion a reader takes away. I built a tool that checks each generated claim against the source.',
      'I deployed the auditor on Vercel using Llama through the Groq API. It verified 94.1% of claims in the AI research summaries I evaluated.',
      'The audit also caught 29 cases of sycophantic drift, where the summary leaned toward agreement at the expense of the source.'
    ], tags:['Llama','Groq API','Vercel','LLM evaluation'], related:'agentrust'
  },
  voltra:{
    context:'Hackalytics · Georgia Tech · 2025', question:'How much value do we lose when batteries go unrecycled?',
    paragraphs:[
      'I wanted to see where the gaps in EV battery recycling were, and what those gaps meant for the critical minerals inside the batteries.',
      'I built a Python platform that pulls data from government APIs and organizes it by state. That made it possible to compare all 50 states and look at recycling policy at a local level.',
      'The estimate ranged from $8.2 billion to $28.3 billion worth of critical minerals lost each year.'
    ], tags:['Python','Federal data','Policy analysis','EV batteries'], related:'edge'
  },
  edge:{
    context:'Project Manager and Researcher · AI@UGA',question:'Can a world model run in real time on a small device?',
    paragraphs:[
      'A model that runs well on a large GPU might be too slow or use too much energy on a smaller device. I lead a team measuring those tradeoffs for open-weight world models.',
      'We’re testing four hypotheses across 27 configurations on GPUs, NVIDIA Jetson Orin and Qualcomm NPUs. We track five measures, including latency and energy use.',
      'I run our weekly sprints and work directly with our faculty advisor. We’re building a benchmark and writing a paper about what we find.'
    ],tags:['Edge AI','World models','Jetson Orin','Qualcomm NPU'], related:'voltra'
  },
  words:{
    context:'SiliconAndhra Manabadi · PGurus',question:'How do you make a complicated idea clear?',
    paragraphs:[
      'I teach advanced Telugu at SiliconAndhra Manabadi. I’ve taught weekly classes for more than five years, working with over 20 students. Teaching keeps me connected to my language and makes me pay attention to the questions students ask.',
      'Since 2023, I’ve also written investigative pieces on geopolitics for PGurus. Those stories have reached more than 100,000 readers.',
      'A classroom and a byline have taught me the same habit. When an explanation doesn’t land, go back and find the step you took for granted.'
    ],tags:['Language education','Teaching','Investigative journalism'], related:'authority'
  }
};
