<script setup lang="ts">
withDefaults(defineProps<{ heading?: boolean }>(), { heading: true })

const questions = [
  {
    question: 'Is AeroStatus free to use?',
    answer: 'Yes. AeroStatus is open source under the MIT license. You host it yourself, so there are no plans, limits or accounts.',
  },
  {
    question: 'What can AeroStatus check?',
    answer: 'Websites and APIs over HTTP(S), with the status code and a keyword if you like, TCP ports, DNS records, ping and Docker containers. It also checks Postgres, MySQL and Redis, Minecraft and Source game servers, and SMTP, IMAP and POP3 mail servers, and warns before an HTTPS certificate runs out.',
  },
  {
    question: 'What do I need to run it?',
    answer: 'A server with Docker. Postgres and Redis come with the Docker setup, or you use your own.',
  },
  {
    question: 'How is AeroStatus different from Uptime Kuma and others?',
    answer: 'Uptime Kuma is a monitoring tool first, with many check types and notification services. AeroStatus is a status page first: incidents with updates, planned maintenance, users with roles and permissions, and themes for your own look. It is built in Rust and runs on Postgres and Redis.',
  },
  {
    question: 'How do I get told when something goes down?',
    answer: 'By Discord, Slack, Microsoft Teams, Telegram, ntfy, Gotify, Pushover, Matrix, Signal, your own webhook or email. Everyone in the panel picks their own email notifications.',
  },
  {
    question: 'Can I change how the status page looks?',
    answer: 'Yes. Pick one of the three themes, change single colours, upload your logo, or add your own CSS, HTML and JavaScript with a code theme.',
  },
]
</script>

<template>
  <section class="faq" :class="{ plain: !heading }">
    <h2 v-if="heading" class="home-heading">Frequently asked questions</h2>
    <details v-for="item in questions" :key="item.question">
      <summary>{{ item.question }}</summary>
      <p>{{ item.answer }}</p>
    </details>
    <p v-if="heading" class="more">
      <a href="/docs/guide/introduction">Read the docs →</a>
    </p>
  </section>
</template>

<style scoped>
.faq {
  max-width: 640px;
  margin: 0 auto;
  padding: 24px 0 32px;
}

.faq.plain {
  max-width: none;
  padding-top: 4px;
}

details {
  margin-top: 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

summary {
  margin: 0;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 500;
  list-style: none;
  cursor: pointer;
}

summary::-webkit-details-marker {
  display: none;
}

summary::after {
  content: '›';
  color: var(--vp-c-text-3);
  font-size: 18px;
  transition: transform 150ms ease;
}

details[open] summary::after {
  transform: rotate(90deg);
}

details p {
  margin: 0;
  padding: 0 16px 14px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.6;
}

.more {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
}

.more a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: none;
}
</style>
