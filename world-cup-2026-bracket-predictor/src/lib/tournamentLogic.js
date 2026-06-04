export function getThirdPlacedTeams(groupPredictions) {
  return Object.entries(groupPredictions)
    .filter(([, ranking]) => Array.isArray(ranking) && ranking.length === 4)
    .map(([group, ranking]) => ({
      id: `${group}-${ranking[2]}`,
      group,
      team: ranking[2],
    }));
}

export function generateRoundOf32(groupPredictions, selectedThirds) {
  const firsts = [];
  const seconds = [];
  const thirds = [];

  Object.entries(groupPredictions).forEach(([group, ranking]) => {
    firsts.push({ source: `1${group}`, group, team: ranking[0], position: 1 });
    seconds.push({ source: `2${group}`, group, team: ranking[1], position: 2 });
  });

  selectedThirds.forEach((third) => {
    thirds.push({ source: `3${third.group}`, group: third.group, team: third.team, position: 3 });
  });

  const pool = [...seconds, ...thirds];

  const matches = firsts.map((first, index) => {
    const opponent = pool[(index * 5) % pool.length];

    return {
      id: `r32-${index + 1}`,
      round: "roundOf32",
      label: `Round of 32 - Match ${index + 1}`,
      teamA: first,
      teamB: opponent,
      winner: null,
    };
  });

  const usedOpponentKeys = new Set(matches.map((match) => match.teamB.source));
  const remaining = pool.filter((team) => !usedOpponentKeys.has(team.source));

  for (let i = 0; i < remaining.length; i += 2) {
    matches.push({
      id: `r32-${matches.length + 1}`,
      round: "roundOf32",
      label: `Round of 32 - Match ${matches.length + 1}`,
      teamA: remaining[i],
      teamB: remaining[i + 1],
      winner: null,
    });
  }

  return matches.slice(0, 16);
}

export function createEmptyNextRound(previousMatches, roundKey, roundLabel) {
  const next = [];

  for (let i = 0; i < previousMatches.length; i += 2) {
    next.push({
      id: `${roundKey}-${next.length + 1}`,
      round: roundKey,
      label: `${roundLabel} - Match ${next.length + 1}`,
      teamA: previousMatches[i]?.winner || null,
      teamB: previousMatches[i + 1]?.winner || null,
      winner: null,
    });
  }

  return next;
}

export function buildKnockoutState(roundOf32) {
  return {
    roundOf32,
    roundOf16: createEmptyNextRound(roundOf32, "roundOf16", "Round of 16"),
    quarterFinals: [],
    semiFinals: [],
    final: [],
    thirdPlace: [],
  };
}

export function getChampion(rounds) {
  return rounds.final?.[0]?.winner || null;
}

export function getThirdPlaceWinner(rounds) {
  return rounds.thirdPlace?.[0]?.winner || null;
}
