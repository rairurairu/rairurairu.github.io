import {
  MicroinsuranceBenchmarks,
  FypBenchmarkLab,
  PairingCoreLab,
  BrandBenchmarkLab,
} from "./InteractiveLabsA.jsx";
import {
  CollusionMatrixLab,
  RockwoolBridgeLab,
  PolymarketMicrostructureLab,
  BarricadeArenaEmbed,
  PersonalAgentArchLab,
  AtsAblationLab,
  IntentionWorkflowLab,
  GeminiEduBridgeLab,
} from "./InteractiveLabsB.jsx";

export function LabRenderer({ kind }) {
  switch (kind) {
    case "microinsurance":
      return <MicroinsuranceBenchmarks />;
    case "fyp":
      return <FypBenchmarkLab />;
    case "pairup":
      return <PairingCoreLab />;
    case "brand-benchmark":
      return <BrandBenchmarkLab />;
    case "collusion":
      return <CollusionMatrixLab />;
    case "rockwool":
      return <RockwoolBridgeLab />;
    case "polymarket":
      return <PolymarketMicrostructureLab />;
    case "barricade":
      return <BarricadeArenaEmbed />;
    case "personal-agent":
      return <PersonalAgentArchLab />;
    case "ats-ablation":
      return <AtsAblationLab />;
    case "intention":
      return <IntentionWorkflowLab />;
    case "gemini-edu":
      return <GeminiEduBridgeLab />;
    default:
      return null;
  }
}
