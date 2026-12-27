import { useState } from 'react';
import { Navbar } from './components/Navbar';
import type { ClassBand, PageRoute, SubjectId } from './data/types';
import { useProgress } from './hooks/useProgress';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { Class10ScienceBranchesPage } from './pages/Class10ScienceBranchesPage';
import { Class10SubtopicPage } from './pages/Class10SubtopicPage';
import { Class10SubtopicsPage } from './pages/Class10SubtopicsPage';
import { ClassSelectionPage } from './pages/ClassSelectionPage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { MathHubPage } from './pages/MathHubPage';
import { ProfilePage } from './pages/ProfilePage';
import { QuizzesPage } from './pages/QuizzesPage';
import { RecentlyViewedPage } from './pages/RecentlyViewedPage';
import { RewardsPage } from './pages/RewardsPage';
import { SubjectsPage } from './pages/SubjectsPage';
import { TopicDetailPage } from './pages/TopicDetailPage';
import { TopicsPage } from './pages/TopicsPage';
import { Visual3DPage } from './pages/Visual3DPage';

function AppShell() {
  const {
    progress,
    xp,
    level,
    xpInLevel,
    markTopicViewed,
    toggleTopicCompleted,
    setTopicLastCard,
    recordQuizAttempt,
    incrementAiCount,
    updateProfile,
    resetProgress,
  } = useProgress();

  const { t } = useLanguage();
  const [route, setRoute] = useState<PageRoute>({ name: 'home' });

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectClass = (classBand: ClassBand) => {
    updateProfile({ preferredClass: classBand });
    navigate({ name: 'classes', classBand });
  };

  const handleSelectIndividualClass = (classBand: ClassBand, classNumber: number) => {
    updateProfile({ preferredClass: classBand });
    navigate({ name: 'subjects', classBand, classNumber });
  };

  const handleSelectSubject = (
    classBand: ClassBand,
    subject: SubjectId | 'science',
    classNumber?: number
  ) => {
    navigate({ name: 'topics', classBand, subject, classNumber });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FB] text-slate-900">
      <Navbar
        route={route}
        preferredClass={progress.preferredClass}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route.name === 'home' && (
          <HomePage
            progress={progress}
            level={level}
            onSelectClass={handleSelectClass}
            onNavigate={navigate}
          />
        )}

        {route.name === 'learn' && (
          <LearnPage
            onSelectIndividualClass={handleSelectIndividualClass}
            onNavigate={navigate}
          />
        )}

        {route.name === 'math-hub' && (
          <MathHubPage
            initialClassNumber={route.classNumber}
            onAiUsed={incrementAiCount}
            onNavigate={navigate}
          />
        )}

        {route.name === 'visual-3d' && (
          <Visual3DPage
            initialShape={route.shape}
            onNavigate={navigate}
          />
        )}

        {route.name === 'about' && (
          <AboutPage onNavigate={navigate} />
        )}

        {route.name === 'classes' && (
          <ClassSelectionPage
            classBand={route.classBand}
            onSelectIndividualClass={handleSelectIndividualClass}
            onNavigate={navigate}
          />
        )}

        {route.name === 'subjects' && (
          <SubjectsPage
            classBand={route.classBand}
            classNumber={route.classNumber}
            onSelectSubject={(subject) =>
              handleSelectSubject(route.classBand, subject, route.classNumber)
            }
            onNavigate={navigate}
          />
        )}

        {route.name === 'topics' && (
          <TopicsPage
            classBand={route.classBand}
            classNumber={route.classNumber}
            subject={route.subject}
            progress={progress}
            onNavigate={navigate}
            onAiUsed={incrementAiCount}
          />
        )}

        {route.name === 'topic' && (
          <TopicDetailPage
            classBand={route.classBand}
            classNumber={route.classNumber}
            subject={route.subject}
            topicId={route.topicId}
            progress={progress}
            onToggleComplete={toggleTopicCompleted}
            onSetLastCard={setTopicLastCard}
            onMarkViewed={markTopicViewed}
            onAiUsed={incrementAiCount}
            onNavigate={navigate}
          />
        )}

        {route.name === 'class10-science-branches' && (
          <Class10ScienceBranchesPage
            classBand={route.classBand}
            classNumber={route.classNumber}
            onSelectBranch={(subject) =>
              handleSelectSubject(route.classBand, subject, route.classNumber)
            }
            onNavigate={navigate}
          />
        )}

        {route.name === 'class10-subtopics' && (
          <Class10SubtopicsPage
            classBand={route.classBand}
            classNumber={route.classNumber}
            subject={route.subject}
            chapterId={route.chapterId}
            progress={progress}
            onNavigate={navigate}
          />
        )}

        {route.name === 'class10-subtopic' && (
          <Class10SubtopicPage
            classBand={route.classBand}
            classNumber={route.classNumber}
            subject={route.subject}
            chapterId={route.chapterId}
            subtopicId={route.subtopicId}
            progress={progress}
            onToggleComplete={toggleTopicCompleted}
            onSetLastCard={setTopicLastCard}
            onMarkViewed={markTopicViewed}
            onAiUsed={incrementAiCount}
            onNavigate={navigate}
          />
        )}

        {route.name === 'quizzes' && (
          <QuizzesPage
            initialSubject={route.subject}
            initialClassBand={route.classBand}
            progress={progress}
            onRecordQuiz={recordQuizAttempt}
            onNavigate={navigate}
          />
        )}

        {route.name === 'recent' && (
          <RecentlyViewedPage
            progress={progress}
            onNavigate={navigate}
          />
        )}

        {route.name === 'rewards' && (
          <RewardsPage
            progress={progress}
            xp={xp}
            level={level}
            xpInLevel={xpInLevel}
            onNavigate={navigate}
          />
        )}

        {route.name === 'profile' && (
          <ProfilePage
            progress={progress}
            level={level}
            xp={xp}
            onUpdateProfile={updateProfile}
            onResetProgress={resetProgress}
            onNavigate={navigate}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-slate-900">EDUVERSE</p>
            <p className="text-xs text-slate-500">{t.brandTagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <button type="button" onClick={() => navigate({ name: 'home' })} className="hover:text-[#1E40AF] cursor-pointer">
              {t.navHome}
            </button>
            <button type="button" onClick={() => navigate({ name: 'learn' })} className="hover:text-[#1E40AF] cursor-pointer">
              {t.navLearn}
            </button>
            <button type="button" onClick={() => navigate({ name: 'math-hub', classNumber: 10 })} className="hover:text-[#1E40AF] cursor-pointer">
              {t.navMathHub}
            </button>
            <button type="button" onClick={() => navigate({ name: 'visual-3d', shape: 'cone' })} className="hover:text-[#1E40AF] cursor-pointer">
              {t.navVisual3d}
            </button>
            <button type="button" onClick={() => navigate({ name: 'about' })} className="hover:text-[#1E40AF] cursor-pointer">
              {t.navAbout}
            </button>
            <button type="button" onClick={() => navigate({ name: 'quizzes', classBand: progress.preferredClass })} className="hover:text-[#1E40AF] cursor-pointer">
              {t.navQuizzes}
            </button>
            <button type="button" onClick={() => navigate({ name: 'recent' })} className="hover:text-[#1E40AF] cursor-pointer">
              {t.navRecent}
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
