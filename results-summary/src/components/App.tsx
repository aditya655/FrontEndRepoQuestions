// import data from "../data.json";
import {SummaryItem} from "./SummaryItem/SummaryItem";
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
      <ul>
        <SummaryItem category="Reaction" score={80} icon="./assets/images/icon-reaction.svg" />
        <SummaryItem category="Memory" score={92} icon="./assets/images/icon-memory.svg" />
        <SummaryItem category="Verbal" score={61} icon="./assets/images/icon-verbal.svg" />
        <SummaryItem category="Visual" score={73} icon="./assets/images/icon-visual.svg" />
      </ul>
    </main>
  );
}
export default App;
