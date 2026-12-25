import { join } from "node:path";
import { FundingCheckerApp } from "../components/FundingCheckerApp";
import { loadCrossRules, loadProgrammes } from "../engine/load";

export default function HomePage() {
  const programmes = loadProgrammes(join(process.cwd(), "data/programmes"));
  const crossRules = loadCrossRules(join(process.cwd(), "data/rules/cross.json"));

  return <FundingCheckerApp programmes={programmes} crossRules={crossRules} />;
}
