import { useState } from "react";
import "./App.css";

import Start from "./pages/Start";
import Celebrate from "./pages/Celebrate";
import Calendar from "./pages/Calendar";
import Location from "./pages/Location";
import Finish from "./pages/Finish";

function App() {
  const [page, setPage] = useState("start");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");

  return (
    <>
      {page === "start" && <Start next={() => setPage("celebrate")} />}

      {page === "celebrate" && <Celebrate next={() => setPage("calendar")} />}

      {page === "calendar" && (
        <Calendar
          date={date}
          time={time}
          setDate={setDate}
          setTime={setTime}
          next={() => setPage("location")}
        />
      )}

      {page === "location" && (
        <Location
          place={place}
          setPlace={setPlace}
          next={() => setPage("finish")}
        />
      )}

      {page === "finish" && <Finish date={date} time={time} place={place} />}
    </>
  );
}

export default App;
