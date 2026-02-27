import { useState } from 'react';
import styles from './App.module.css';
import heroBanner from './assets/hero-banner.png';
import pointsCoin from './assets/points-coin.png';
import bottleEvent02 from './assets/bottle-event02.png';
import backgroundImg from './assets/background.png';
import eventsCardBg from './assets/events-overview-card-background.png';
import event03Card from './assets/event03-card.svg';

const tabColors = {
  1: ['#612314', '#747474', '#919191'],
  2: ['#747474', '#612314', '#919191'],
  3: ['#747474', '#919191', '#612314'],
};

function TabIndicator({ active }) {
  const colors = tabColors[active];

  return (
    <div className={styles.tabRow}>
      <div className={styles.tab} style={{ background: colors[0] }}>01</div>
      <div className={styles.tab} style={{ background: colors[1] }}>02</div>
      <div className={styles.tab} style={{ background: colors[2] }}>03</div>
    </div>
  );
}

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [showComplete, setShowComplete] = useState(false);

  return (
    <div className={styles.page}>

      {/* ── Hero Banner ─────────────────────────────────────── */}
      <img src={heroBanner} alt="이벤트 배너" className={styles.heroBanner} />

      {/* ── Events Overview Card ─────────────────────────────── */}
      <div className={styles.heroSpacer} />
      <div className={styles.eventsCardWrap}>
        <div className={styles.eventsCard} style={{ backgroundImage: `url(${eventsCardBg})` }}>
          <div className={styles.eventsHeader}>
            <span className={styles.eventsLabel}>EVENTS</span>
          </div>
          <div className={styles.eventsGrid}>
            <div className={styles.eventCol}>
              <span className={styles.eventNum}>01</span>
              <p className={styles.eventDesc}>구매 시 1병당 위팍 포인트 10,000P 지급</p>
            </div>
            <div className={styles.vDivider} />
            <div className={styles.eventCol}>
              <span className={styles.eventNum}>02</span>
              <p className={styles.eventDesc}>바이알 100ML 럭키드로우 20명</p>
            </div>
            <div className={styles.vDivider} />
            <div className={styles.eventCol}>
              <span className={styles.eventNum}>03</span>
              <p className={styles.eventDesc}>이벤트 상품 테.팅.노 작성자 3만 P 추첨</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.spacer} />

      {/* ── Event 01 ─────────────────────────────────────────── */}
      <TabIndicator active={1} />
      <div className={styles.event01Section}>
        <p className={styles.eventIntro}>위스키파크 앱을 통해</p>
        <p className={styles.eventMainTitle}>
          타운브랜치 <span className={styles.orange}>오버프루프</span>
        </p>
        <div className={styles.pointsRow}>
          <span className={styles.pointsText}>구매 시 위팍 포인트 1만</span>
          <img src={pointsCoin} alt="포인트" className={styles.coinImg} />
          <span className={styles.pointsText}>지급</span>
        </div>

        {/* Product Card */}
        <div className={styles.productBg} style={{ backgroundImage: `url(${backgroundImg})` }}>
          <div className={styles.productRow}>
            <img src={bottleEvent02} alt="타운브랜치 오버프루프" className={styles.bottleImg01} />
            <div className={styles.productCard}>
              <h3 className={styles.productName}>타운브랜치 오버프루프</h3>
              <div className={styles.detailsWrap}>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>종류:</span>
                  <span className={styles.detailValue}>아메리칸 위스키</span>
                </div>
                <hr className={styles.dashedLine} />
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>용량:</span>
                  <span className={styles.detailValue}>750ml</span>
                </div>
                <hr className={styles.dashedLine} />
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>도수:</span>
                  <span className={styles.detailValue}>52%</span>
                </div>
                <hr className={styles.dashedLine} />
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>가격:</span>
                  <span className={styles.detailValue}>118,000원</span>
                </div>
                <hr className={styles.dashedLine} />
              </div>
              <button className={styles.buyBtn}>구매하기</button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Event 02 ─────────────────────────────────────────── */}
      <TabIndicator active={2} />
      <div className={styles.event02Section}>
        <p className={styles.event02Title}>
          타운브랜치 <span className={styles.orange}>오버프루프</span>
        </p>
        <p className={styles.event02Sub}>바이알 100ML 럭키드로우</p>
        <p className={styles.event02Sub}>(20명)</p>
        <img src={bottleEvent02} alt="타운브랜치 오버프루프 바이알" className={styles.bottleImg02} />
        <button className={styles.applyBtn} onClick={() => setShowModal(true)}>응모하기</button>
      </div>

      {/* ── Event 03 ─────────────────────────────────────────── */}
      <TabIndicator active={3} />
      <div className={styles.event03Section}>
        <img src={event03Card} alt="타운브랜치 오버프루프 테이스팅노트 이벤트" className={styles.event03Img} />
      </div>

      {/* ── Disclaimer ───────────────────────────────────────── */}
      <div className={styles.disclaimer}>
        <h3 className={styles.disclaimerTitle}>주의사항</h3>
        <ul className={styles.disclaimerList}>
          <li>이벤트에 참여하기 위해서는 본인인증을 필수로 진행해야합니다.</li>
          <li>본 이벤트 상품은 위스키파크에서만 수령이 가능합니다.</li>
          <li>바이알 이벤트는 중복참여가 가능합니다.</li>
          <li>당첨자 발표는 4월 4일에 발표될 예정입니다.</li>
          <li>포인트 지급은 4월 4일 일괄로 진행될 예정입니다.</li>
          <li>본 이벤트는 당사 혹은 파트너사의 사정에 따라 일부 변경되거나 조기 종료될 수 있습니다.</li>
        </ul>
      </div>

      {/* ── Apply Modal ──────────────────────────────────────── */}
      {showComplete && (
        <div className={styles.modalOverlay} onClick={() => setShowComplete(false)}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>참여가 완료되었습니다</h2>
            <button className={styles.modalConfirmBtn} onClick={() => setShowComplete(false)}>확인</button>
          </div>
        </div>
      )}

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>이벤트에 참여하시겠습니까?</h2>
            <div className={styles.modalInfoBox}>
              <div className={styles.modalInfoRow}>
                <span className={styles.modalInfoLabel}>현재 참여자 수</span>
                <span className={styles.modalInfoValue}>128명</span>
              </div>
              <hr className={styles.modalDivider} />
              <div className={styles.modalInfoRow}>
                <span className={styles.modalInfoLabel}>당첨 확률</span>
                <span className={styles.modalInfoValue}>15.6%</span>
              </div>
            </div>
            <p className={styles.modalNotice}>참여 시 100 마일리지 사용</p>
            <p className={styles.modalWarn}>참여 후에는 취소할 수 없습니다</p>
            <div className={styles.modalBtnRow}>
              <button className={styles.modalCancelBtn} onClick={() => setShowModal(false)}>취소</button>
              <button className={styles.modalConfirmBtn} onClick={() => { setShowModal(false); setShowComplete(true); }}>참여</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
