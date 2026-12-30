import React from 'react'
const Piece = ({
    rank,
    file,
    piece,
}) => {
    return (
        <div className={`piece ${piece} p-${rank}${file}`} 
        style={{ transform: `translate(${file * 100}%, ${(7 - rank) * 100}%)` }} 
        draggable="true"
        />
    )
}

export default Piece;