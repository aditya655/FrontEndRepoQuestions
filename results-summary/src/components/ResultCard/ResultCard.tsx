import "./ResultCard.css";
type ResultCardProps = {
  children: React.ReactNode;
};

export const ResultCard = ({ children }: ResultCardProps) => {
  return <div className="result-card">{children}</div>;
};
