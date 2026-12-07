export default function ProjectFlow({ projectId }: { projectId: string }) {
  const flows: Record<string, { path: string; end: [number, number] }> = {
    "brain-tumor": { path: "M 6 76 C 27 68, 23 30, 48 41 S 70 72, 94 22", end: [94, 22] },
    "rate-limiter": { path: "M 5 50 H 28 C 38 50, 37 26, 49 26 H 70 C 82 26, 78 72, 94 72", end: [94, 72] },
    "neural-flow": { path: "M 4 66 C 20 45, 37 74, 54 46 S 78 55, 96 24", end: [96, 24] },
    "agentic-game": { path: "M 6 24 H 30 V 46 H 53 V 68 H 75 V 38 H 95", end: [95, 38] },
  };
  const flow = flows[projectId];

  if (!flow) return null;

  return (
    <svg className="project-flow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path className="project-flow-path" d={flow.path} pathLength="100" />
      <circle className="project-flow-node" cx={flow.end[0]} cy={flow.end[1]} r="1.5" />
    </svg>
  );
}
