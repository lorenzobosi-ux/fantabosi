import * as XLSX from "xlsx";

function safeSheetName(name) {
  return name.slice(0, 31).replace(/[\\/?*\[\]:]/g, " ");
}

function safeFileName(name) {
  return (name || "prediction")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function addSheet(workbook, sheetName, rows) {
  const worksheet = XLSX.utils.json_to_sheet(rows.length ? rows : [{ note: "No data" }]);
  XLSX.utils.book_append_sheet(workbook, worksheet, safeSheetName(sheetName));
}

function groupRows(groupPredictions) {
  return Object.entries(groupPredictions).flatMap(([group, ranking]) =>
    (ranking || []).map((team, index) => ({
      group,
      position: index + 1,
      team,
      qualified: index < 2 ? "yes" : index === 2 ? "third-place candidate" : "no",
    }))
  );
}

function thirdRows(selectedThirds) {
  return (selectedThirds || []).map((item, index) => ({
    rank: index + 1,
    group: item.group,
    team: item.team,
  }));
}

function knockoutRows(rounds) {
  const roundLabels = {
    roundOf32: "Round of 32",
    roundOf16: "Round of 16",
    quarterFinals: "Quarter-finals",
    semiFinals: "Semi-finals",
    final: "Final",
    thirdPlace: "Third-place match",
  };

  return Object.entries(roundLabels).flatMap(([roundKey, roundLabel]) =>
    (rounds?.[roundKey] || []).map((match, index) => ({
      round: roundLabel,
      match_number: index + 1,
      team_a: match.teamA?.team || "TBD",
      team_a_source: match.teamA?.source || "",
      team_b: match.teamB?.team || "TBD",
      team_b_source: match.teamB?.source || "",
      winner: match.winner?.team || "",
      winner_source: match.winner?.source || "",
    }))
  );
}

export function exportPredictionAsExcel(data) {
  if (typeof window === "undefined") return;

  const workbook = XLSX.utils.book_new();

  addSheet(workbook, "Summary", [
    {
      player_name: data.playerName || "",
      exported_at: data.exportedAt,
      champion: data.champion?.team || "",
      champion_source: data.champion?.source || "",
      third_place_winner: data.thirdPlaceWinner?.team || "",
      third_place_winner_source: data.thirdPlaceWinner?.source || "",
    },
  ]);

  addSheet(workbook, "Groups", groupRows(data.groupPredictions));
  addSheet(workbook, "Best Thirds", thirdRows(data.selectedThirds));
  addSheet(workbook, "Knockout", knockoutRows(data.rounds));

  const rawJsonRows = [
    {
      full_prediction_json: JSON.stringify(data, null, 2),
    },
  ];
  addSheet(workbook, "Raw Data", rawJsonRows);

  const fileName = `world-cup-2026-prediction-${safeFileName(data.playerName)}.xlsx`;
  XLSX.writeFile(workbook, fileName);
}
