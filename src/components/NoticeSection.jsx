import styles from './NoticeSection.module.css';

const notices = [
  '이벤트에 참여하기 위해서는 본인인증을 필수로 진행해야합니다.',
  '본 이벤트 상품은 위스키파크에서만 수령이 가능합니다.',
  '본 이벤트는 중복참여가 가능합니다.',
  '당첨자 발표는 4월 4일에 발표될 예정입니다.',
  '포인트 지급은 4월 4일 일괄로 진행될 예정입니다.',
  '본 이벤트는 당사 혹은 파트너사의 사정에 따라 일부 변경되거나 조기 종료될 수 있습니다.',
];

export default function NoticeSection() {
  return (
    <section className={styles.section}>
      <h3 className={styles.heading}>주의사항</h3>
      <ul className={styles.list}>
        {notices.map((notice, i) => (
          <li key={i} className={styles.item}>
            {notice}
          </li>
        ))}
      </ul>
    </section>
  );
}
