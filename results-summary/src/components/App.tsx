import data from "../data.json";
import {Summary} from "./Summary/Summary";
import {Result} from "./Result/Result";
import {getAverage} from "../utils/getAverage";
import "./App.css";

function App() {

  const scores = data.map((item) => item.score);
  const averageScore = getAverage(scores);
  return (
    <main>
      <h1> Project build </h1>
      {/*
        <ResultCard>
          <Result />

          <Summary>
            <SummaryItem />
          </Summary>
        </ResultCard>
      */}
      <Result score={averageScore} />
      <Summary items={data} />
    </main>
  );
}
export default App;
