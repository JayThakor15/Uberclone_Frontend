import React from "react";

const LocationSearch = ({
  suggestions,
  vehiclePanel,
  setvehiclePanel,
  setopenpanel,
  setPickupSuggestion,
  setDestinationSuggestion,
  setPickup,
  setDestination,
  activeField, // Add activeField prop
}) => {
  const handleSuggestionClick = (suggestion) => {
    if (activeField === "pickup") {
      setPickupSuggestion([]); // Clear suggestions
      setPickup(suggestion.description); // Set the suggestion to the pickup field
    } else if (activeField === "destination") {
      setDestinationSuggestion([]); // Clear suggestions
      setDestination(suggestion.description); // Set the suggestion to the destination field
    }
    // setvehiclePanel(false);
    // setopenpanel(false);
  };

  console.log("Suggestions:", suggestions);

  return (
    <div className="px-1 mt-5">
      {/* Render fetched suggestions */}
      {suggestions && suggestions.length > 0 ? (
        suggestions.map((item, index) => (
          <div
            key={index}
            className="flex items-start my-1 justify-start gap-3 p-3 border-2 transition-all border-transparent hover:border-black rounded-md cursor-pointer"
            onClick={() => handleSuggestionClick(item)}
          >
            <h2 className="text-xl bg-[#eee] p-2 rounded-full flex items-center justify-center">
              <i className="ri-map-pin-fill"></i>
            </h2>
            <h4 className="text-lg font-bold break-words">
              {item.description}
            </h4>
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-center mt-4 font-bold text-xl">
          No suggestions available
        </p>
      )}
    </div>
  );
};

export default LocationSearch;
