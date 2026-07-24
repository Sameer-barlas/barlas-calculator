import { useState, useEffect } from "react";
import styles from "./App.module.css";
import Buttons from "./components/buttons";
import Display from "./components/display";

function App() {
  let [calvalue, setcalvalue] = useState("");
  const [isUpdated, setIsUpdated] = useState(false);

  useEffect(() => {
    if (!calvalue) return;
    setIsUpdated(true);
    const timer = setTimeout(() => setIsUpdated(false), 250);
    return () => clearTimeout(timer);
  }, [calvalue]);

  const handleButtonClick = (event) => {
    let buttonClicked = event.target.innerText;
    console.log(buttonClicked);

    if (buttonClicked === "=") {
      setcalvalue(String(eval(calvalue)));
    } else if (buttonClicked === "C") {
      setcalvalue("");
    } else if (buttonClicked === "⌫") {
      setcalvalue(calvalue.substring(0, calvalue.length - 1));
    } else {
      setcalvalue(calvalue + buttonClicked);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.calculator}>
        <Display calval={calvalue} animate={isUpdated} />
        <Buttons handleButtonClick={handleButtonClick} />
      </div>
    </div>
  );
}
export default App;
