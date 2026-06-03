import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Landmark, Award } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { GRANTS, type Grant } from "@/lib/grants";

function GrantCard({ grant, index }: { grant: Grant; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="min-w-0"
    >
      <Card
        className="h-full w-full border-[#dbe4ee] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        data-testid={`card-grant-${index}`}
      >
        <CardContent className="p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <Badge
              variant="secondary"
              className="text-[11px] font-semibold bg-[#eff6ff] text-[#2563eb] border-none"
            >
              {grant.year}
            </Badge>
            {grant.role && (
              <span className="flex items-center gap-1 text-[#94a3b8] text-[11px] font-medium">
                <Award className="w-3.5 h-3.5" />
                {grant.role}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1">
            {grant.program && (
              <p className="text-[#2563eb] text-[10px] font-semibold uppercase tracking-[0.12em]">
                {grant.program}
              </p>
            )}
            <h3 className="font-bold text-[#0f172a] text-[15px] leading-snug">
              {grant.title}
            </h3>
          </div>
          {grant.funder && (
            <p className="flex items-start gap-1.5 text-[#64748b] text-[13px] leading-relaxed">
              <Landmark className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-[#94a3b8]" />
              <span>{grant.funder}</span>
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function GrantsPage() {
  return (
    <div className="min-h-screen bg-[#eef2f7]">
      <Navbar />

      <section className="pt-28 pb-6 bg-white border-b border-[#e2e8f0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-[#2563eb] text-xs font-semibold uppercase tracking-[0.15em] mb-2">
              Funding
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0f172a] mb-3">Grants</h1>
            <p className="text-[#64748b] max-w-lg text-[15px] leading-relaxed">
              Research grants and funded projects supporting our work in IoT,
              context-aware sensing, localization, and intelligent systems.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {GRANTS.map((grant, i) => (
              <GrantCard key={`${grant.title}-${i}`} grant={grant} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
