// Blog posts. `blocks` are rendered in order by BlogPostView.vue.
// Supported block types: p (paragraph), h2 (heading), ol / ul (lists),
// figure (named illustration component), image (file under public/, path from the site root),
// table, code (preformatted), links (list of external links), note (small print).

export type Block =
  | { type: 'p', text: string }
  | { type: 'h2', text: string }
  | { type: 'ol' | 'ul', items: string[] }
  | { type: 'figure', name: 'ai-hub', caption: string }
  | { type: 'image', src: string, alt: string, caption: string }
  | { type: 'table', head: string[], rows: string[][], caption?: string }
  | { type: 'code', text: string }
  | { type: 'links', items: { label: string, url: string }[] }
  | { type: 'note', items: string[] }

export type Post = {
  slug: string
  title: string
  author: string
  date: string
  tags: string[]
  excerpt: string
  originalUrl?: string
  status: 'published' | 'in-preparation'
  blocks: Block[]
}

import sizeAccuracy from '@/assets/blog/size-accuracy.png'
import perDataset from '@/assets/blog/per-dataset.png'
import examples from '@/assets/blog/examples.png'
import finetune from '@/assets/blog/finetune.png'

export const posts: Post[] = [
  {
    slug: 'fluxa-foundation-models-on-fpga',
    title: 'Fluxa: time-series foundation models that run inside an FPGA',
    author: 'Marius Snella Köppel',
    date: 'December 2026',
    tags: ['Fluxa', 'Foundation models', 'FPGA', 'Open weights'],
    excerpt: 'Fluxa-6K and Fluxa-30K are pretrained forecasting models with 6,000 and 30,000 parameters. They forecast series they have never seen and run completely inside a 20,480-cell GateMate FPGA. Open weights under Apache-2.0.',
    status: 'published',
    blocks: [
      {
        type: 'p',
        text: 'Time-series foundation models changed forecasting: one model, pretrained on many series, forecasts new ones without being trained on them. Chronos, Moirai, TimesFM and their successors brought this to servers and laptops with millions to hundreds of millions of parameters. We asked a different question: how small can a foundation model get and still be one, and can it leave the computer altogether?'
      },
      {
        type: 'p',
        text: 'Today we release Fluxa, a family of two probabilistic time-series foundation models: Fluxa-6K with 6,000 parameters and Fluxa-30K with 30,000. Both run completely inside a GateMate FPGA from the German company Cologne Chip, a small chip with 20,480 logic cells and no DSP blocks, next to the sensor, without a CPU doing the maths, an operating system or a network link. To our knowledge they are among the first time-series foundation models that can be deployed on an FPGA.'
      },
      {
        type: 'ul',
        items: [
          'Small: 6,000 and 30,000 parameters with 6-bit weights, 270 to 1,300 times fewer than the smallest Chronos model. One forecast (256 steps of history, 64 steps ahead, 10 / 50 / 90 % quantiles) takes 29 ms (Fluxa-6K) or 149 ms (Fluxa-30K) on the FPGA at 14 MHz.',
          'Real foundation models: pretrained on 153 million time steps from 17 public datasets plus synthetic series, and tested on 8 datasets they never saw. On the FPGA, Fluxa-30K has 12 % lower error than the seasonal-naive forecast over these datasets and is better on 5 of the 8.',
          'Made for your sensors: as a starting point for fine-tuning, Fluxa beats training from scratch, and the gap grows when little data is available.',
          'Open: weights under Apache-2.0 on Hugging Face, training and deployment code in our qkeras fork, and ready projects for the open-source Kolibri Studio FPGA toolchain.'
        ]
      },
      {
        type: 'image',
        src: sizeAccuracy,
        alt: 'Zero-shot error against number of parameters on four datasets of the Chronos benchmark: Fluxa-6K and Fluxa-30K at the far left, Lag-Llama, Chronos and Moirai models further right.',
        caption: 'Zero-shot error (MASE, geometric mean over the four datasets of the Chronos zero-shot benchmark that none of the Fluxa models was trained on: Australian electricity, ERCOT grid load, exchange rates and NN5) against the number of parameters. Filled circles: Fluxa on the FPGA; open circles: before quantisation; squares: published results (Ansari et al., Chronos, 2024). Fluxa-30K on the FPGA (1.28) is more accurate than Lag-Llama with 2.5 million parameters (1.43) and close to LLMTime built on a 70-billion-parameter language model (1.27); before quantisation Fluxa-30K is on the Pareto front (1.15). The seasonal-naive forecast scores 1.21 on these four datasets. *Moirai was pretrained on several of these datasets.'
      },
      {
        type: 'h2',
        text: 'Why a foundation model on an FPGA?'
      },
      {
        type: 'p',
        text: 'Most forecasting in industry still happens far away from the process: data is sent to a server, a model is fitted per site and per signal, and the answer comes back over the network. For process plants such as pyrolysis or biogas units, this is slow to set up and fragile in operation. A model that sits on the sensor board forecasts with fixed timing, keeps working offline and keeps the raw data where it is produced.'
      },
      {
        type: 'p',
        text: 'FPGAs are a good home for such a model: they compute in exactly the number format the model needs, with deterministic latency, and they are available as small, cheap, European parts. Until now, the transformers deployed on small FPGAs were trained for one task and one dataset. A foundation model is different: the same bitstream forecasts air quality, footfall or electricity load, and becomes a strong specialist after a short fine-tuning on your own data.'
      },
      {
        type: 'h2',
        text: 'Two models, one chip'
      },
      {
        type: 'table',
        head: ['', 'Fluxa-6K', 'Fluxa-30K'],
        rows: [
          ['Parameters', '6,000', '29,984'],
          ['Transformer', '1 block, width 16', '2 blocks, width 32'],
          ['Number formats', '6-bit weights, 7-bit activations', '6-bit weights, 11-bit activations'],
          ['Weight memory', '54 kbit', '258 kbit'],
          ['Time per forecast at 14 MHz', '29 ms', '149 ms'],
          ['FPGA engine (logic cells / block-RAM halves of 64)', '5,633 / 26', '5,757 / 34'],
          ['Zero-shot error vs seasonal naive, 8 datasets', '0.98', '0.88'],
          ['Zero-shot MASE, Chronos benchmark (4 datasets)', '1.43', '1.28']
        ],
        caption: 'Both models use the patch-transformer architecture of Mistral\'s Timestral (patch embedding, attention, gated MLP, quantile head), shrunk to fit the chip. All FPGA numbers come from the bit-exact simulation of the engine.'
      },
      {
        type: 'p',
        text: 'Fluxa-6K is the choice when the chip has to do more than forecast: it leaves most of the memory to the rest of the system. Fluxa-30K fills the chip and is clearly more accurate. The logic of the engine hardly changes between them; what grows is the memory for weights and intermediate values, and the time per forecast.'
      },
      {
        type: 'h2',
        text: 'Training a foundation model with a few thousand parameters'
      },
      {
        type: 'p',
        text: 'Fluxa is trained from scratch on forecasting itself, with no teacher: a pinball loss on the true future values. Training runs on a laptop CPU, without a GPU, in four stages.'
      },
      {
        type: 'ol',
        items: [
          'Synthetic pre-training on 3 million generated series windows: Gaussian-process kernels, trends and seasons, ARMA processes, regime changes, spikes and intermittent counts.',
          'Real-data pre-training on 17 public datasets with 153 million time steps (electricity, traffic, weather and climate, retail, web traffic, mobility, solar and wind, and M4 competition series), mixed with 20 % synthetic series.',
          'A short stage that keeps every intermediate value within the fixed-point range of the FPGA engine.',
          'Quantisation-aware training to the number formats of the engine.'
        ]
      },
      {
        type: 'p',
        text: 'Two lessons came out of the last stage. For Fluxa-6K, the weights mattered most: with 3-bit weights, which work well for our single-dataset FPGA models, the foundation model lost its advantage over the seasonal-naive forecast; with 6-bit weights it keeps it. For Fluxa-30K, the activations mattered most: the 7-bit activations that suit the small model cost the larger one most of its extra accuracy, and 11-bit activations brought it back. Wider activations would normally mean more memory, so we taught the engine compiler to store every intermediate value in 16-bit words, with formats chosen from the measured value ranges. That cut the engine\'s block memory from 48 to 34 of the chip\'s 64 RAM halves and made room for the processor next to it.'
      },
      {
        type: 'h2',
        text: 'Zero-shot results'
      },
      {
        type: 'p',
        text: 'We evaluated both models on 8 public datasets that were not part of training: air quality in Beijing and London, pedestrian counts in Melbourne, exchange rates, cash withdrawals at ATMs (NN5), Texas grid load (ERCOT), Australian electricity demand, the flow of the Saugeen river and Uber pickups in New York, with 3,588 forecast windows in total. All numbers come from the bit-exact simulation of the FPGA engine.'
      },
      {
        type: 'image',
        src: perDataset,
        alt: 'Per-dataset zero-shot error of Fluxa-6K and Fluxa-30K on the FPGA.',
        caption: 'Zero-shot error (MASE, lower is better) per dataset, both models on the FPGA. Fluxa-30K improves on Fluxa-6K on every dataset. Against the seasonal-naive forecast, Fluxa-30K is better on river flow, Uber pickups, air quality, pedestrian counts and grid load, close on Australian electricity and worse on ATM withdrawals and exchange rates.'
      },
      {
        type: 'p',
        text: 'Over all 8 datasets, Fluxa-30K on the FPGA has a 12 % lower point error (MASE) and a 26 % lower probabilistic error (weighted quantile loss) than the seasonal-naive forecast; Fluxa-6K is 2 % and 16 % better. The 10-90 % bands are reasonably calibrated: they cover 76 % of the outcomes for Fluxa-30K and 77 % for Fluxa-6K. On the four datasets of the public Chronos benchmark, the comparison in the chart above, Fluxa-30K on the FPGA lands between Lag-Llama and the seasonal-naive forecast; models with tens of millions of parameters stay ahead.'
      },
      {
        type: 'image',
        src: examples,
        alt: 'Four example forecasts of Fluxa-30K on the FPGA with history, outcome, median and 10-90 % band.',
        caption: 'Forecasts of Fluxa-30K, computed as on the FPGA, for one randomly drawn window of four of the unseen datasets: history (grey), what happened (black), median forecast and 10-90 % band (blue). The weekly pattern of the ATM withdrawals is the weakest spot: the model widens its band instead of repeating the pattern.'
      },
      {
        type: 'h2',
        text: 'For your sensors: fine-tune, do not start from zero'
      },
      {
        type: 'p',
        text: 'Zero-shot forecasting is the test of a foundation model; fine-tuning is how it is used. We took the simulated room-climate log from our qkeras tutorial (temperature, humidity and CO2 of an office every 10 minutes, with heating, people and opened windows) and trained FPGA models of the size of Fluxa-6K in three ways: from scratch, starting from a student distilled for a single dataset, and starting from Fluxa-6K.'
      },
      {
        type: 'image',
        src: finetune,
        alt: 'Bar chart of test error on the room-climate data for models trained from scratch, from a single-dataset student and from Fluxa-6K.',
        caption: 'Test error (MASE, lower is better) on the room-climate log after training, all models quantised for the FPGA with the same 6-bit weights. Starting from Fluxa-6K is best with all data (1.74 against 1.93 and 1.98) and the gap grows when only 10 % of the training windows are used (2.12 against 2.70 and 2.90).'
      },
      {
        type: 'p',
        text: 'Starting from Fluxa-6K is the only variant that clearly beats the seasonal-naive forecast (1.93) on this data, and with little data it is far ahead of both alternatives. That is what a foundation model is for: the general knowledge about trends, seasons and noise is already in the weights, and your data only has to teach it what is special about your process.'
      },
      {
        type: 'h2',
        text: 'From weights to bitstream'
      },
      {
        type: 'p',
        text: 'The whole model runs in hardware. Our qkeras tool chain lowers the quantised network to an exact integer program, compiles it for a small sequential tensor engine (69 instructions for Fluxa-6K, 120 for Fluxa-30K) and writes the engine as Verilog. A RISC-V soft core on the same chip streams the sensor values in and the quantiles out. The engine RTL matches the instruction-level simulator bit for bit, and the same engine design already runs our earlier single-dataset models on an Olimex GateMate board. Synthesis, place and route use only open-source tools (Yosys and nextpnr) in Kolibri Studio, our browser-based FPGA toolchain. For Fluxa-30K the processor gets a smaller program memory (16 KB) so that engine and system fit the chip together.'
      },
      {
        type: 'code',
        text: '# from examples/timestral in the qkeras repository\npython -m timestral_kd fm-eval runs/fm/fluxa-30k --qat          # zero-shot table\npython -m timestral_kd deploy  runs/fm/fluxa-30k --verify 2      # engine (16-bit RAM), firmware, Verilator check\npython -m timestral_kd board   runs/fm/fluxa-30k --port /dev/ttyACM0   # forecasts from the board'
      },
      {
        type: 'h2',
        text: 'Related work'
      },
      {
        type: 'p',
        text: 'Small transformers for time series have been put on embedded FPGAs before, for example integer-only models on AMD Spartan-7 devices from the University of Duisburg-Essen, but each was trained for one task. On the foundation-model side, efforts such as TinyCast push pretrained zero-shot forecasters down to microcontrollers, and models such as TTM and Lag-Llama show how far a few million parameters go. Fluxa brings the two lines together: a pretrained, zero-shot, probabilistic forecaster in the logic of an FPGA. The architecture follows Mistral\'s Timestral; Fluxa contains none of its weights or outputs.'
      },
      {
        type: 'h2',
        text: 'Limitations'
      },
      {
        type: 'ul',
        items: [
          'Fluxa is univariate and channel-independent: it forecasts each sensor on its own and does not use covariates.',
          'Context and horizon are fixed at 256 and 64 steps.',
          'All results come from one training run per model (one seed). The Chronos benchmark subset has only 5 to 111 series per dataset, so differences of about 0.1 in its MASE are within noise; on it, Fluxa-30K on the FPGA is not yet better than the seasonal-naive forecast.',
          'The fine-tuning experiment uses Fluxa-6K and the simulated log of our tutorial, not a field deployment.',
          'Some pre-training datasets were published without a stated licence; check the dataset list in the model cards for your use case.'
        ]
      },
      {
        type: 'h2',
        text: 'Availability'
      },
      {
        type: 'links',
        items: [
          {
            label: 'Fluxa-30K on Hugging Face (weights, FPGA project, model card)',
            url: 'https://huggingface.co/aira-holding/Fluxa-30K'
          },
          {
            label: 'Fluxa-6K on Hugging Face (weights, FPGA project, model card)',
            url: 'https://huggingface.co/aira-holding/Fluxa-6K'
          },
          {
            label: 'Training, evaluation and deployment code (qkeras, examples/timestral)',
            url: 'https://github.com/makoeppel/qkeras'
          },
          {
            label: 'Kolibri Studio, the open-source FPGA toolchain',
            url: 'https://github.com/makoeppel/kolibri-studio'
          }
        ]
      },
      {
        type: 'p',
        text: 'Fluxa is released under the Apache-2.0 licence. If you want to run it next to your own process, or need a model for a bigger FPGA, write to us.'
      },
      {
        type: 'note',
        items: [
          'MASE: mean absolute error of the median forecast divided by the in-sample error of the seasonal-naive forecast. Results over several datasets are geometric means, as in the Chronos benchmark. WQL: weighted quantile loss of the 10, 50 and 90 % quantiles.',
          '8-dataset test: the last 5 non-overlapping 64-step windows of every series of 8 held-out datasets of the Chronos dataset collection, 256 steps of context; errors relative to the seasonal-naive forecast.',
          'Chronos benchmark: the zero-shot protocol of Ansari et al. (2024) on the four datasets that are not in our training data; last window of each series, prediction lengths 48 / 24 / 30 / 56. Other models: published numbers from that paper.',
          'FPGA numbers: instruction-level simulator of the engine, bit-exact with the Verilog RTL in Verilator; 403,978 (Fluxa-6K) and 2,087,155 (Fluxa-30K) clock cycles per forecast. Engine resources from Yosys synthesis for the GateMate CCGM1A1; the full system-on-chip is built with Kolibri Studio.'
        ]
      }
    ]
  },
  {
    slug: 'ai-optimized-biochar-industry',
    title: 'Transitioning the biochar industry from hardware to an AI-optimized future',
    author: 'Tobias Schweitzer',
    date: '2025',
    tags: ['Biochar', 'AI COOP', 'Data trustee'],
    excerpt: 'Six insights on how fair data access, ecological AI and new revenue streams can accelerate an industry that still plays mostly a hardware game.',
    originalUrl: 'https://biochartoday.com/blog/transitioning-the-biochar-industry-from-hardware-to-an-ai-optimized-future/',
    status: 'published',
    blocks: [
      { type: 'h2', text: 'Six insights about the biochar industry¹ and AI²' },
      {
        type: 'ol',
        items: [
          'Data from the biochar industry is available but limited by access.',
          'Data trustees would unlock access to biochar industry data by building trust through a fair, collaborative process, and minimize costs as long as cooperative principles apply.',
          'By tailoring AI to the needs of the biochar industry, it can be used ecologically.',
          'The use of AI in the biochar industry should focus on raising productivity first and designing biochar as a fossil-carbon substitute second.',
          'New revenue streams are derived from Software-as-a-Service (SaaS) licensing of AI services and selling biochar as a substitute for the carbon economy.',
          'An AI-optimized biochar industry would accelerate the regeneration of our planet.'
        ]
      },
      {
        type: 'p',
        text: 'In 2025, biochar is still largely a hardware game. Among the most frequent keywords of the newest 1,000 biochar papers in Web of Science, machine learning plays only a minor role. The reasons for this are multifaceted: limited resources, knowledge and accessible data are hindering its widespread adoption. A better understanding of how to best leverage AI would accelerate its adoption by the global biochar industry. As a result, costs would be minimized, productivity maximized and new revenue streams created. This article outlines our vision of how the biochar industry would benefit from AI based on fair, ecological and regenerative values.'
      },
      { type: 'h2', text: 'Fair access to data' },
      {
        type: 'p',
        text: 'Data changes the rules of the game: it can be used infinitely without sacrificing quality, quantity or value. Processing data is cost-effective³ and is not restricted to any time or location. And data can grow over time: if biochar production uses optimized data from AI models, the production process continually generates new data. Although the biochar industry currently generates significant amounts of data, access to it is limited. To gain access, trust must first be established.'
      },
      {
        type: 'p',
        text: 'One way to build trust is a set of rules for data governance. Think of these rules as statutes defined by the biochar industry and held by a neutral third party, owned and governed democratically by the industry for its sole benefit. This third party, a data trustee, forms the bedrock of that trust. Its principal role is to collect data from the industry, make it available for AI, and return the AI-optimized data to its owners. Decisions about how value is created and distributed, and which standards to follow, can be made autonomously. If a data trustee is established as a cooperative, the amount of shared data increases with each new member while costs decrease, as they are shared among all members. This approach, based on consensual governance, increases the amount of fair, accessible data.'
      },
      {
        type: 'figure',
        name: 'ai-hub',
        caption: 'AI Hub by AIRA: users share data with a data trustee and receive optimized data. The data trustee governs how data are processed; AIRA develops and provides the AI. (CC BY 4.0)'
      },
      { type: 'h2', text: 'Ecological use of AI' },
      {
        type: 'p',
        text: 'The lightness of classical machine learning (ML) enables it to work with smaller amounts of data processed by CPUs rather than GPUs, on the edge (offline) and in the cloud (online), and its interpretability and explainability support knowledge building with every iteration. Knowledge of how to solve a single challenge of the biochar industry can establish a best practice, which we call an AI service. In the short term, AI services focus on productivity improvements, reducing operating costs, improving the return on investment and increasing demand for biochar. A growing biochar industry in turn unlocks access to more data.'
      },
      {
        type: 'p',
        text: 'AI should be tailored to the needs of the biochar industry with an ML architecture that includes forecasting, constrained optimization, human-in-the-loop, federated and reinforcement learning. Used this way, AI can raise industry productivity ecologically.'
      },
      { type: 'h2', text: 'Accelerating regeneration' },
      {
        type: 'p',
        text: 'The biochar industry leads on compensation, delivering over 90% of carbon dioxide removal (CDR) credits. But the mitigation hierarchy⁴ prioritizes avoidance and reduction over compensation. The principal challenge hindering the industry\'s growth in line with that hierarchy is high research and development cost. With wider adoption of AI, data become more available, lowering the cost of scientific insights into biochar and its properties.'
      },
      {
        type: 'p',
        text: 'By harnessing AI in the production of biochar, a carbon-rich raw material, the industry reaches a new frontier: biochar as an attractive substitute for fossil carbon. In the long run, R&D costs will fall, allowing the industry to supply non-fossil carbon as a resource for the carbon economy, avoiding fossil carbon in production and reducing total product emissions. Selling non-fossil carbon creates a new revenue stream; another comes from SaaS licensing of AI services. Following these approaches, the regeneration of the earth\'s climate accelerates.'
      },
      {
        type: 'note',
        items: [
          '¹ Biochar industry refers mostly to biochar production.',
          '² AI is an umbrella term. Most public discussion refers to large language models, the most complex and resource-hungry forms of AI. In this article, AI refers to classical machine learning, which is simpler and better suited to the challenges of the biochar industry.',
          '³ Moore\'s law observes that transistor counts per chip double roughly every two years, so processing the same amount of data keeps getting cheaper.',
          '⁴ International Emissions Trading Association (IETA) on the mitigation hierarchy.'
        ]
      }
    ]
  },
  {
    slug: 'ai-coop-principles',
    title: 'AI COOP: principles for cooperative AI',
    author: 'Tobias Schweitzer',
    date: 'Coming soon',
    tags: ['AI COOP', 'Cooperatives'],
    excerpt: 'How cooperative principles can change for-profit business models by creating and optimizing large datasets that belong to their members.',
    status: 'in-preparation',
    blocks: []
  },
  {
    slug: 'charsage',
    title: 'CharSage: designing biochar with data',
    author: 'AIRA Team',
    date: 'Coming soon',
    tags: ['CharSage', 'Biochar'],
    excerpt: 'Why predicting biochar properties is the key to using biochar as a fossil-carbon substitute.',
    status: 'in-preparation',
    blocks: []
  },
  {
    slug: 'learning-across-machines',
    title: 'Why data from different machines can optimize for the same goals',
    author: 'AIRA Team',
    date: 'Coming soon',
    tags: ['Research', 'Transfer learning'],
    excerpt: 'Different plants follow the same laws of physics. What that means for learning across a fleet of machines.',
    status: 'in-preparation',
    blocks: []
  }
]
