
import { useState } from 'react';
import './App.css';
const ChocoCard = ({choco}) => {
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="choco_card"> 
        <img src={choco.image} alt="Chocolate Icon" style={{padding: "10px 10px", 
        textAlign:"center", color: "goldenrod", background: "beige", width: "100px", height: "100px", borderRadius: "50%"}}
        />
        <h3>{choco.name}</h3>
        <button onClick={handleOpenModal}>More Info</button>

        {showModal && (
            <div className="modal-overlay" onClick={handleCloseModal}>
                <div className="modal" onClick={(e) => e.stopPropagation()}>
                  <h4>Information</h4>
                  <p>Ingredients: {choco.ingredients}</p>
                  <p>Description: {choco.description}</p>
                  <p>Calories: {choco.calories}</p>
                  <button onClick={handleCloseModal}>Close</button>
                </div>
            </div>
        )}
    </div>
  );
}

export default ChocoCard;
