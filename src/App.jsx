import { RouterProvider } from "react-router-dom";
import { appRouter } from "./routes/routes";

function App() {
  return (
    <div className="font-poppins">
      <RouterProvider
        key="default" // Ensures re-render when settings change
        router={appRouter}
      />
    </div>
  );
}

export default App;
