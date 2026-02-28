import styles from './DrawModal.module.css';

export default function DrawModal({ onClose, onConfirm }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <p className={styles.title}>이벤트를 참여 하시겠습니까?</p>

        <div className={styles.infoCard}>
          <div className={styles.participantRow}>
            <span className={styles.participantLabel}>현재 참여자 수</span>
            <span className={styles.participantCount}>26명</span>
          </div>
          <div className={styles.chanceRow}>
            <span className={styles.chanceIcon}>
              <svg viewBox="0 0 11 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.5 0L0 9H4V15L11 6H7V0H5.5Z" fill="#0066FF" />
              </svg>
            </span>
            <span className={styles.chanceText}>이벤트 참여시 당첨 확률</span>
            <span className={styles.chancePercent}>7.4%</span>
          </div>
        </div>

        <div className={styles.warningGroup}>
          <p className={styles.costText}>
            참여 시 <span className={styles.costHighlight}>100</span> 마일리지 사용
          </p>
          <p className={styles.cautionText}>참여 후에는 취소할 수 없습니다.</p>
        </div>

        <div className={styles.btnRow}>
          <button className={styles.cancelBtn} onClick={onClose}>취소</button>
          <button className={styles.confirmBtn} onClick={onConfirm}>참여</button>
        </div>
      </div>
    </div>
  );
}
