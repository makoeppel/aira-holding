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
import charbaseSites from '@/assets/blog/charbase-sites.png'
import charsagePredObs from '@/assets/blog/charsage-pred-obs.png'
import charsageTvsV0 from '@/assets/blog/charsage-t-vs-v0.png'
import charsageTCalibration from '@/assets/blog/charsage-t-calibration.png'

export const posts: Post[] = [
  {
    slug: 'charsage-t',
    title: 'CharSage-T v1: one transformer for 81 biochar outcomes',
    author: 'Marius Snella Köppel',
    date: 'December 2026',
    tags: ['CharSage', 'Biochar', 'Machine learning', 'Transformer', 'Hugging Face'],
    excerpt: 'CharSage-T v1 is a transformer that learns all 81 CharBase outcomes at once and states how uncertain it is. On studies it has never seen, it beats our CharSage v0 baseline on 59 of 81 outcomes, and its prediction intervals hold what they promise. It is a step towards a CharSage foundation model, not yet one, and we explain why.',
    status: 'published',
    blocks: [
      { type: 'p', text: 'With CharSage v0 we set a benchmark: 81 separate tree models, one per outcome, trained on CharBase. They fit the published studies well but mostly failed on studies they had not seen. CharSage-T v1 is our first attempt to do better with a different kind of model: one transformer that learns crop yield, soil chemistry, emissions and 78 other outcomes together, and that reports an uncertainty with every prediction.' },
      {
        type: 'ul',
        items: [
          'On held-out studies, v1 beats v0 on 59 of the 81 outcomes. The largest gains are for crop yield (R² 0.02 → 0.08), soil organic matter (0.06 → 0.22) and outcomes with little data.',
          'Its 80 % and 90 % prediction intervals contain 85 % and 90 % of the results from studies it has never seen.',
          'v0 stays better for soil pH and available phosphorus; the average of both models is best there.',
          'Absolute skill on new studies is still low. Most of the variation between studies is not explained by what the meta-analyses report.',
          'The weights are on Hugging Face under CC BY-NC 4.0, with a stand-alone Python script and ONNX files.'
        ]
      },
      { type: 'h2', text: 'How it works' },
      { type: 'p', text: 'A transformer reads a comparison as a set of tokens, much as a language model reads words. Each of the 31 covariates in CharBase (biochar properties, application rate, soil, crop, experiment type, climate and location) becomes one token; a missing value becomes a learned "missing" token, which matters because most covariates are missing in most rows. Two more tokens name the outcome and hold the effect to be predicted. Attention lets every covariate inform every other, and all 81 outcomes share the same network, so an outcome with 200 comparisons can borrow what the model learned from crop yield or soil pH.' },
      { type: 'p', text: 'Three details made the difference. First, a shared network alone did not work: with one output for 81 outcomes it fitted none of them well. Each outcome now reads the shared representation with its own small set of weights. Second, where the data hold no signal for an outcome, the model is pulled back towards that outcome\'s average effect, by an amount measured on studies kept out of training. Third, v1 is an ensemble of five networks of 171,000 parameters each; their spread and their own variance estimates give the prediction interval.' },
      { type: 'h2', text: 'What changed against v0' },
      { type: 'p', text: 'We scored both models on exactly the same split: five folds in which every primary study, 2,477 in total, is either completely in training or completely in the test set. Because the folds differ from the ones in the v0 post, the v0 numbers here differ slightly from that post.' },
      {
        type: 'image',
        src: charsageTvsV0,
        alt: 'Scatter plot of leave-study-out R² per outcome for CharSage-T against CharSage v0, and strip plot of R² for five models.',
        caption: 'Left: leave-study-out R² for each of the 81 outcomes, CharSage-T against v0; dark points are outcomes where the transformer is better, point size grows with the number of comparisons, open circles are clipped at −0.4. Right: the same R² values for predicting each outcome\'s average effect, v0, a pretrained transformer, CharSage-T v1, and the average of v0 and v1; bars are medians.'
      },
      {
        type: 'table',
        head: ['Outcome (held-out studies)', 'comparisons', 'studies', 'R² v1', 'R² v0'],
        rows: [
          ['Crop yield', '5,121', '806', '0.08', '0.02'],
          ['Soil pH', '5,015', '1,083', '0.17', '0.20'],
          ['Soil organic matter', '695', '138', '0.22', '0.06'],
          ['N₂O emission', '1,529', '306', '0.03', '−0.02'],
          ['Available phosphorus', '913', '187', '0.08', '0.13'],
          ['Median of 81 outcomes', '', '', '−0.01', '−0.04']
        ],
        caption: 'R² on studies the models never saw. Predicting each outcome\'s average effect gives a median of −0.03. The transformer is better on 59 of 81 outcomes (Wilcoxon signed-rank test, p ≈ 10⁻⁵).'
      },
      { type: 'p', text: 'One result looks paradoxical: within the published studies, v1 is much worse than v0 (median R² 0.08 against 0.34 when rows of the same study can sit in training and test). v1 memorises individual experiments far less. That costs nothing at a new site, which is the only situation in which a prediction is useful.' },
      { type: 'h2', text: 'Uncertainty you can check' },
      {
        type: 'image',
        src: charsageTCalibration,
        alt: 'Calibration curve of CharSage-T prediction intervals and 90 % interval coverage per outcome.',
        caption: 'Left: share of held-out comparisons inside the predicted interval, for nominal coverages from 10 % to 98 %; the dashed line is perfect calibration. Right: coverage of the 90 % interval for each outcome against its number of comparisons.'
      },
      { type: 'p', text: 'Take the wheat example from the v0 post: neutral soil (pH 7), 1 t/ha of wood biochar made at 750 °C, 120 kg N/ha, field trial. v0 predicted +13.4 %. v1 predicts +11.2 %, with an 80 % interval from −15 % to +45 %. The central value barely moves, but the interval now says what the comparable evidence says: the closest CharBase comparisons have median effects between 0 % and +6 %, and a third of them show no yield gain. For a single field, a yield loss is as plausible as a large gain.' },
      { type: 'h2', text: 'What did not work, yet' },
      {
        type: 'ul',
        items: [
          'Self-supervised pretraining: teaching the network to fill in masked covariates before training it on effects did not help (median R² −0.02 against −0.01 without pretraining). As a by-product it imputes biochar and soil properties only about as well as medians per feedstock and pyrolysis temperature.',
          'Learning from a new site: if five measured results from the new study are known, shifting the prediction by their average deviation raises the held-out R² for crop yield from 0.07 to 0.13 and for soil organic matter from 0.19 to 0.29. With only one or two results the shift does more harm than good.'
        ]
      },
      { type: 'h2', text: 'Is this a foundation model?' },
      { type: 'p', text: 'Not yet. A foundation model learns general structure from far more, and more varied, data than any single task provides, and then adapts quickly to new tasks. With CharBase alone the pretraining step brought nothing: the covariates are too sparse, and most of the remaining variation lies between studies, in things the meta-analyses do not record. A bigger network will not change that; more and different data will. That means measured soil and biochar properties, weather and management for each trial, and results from operators and field trials, pooled under fair rules as in our AI COOP concept. The few-shot result points the same way: five measurements from your own site already help.' },
      { type: 'p', text: 'Until then, CharSage-T v1 is the better prior for a new site than v0, with an honest interval around it. The prediction tool on CharBase still runs v0 next to the comparable evidence; v1 runs with the Python script on Hugging Face.' },
      {
        type: 'links',
        items: [
          { label: 'CharSage-T v1 on Hugging Face', url: 'https://huggingface.co/aira-holding/CharSage-T-v1' },
          { label: 'CharSage v0 on Hugging Face', url: 'https://huggingface.co/aira-holding/CharSage-v0' },
          { label: 'Try the prediction tool (v0)', url: 'https://charbase.aira-holding.de/predict' },
          { label: 'CharBase', url: 'https://charbase.aira-holding.de' }
        ]
      },
      {
        type: 'note',
        items: [
          'CharSage-T v1 predictions are research estimates, not advice for a specific field, and not suitable for regulatory, certification or carbon-credit decisions. Model design choices were made while looking at one of the five test folds, so the v1 scores may be slightly optimistic. Per-outcome results, the few-shot and imputation tests are in the metrics folder of the model on Hugging Face.'
        ]
      }
    ]
  },
  {
    slug: 'charbase',
    title: 'CharBase: 63,109 biochar experiments in one database',
    author: 'Marius Snella Köppel',
    date: 'December 2026',
    tags: ['CharBase', 'Biochar', 'Data', 'Meta-analysis'],
    excerpt: 'CharBase brings the comparison-level data behind 44 biochar meta-analyses into one harmonised, searchable database: 63,109 biochar-vs-control comparisons for 188 outcomes, from crop yield and soil pH to greenhouse gases and contaminants.',
    status: 'published',
    blocks: [
      { type: 'p', text: 'Whether biochar raises crop yields, lowers N₂O emissions or binds heavy metals has been tested in thousands of field, pot and incubation experiments. Meta-analyses condense this evidence into one average effect per question, and Schmidt et al. (2021) reviewed 26 of them for GCB Bioenergy. But behind every average sit hundreds of individual comparisons, scattered across supplementary spreadsheets, PDFs and data repositories in as many formats as there are papers. Nobody can query them together.' },
      { type: 'p', text: 'Today we open CharBase at charbase.aira-holding.de: a harmonised database of the comparison-level data behind biochar meta-analyses, with an explorer, a world map of the experimental sites and a prediction tool.' },
      {
        type: 'ul',
        items: [
          '63,109 biochar-vs-control comparisons for 188 outcomes in 15 categories: yield and plant growth, microbial biomass and enzymes, water and bulk density, soil organic matter, phosphorus and nitrogen, heavy metals, methane, N₂O and nitrate, organic contaminants, soil chemistry, soil structure, plant stress, functional genes and soil CO₂.',
          '44 meta-analyses with comparison-level data: the 7 of the 26 reviewed by Schmidt et al. (2021) that published it, and 37 meta-analyses published since 2021 that we found in a systematic search. In total 200 meta-analyses are registered, the rest with their summary effects, subgroups or study lists.',
          'Every comparison carries its effect size as a log response ratio and up to 31 harmonised covariates on the biochar (feedstock, pyrolysis temperature, pH, carbon, surface area, application rate), the soil, the experiment and the site.',
          '1,657 primary-study identifiers and 1,308 georeferenced sites, and every record points back to the source file, table and row it came from.'
        ]
      },
      {
        type: 'image',
        src: charbaseSites,
        alt: 'World map of the CharBase experimental sites, coloured by outcome category; most sites are in China, Europe, North America and East Africa.',
        caption: 'The 1,308 georeferenced sites in CharBase, coloured by outcome category; marker size scales with the number of comparisons. The evidence is concentrated in China, Europe and North America, and thin in Africa, South America and Central Asia.'
      },
      { type: 'h2', text: 'How CharBase was built' },
      { type: 'p', text: 'For each meta-analysis we downloaded the supplementary material and converted every row-level table into one record per biochar-vs-control comparison, with the effect expressed as ln(biochar / control) and covariates converted to common units and classes. Raw values are kept next to the harmonised ones. Meta-analyses published since 2021 were identified in OpenAlex (279 records screened, 174 included). Screening and the first versions of the parsers were assisted by AI tools; every dataset was checked against the numbers reported in its paper.' },
      { type: 'p', text: 'The same field trial is often included in several meta-analyses. CharBase links comparisons to their primary studies, flags overlap between meta-analyses and removes the 5,861 duplicate comparisons before any statistics across datasets. Without this step, models look much better than they are (more on that in our CharSage post).' },
      { type: 'h2', text: 'Cleaning what the supplements got wrong' },
      { type: 'p', text: 'Published supplements contain errors, and a database that pools them makes them visible. Our map showed experiments in the middle of the Atlantic: a Brazilian site near Brasília had been coded as northern latitude, and a Zambian field study had been placed in the South Atlantic in one supplement and copied from there into another. We checked every site against country boundaries: 124 comparisons got corrected coordinates (sign errors with an unambiguous fix), 356 had coordinates that could not be repaired and were removed, and 138 near coasts or borders are flagged as approximate. Every change is recorded in the data, with the original value.' },
      { type: 'h2', text: 'What you can do with it' },
      {
        type: 'ul',
        items: [
          'Explore: filter by outcome, meta-analysis, feedstock, soil, climate or experiment type and get random-effects means and forest plots on the fly.',
          'Map: see where the evidence for an outcome comes from.',
          'Meta-analyses and studies: one page per meta-analysis with its effects, subgroups and primary studies, and which other meta-analyses share them.',
          'Predict: CharSage v0, our baseline models, with the comparable CharBase evidence shown next to every prediction.'
        ]
      },
      { type: 'h2', text: 'Access and licence' },
      { type: 'p', text: 'The explorer, map and prediction tool are free to use. The complete database (SQLite, CSV and Parquet, with data dictionary and source attribution) can be downloaded under the CharBase Non-Commercial Research Licence for research and teaching. Each source dataset keeps its own licence, and the original meta-analyses must be cited. For commercial use, please contact us.' },
      { type: 'h2', text: 'Why we build it' },
      { type: 'p', text: 'Data from the biochar sector is available but limited by access, as we argued in our post on an AI-optimized biochar industry. CharBase is our first step to change that for published research: one place where the evidence can be compared, checked and used to train models. It is the data foundation of CharSage, our project to predict what biochar does in a given soil, crop and climate. If you are the author of a meta-analysis or field trial whose data are not yet in CharBase, or you operate trials yourself, we would like to hear from you.' },
      {
        type: 'links',
        items: [
          { label: 'CharBase explorer', url: 'https://charbase.aira-holding.de' },
          { label: 'Download and licence', url: 'https://charbase.aira-holding.de/download' },
          { label: 'Schmidt et al. (2021), Biochar in agriculture – a systematic review of 26 global meta-analyses', url: 'https://doi.org/10.1111/gcbb.12889' },
          { label: 'CharSage v0 on Hugging Face', url: 'https://huggingface.co/aira-holding/CharSage-v0' }
        ]
      },
      {
        type: 'note',
        items: [
          'CharBase compiles data published by the authors of the meta-analyses and of the primary studies; please cite them. Transcription and parsing errors are possible: every record points to its source, so please report what you find.'
        ]
      }
    ]
  },
  {
    slug: 'charsage',
    title: 'CharSage v0: what 53,000 biochar comparisons can and cannot predict',
    author: 'Marius Snella Köppel',
    date: 'December 2026',
    tags: ['CharSage', 'Biochar', 'Machine learning', 'Hugging Face'],
    excerpt: 'CharSage v0 is a set of 81 baseline models trained on CharBase to predict how biochar changes crop yield, soil properties and emissions. They fit the published studies well, but most do not yet transfer to new studies. We release them, with the honest numbers, as the benchmark a CharSage foundation model has to beat.',
    status: 'published',
    blocks: [
      { type: 'p', text: 'CharSage is our project to predict what biochar does in a given soil, crop and climate, so that biochar can be designed for its application instead of tested by trial and error. With CharBase we now have the data to try: 63,109 published biochar-vs-control comparisons with up to 31 covariates each.' },
      { type: 'p', text: 'Today we release CharSage v0 on Hugging Face: 81 gradient-boosted tree models (LightGBM), one per outcome, from crop yield and soil pH to N₂O emission and heavy-metal uptake. The 45 models with the most data also run in your browser on charbase.aira-holding.de/predict. The weights are free for non-commercial use (CC BY-NC 4.0).' },
      {
        type: 'ul',
        items: [
          'Within the published studies the models work: with random cross-validation folds the median R² is 0.34, and 28 of the 81 models reach R² ≥ 0.4.',
          'For studies they have never seen, most do not: with whole primary studies held out, the median R² is −0.05. Four outcomes transfer: soil pH (R² 0.22), soil organic matter (0.17), available phosphorus (0.12) and plant P uptake (0.11).',
          'Crop yield, the outcome with the most data (5,121 comparisons from 806 studies), reaches R² 0.45 within studies but only 0.03 on new ones.',
          'One model for all outcomes reaches R² 0.55 with random folds but 0.19 on held-out studies, against 0.17 for simply predicting the average effect of each outcome.'
        ]
      },
      {
        type: 'image',
        src: charsagePredObs,
        alt: 'Predicted against observed effects for soil pH, soil organic matter, crop yield and N2O emission, with random cross-validation (top) and with whole studies held out (bottom).',
        caption: 'Predicted against observed log response ratios. Top: random 5-fold cross-validation, where rows of the same study can be in training and test. Bottom: whole primary studies held out. For soil pH and soil organic matter the models keep part of their skill on new studies; for crop yield and N₂O the predictions collapse towards the average effect.'
      },
      { type: 'h2', text: 'Why the honest number is the leave-study-out score' },
      { type: 'p', text: 'Comparisons from the same experiment share soil, climate and management. If some of them are in the training data, a model can recognise the experiment and look accurate without having learned anything that transfers. A new site is a new study, so we hold out whole studies. We also remove comparisons that appear in more than one meta-analysis: without that step, the same trial ends up in training and test under different names. For fungal biomass this alone turns a held-out R² of 0.32 into 0.06, for bacterial biomass 0.30 into 0.01.' },
      { type: 'h2', text: 'A worked example' },
      { type: 'p', text: 'Wheat on a neutral soil (pH 7), 1 t/ha of wood biochar: CharSage v0 predicts +13.4 % yield. The model starts from the average effect in its training data, +18.8 %, because most published trials were done where biochar helps most: acidic, weathered, often tropical soils. A low dose barely moves the prediction, because only 3 % of the crop-yield comparisons use 2 t/ha or less. The comparable evidence tells a more sober story:' },
      {
        type: 'table',
        head: ['CharBase crop-yield comparisons (duplicates removed)', 'comparisons', 'median effect', 'no yield gain'],
        rows: [
          ['all', '5,127', '+10.7 %', '20 %'],
          ['wheat, soil pH 6.3–7.8', '173', '+6.0 %', '35 %'],
          ['wheat, latitude 40–60°', '35', '+4.7 %', '29 %']
        ],
        caption: 'What the comparisons closest to the example reported. The prediction tool now shows this evidence next to every prediction, requires the site location, and displays the model\'s starting value.'
      },
      { type: 'h2', text: 'From baseline to foundation model' },
      { type: 'p', text: 'The gap between within-study and new-study performance persists although we used 8.5 times more data than in our first version. More comparisons of the same kind will not close it. What is missing are the variables that make sites differ: measured soil properties, biochar characterisation, weather during the trial, and management. That is where CharSage goes next: richer covariates, models that learn across outcomes and report their uncertainty, and data from operators and field trials pooled under fair rules, as in our AI COOP concept. CharSage v0 is the benchmark every next version has to beat on held-out studies.' },
      {
        type: 'links',
        items: [
          { label: 'CharSage v0 on Hugging Face', url: 'https://huggingface.co/aira-holding/CharSage-v0' },
          { label: 'Try the prediction tool', url: 'https://charbase.aira-holding.de/predict' },
          { label: 'CharBase', url: 'https://charbase.aira-holding.de' }
        ]
      },
      {
        type: 'note',
        items: [
          'CharSage v0 predictions are research estimates, not advice for a specific field, and not suitable for regulatory, certification or carbon-credit decisions. Validation details for all 81 models are in the model card and in metrics/cv_results.csv on Hugging Face.'
        ]
      }
    ]
  },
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
