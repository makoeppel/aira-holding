<script lang="ts" setup>
    import { plans, packs, studioLinks } from '@/content/studio'

    withDefaults(defineProps<{ showPacks?: boolean }>(), { showPacks: true })

    const perCredit = (price: number, credits: number) => (price / credits).toFixed(3)
</script>

<template>
  <div>
    <v-row class="aira-g">
      <v-col
        v-for="p in plans"
        :key="p.key"
        cols="12"
        sm="6"
        lg="3"
        class="d-flex"
      >
        <div :class="['aira-card', 'aira-card--hover', 'w-100', 'plan-card', p.featured ? 'plan-card--featured' : '']">
          <span class="aira-card-index">{{ p.featured ? 'MOST POPULAR' : 'PLAN' }}</span>
          <h3 class="text-h5 font-weight-bold mb-1">
            {{ p.label }}
          </h3>
          <p class="text-body-2 text-medium-emphasis mb-3">
            {{ p.tagline }}
          </p>
          <div class="plan-price mb-1">
            €{{ p.price }}<span class="plan-per">{{ p.price ? ' / month' : '' }}</span>
          </div>
          <p class="text-caption text-medium-emphasis mb-4">
            {{ p.credits.toLocaleString() }} credits {{ p.price ? 'included every month' : 'to start, topped up monthly' }}
          </p>
          <ul class="plan-list mb-5">
            <li
              v-for="f in p.features"
              :key="f"
            >
              <v-icon
                icon="mdi-check"
                size="small"
                color="primary"
              />
              {{ f }}
            </li>
          </ul>
          <v-btn
            :color="p.featured ? 'primary' : undefined"
            :variant="p.featured ? 'flat' : 'outlined'"
            class="text-none mt-auto"
            block
            :href="p.key === 'free' ? studioLinks.signup : studioLinks.buy(`${p.key}_month`)"
            target="_blank"
            rel="noopener"
          >
            {{ p.key === 'free' ? 'Start free' : `Choose ${p.label}` }}
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <div
      v-if="showPacks"
      class="aira-card mt-8"
    >
      <span class="aira-card-index">PAY AS YOU GO</span>
      <h3 class="text-h6 font-weight-bold mb-3">
        Credit packs
      </h3>
      <v-row>
        <v-col
          v-for="k in packs"
          :key="k.key"
          cols="12"
          md="4"
        >
          <div class="pack-row">
            <div>
              <strong>{{ k.label }}</strong>
              <div class="text-caption text-medium-emphasis">
                €{{ k.price }} · €{{ perCredit(k.price, k.credits) }} per credit
              </div>
            </div>
            <v-btn
              size="small"
              variant="outlined"
              class="text-none"
              :href="studioLinks.buy(k.key)"
              target="_blank"
              rel="noopener"
            >
              Buy
            </v-btn>
          </div>
        </v-col>
      </v-row>
      <p class="text-caption text-medium-emphasis mt-4 mb-0">
        Prices in EUR including VAT. Payments are processed by Stripe; invoices and cancellation in the Stripe customer portal.
        1 credit = 1 CPU-core-hour of training, synthesis or place &amp; route.
      </p>
    </div>
  </div>
</template>

<style scoped>
.plan-card { display: flex; flex-direction: column; }
.plan-card--featured { outline: 4px solid rgb(var(--v-theme-primary)); outline-offset: -10px; }
.plan-price { font-family: 'Archivo Black', 'Arial Black', sans-serif; font-size: 2.4rem; line-height: 1; }
.plan-per { font-family: 'Space Grotesk', sans-serif; font-size: .9rem; opacity: .7; }
.plan-list { list-style: none; padding: 0; margin: 0; font-size: .9rem; line-height: 1.45; flex: 1; }
.plan-list li { display: flex; gap: .4rem; align-items: flex-start; margin-bottom: .35rem; }
.pack-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; border: 2px solid currentColor; padding: .75rem 1rem; }
</style>
