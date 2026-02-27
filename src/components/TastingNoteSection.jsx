import styles from './TastingNoteSection.module.css';

export default function TastingNoteSection() {
  return (
    <section className={styles.section}>
      <div className={styles.cardWrapper}>
        <img
          src="/images/patron-tequila-logo.png"
          alt="PATRON TEQUILA"
          className={styles.logoOverlay}
        />
        <div className={styles.card}>
          <p className={styles.title}>
            <span className={styles.gold}>패트론</span> 전제품
          </p>
          <p className={styles.text}>마시고 테이스팅노트 작성 시</p>
          <p className={styles.text}>추첨을 통해 한분께</p>
          <p className={styles.reward}>
            <span className={styles.gold}>30,000P</span> 지급
          </p>
        </div>
      </div>
    </section>
  );
}
