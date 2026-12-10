import data from "../data.json";
import { Summary } from "./Summary/Summary";
import { Result } from "./Result/Result";
import { getAverage } from "../utils/getAverage";
import { ResultCard } from "./ResultCard/ResultCard";
import "./App.css";

function App() {
  const scores = data.map((item) => item.score);
  const averageScore = getAverage(scores);
  return (
    <main className="app">
      <h1 className="visually-hidden"> Results summary </h1>
      <ResultCard>
        <Result score={averageScore} />
        <Summary items={data} />
      </ResultCard>
    </main>
  );
}
export default App;
