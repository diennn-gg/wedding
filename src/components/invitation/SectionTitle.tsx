import { Flourish } from "./Ornament";
import Reveal from "./Reveal";

export default function SectionTitle({ title, kicker }: { title: string; kicker?: string }) {
  return (
    <Reveal className="sec-title">
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      <Flourish className="sec-flourish mt-4 accent" />
    </Reveal>
  );
}
