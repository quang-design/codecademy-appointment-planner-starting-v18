import React from "react";


export const TileList = ({ tiles }) => {
  return (
    <div>
      {tiles.map((tile) => (
        <div key={tile.name} style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px", borderRadius: "5px" }}>
          {/* Header only */}
          <h2 style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "5px" }}>
            {Object.values(tile)[0]}
          </h2>

          {/* Body only */}
          {Object.values(tile).slice(1).map((value, index) => (
            <p key={index} style={{ fontSize: "14px", marginBottom: "5px" }}>
              {value}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};
