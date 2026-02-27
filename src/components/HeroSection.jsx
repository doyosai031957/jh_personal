import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <img
        src="/images/hero-banner.png"
        alt="패트론 x 위스키파크 포인트 적립 등 3종 이벤트 03/01 ~ 03/31"
        className={styles.heroImage}
      />
    </section>
  );
}
