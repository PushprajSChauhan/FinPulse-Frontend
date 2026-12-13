import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import AppShell from "../components/layout/AppShell";
import PlaceholderPage from "../pages/PlaceholderPage";

import { USER_NAV } from "../config/navigation";

function App() {

  return (
    <Routes>

      {/* All these routes share the same application shell */}
      <Route element={<AppShell />}>

        {/* Default route */}
        <Route
          index
          element={<Navigate to="/dashboard" replace />}
        />

        {/* Temporary routes generated from navigation config */}
        {USER_NAV.map((item) => (

          <Route
            key={item.route}
            path={item.route.replace(/^\//, "")}
            element={
              <PlaceholderPage
                title={item.label}
                route={item.route}
              />
            }
          />

        ))}

      </Route>

      {/* Unknown URL redirects to Dashboard */}
      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />

    </Routes>
  );
}

export default App;
