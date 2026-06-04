"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, Save } from "lucide-react";

import { groups } from "@/data/tournament";
import { exportPredictionAsExcel } from "@/lib/excelExport";
import {
  buildKnockoutState,
  createEmptyNextRound,
  generateRoundOf32,
  getChampion,
  getThirdPlaceWinner,
  getThirdPlacedTeams,
} from "@/lib/tournamentLogic";

import StepHeader from "@/components/StepHeader";
import NameForm from "@/components/NameForm";
import GroupCard from "@/components/GroupCard";
import ThirdPlaceSelector from "@/components/ThirdPlaceSelector";
import KnockoutBracket from "@/components/KnockoutBracket";
import ResultCard from "@/components/ResultCard";

const initialRounds = {
  roundOf32: [],
  roundOf16: [],
  quarterFinals: [],
  semiFinals: [],
  final: [],
  thirdPlace: [],
};

export default function PredictorPage() {
  const [step, setStep] = useState("name");
  const [playerName, setPlayerName] = useState("");
  const [groupPredictions, setGroupPredictions] = useState({});
  const [selectedThirds, setSelectedThirds] = useState([]);
  const [rounds, setRounds] = useState(initialRounds);
  const totalGroups = Object.keys(groups).length;
  const completedGroups = Object.values(groupPredictions).filter(
    (ranking) => Array.isArray(ranking) && ranking.length === 4
  ).length;

  const allGroupsCompleted = completedGroups === totalGroups;

  const thirdPlacedTeams = useMemo(
    () => getThirdPlacedTeams(groupPredictions),
    [groupPredictions]
  );

  const champion = getChampion(rounds);
  const thirdPlaceWinner = getThirdPlaceWinner(rounds);

  function getPredictionPayload() {
    return {
      app: "world-cup-2026-bracket-predictor",
      exportedAt: new Date().toISOString(),
      playerName: playerName.trim(),
      step,
      groupPredictions,
      selectedThirds,
      rounds,
      champion,
      thirdPlaceWinner,
    };
  }

  function exportFinalPrediction() {
    const payload = getPredictionPayload();
    exportPredictionAsExcel(payload);
  }

  function updateGroupRanking(groupName, ranking) {
    setGroupPredictions((previous) => ({
      ...previous,
      [groupName]: ranking,
    }));

    setSelectedThirds([]);
    setRounds(initialRounds);
  }

  function toggleThirdPlaceTeam(item) {
    setSelectedThirds((previous) => {
      const exists = previous.some((selected) => selected.id === item.id);

      if (exists) {
        return previous.filter((selected) => selected.id !== item.id);
      }

      if (previous.length >= 8) return previous;

      return [...previous, item];
    });

    setRounds(initialRounds);
  }

  function buildBracketAndContinue() {
    const roundOf32 = generateRoundOf32(groupPredictions, selectedThirds);
    setRounds(buildKnockoutState(roundOf32));
    setStep("knockout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToStep(nextStep) {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetEverything() {
    const confirmed = window.confirm("Reset the entire prediction?");
    if (!confirmed) return;

    setStep("name");
    setPlayerName("");
    setGroupPredictions({});
    setSelectedThirds([]);
    setRounds(initialRounds);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function pickWinner(roundKey, matchId, winner) {
    if (!winner) return;

    setRounds((previous) => {
      const next = structuredClone(previous);

      next[roundKey] = next[roundKey].map((match) => {
        if (match.id !== matchId) return match;
        return { ...match, winner };
      });

      if (roundKey === "roundOf32") {
        next.roundOf16 = createEmptyNextRound(next.roundOf32, "roundOf16", "Round of 16");
        next.quarterFinals = [];
        next.semiFinals = [];
        next.final = [];
        next.thirdPlace = [];
      }

      if (roundKey === "roundOf16") {
        next.quarterFinals = createEmptyNextRound(next.roundOf16, "quarterFinals", "Quarter-finals");
        next.semiFinals = [];
        next.final = [];
        next.thirdPlace = [];
      }

      if (roundKey === "quarterFinals") {
        next.semiFinals = createEmptyNextRound(next.quarterFinals, "semiFinals", "Semi-finals");
        next.final = [];
        next.thirdPlace = [];
      }

      if (roundKey === "semiFinals") {
        next.final = createEmptyNextRound(next.semiFinals, "final", "Final");

        const losers = next.semiFinals
          .map((match) => {
            if (!match.winner || !match.teamA || !match.teamB) return null;
            return match.winner.team === match.teamA.team ? match.teamB : match.teamA;
          })
          .filter(Boolean);

        next.thirdPlace = [
          {
            id: "thirdPlace-1",
            round: "thirdPlace",
            label: "Third-place match",
            teamA: losers[0] || null,
            teamB: losers[1] || null,
            winner: null,
          },
        ];
      }

      return next;
    });
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950"
            >
              <ArrowLeft size={16} />
              Back home
            </Link>

            <h1 className="text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
              Predictor
            </h1>
            <p className="mt-2 text-slate-600">
              Build your complete World Cup 2026 prediction.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={exportFinalPrediction}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-sm transition hover:bg-slate-100"
            >
              <Save size={16} />
              Export Excel
            </button>

            <button
              type="button"
              onClick={resetEverything}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-sm transition hover:bg-slate-100"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </header>

        <StepHeader currentStep={step} />

        {step === "name" && (
          <NameForm
            playerName={playerName}
            setPlayerName={setPlayerName}
            onContinue={() => goToStep("groups")}
          />
        )}

        {step === "groups" && (
          <>
            <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-black text-slate-950">Rank the groups</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                Click each group’s teams in order: first, second, third. The fourth team is filled automatically.
              </p>
              <p className="mt-4 text-sm font-bold text-slate-900">
                Player: {playerName || "—"} · Completed groups: {completedGroups} / {totalGroups}
              </p>
            </div>

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Object.entries(groups).map(([groupName, teams]) => (
                <GroupCard
                  key={groupName}
                  groupName={groupName}
                  teams={teams}
                  ranking={groupPredictions[groupName] || []}
                  onChange={updateGroupRanking}
                />
              ))}
            </section>

            <FooterNavigation>
              <button
                type="button"
                onClick={() => goToStep("name")}
                className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-black text-slate-900 transition hover:bg-slate-100"
              >
                Back
              </button>

              <button
                type="button"
                disabled={!allGroupsCompleted}
                onClick={() => goToStep("thirds")}
                className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-black transition ${
                  allGroupsCompleted
                    ? "bg-slate-950 text-white hover:bg-slate-800"
                    : "cursor-not-allowed bg-slate-300 text-slate-500"
                }`}
              >
                Continue
                <ArrowRight size={16} />
              </button>
            </FooterNavigation>
          </>
        )}

        {step === "thirds" && (
          <>
            <ThirdPlaceSelector
              thirdPlacedTeams={thirdPlacedTeams}
              selectedThirds={selectedThirds}
              onToggle={toggleThirdPlaceTeam}
            />

            <FooterNavigation>
              <button
                type="button"
                onClick={() => goToStep("groups")}
                className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-black text-slate-900 transition hover:bg-slate-100"
              >
                Back
              </button>

              <button
                type="button"
                disabled={selectedThirds.length !== 8}
                onClick={buildBracketAndContinue}
                className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-black transition ${
                  selectedThirds.length === 8
                    ? "bg-slate-950 text-white hover:bg-slate-800"
                    : "cursor-not-allowed bg-slate-300 text-slate-500"
                }`}
              >
                Build bracket
                <ArrowRight size={16} />
              </button>
            </FooterNavigation>
          </>
        )}

        {step === "knockout" && (
          <>
            <KnockoutBracket rounds={rounds} onPickWinner={pickWinner} />

            <FooterNavigation>
              <button
                type="button"
                onClick={() => goToStep("thirds")}
                className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-black text-slate-900 transition hover:bg-slate-100"
              >
                Back
              </button>

              <button
                type="button"
                onClick={() => goToStep("result")}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-slate-800"
              >
                View result
                <ArrowRight size={16} />
              </button>
            </FooterNavigation>
          </>
        )}

        {step === "result" && (
          <>
            <ResultCard
              playerName={playerName}
              champion={champion}
              thirdPlaceWinner={thirdPlaceWinner}
              onExport={exportFinalPrediction}
            />

            <FooterNavigation>
              <button
                type="button"
                onClick={() => goToStep("knockout")}
                className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-black text-slate-900 transition hover:bg-slate-100"
              >
                Back to bracket
              </button>

              <button
                type="button"
                onClick={exportFinalPrediction}
                className="rounded-2xl bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-slate-800"
              >
                Export Excel
              </button>
            </FooterNavigation>
          </>
        )}
      </div>
    </main>
  );
}

function FooterNavigation({ children }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-end gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      {children}
    </div>
  );
}
