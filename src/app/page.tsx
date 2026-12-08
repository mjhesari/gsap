import { StoryProgress } from "@/components/StoryProgress";
import { HeroScene } from "@/components/sections/HeroScene";
import { ScrollQuoteScene } from "@/components/sections/ScrollQuoteScene";
import { OriginScene } from "@/components/sections/OriginScene";
import { SkillsScene } from "@/components/sections/SkillsScene";
import { ProjectsScene } from "@/components/sections/ProjectsScene";
import { ProofScene } from "@/components/sections/ProofScene";
import { CtaScene } from "@/components/sections/CtaScene";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <StoryProgress />
      <HeroScene />
      <ScrollQuoteScene />
      <OriginScene />
      <SkillsScene />
      <ProjectsScene />
      <ProofScene />
      <CtaScene />
    </main>
  );
}
