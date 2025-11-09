import ChocoCard from "./ChocoCard.js";
import ChocoBoxes from "./ChocoData.js";
const ChocoList = () => {

  return (
    <div className="choco_container">
      {ChocoBoxes.map((choco, index) => (
        <ChocoCard key={index} choco={choco} />
      ))}
    </div>
  );
}
export default ChocoList;