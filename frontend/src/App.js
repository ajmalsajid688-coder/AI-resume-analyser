import Upload from "./pages/Upload";
import Dashboard from "./pages/Dashboard";
import { useState } from "react";

function App() {
  const [data, setData] = useState(null);

  return (
    <div>
      {!data ? (
        <Upload setData={setData} />
      ) : (
        <Dashboard data={data} />
      )}
    </div>
  );
}

export default App;