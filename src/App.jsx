import styles from './App.module.css';
import HeroSection from './components/HeroSection';
import EventOneSection from './components/EventOneSection';
import ProductLineupSection from './components/ProductLineupSection';
import LuckyDrawSection from './components/LuckyDrawSection';
import TastingNoteSection from './components/TastingNoteSection';
import NoticeSection from './components/NoticeSection';

export default function App() {
  return (
    <div className={styles.container}>
      <HeroSection />
      <EventOneSection />
      <ProductLineupSection />
      <LuckyDrawSection />
      <TastingNoteSection />
      <NoticeSection />
    </div>
  );
}
