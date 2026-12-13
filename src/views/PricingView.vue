<script lang="ts" setup>
    import PricingTable from '@/components/common/PricingTable.vue'
    import { studioFaq, studioLinks } from '@/content/studio'
</script>

<template>
  <v-container
    class="py-12 px-4 px-md-8 pricing-page"
    fluid
  >
    <div class="aira-tag mb-4">
      Kolibri Studio
    </div>
    <h1 class="aira-hero-title mb-4">
      Pricing
    </h1>
    <p class="text-body-1 text-md-h6 text-medium-emphasis mb-10 lead">
      Every account starts on Free with 20 credits. Upgrade for custom Python models, IP export for Quartus and Vivado,
      Fluxa fine-tuning and Hugging Face distillation. One credit is one CPU-core-hour on our workers.
    </p>
    <PricingTable />
    <v-row class="aira-g mt-10">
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
    <div class="d-flex flex-wrap ga-3 mt-10">
      <v-btn
        color="primary"
        variant="flat"
        size="large"
        class="text-none"
        :href="studioLinks.signup"
        target="_blank"
        rel="noopener"
        append-icon="mdi-open-in-new"
      >
        Start free
      </v-btn>
      <v-btn
        variant="outlined"
        size="large"
        class="text-none"
        :to="{ name: 'kolibriStudio' }"
      >
        About Kolibri Studio
      </v-btn>
    </div>
  </v-container>
</template>

<style scoped>
.pricing-page { max-width: 1280px; margin: 0 auto; }
.lead { max-width: 760px; }
</style>
