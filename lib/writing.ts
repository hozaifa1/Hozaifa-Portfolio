export type InlinePart = string | { href: string; label: string };

export type PostBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; parts: InlinePart[] }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; label: string; head: string[]; rows: string[][] }
  | { type: 'figure'; src: string; width: number; height: number; alt: string; caption: string };

// Text in posts may use _{...} for subscripts and ^{...} for superscripts, e.g. I_{ON}, 10^{20}.

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  datePublished: string;
  dateLabel: string;
  keywords: string[];
  body: PostBlock[];
  authorNote: string;
};

const p = (...parts: InlinePart[]): PostBlock => ({ type: 'p', parts });
const h2 = (text: string): PostBlock => ({ type: 'h2', text });

export const posts: Post[] = [
  {
    slug: 'ieee-eds-tcad-hackathon-gaa-nanowire',
    title: 'How I designed a 6 nm silicon nanowire transistor for the IEEE EDS TCAD Hackathon 2026',
    seoTitle: 'GAA Nanowire nMOS in Sentaurus TCAD | IEEE TCAD Hackathon',
    description:
      'My IEEE EDS TCAD Hackathon 2026 entry: a 6 nm gate-all-around silicon nanowire nMOS in Sentaurus TCAD, where 1 GPa stress gave 35% more on-current.',
    summary:
      'I entered the IEEE EDS TCAD Hackathon 2026, a 48-hour contest for students, and this is how I built my entry. It is a gate-all-around silicon nanowire transistor, 6 nm wide with a 15 nm gate, designed in Sentaurus TCAD. Switched on at 0.7 V, it carries 5.42 µA, and 1 GPa of tensile stress adds 35% to that. I was selected among the three winners.',
    datePublished: '2026-11-27',
    dateLabel: '27 November 2026',
    keywords: [
      'IEEE EDS TCAD Hackathon 2026',
      'gate-all-around nanowire FET',
      'Sentaurus TCAD',
      'silicon nanowire nMOS',
      'strain engineering',
      'band-to-band tunneling',
      'density-gradient quantum correction',
      'equivalent oxide thickness',
    ],
    body: [
      h2('What was the IEEE EDS TCAD Hackathon 2026?'),
      p(
        "TCAD (technology computer-aided design) software simulates how a transistor will behave before it is fabricated. The Educational Activities Committee of the IEEE Electron Devices Society (EDS) organizes this hackathon as part of FET100, which marks 100 years since Julius Lilienfeld's 1925 patent on the field-effect transistor.",
      ),
      p(
        'The 2026 edition was held from 9 am on 8 July to 9 am on 10 July 2026, Pacific time. It is an individual contest for students. Judges simulate every submitted project again to check that it reproduces the reported results.',
      ),
      p(
        'The ',
        { href: 'https://eds.ieee.org/education/competitions', label: 'IEEE EDS competitions page' },
        ' lists three winners: Mohith Sai Bathina (IIT Bhubaneswar), Tushar Dudeja (Vellore Institute of Technology) and me, S M Hozaifa Hossain, from the University of Dhaka. The 2025 winners came from India and China, so I am the first winner from Bangladesh.',
      ),

      h2('What did the 2026 problem ask for?'),
      p(
        'The task was to design an n-type silicon nanowire transistor and simulate it in 2D cylindrical coordinates. That means a flat cross-section that the software treats as round. Most of the device was fixed by the rules:',
      ),
      {
        type: 'table',
        label: 'Fixed constraints in the 2026 problem',
        head: ['Constraint', 'Value'],
        rows: [
          ['Gate length', '15 nm'],
          ['Wire diameter', '6 nm'],
          ['Equivalent oxide thickness (EOT)', '0.9 nm'],
          ['Gate work function', '4.4 eV'],
          ['Supply voltage (V_{DD})', '0.7 V'],
          ['Temperature', '300 K'],
          ['Inner spacer', '4 nm'],
          ['Stress along the wire', '1 GPa'],
          ['Channel doping', 'undoped (10^{15} cm^{-3})'],
          ['Highest doping anywhere', 'below 5 × 10^{20} cm^{-3}'],
        ],
      },
      p(
        'The rules also required band-to-band tunneling, quantum corrections, drift-diffusion transport and suitable mobility models. Drift-diffusion is the standard, simpler way to model how electrons move: they drift with the electric field and spread out from crowded regions. Mobility is how easily they move through the silicon.',
      ),
      p(
        'Each entry reported four numbers: on-current (I_{ON}), off-current (I_{OFF}), peak transconductance (g_{m}) and the highest electron velocity in the device. I_{ON} is the current with 0.7 V on both the gate and the drain. I_{OFF} is the leakage with the gate at 0 V. Transconductance is how much the current changes for each volt on the gate.',
      ),
      p(
        'Each entry also had to include a self-contained project under 10 MB that needs no extra scripts or settings, and a report under three pages. That left two design choices. The gate insulator has two layers, and I could pick how thick each one is, as long as the EOT stayed at 0.9 nm. I could also pick how to dope the source and drain.',
      ),

      h2('How did I build the nanowire in Sentaurus?'),
      p(
        "I built the device in Sentaurus TCAD from Synopsys. In a gate-all-around transistor the gate wraps the whole wire, so it controls the channel from every side. Because the wire is round, I only drew a flat slice, from the wire's center line outward. Sentaurus then treats that slice as if it were spun around the center line. That gives the current for the full wire while costing only a 2D simulation.",
      ),
      {
        type: 'figure',
        src: '/images/slides/nanowire-cross-section.webp',
        width: 1600,
        height: 742,
        alt: 'Axisymmetric cross-section of the gate-all-around nanowire: 6 nm silicon wire, SiO2 and HfO2 gate stack, TiN gate 15 nm long, and nitride inner spacers.',
        caption: 'The simulated slice. The center line of the wire is at r = 0.',
      },
      p(
        "The gate stack is a 0.4 nm silicon dioxide (SiO_{2}) layer on the silicon, then 2.82 nm of hafnium oxide (HfO_{2}), then a titanium nitride (TiN) gate. Silicon nitride spacers 4 nm long sit on each side of the gate and keep it apart from the source and drain. The gate metal's work function, 4.4 eV, was fixed by the rules. It mostly sets the gate voltage at which the transistor turns on. The source and drain are doped with arsenic at 3 × 10^{20} cm^{-3}, which is 40% below the 5 × 10^{20} cm^{-3} limit. The doping stops sharply at the edge of the spacer.",
      ),
      p(
        'EOT is the thickness of plain SiO_{2} that would give the same capacitance as the real stack. With a dielectric constant of 3.9 for SiO_{2} and 22 for HfO_{2}:',
      ),
      p('EOT = t_{SiO2} + t_{HfO2} × 3.9/22 = 0.4 + 2.82 × 0.177 = 0.90 nm'),

      h2('Which physics models did I turn on?'),
      {
        type: 'table',
        label: 'Physics models used in the simulation',
        head: ['Effect', 'Sentaurus model', 'Why it matters here'],
        rows: [
          ['Quantum confinement', 'Density gradient (eQuantumPotential)', 'In a 6 nm wire, quantum effects push electrons off the oxide surface toward the middle'],
          ['Mobility', 'Philips unified, Lombardi, high-field saturation', 'Electrons slow down when they hit dopant atoms or the rough oxide surface, and at high fields their speed levels off'],
          ['Stress', 'Piezo with subband and deformation-potential terms', '1 GPa changes both the band structure and the mobility'],
          ['Leakage', 'Nonlocal-path band-to-band tunneling', 'Sets the off-current at the drain edge'],
          ['Heavy doping', 'OldSlotboom bandgap narrowing', 'Very heavy doping shrinks the silicon bandgap slightly'],
          ['Carrier statistics', 'Fermi-Dirac', 'The simpler Boltzmann formula is wrong at doping as high as 3 × 10^{20} cm^{-3}'],
        ],
      },
      p(
        'Band-to-band tunneling is electrons crossing the bandgap directly, which leaks current when the transistor is off. I picked the tunneling model by testing three on the same structure. The on-current stayed at 4.985 µA in all three, but the off-current changed a lot: 7.12 pA with the Hurkx model, 1.53 pA with Schenk and 0.92 pA with the nonlocal-path model. The Hurkx and Schenk models estimate tunneling from the electric field at each single point. The nonlocal model follows the actual path an electron takes through the barrier, so I kept it.',
      ),

      h2('How did the gate stack give 8.7% more current at the same EOT?'),
      p(
        'The EOT formula assumes flat plates. Around a round wire each oxide layer sits at a different radius. For a layer wrapped around a cylinder, capacitance depends on the ratio of its outer radius to its inner radius. A layer close to the wire counts differently from a layer farther out, so two stacks with the same EOT can have different real capacitance.',
      ),
      p(
        'My first design used 0.5 nm of SiO_{2} and 2.26 nm of HfO_{2}. Moving to 0.4 nm SiO_{2} and 2.82 nm HfO_{2} kept EOT at 0.9 nm. On-current rose from 4.99 µA to 5.42 µA (8.7%). Transconductance rose 7.1%.',
      ),
      p(
        'I cannot fully explain that gain yet. My capacitance calculation for the round wire predicts only 4.35% more capacitance, about half the current gain. Off-current also rose a little, from 0.92 pA to 0.99 pA, so the two designs were not compared at equal leakage. A thinner 0.3 nm SiO_{2} layer gave only 1.9% more current. That thickness is hard to make reliably, so I stayed at 0.4 nm.',
      ),

      h2('What did 1 GPa of stress do?'),
      p(
        'The stressed device carries 35.3% more on-current than the same device with no stress, 5.42 µA against 4.00 µA. Transconductance rises 31.7%.',
      ),
      {
        type: 'figure',
        src: '/images/slides/nanowire-stress-iv.webp',
        width: 1600,
        height: 732,
        alt: 'Drain current against gate voltage for the stressed and unstressed nanowire, log and linear scale, showing 35% more on-current at 1 GPa tension.',
        caption: 'Stressed (red) and unstressed (black) devices at V_{DS} = 0.7 V.',
      },
      p(
        'Electrons in silicon sit in six groups of energy states, called valleys. In some valleys an electron acts heavy along the wire, and in others it acts light. Tension along the wire lowers the four valleys where electrons are light along the wire (0.19 times the free electron mass) by about 30 meV. The other two valleys rise by about 60 meV. Electrons prefer lower energy, so more of them move into the light valleys and travel faster for the same voltage.',
      ),

      h2('What were the final numbers?'),
      {
        type: 'table',
        label: 'Final device results at V_DD = 0.7 V',
        head: ['Measure', 'Per wire', 'Per µm of gate width'],
        rows: [
          ['On-current (I_{ON})', '5.42 µA', '287 µA/µm'],
          ['Off-current (I_{OFF})', '0.99 pA', '52.7 pA/µm'],
          ['Transconductance at V_{DD}', '39.56 µS', '2.10 mS/µm'],
          ['I_{ON}/I_{OFF}', '5.5 million', ''],
          ['Subthreshold swing', '61 mV/dec', ''],
          ['Threshold voltage', 'about 0.22 V', ''],
          ['Highest electron velocity', '1.42 × 10^{7} cm/s', ''],
        ],
      },
      p(
        "The per-µm values are the per-wire values divided by the wire's circumference of 18.85 nm. I_{ON}/I_{OFF} shows how cleanly the transistor switches: 5.5 million times more current on than off. Threshold voltage is the gate voltage at which it turns on. Subthreshold swing is the extra gate voltage needed to raise the current tenfold before it turns on. At room temperature it cannot go below about 60 mV/dec.",
      ),
      {
        type: 'figure',
        src: '/images/slides/nanowire-idvg-gm.webp',
        width: 1364,
        height: 1056,
        alt: 'Drain current (log scale) and transconductance against gate voltage at 0.7 V drain bias for the final nanowire design, with transconductance still rising at 0.7 V.',
        caption: 'Drain current (blue, log scale) and transconductance (red) of the final design at V_{DS} = V_{DD} = 0.7 V.',
      },
      p(
        'The fastest electrons sit at the drain end of the channel, where the field is strongest. Velocity overshoot is when electrons briefly move faster than their steady-state speed in a very short channel. Drift-diffusion does not model it, so a real device would carry more on-current than this simulation shows.',
      ),

      h2('What did I learn?'),
      {
        type: 'ol',
        items: [
          'Check that the transconductance really peaks. The contest asked for peak g_{m}. I swept the gate voltage from 0 to 0.7 V, and in my device g_{m} was still rising at 0.7 V, the last point of the sweep. It never reached a maximum inside the range, so the "peak" I reported is the value at 0.7 V. I now label it g_{m} at V_{DD}.',
          'A perfectly sharp doping edge is the best case for on-current. In a real device the doping fades out over a few nanometres. I tried source and drain edges graded like that. They cut off-current to 0.77 pA but lost 9% to 16% of on-current, because the lightly doped stretch adds resistance. A real device would land somewhere between the two.',
          'Test the package the way the judges will. Before submitting, I unpacked my 3.6 KB project into an empty folder and simulated it from scratch. The results matched my reported numbers to the last digit. A project with a missing file is disqualified.',
        ],
      },
      p(
        'Next I want to measure the gate capacitance directly. More current is only useful if it does not come with so much extra capacitance that circuits get slower.',
      ),
    ],
    authorNote:
      'is a semiconductor device and neuromorphic hardware researcher from Bangladesh, an EEE graduate of the University of Dhaka (2026) and a CREST 2027 Research Fellow at Silicon River Bangladesh.',
  },
  {
    slug: 'siemens-hls-hackathon-cnn-energy-915x',
    title: 'How I cut CNN inference energy 915x to win the Siemens EDA HLS Hackathon 2026',
    seoTitle: 'How I Cut CNN Inference Energy 915x | Siemens HLS Hackathon',
    description:
      'How I won the Siemens EDA HLS Hackathon 2026: a CNN accelerator cut from 6,877 nJ to 7.51 nJ per inference at 95.3% accuracy, using hls4ml and Catapult.',
    summary:
      "I won first place in the Siemens EDA Roadside Recognition Using HLS Hackathon 2026 with a small image-recognition chip design that uses 7.51 nJ per inference. The starting reference design used 6,877 nJ, so mine uses 915 times less energy. It scored 95.3% accuracy, just above the contest's 95% minimum.",
    datePublished: '2026-11-18',
    dateLabel: '18 November 2026',
    keywords: [
      'Siemens EDA HLS Hackathon 2026',
      'Roadside Recognition Using HLS',
      'CNN energy per inference',
      'hls4ml',
      'Siemens Catapult',
      'reuse factor',
      'high-level synthesis',
    ],
    body: [
      h2('What was the Siemens EDA HLS Hackathon 2026?'),
      p(
        'High-level synthesis (HLS) turns C++ code into a hardware design. Siemens EDA ran this contest through its HLS Academy from 13 July to 15 October 2026. The rules call it the Accelerating Inferencing Using HLS Hackathon, and the 2026 edition was titled Roadside Recognition Using HLS.',
      ),
      p(
        'Each entrant built a hardware accelerator for a convolutional neural network (CNN). A CNN is a type of model used for image recognition. This one had to sort 20 by 20 pixel grayscale images into ten classes, including car, cyclist, pedestrian and traffic light. The lowest energy per inference won. One inference means classifying one image.',
      ),
      p('A design only counted if it met three limits:'),
      {
        type: 'ul',
        items: ['accuracy above 95%', 'under 20 ms per inference', 'area within 10,000,000 µm²'],
      },
      p(
        'My entry, ROUNDING ERROR, finished first of 24 ranked entries at 7.513 nJ. Second place was 8.333 nJ. The ',
        { href: 'https://hls.academy/roadside-recognition-using-hls-hackathon/', label: 'final leaderboard' },
        ' is on the HLS Academy site.',
      ),

      h2('How does the hackathon design flow work?'),
      p('Every full run went through the same five steps:'),
      {
        type: 'ol',
        items: [
          'A Python script trains the CNN in Keras on 2,267 labeled images.',
          'The open-source tool hls4ml converts the trained model into C++ with fixed-point numbers.',
          'Siemens Catapult synthesizes that C++ into a hardware design.',
          'A simulation runs the hardware on ten images and records the time.',
          'Siemens PowerPro calculates the power. Energy is power multiplied by time.',
        ],
      },
      p(
        'Accuracy comes from 190 separate test images. All of these results come from simulation and power analysis.',
      ),
      p(
        'I also tried QKeras, a library that trains a model with its final number widths in mind. QKeras layers took 2.2 times as many clock cycles in my tests, so the winning design uses plain Keras.',
      ),

      h2('Where did the 915x energy reduction come from?'),
      p(
        'Power fell about 20 times and run time fell about 45 times. Multiplied together, those give the 915x result.',
      ),
      {
        type: 'table',
        label: 'Reference design compared with the final design',
        head: ['Measure', 'Reference design', 'Final design', 'Change'],
        rows: [
          ['Energy per inference', '6,877.2 nJ', '7.5134 nJ', '915x lower'],
          ['Power', '66,670 µW', '3,310.59 µW', '20x lower'],
          ['Time per inference', '103.15 µs', '2.27 µs', '45x shorter'],
          ['Area', '1,203,218 µm²', '60,946 µm²', '20x smaller'],
          ['Accuracy', '97.9%', '95.3%', '2.6 points lower'],
        ],
      },
      p(
        'The next table shows the main steps between those two designs. A filter is one feature detector in a convolution layer. The datapath width is the number of bits used for values moving through the network. The reuse factor sets how many multiplications share one hardware multiplier.',
      ),
      {
        type: 'table',
        label: 'Main design steps from the reference design to the final design',
        head: ['Step', 'Change', 'Energy (nJ)', 'Accuracy'],
        rows: [
          ['1', 'Reference design with 32-bit numbers', '6,877.2', '97.9%'],
          ['2', 'Smaller kernels and fewer filters', '2,705.8', '98.4%'],
          ['3', '18-bit datapath and 16-bit weights', '1,423.9', '98.4%'],
          ['4', 'Reuse factor 1 on both convolution layers', '80.9', '98.4%'],
          ['5', 'Reuse factor 9 on the second convolution', '61.8', '98.4%'],
          ['6', 'Fewer filters, 13-bit datapath and 12-bit weights', '31.3', '96.8%'],
          ['7', '8-bit datapath and 7-bit weights', '17.4', '96.8%'],
          ['8', 'Hidden dense layer removed, 6-bit datapath', '12.0', '95.3%'],
          ['9', 'One convolution layer only', '9.2', '95.3%'],
          ['10', 'Two convolutions again, with a thin first layer', '8.34', '95.3%'],
          ['11', 'One filter in the first layer, 7-bit weights', '7.51', '95.3%'],
        ],
      },

      h2('Why did a reuse factor of 1 cut energy so much?'),
      p(
        'The biggest single drop came from changing both convolution layers from a reuse factor of 100 to 1. Energy fell 17.6 times, from 1,423.9 nJ to 80.9 nJ.',
      ),
      p(
        'Power rose 2.3 times, from 15,358 µW to 35,360 µW, because each multiplication now had its own hardware. Run time fell 40.5 times, from 92.7 µs to 2.29 µs. Since energy is power multiplied by time, the faster design used far less energy.',
      ),

      h2('Why did one filter in the first layer work best?'),
      p(
        'The first convolution reads the whole image and produces a 16 by 16 output. It and the stages right after it handle the most data, so each filter there is expensive. My final design has one filter in that layer. A pooling step then shrinks the output to 8 by 8.',
      ),
      p(
        'The second convolution works on that smaller map, so its 12 filters cost much less. This thin-then-wide shape beat every single-convolution design that passed the accuracy limit.',
      ),
      {
        type: 'table',
        label: 'Final design settings',
        head: ['Setting', 'Final value'],
        rows: [
          ['Datapath', '6 bits, 2 fractional'],
          ['Weights', '7 bits, 5 fractional'],
          ['Saturation and rounding', 'On'],
          ['First convolution', 'Kernel 5, 1 filter, pool 2, reuse 1'],
          ['Second convolution', 'Kernel 5, 12 filters, pool 1, reuse 20'],
          ['Dense layers', 'One final layer, reuse 240'],
        ],
      },

      h2('Why was 95% accuracy hard to keep at 6 bits?'),
      p(
        'The flow feeds raw pixel values from 0 to 255 into the hardware. A 6-bit number with 2 fractional bits cannot go above 7.75, so any brighter pixel gets clipped to that maximum. The network ends up seeing something close to a black-and-white version of the image.',
      ),
      p(
        'Clipping made accuracy jump unpredictably between neighboring settings, so I tested full grids of bit widths. Rounding shows how sensitive the design was. Turning it off on the final design dropped accuracy to 21.6%.',
      ),
      p(
        'The final design got 181 of 190 test images right. One fewer would have been 94.7%, below the limit. Each image moves the score by 0.53 points on a test set this small, so 95.3% is a narrow pass.',
      ),

      h2('How many experiments did it take?'),
      p(
        "I logged 365 full runs between 7 September and 10 October 2026, all at the contest's 4 ns clock. A full run took roughly 10 to 35 minutes. An accuracy-only check took 1 to 2 minutes, so I used those in large batches to filter designs first.",
      ),
      p(
        "My run of the unmodified reference design measured 6,877.2 nJ, and one leaderboard entry sat at 6,878 nJ, which told me my setup matched the organizers' scoring.",
      ),

      h2('What would I try next?'),
      p(
        'My target was 6.0 nJ, and I stopped at 7.51 nJ. Reaching 6.0 nJ would need total power of about 2,700 µW. Designs of this shape already spend about 2,080 µW before the second convolution and the dense layer. The largest parts are the FIFO buffers between layers (about 600 µW), the first convolution (about 540 µW) and the softmax output layer (478 µW).',
      ),
      p(
        'The contest settings could not remove those blocks. With access to the full flow, I would start by replacing the softmax output with a simple largest-value selector and using fewer FIFO buffers. I have not tested either change. I would also measure accuracy on a much larger image set, because 190 images make it hard to separate a real gain from noise.',
      ),
    ],
    authorNote:
      'is a semiconductor device and neuromorphic hardware researcher from Bangladesh, an EEE graduate of the University of Dhaka (2026) and a CREST 2027 Research Fellow at Silicon River Bangladesh.',
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
