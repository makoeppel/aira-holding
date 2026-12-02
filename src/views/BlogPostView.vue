<script lang="ts" setup>
    import { computed } from 'vue'
    import { useRoute } from 'vue-router'
    import AiHubDiagram from '@/components/common/AiHubDiagram.vue'
    import ContactSection from '@/components/common/ContactSection.vue'
    import { posts } from '@/content/blog'

    const route = useRoute()
    const post = computed(() => posts.find(p => p.slug === route.params.slug && p.status === 'published'))
    // image paths in blog.ts start at the site root; prefix the deploy base (e.g. /aira-holding/ on GitHub Pages)
    const asset = (src: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + src
</script>

<template>
  <v-container
    class="py-0 px-4 px-md-8 aira-page"
    fluid
  >
    <v-row
      v-if="post"
      justify="center"
      class="aira-section"
    >
      <v-col
        cols="12"
        md="10"
        lg="8"
      >
        <v-btn
          variant="text"
          class="text-none px-0 mb-6"
          :to="{ name: 'blog' }"
          prepend-icon="mdi-arrow-left"
        >
          All posts
        </v-btn>
        <div class="aira-tag mb-3">
          {{ post.tags.join(' · ') }}
        </div>
        <h1 class="aira-page-title mb-4">
          {{ post.title }}
        </h1>
        <p class="aira-muted mb-8">
          {{ post.author }}, AIRA Holding GmbH · {{ post.date }}
          <template v-if="post.originalUrl">
            · first published in
            <a
              :href="post.originalUrl"
              target="_blank"
              rel="noopener"
              class="orig-link"
            >Biochar Today ↗</a>
          </template>
        </p>

        <article class="aira-prose">
          <template
            v-for="(b, i) in post.blocks"
            :key="i"
          >
            <h2 v-if="b.type === 'h2'">
              {{ b.text }}
            </h2>
            <p v-else-if="b.type === 'p'">
              {{ b.text }}
            </p>
            <ol v-else-if="b.type === 'ol'">
              <li
                v-for="it in b.items"
                :key="it"
              >
                {{ it }}
              </li>
            </ol>
            <ul v-else-if="b.type === 'ul'">
              <li
                v-for="it in b.items"
                :key="it"
              >
                {{ it }}
              </li>
            </ul>
            <figure
              v-else-if="b.type === 'figure'"
              class="aira-card my-8"
            >
              <AiHubDiagram v-if="b.name === 'ai-hub'" />
              <figcaption class="text-caption aira-muted mt-3">
                {{ b.caption }}
              </figcaption>
            </figure>
            <figure
              v-else-if="b.type === 'image'"
              class="aira-card my-8 post-figure"
            >
              <img
                :src="asset(b.src)"
                :alt="b.alt"
                class="post-img"
                loading="lazy"
              >
              <figcaption class="text-caption aira-muted mt-3">
                {{ b.caption }}
              </figcaption>
            </figure>
            <div
              v-else-if="b.type === 'table'"
              class="my-8"
            >
              <div class="post-table-wrap">
                <table class="post-table">
                  <thead>
                    <tr>
                      <th
                        v-for="(h, hi) in b.head"
                        :key="hi"
                      >
                        {{ h }}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="(r, ri) in b.rows"
                      :key="ri"
                    >
                      <td
                        v-for="(c, ci) in r"
                        :key="ci"
                      >
                        {{ c }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p
                v-if="b.caption"
                class="text-caption aira-muted mt-2"
              >
                {{ b.caption }}
              </p>
            </div>
            <pre
              v-else-if="b.type === 'code'"
              class="post-code my-6"
            ><code>{{ b.text }}</code></pre>
            <ul
              v-else-if="b.type === 'links'"
              class="post-links"
            >
              <li
                v-for="l in b.items"
                :key="l.url"
              >
                <a
                  :href="l.url"
                  target="_blank"
                  rel="noopener"
                >{{ l.label }} ↗</a>
              </li>
            </ul>
            <div
              v-else-if="b.type === 'note'"
              class="footnotes mt-10"
            >
              <hr class="aira-divider mb-4">
              <p
                v-for="it in b.items"
                :key="it"
                class="mb-2"
              >
                {{ it }}
              </p>
            </div>
          </template>
        </article>
      </v-col>
    </v-row>

    <v-row
      v-else
      class="aira-section"
      justify="center"
    >
      <v-col
        cols="12"
        md="8"
        class="text-center"
      >
        <h1 class="aira-page-title mb-4">
          Post not found
        </h1>
        <v-btn
          color="primary"
          variant="flat"
          class="text-none"
          :to="{ name: 'blog' }"
        >
          Back to the blog
        </v-btn>
      </v-col>
    </v-row>

    <hr class="aira-divider">
    <ContactSection
      title="Want to discuss this?"
      subtitle="Write to us, or subscribe to hear about new articles."
    />
  </v-container>
</template>

<style scoped>
.orig-link { color: inherit; text-decoration-color: var(--nb-coral); text-decoration-thickness: 2px; }
.post-img { display: block; width: 100%; height: auto; }
.post-table-wrap { overflow-x: auto; border: var(--nb-border) solid var(--nb-ink); background: var(--nb-card); }
.post-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; line-height: 1.45; }
.post-table th, .post-table td { padding: 0.55rem 0.8rem; text-align: left; vertical-align: top; border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.18); }
.post-table thead th { font-family: var(--font-display); border-bottom: var(--nb-border) solid var(--nb-ink); }
.post-table tbody tr:last-child td { border-bottom: none; }
.post-table td:first-child { font-weight: 600; }
.post-code { font-family: 'Space Mono', monospace; font-size: 0.85rem; line-height: 1.6; padding: 1rem 1.2rem; overflow-x: auto;
  background: var(--nb-card); border: var(--nb-border) solid var(--nb-ink); white-space: pre; }
.post-links { list-style: none; padding-left: 0 !important; }
.post-links a { color: inherit; text-decoration-color: var(--nb-coral); text-decoration-thickness: 2px; }
</style>
