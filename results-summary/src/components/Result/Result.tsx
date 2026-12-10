import "./Result.css";

type ResultProps = {
  score: number;
};

export function Result({ score }: ResultProps) {
  return (
    <section className="result">
      <h2 className="result-title">Your Result</h2>

      <div className="result-circle">
        <span className="result-score">{score}</span>
        <span className="result-max">of 100</span>
      </div>

      <h3 className="result-rating">Great</h3>
      <p className="result-description">
        You scored higher than 65% of the people who have taken these tests.
      </p>
    </section>
  );
}
