<template>
  <div class="about-hero">
    <img src="/logo.svg" alt="" class="about-hero-logo" />
    <div class="about-hero-text">
      <p class="about-hero-name">AeroStatus</p>
      <p class="about-hero-tagline">Self-hosted. Fast. Open source.</p>
    </div>
  </div>
</template>

<style scoped>
.about-hero {
  margin: 8px 0 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
}

.about-hero-logo {
  width: 168px;
  height: 168px;
  flex-shrink: 0;
}

.about-hero-text p {
  margin: 0;
}

.about-hero-name {
  color: var(--vp-c-text-1);
  font-size: 88px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
}

.about-hero-tagline {
  margin-top: 14px !important;
  color: var(--vp-c-brand-1);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.2;
}

@media (max-width: 640px) {
  .about-hero {
    margin-bottom: 28px;
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }

  .about-hero-logo {
    width: 104px;
    height: 104px;
  }

  .about-hero-name {
    font-size: 52px;
  }

  .about-hero-tagline {
    margin-top: 10px !important;
    font-size: 20px;
  }
}
</style>
