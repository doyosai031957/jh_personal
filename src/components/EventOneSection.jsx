import styles from './EventOneSection.module.css';

export default function EventOneSection() {
  return (
    <section className={styles.section}>
      {/* Event 01 text block */}
      <div className={styles.textBlock}>
        <p className={styles.eventLabel}>EVENT 01</p>
        <p className={styles.appText}>위스키파크 앱을 통해</p>
        <p className={styles.productTitle}>
          <span className={styles.gold}>패트론</span> 전 제품
        </p>
        <p className={styles.eventDesc}>
          10만원 이상 구매 시<br />
          10만원당 5,000P 지급
        </p>
      </div>

      {/* Product info block */}
      <div className={styles.productBlock}>
        <img
          src="/images/patron-el-alto-logo.png"
          alt="PATRON EL ALTO 테킬라 700ML 40% 멕시코"
          className={styles.productLogo}
        />
        <p className={styles.price}>240,000원</p>
      </div>

      {/* Bottle image */}
      <div className={styles.bottleWrap}>
        <img
          src="/images/patron-el-alto-bottle.png"
          alt="패트론 엘 알토 병"
          className={styles.bottleImg}
        />
      </div>

      {/* Tasting notes */}
      <img
        src="/images/patron-tasting-notes.png"
        alt="COLOR AROMA FLAVOR FINISH 테이스팅 노트"
        className={styles.tastingNotes}
      />

      {/* Buy button */}
      <div className={styles.btnWrap}>
        <button className={styles.buyBtn}>구매하기</button>
      </div>
    </section>
  );
}
