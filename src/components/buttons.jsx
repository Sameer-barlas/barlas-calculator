import styles from "./buttons.module.css";

function Buttons({ handleButtonClick }) {
  const buttonsArray = [
    "C",
    "⌫",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "±",
    "0",
    ".",
    "=",
  ];

  return (
    <div className={styles.buttons}>
      {buttonsArray.map((label) => (
        <button
          key={label}
          className={styles.button}
          type="button"
          onClick={handleButtonClick}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default Buttons;
