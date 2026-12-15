import { Suspense, lazy, useEffect, useState } from 'react';
import { QuestionModal } from './components/QuestionModal';
import { ScoreboardBar } from './components/ScoreboardBar';
import { SeaMapDesktop } from './components/SeaMapDesktop';
import { SeaMapMobile } from './components/SeaMapMobile';
import { SetupScreen } from './components/SetupScreen';
import { TopBar } from './components/TopBar';
import { VictoryScreen } from './components/VictoryScreen';
import { QUESTIONS, TEAM_COLORS, TEAM_FLAGS } from './data/questions';
import type { GamePhase, Team } from './types/game';
import { sound } from './utils/sound';

const STORAGE_KEY = 'vuot-song-gianh-doc-lap:v2';
const LEGACY_STORAGE_KEY = 'vuot-song-gianh-doc-lap:v1';

const DevAssetGallery = import.meta.env.DEV
  ? lazy(() => import('./pages/AssetGallery'))
  : null;

interface SavedState {
  phase: GamePhase;
  teams: Team[];
  solvedIds: number[];
  soundEnabled: boolean;
  lastScoredTeamId?: string | null;
}

function createDefaultTeams(count = 4): Team[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `team-${idx + 1}`,
    name: `Tổ ${idx + 1}`,
    score: 0,
    color: TEAM_COLORS[idx % TEAM_COLORS.length],
    flag: TEAM_FLAGS[idx % TEAM_FLAGS.length],
  }));
}

function normalizeTeams(teams: Team[]): Team[] {
  return teams.map((t, idx) => ({
    ...t,
    color: TEAM_COLORS[idx % TEAM_COLORS.length],
    flag: t.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length],
  }));
}

function loadSavedState(): SavedState | null {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    if (
      !parsed ||
      !Array.isArray(parsed.teams) ||
      parsed.teams.length < 2 ||
      !Array.isArray(parsed.solvedIds)
    ) {
      return null;
    }
    return {
      phase:
        parsed.phase === 'playing' || parsed.phase === 'victory'
          ? parsed.phase
          : 'setup',
      teams: normalizeTeams(parsed.teams),
      solvedIds: parsed.solvedIds.filter((id): id is number => typeof id === 'number'),
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      lastScoredTeamId: parsed.lastScoredTeamId ?? null,
    };
  } catch {
    return null;
  }
}

