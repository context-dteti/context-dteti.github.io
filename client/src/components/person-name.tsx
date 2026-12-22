import { Linkedin } from "lucide-react";
import type { Person } from "@/lib/data";

export default function PersonName({ person }: { person: Person }) {
  return (
    <>
      {person.name}
      {person.linkedin && (
        <>
          {"\u00a0"}
          <Linkedin
            aria-hidden="true"
            className="inline-block size-[1.1em] rounded-sm bg-[#0a66c2] p-[2px] align-[-0.15em] text-white"
            fill="currentColor"
            strokeWidth={1}
          />
          <span className="sr-only"> (LinkedIn)</span>
        </>
      )}
    </>
  );
}
