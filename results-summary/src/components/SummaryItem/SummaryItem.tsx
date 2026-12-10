import type { ScoreItem } from "../../scoreTypes";
import "./SummaryItem.css";

type SummaryItemProps = ScoreItem;

export function SummaryItem({ category, score, icon }: SummaryItemProps) {
  return (
    <li className={`summary-item summary-item--${category.toLowerCase()}`}>
      <span className="summary-item-label">
        <img src={icon} alt="" />
        {category}
      </span>
      <span className="summary-item-score">
        <span className="summary-item-value">{score}</span> / 100
      </span>
    </li>
  );
}