export function App() {
  const showDevGallery =
    import.meta.env.DEV &&
    DevAssetGallery !== null &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('gallery') === '1';

  const initial = loadSavedState();

  const [phase, setPhase] = useState<GamePhase>(initial?.phase ?? 'setup');
  const [teams, setTeams] = useState<Team[]>(initial?.teams ?? createDefaultTeams(4));
  const [solvedIds, setSolvedIds] = useState<number[]>(initial?.solvedIds ?? []);
  const [activeQuestionId, setActiveQuestionId] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initial?.soundEnabled ?? true);
  const [lastScoredTeamId, setLastScoredTeamId] = useState<string | null>(
    initial?.lastScoredTeamId ?? null
  );
  const [scorePulseKey, setScorePulseKey] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const canFullscreen =
    typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);

  useEffect(() => {
    sound.enabled = soundEnabled;
    if (!soundEnabled) {
      sound.stopAmbientWaves();
    } else if (phase === 'playing') {
      sound.startAmbientWaves();
    }
    return () => {
      if (phase !== 'playing') sound.stopAmbientWaves();
    };
  }, [soundEnabled, phase]);

  useEffect(() => {
    try {
      const payload: SavedState = {
        phase,
        teams,
        solvedIds,
        soundEnabled,
        lastScoredTeamId,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [phase, teams, solvedIds, soundEnabled, lastScoredTeamId]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  if (showDevGallery && DevAssetGallery) {
    return (
      <Suspense fallback={<div className="p-8 text-white">Đang tải bộ asset...</div>}>
        <DevAssetGallery />
      </Suspense>
    );
  }

  const handleToggleFullscreen = () => {
    if (!canFullscreen) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      sound.enabled = next;
      if (next) {
        sound.playClick();
        if (phase === 'playing') sound.startAmbientWaves();
      } else {
        sound.stopAmbientWaves();
      }
      return next;
    });
  };

  const handleTeamCountChange = (count: number) => {
    sound.playClick();
    setTeams((prev) => {
      if (count <= prev.length) {
        return prev.slice(0, count);
      }
      const next = [...prev];
      for (let i = prev.length; i < count; i++) {
        next.push({
          id: `team-${i + 1}`,
          name: `Tổ ${i + 1}`,
          score: 0,
          color: TEAM_COLORS[i % TEAM_COLORS.length],
          flag: TEAM_FLAGS[i % TEAM_FLAGS.length],
        });
      }
      return next;
    });
  };

  const handleTeamNameChange = (id: string, name: string) => {
    setTeams((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
  };

  const handleStartGame = () => {
    sound.playShipAdvance();
    if (soundEnabled) sound.startAmbientWaves();
    setTeams((prev) =>
      prev.map((t, idx) => ({
        ...t,
        name: t.name.trim() || `Tổ ${idx + 1}`,
        score: 0,
      }))
    );
    setSolvedIds([]);
    setActiveQuestionId(null);
    setLastScoredTeamId(null);
    setScorePulseKey(0);
    setPhase('playing');
  };

  const handleCompleteQuestion = (questionId: number, awardedTeamId: string | null) => {
    setSolvedIds((prev) => (prev.includes(questionId) ? prev : [...prev, questionId]));
    if (awardedTeamId) {
      setTeams((prev) =>
        prev.map((t) =>
          t.id === awardedTeamId ? { ...t, score: t.score + 1 } : t
        )
      );
      setLastScoredTeamId(awardedTeamId);
      setScorePulseKey((prev) => prev + 1);
    }
    setActiveQuestionId(null);
  };

  const handleDockVictory = () => {
    sound.stopAmbientWaves();
    sound.playVictoryFanfare();
    setPhase('victory');
  };

  const handleResetGame = () => {
    sound.stopAmbientWaves();
    sound.playClick();
    setSolvedIds([]);
    setActiveQuestionId(null);
    setLastScoredTeamId(null);
    setScorePulseKey(0);
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
    setPhase('setup');
  };

  const activeQuestion =
    activeQuestionId !== null
      ? QUESTIONS.find((q) => q.id === activeQuestionId) ?? null
      : null;

  const lastScoredTeam = lastScoredTeamId
    ? teams.find((t) => t.id === lastScoredTeamId) ?? null
    : null;

  if (phase === 'setup') {
    return (
      <SetupScreen
        teams={teams}
        soundEnabled={soundEnabled}
        isFullscreen={isFullscreen}
        canFullscreen={canFullscreen}
        onTeamCountChange={handleTeamCountChange}
        onTeamNameChange={handleTeamNameChange}
        onToggleSound={handleToggleSound}
        onToggleFullscreen={handleToggleFullscreen}
        onStart={handleStartGame}
      />
    );
  }

  if (phase === 'victory') {
    return <VictoryScreen teams={teams} onPlayAgain={handleResetGame} />;
  }

  return (
    <div className="h-dvh w-full flex flex-col bg-[var(--sea-deep)] overflow-hidden">
      <TopBar
        solvedCount={solvedIds.length}
        totalQuestions={QUESTIONS.length}
        soundEnabled={soundEnabled}
        isFullscreen={isFullscreen}
        canFullscreen={canFullscreen}
        onToggleSound={handleToggleSound}
        onToggleFullscreen={handleToggleFullscreen}
        onResetGame={handleResetGame}
      />

      <SeaMapDesktop
        questions={QUESTIONS}
        solvedIds={solvedIds}
        activeQuestionId={activeQuestionId}
        lastScoredTeam={lastScoredTeam}
        teams={teams}
        onSelectQuestion={(id) => {
          sound.playClick();
          setActiveQuestionId(id);
        }}
        onDockVictory={handleDockVictory}
      />

      <SeaMapMobile
        questions={QUESTIONS}
        solvedIds={solvedIds}
        activeQuestionId={activeQuestionId}
        onSelectQuestion={(id) => {
          sound.playClick();
          setActiveQuestionId(id);
        }}
        onDockVictory={handleDockVictory}
      />

      <ScoreboardBar
        teams={teams}
        lastScoredTeamId={lastScoredTeamId}
        scorePulseKey={scorePulseKey}
      />

      {activeQuestion && (
        <QuestionModal
          question={activeQuestion}
          teams={teams}
          onClose={() => {
            sound.playClick();
            setActiveQuestionId(null);
          }}
          onComplete={handleCompleteQuestion}
        />
      )}
    </div>
  );
}

export default App;
