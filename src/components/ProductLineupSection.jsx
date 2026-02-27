import styles from './ProductLineupSection.module.css';

export default function ProductLineupSection() {
  return (
    <section className={styles.section}>
      <img
        src="/images/patron-tequila-logo.png"
        alt="PATRON TEQUILA"
        className={styles.logo}
      />
      <img
        src="/images/patron-bottles-lineup.svg"
        alt="패트론 전 제품 라인업"
        className={styles.lineup}
      />
      <div className={styles.btnWrap}>
        <button className={styles.viewAllBtn}>패트론 전제품 보러가기</button>
      </div>
    </section>
  );
}
