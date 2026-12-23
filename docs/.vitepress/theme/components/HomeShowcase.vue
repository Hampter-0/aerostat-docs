<template>
  <section class="showcase" aria-label="Screenshots">
    <figure class="browser">
      <div class="bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <img src="/screenshots/dashboard.png" alt="The AeroStatus admin panel with the dashboard" width="1280" height="860" loading="lazy" />
    </figure>
    <figure class="phone">
      <img src="/screenshots/status-page-mobile.png" alt="The AeroStatus status page on a phone" width="780" height="1688" loading="lazy" />
    </figure>
  </section>
</template>

<style scoped>
.showcase {
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
  padding: 64px 24px 24px;
}

figure {
  margin: 0;
}

.browser {
  width: 82%;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  transform: perspective(1600px) rotateY(8deg);
  transform-origin: left center;
}

.bar {
  height: 28px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.bar span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--vp-c-divider);
}

.browser img,
.phone img {
  display: block;
  width: 100%;
  height: auto;
}

.phone {
  position: absolute;
  right: 24px;
  bottom: 0;
  width: 22%;
  overflow: hidden;
  border: 6px solid #2a2c3b;
  border-radius: 28px;
  background: #10121e;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

@media (max-width: 640px) {
  .showcase {
    padding-top: 40px;
  }

  .browser {
    width: 100%;
    transform: none;
  }

  .phone {
    display: none;
  }
}
</style>
