// ---------------------------------------------------------------------
// Kolibri Studio: product page + pricing content.
// Plans and packs mirror app/src/studio/billing.py (PLANS, PACKS) in the Studio repo;
// change both together. Payments happen in the Studio (Stripe Checkout): the website
// only links to sign-up / billing, so it holds no keys.
// ---------------------------------------------------------------------

export const studioUrl = 'https://mqtt.aira-holding.de'

export const studioLinks = {
  app: `${studioUrl}/`,
  signup: `${studioUrl}/signup`,
  login: `${studioUrl}/login`,
  pricing: `${studioUrl}/pricing`,
  // after sign-up / sign-in the Studio opens Stripe Checkout for the chosen item
  buy: (item: string) => `${studioUrl}/signup?next=${encodeURIComponent(`/billing?buy=${item}`)}`
}

export type Plan = {
  key: 'free' | 'pro' | 'academic' | 'team'
  label: string
  price: number
  credits: number
  tagline: string
  features: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    key: 'free', label: 'Free', price: 0, credits: 20, tagline: 'Learn the flow, ship small classifiers.',
    features: ['Tabular classification: QKeras v3, HGQ2, LUT networks', 'Visual model builder + magnitude pruning',
      'GateMate, ECP5, iCE40 bitstreams + chip viewer', 'LiteX IDE for the Olimex GateMate A1-EVB',
      'Fluxa zero-shot forecasting', '1 run at a time']
  },
  {
    key: 'pro', label: 'Pro', price: 29, credits: 300, featured: true, tagline: 'For engineers putting models on hardware.',
    features: ['Everything in Free', 'Custom Python models (sandboxed)', 'IP export: Quartus, Vivado, plain Verilog + testbench',
      'Fluxa fine-tuning on your time series', 'Hugging Face teacher distillation (up to 30 M parameters)', '3 runs at a time']
  },
  {
    key: 'academic', label: 'Academic', price: 12, credits: 150, tagline: 'Pro features for universities and labs.',
    features: ['Everything in Pro', 'Verified university or research-lab address', '2 runs at a time']
  },
  {
    key: 'team', label: 'Team', price: 99, credits: 1200, tagline: 'Shared compute for product teams.',
    features: ['Everything in Pro', 'Teachers up to 60 M parameters', '6 runs at a time', 'Priority support']
  }
]

export const packs = [
  { key: 'pack_100', label: '100 credits', credits: 100, price: 12 },
  { key: 'pack_500', label: '500 credits', credits: 500, price: 50 },
  { key: 'pack_2000', label: '2,000 credits', credits: 2000, price: 170 }
]

export const studioSteps = [
  { label: 'Data', desc: 'CSV, Parquet, ROOT, or a built-in set' },
  { label: 'Model', desc: 'Layer builder, Python code or model zoo' },
  { label: 'Compress', desc: 'Quantisation + pruning (qkeras-v3)' },
  { label: 'Train', desc: 'QAT on our workers, live curves' },
  { label: 'Compile', desc: 'yosys + nextpnr, chip viewer' },
  { label: 'Verify', desc: 'Bit-exact emulator vs. software' },
  { label: 'Deploy', desc: 'Bitstream, LiteX SoC or IP core' }
]

export const studioCapabilities = [
  { title: 'Visual model builder', icon: 'mdi-layers-triple-outline',
    text: 'Stack quantised layers, set bit widths per layer and watch the parameter and bit-op estimate update. QKeras v3, HGQ2 (learned bit widths) and LUT networks.' },
  { title: 'Pruning that shrinks logic', icon: 'mdi-content-cut',
    text: 'Keras-3 native magnitude pruning from qkeras-v3 with constant or polynomial schedules. Zero weights cost no adders in the generated hardware.' },
  { title: 'Bring your own Python', icon: 'mdi-language-python',
    text: 'Write build_model() and, if you like, your own fit(). Code runs in an isolated sandbox without network access; the result compiles like any other model.' },
  { title: 'Fluxa foundation models', icon: 'mdi-chart-timeline-variant',
    text: 'Start from Fluxa-6K or Fluxa-30K, time-series foundation models sized for the GateMate. Evaluate zero-shot or fine-tune on your sensor data.' },
  { title: 'Distil Hugging Face models', icon: 'mdi-flask-outline',
    text: 'Use a large forecaster such as Mistral AI\'s Timestral as a teacher and distil a student that fits a small FPGA, with quantisation-aware training.' },
  { title: 'Any FPGA toolchain', icon: 'mdi-chip',
    text: 'Bitstreams for open FPGAs, or a vendor-neutral IP package: Verilog core, AXI4-Stream and Avalon-ST wrappers, Quartus .qip and Platform Designer, Vivado IP-XACT, self-checking testbench.' }
]

export const studioTargets = [
  { target: 'Cologne Chip GateMate (A1-EVB)', output: 'Bitstream, LiteX SoC, browser flashing over WebUSB', flow: 'yosys + nextpnr-himbaechel' },
  { target: 'Lattice ECP5 / iCE40', output: 'Placed and routed design, chip viewer', flow: 'yosys + nextpnr' },
  { target: 'Intel (Quartus Prime)', output: 'IP package: .qip, Platform Designer _hw.tcl, Avalon-ST wrapper', flow: 'Verilog-2001 + testbench' },
  { target: 'AMD (Vivado)', output: 'IP package: IP-XACT component.xml, package_ip.tcl, AXI4-Stream wrapper', flow: 'Verilog-2001 + testbench' },
  { target: 'Anything else', output: 'Plain Verilog core with documented bit layout', flow: 'Verilog-2001 + testbench' }
]

export const studioFaq = [
  { q: 'What is a credit?', a: 'One credit is one CPU-core-hour of training, distillation, synthesis or place & route on our workers. A run reserves its estimate up front and is charged by measured CPU time when it finishes; failed runs cost half, and unused reservation is returned.' },
  { q: 'Can I cancel?', a: 'Yes. Plans renew monthly and can be cancelled at any time in the Stripe customer portal; you keep the plan until the end of the paid month. Credit packs never expire.' },
  { q: 'Where does my data go?', a: 'Datasets and runs are stored on AIRA servers in Germany, visible only to your account, and can be deleted at any time. Custom code runs in a sandbox without network access.' },
  { q: 'Can we run it on our own servers?', a: 'Yes. Kolibri Studio is a Docker / Kubernetes deployment; contact us for an on-premise licence.' }
]
