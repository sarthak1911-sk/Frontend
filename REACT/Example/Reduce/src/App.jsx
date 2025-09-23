import "./App.css";
import Dateapp from "./Dateapp";
function App() {
  let marks = [80, 90, 70, 60, 85];

  // reduce वापरून total काढला
  let total = marks.reduce((acc, curr) => acc + curr, 0);

  // average = total / number of students
  let average = total / marks.length;

  return (
    // <div>
    //   <h2>Students Marks</h2>
    //   <p>Marks: {marks.join(", ")}</p>
    //   <p>Total: {total}</p>
    //   <p>Average: {average}</p>
    // </div>
    <Dateapp></Dateapp>
  );
}

export default App;
