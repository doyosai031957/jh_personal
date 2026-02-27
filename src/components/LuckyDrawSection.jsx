import styles from './LuckyDrawSection.module.css';

function DrawItem({ label, titleGold, titleRest, subtitle, bottleImg, bottleAlt, bottleClass }) {
  return (
    <div className={styles.drawItem}>
      <div className={styles.textGroup}>
        <p className={styles.drawLabel}>{label}</p>
        <p className={styles.drawTitle}>
          <span className={styles.gold}>{titleGold}</span> {titleRest}
        </p>
        <p className={styles.drawSubtitle}>{subtitle}</p>
      </div>
      <img
        src={bottleImg}
        alt={bottleAlt}
        className={`${styles.bottleImg} ${bottleClass || ''}`}
      />
      <button className={styles.applyBtn}>응모하기</button>
    </div>
  );
}

export default function LuckyDrawSection() {
  return (
    <section className={styles.section}>
      <DrawItem
        label="구매권 럭키드로우"
        titleGold="패트론"
        titleRest="카페"
        subtitle="39,000원 구매권 2병"
        bottleImg="/images/patron-xo-cafe-bottle.png"
        bottleAlt="패트론 XO 카페 병"
        bottleClass={styles.cafeBottle}
      />
      <DrawItem
        label="구매권 럭키드로우"
        titleGold="패트론"
        titleRest="엘 알토"
        subtitle="149,000원 구매권 1병"
        bottleImg="/images/patron-el-alto-bottle-tall.png"
        bottleAlt="패트론 엘 알토 병"
        bottleClass={styles.elAltoBottle}
      />
    </section>
  );
}
