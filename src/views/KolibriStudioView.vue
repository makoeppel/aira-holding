<script lang="ts" setup>
    import PricingTable from '@/components/common/PricingTable.vue'
    import { studioLinks, studioSteps, studioCapabilities, studioTargets, studioFaq } from '@/content/studio'

    // ---------------------------------------------------------------
    // Kolibri Studio product page: hero -> pipeline -> capabilities ->
    // Fluxa highlight -> targets -> pricing -> FAQ -> call to action
    // ---------------------------------------------------------------
    const base = import.meta.env.BASE_URL

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    // hero visual: a quantised 3-layer net, some weights pruned (dashed)
    const layers = [[0, 1, 2, 3], [0, 1, 2], [0, 1]]
    const x = (l: number) => 70 + l * 180
    const y = (l: number, i: number) => 95 + (i - (layers[l].length - 1) / 2) * 48
    const edges = layers.slice(0, -1).flatMap((a, l) => a.flatMap((i) => layers[l + 1].map((j) => ({
        x1: x(l), y1: y(l, i), x2: x(l + 1), y2: y(l + 1, j), pruned: (i * 3 + j * 5 + l) % 3 === 0
    }))))
</script>

<template>
  <v-container
    class="py-0 px-4 px-md-8 studio-page"
    fluid
  >
    <!-- HERO -->
    <v-row
      align="center"
      justify="center"
      class="hero-row py-12"
    >
      <v-col
        cols="12"
        md="6"
        class="pr-md-8"
      >
        <div class="d-flex align-center ga-3 mb-4">
          <img
            :src="`${base}kolibri-studio/ks_logo.svg`"
            alt="Kolibri Studio logo"
            class="ks-mark"
            width="48"
            height="48"
          >
          <div class="aira-tag">
            Kolibri Studio
          </div>
        </div>
        <h1 class="aira-hero-title mb-5">
          From data to
          <span class="aira-gradient-text">FPGA</span>
          in one browser tab.
        </h1>
        <p class="text-body-1 text-md-h6 text-medium-emphasis mb-8">
          Build, quantise and prune neural networks, fine-tune the Fluxa time-series foundation models or distil
          Hugging Face forecasters, and get bit-exact hardware: bitstreams for open FPGAs, or IP cores for Quartus and Vivado.
        </p>
        <div class="d-flex flex-wrap ga-3">
          <v-btn
            color="primary"
            size="large"
            class="text-none"
            variant="flat"
            :href="studioLinks.signup"
            target="_blank"
            rel="noopener"
            append-icon="mdi-open-in-new"
          >
            Start free
          </v-btn>
          <v-btn
            size="large"
            class="text-none"
            variant="outlined"
            @click="scrollTo('pricing')"
          >
            See pricing
          </v-btn>
          <v-btn
            size="large"
            class="text-none"
            variant="text"
            :to="{ name: 'blogPost', params: { slug: 'fluxa-foundation-models-on-fpga' } }"
          >
            Read about Fluxa
          </v-btn>
        </div>
        <p class="text-caption text-medium-emphasis mt-4">
          20 free credits on sign-up · no card needed · already registered?
          <a
            :href="studioLinks.login"
            target="_blank"
            rel="noopener"
          >Sign in</a>
        </p>
      </v-col>
      <v-col
        cols="12"
        md="6"
        class="mt-8 mt-md-0"
      >
        <div class="aira-card hero-visual">
          <div class="hero-visual-head">
            QKeras v3 · 6-bit · 50 % pruned <span class="ms-auto">→ GateMate</span>
          </div>
          <svg
            viewBox="0 0 500 190"
            width="100%"
            role="img"
            aria-label="Illustration: a small quantised network with pruned connections"
          >
            <line
              v-for="(e, k) in edges"
              :key="'e' + k"
              :x1="e.x1"
              :y1="e.y1"
              :x2="e.x2"
              :y2="e.y2"
              :class="e.pruned ? 'edge edge--pruned' : 'edge'"
            />
            <g
              v-for="(a, l) in layers"
              :key="'l' + l"
            >
              <rect
                v-for="i in a"
                :key="'n' + l + i"
                :x="x(l) - 13"
                :y="y(l, i) - 13"
                width="26"
                height="26"
                :class="['node', `node--${l}`]"
              />
            </g>
          </svg>
          <div class="d-flex flex-wrap ga-4 text-caption text-medium-emphasis mt-2">
            <span><span class="legend-swatch bg-edge" /> 6-bit weight</span>
            <span><span class="legend-swatch bg-pruned" /> pruned (no logic)</span>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- PIPELINE -->
    <v-row class="py-12">
      <v-col cols="12">
        <div class="section-head mb-8">
          <span class="aira-num">01</span>
          <h2 class="text-h4 font-weight-bold mb-2">
            Seven steps, one tool
          </h2>
          <p class="text-body-1 text-medium-emphasis">
            The whole ML-to-hardware chain without installing a toolchain. Every run ends with a bit-exact check of the
            hardware against the software model.
          </p>
        </div>
        <div class="pipeline-wrapper">
          <div class="pipeline">
            <div
              v-for="(step, i) in studioSteps"
              :key="step.label"
              class="pipeline-step"
            >
              <div :class="['step-circle', i < 3 ? 'step-circle--slate' : i < 5 ? 'step-circle--coral' : 'step-circle--sand']">
                {{ i + 1 }}
              </div>
              <h4 class="step-label">
                {{ step.label }}
              </h4>
              <p class="step-desc">
                {{ step.desc }}
              </p>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- CAPABILITIES -->
    <v-row class="py-12">
      <v-col cols="12">
        <div class="section-head mb-8">
          <span class="aira-num">02</span>
          <h2 class="text-h4 font-weight-bold mb-2">
            What you can do
          </h2>
        </div>
        <v-row class="aira-g">
          <v-col
            v-for="(cap, i) in studioCapabilities"
            :key="cap.title"
            cols="12"
            sm="6"
            lg="4"
            class="d-flex"
          >
            <div class="aira-card aira-card--hover w-100">
              <div class="aira-icon-box mb-4">
                <v-icon
                  :icon="cap.icon"
                  color="primary"
                />
              </div>
              <span class="aira-card-index">CAPABILITY 0{{ i + 1 }}</span>
              <h3 class="text-h6 font-weight-bold mb-2">
                {{ cap.title }}
              </h3>
              <p class="text-body-2 text-medium-emphasis mb-0">
                {{ cap.text }}
              </p>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- FLUXA HIGHLIGHT -->
    <v-row class="py-6">
      <v-col cols="12">
        <div class="aira-card aira-card--accent highlight-card">
          <div class="flex-grow-1">
            <span class="aira-card-index">PRE-LOADED // FLUXA</span>
            <h3 class="text-h5 font-weight-bold mb-2">
              Foundation models that fit a small FPGA
            </h3>
            <p class="text-body-2 text-medium-emphasis mb-0">
              Fluxa-6K and Fluxa-30K are time-series foundation models with 6,000 and 30,000 parameters that run on the
              Cologne Chip GateMate. Score them zero-shot on your series, fine-tune them with quantisation-aware training,
              and build the LiteX SoC for the Olimex A1-EVB in the same run.
            </p>
          </div>
          <v-btn
            color="primary"
            variant="flat"
            class="text-none flex-shrink-0"
            :href="studioLinks.signup"
            target="_blank"
            rel="noopener"
            append-icon="mdi-open-in-new"
          >
            Try Fluxa
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <!-- TARGETS -->
    <v-row class="py-12">
      <v-col cols="12">
        <div class="section-head mb-8">
          <span class="aira-num">03</span>
          <h2 class="text-h4 font-weight-bold mb-2">
            Deploy anywhere
          </h2>
          <p class="text-body-1 text-medium-emphasis">
            Open toolchains end to end, or a vendor-neutral IP core for the tools your team already uses.
          </p>
        </div>
        <div class="aira-table-wrap">
          <table class="aira-table">
            <thead>
              <tr>
                <th>Target</th>
                <th>You get</th>
                <th>Flow</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in studioTargets"
                :key="row.target"
              >
                <td><strong>{{ row.target }}</strong></td>
                <td class="text-medium-emphasis">
                  {{ row.output }}
                </td>
                <td class="mono">
                  {{ row.flow }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </v-col>
    </v-row>

    <!-- PRICING -->
    <v-row
      id="pricing"
      class="py-12"
    >
      <v-col cols="12">
        <div class="section-head mb-8">
          <span class="aira-num">04</span>
          <h2 class="text-h4 font-weight-bold mb-2">
            Pricing
          </h2>
          <p class="text-body-1 text-medium-emphasis">
            Pay for the compute you use. Plans include monthly credits; packs top up any plan.
          </p>
        </div>
        <PricingTable />
      </v-col>
    </v-row>

    <!-- FAQ -->
    <v-row class="py-12">
      <v-col cols="12">
        <div class="section-head mb-8">
          <span class="aira-num">05</span>
          <h2 class="text-h4 font-weight-bold mb-2">
            Questions
          </h2>
        </div>
        <v-row class="aira-g">
          <v-col
            v-for="f in studioFaq"
            :key="f.q"
            cols="12"
            md="6"
            class="d-flex"
          >
            <div class="aira-card w-100">
              <h3 class="text-h6 font-weight-bold mb-2">
                {{ f.q }}
              </h3>
              <p class="text-body-2 text-medium-emphasis mb-0">
                {{ f.a }}
              </p>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- CTA -->
    <v-row class="py-12">
      <v-col cols="12">
        <div class="aira-card nb-fill nb-coral cta-banner text-center">
          <span class="aira-card-index">BUILT ON OPEN SOURCE</span>
          <h3 class="text-h4 font-weight-bold mb-3">
            Put your model on hardware today.
          </h3>
          <p class="text-body-1 text-medium-emphasis mb-6 mx-auto cta-text">
            Kolibri Studio builds on qkeras-v3, HGQ2, da4ml, yosys, nextpnr and LiteX. Need it inside your own network,
            or help mapping a model to your FPGA? We run feasibility studies and on-premise installations.
          </p>
          <div class="d-flex flex-wrap justify-center ga-3">
            <v-btn
              color="primary"
              size="large"
              variant="flat"
              class="text-none"
              :href="studioLinks.signup"
              target="_blank"
              rel="noopener"
              append-icon="mdi-open-in-new"
            >
              Create a free account
            </v-btn>
            <v-btn
              size="large"
              variant="outlined"
              class="text-none"
              :to="{ name: 'contact' }"
            >
              Talk to us
            </v-btn>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.studio-page { max-width: 1280px; margin: 0 auto; }
.ks-mark { border: 3px solid var(--nb-ink); box-shadow: 4px 4px 0 var(--nb-ink); }
.hero-row { min-height: calc(90vh - var(--v-layout-top)); }
.section-head { max-width: 760px; }

.hero-visual { padding: 20px 20px 16px; transform: rotate(-1deg); }
.hero-visual-head {
  display: flex; align-items: center; gap: 8px;
  font-family: var(--font-mono); font-size: 12px; font-weight: 700; text-transform: uppercase;
  margin: -20px -20px 12px; padding: 10px 16px; background: var(--nb-ink); color: var(--nb-bg);
}
.edge { stroke: var(--nb-ink); stroke-width: 2.5; }
.edge--pruned { stroke: rgba(var(--v-theme-on-surface), 0.25); stroke-width: 1.5; stroke-dasharray: 5 5; }
.node { stroke: var(--nb-ink); stroke-width: 3; }
.node--0 { fill: var(--nb-slate); }
.node--1 { fill: var(--nb-coral); }
.node--2 { fill: var(--nb-sand); }
.legend-swatch { display: inline-block; width: 16px; height: 6px; vertical-align: middle; margin-right: 4px; border: 1.5px solid var(--nb-ink); }
.bg-edge { background: var(--nb-ink); }
.bg-pruned { background: transparent; border-style: dashed; }

.highlight-card { flex-direction: row; align-items: center; gap: 24px; }
@media (max-width: 959px) { .highlight-card { flex-direction: column; align-items: flex-start; } }

.pipeline-wrapper { overflow-x: auto; padding: 4px 8px 12px 4px; }
.pipeline { display: grid; grid-template-columns: repeat(7, minmax(120px, 1fr)); position: relative; min-width: 880px; }
.pipeline::before { content: ''; position: absolute; top: 26px; left: 7%; right: 7%; border-top: 3px dashed var(--nb-ink); }
.pipeline-step { text-align: center; padding: 0 8px; position: relative; }
.step-circle {
  width: 54px; height: 54px; margin: 0 auto 14px; display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 20px; color: #1A1A1A;
  border: 3px solid var(--nb-ink); box-shadow: 4px 4px 0 var(--nb-ink); position: relative; z-index: 1;
}
.step-circle--slate { background: var(--nb-slate); }
.step-circle--coral { background: var(--nb-coral); }
.step-circle--sand { background: var(--nb-sand); }
.step-label { font-size: 15px; font-weight: 700; margin-bottom: 4px; text-transform: uppercase; }
.step-desc { font-size: 13px; opacity: 0.78; line-height: 1.35; }
.mono { font-family: var(--font-mono); font-size: 13px; }
.cta-banner { padding: 52px 24px; }
.cta-text { max-width: 740px; }
</style>
