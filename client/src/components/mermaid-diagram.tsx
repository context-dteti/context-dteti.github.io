import { useEffect, useId, useState } from "react";

export default function MermaidDiagram({ chart }: { chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function render() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict" });
        const result = await mermaid.render(`mermaid-${id}`, chart);
        if (active) setSvg(result.svg);
      } catch {
        if (active) setError(true);
      }
    }

    render();
    return () => { active = false; };
  }, [chart, id]);

  if (error) return <pre className="overflow-x-auto text-sm">{chart}</pre>;
  return (
    <div
      className="not-prose my-6 overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
      role="img"
      aria-label="Project architecture diagram"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
