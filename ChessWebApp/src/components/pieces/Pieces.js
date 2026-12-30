import React from 'react';
import Piece from './Piece.js';

const Pieces = () => {
    const position = [
        ['wr', 'wn', 'wb', 'wq', 'wk', 'wb', 'wn', 'wr'],
        ['wp', 'wp', 'wp', 'wp', 'wp', 'wp', 'wp', 'wp'],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        ['bp', 'bp', 'bp', 'bp', 'bp', 'bp', 'bp', 'bp'],
        ['br', 'bn', 'bb', 'bq', 'bk', 'bb', 'bn', 'br'],
    ];

    console.log(position);

    return <div
    className="pieces">
        {position.map((r,rank) =>
        r.map((f,file) =>
            position[rank][file]
            ? <Piece
                key={rank+'-'+file}
                rank={rank}
                file={file}
                piece={position[rank][file]}
            />
            : null                
                ))}
    </div>
}
            

export default Pieces;