import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Adash from "./pages/Adash";
import Home from "./pages/Home";
import Schedule from "./pages/TimeTable";

// Import these pages (create if not made)
import Courses from "./pages/Courses";
import Faculty from "./pages/Faculty";
import Students from "./pages/Students";
import TimeTable from "./pages/TimeTable";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Adash />}>
          
          {/* Default Page */}
          <Route index element={<Home />} />

          <Route path="schedule" element={<Schedule />} />
          <Route path="courses" element={<Courses />} />
          <Route path="faculty" element={<Faculty />} />
          <Route path="students" element={<Students />} />
          <Route path="timetable" element={<TimeTable />} />
          <Route path="settings" element={<Settings />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;