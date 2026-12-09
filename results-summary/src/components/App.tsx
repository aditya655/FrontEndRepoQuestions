import data from "../data.json";
import {Summary} from "./Summary/Summary";
import "./App.css";

function App() {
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
      <Summary items={data} />
    </main>
  );
}
export default App;
