import styles from "./display.module.css";
function Display({ calval, animate }) {
  return (
    <input
      className={`${styles.display} ${animate ? styles.active : ""}`}
      type="text"
      placeholder="enter the value here"
      value={calval}
      readOnly
    />
  );
}
export default Display;
