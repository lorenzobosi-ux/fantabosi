/*
  Edit this file when you want to update groups and teams.

  The structure is intentionally simple:
  - 12 groups: A-L
  - 4 teams per group
  - Placeholder teams can be replaced after official qualification/draw updates.
*/

export const groups = {
  A: ["Mexico", "South Africa", "South Korea", "Denmark"],
  B: ["Canada", "Qatar", "Switzerland", "Italy"],
  C: ["Brazil", "Morocco", "Haiti", "Scotland"],
  D: ["United States", "Turkey", "Australia", "Paraguay"],
  E: ["Germany", "Côte d'Ivoire", "Ecuador", "Curaçao"],
  F: ["Netherlands", "Japan", "Tunisia", "Ukraine"],
  G: ["Belgium", "Egypt", "Iran", "New Zealand"],
  H: ["Spain", "Cape Verde", "Saudi Arabia", "Uruguay"],
  I: ["France", "Senegal", "Norway", "Bolivia"],
  J: ["Argentina", "Algeria", "Austria", "Jordan"],
  K: ["Portugal", "Uzbekistan", "Colombia", "Jamaica"],
  L: ["England", "Croatia", "Ghana", "Panama"],
};

export const groupLetters = Object.keys(groups);
