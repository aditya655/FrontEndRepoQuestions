import { SummaryItem } from "../SummaryItem/SummaryItem";
import type { ScoreItem } from "../../scoreTypes";
import "./Summary.css";

type SummaryProps = {
  items: ScoreItem[];
};

export function Summary({ items }: SummaryProps) {
  return (
    <section className="summary">
      <h2 className="summary-title">Summary</h2>
      <ul className="summary-list">
        {items.map((item) => (
          <SummaryItem key={item.category} {...item} />
        ))}
      </ul>
      <button className="summary-continue-btn">Continue</button>
    </section>
  );
}
