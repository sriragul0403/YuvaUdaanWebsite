import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { QuickStatsStrip } from '../components/QuickStatsStrip';
import { ContestsExplorer } from '../components/ContestsExplorer';
import { ProblemBankSection } from '../components/ProblemBankSection';
import { ComparisonSection } from '../components/ComparisonSection';
import { ScheduleTimeline } from '../components/ScheduleTimeline';
import { RuleBookSection } from '../components/RuleBookSection';
import { ContactSection } from '../components/ContactSection';
import { ContestDetailModal } from '../components/ContestDetailModal';
import { Footer } from '../components/Footer';
import { Contest } from '../types';

export function HomePage() {
  const [selectedContest, setSelectedContest] = useState<Contest | null>(null);

  return (
    <main className="relative z-10">
      <HeroSection />
      <QuickStatsStrip />
      <ContestsExplorer onSelectContest={setSelectedContest} />
      <ComparisonSection />
      <ProblemBankSection />
      <ScheduleTimeline />
      <RuleBookSection onSelectContest={setSelectedContest} />
      <ContactSection />
      <Footer />
      <ContestDetailModal
        contest={selectedContest}
        onClose={() => setSelectedContest(null)}
      />
    </main>
  );
}
