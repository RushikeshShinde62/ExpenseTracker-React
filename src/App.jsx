// import {
//   createBrowserRouter,
//   RouterProvider,
// } from "react-router-dom";

// import Login from "./pages/LoginSignup/Login";
// import Signup from "./pages/LoginSignup/Signup";
// import ConfirmEmail from "./pages/LoginSignup/ConfirmEmail";
// import ForgotPassword from "./pages/password/ForgotPassword";
// import ResetEmail from "./pages/password/ResetEmail";
// import ProtectedRoute from "./routes/ProtectedRoute";

// import LayoutSidebar from "./components/sidebar/LayoutSidebar"; 
// import HomePage from "./dashboard/home/HomePage";
// import OpenList from "./dashboard/home/lists/OpenList";
// import OpenTeamDetail from "./dashboard/home/teams/OpenTeamDetail";
// import TeamsPageTables from "./dashboard/home/teams/TeamsPageTables";
// import Bullets from "./dashboard/home/Bullets"
// import Note from "./dashboard/home/Note";
// import Teams from "./dashboard/home/Teams";
// import ListsCard from "./components/cards/ListsCard"

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Login from "./pages/LoginSignup/Login";
import Signup from "./pages/LoginSignup/Signup";
import ConfirmEmail from "./pages/LoginSignup/ConfirmEmail";
import ForgotPassword from "./pages/password/ForgotPassword";
import ResetEmail from "./pages/password/ResetEmail";
import ProtectedRoute from "./routes/ProtectedRoute";

import LayoutSidebar from "./components/sidebar/LayoutSidebar"; 
import HomePage from "./dashboard/home/HomePage";
import AllList from "./dashboard/home/fourcompo/AllList";
import CreateList from "./dashboard/home/fourcompo/CreateList";
import TeamsForDashBoard from "./dashboard/home/fourcompo/TeamsForDashBoard";
import Report from "./dashboard/home/fourcompo/Report";
import OpenList from "./dashboard/home/lists/OpenList";
import OpenTeamDetail from "./dashboard/home/teams/OpenTeamDetail";
import TeamsPageTables from "./dashboard/home/teams/TeamsPageTables";
import Bullets from "./dashboard/home/Bullets"
import Note from "./dashboard/home/Note";
import Teams from "./dashboard/home/Teams";
import ListsCard from "./components/cards/ListsCard"

const router = createBrowserRouter([
  // Public
  { path: "/", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/confirm", element: <ConfirmEmail /> },
  { path: "/forgot", element: <ForgotPassword /> },
  { path: "/reset", element: <ResetEmail /> },

  // Protected
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/app",
        element: <LayoutSidebar  />, // Sidebar always visible
        children: [
          { 
            path: "home", 
            element: <HomePage />,
            children: [
              { index: true, element: <AllList /> }, // Default tab
              { path: "all-list", element: <AllList /> },
              { path: "create-list", element: <CreateList /> },
              { path: "team", element: <TeamsForDashBoard /> },
              { path: "report", element: <Report /> },
            ]
          },
          { path: "bullets", element: <Bullets />, 
            children: [
              { path: "openList/:listId", element: <OpenList /> },
            ]
          },
          { path: "teams", element: <Teams />,
            children: [
              { path: "openTeam", element: <OpenTeamDetail /> }
            ]
           },
          { path: "notes", element: <Note /> },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <div className="dark:text-[#1A1F2C]">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;