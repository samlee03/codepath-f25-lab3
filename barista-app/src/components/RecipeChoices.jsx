import { useState } from "react";

const RecipeChoices = ({ handleChange, label, choices, currentVal }) => {
    return (
      <div className="radio-buttons">
        <input
            type="text"
            name={label}
            value={currentVal}
            placeholder="Guess the ingredient..."
            onChange={handleChange}
            className = "textbox"
        />
        {choices &&
        choices.map((choice) => (
        <li key={choice}>
            {/* <input
            id={choice}
            value={choice}
            name={label}
            type="radio"
            onChange={handleChange}
            checked={checked == choice}
            />
            {choice} */}
            
            {choice}
        </li>
        ))}
    </div>
    );
};

export default RecipeChoices;