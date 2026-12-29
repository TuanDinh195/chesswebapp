import React from 'react';
import Ranks from '../bits/Ranks.js';
import Files from '../bits/Files.js';
const Board = () => {

    //Array(8).fill() creates an array of length 8 filled with undefined values.
    //.map skips the undefined values and returns an array of numbers from 0 to 7.
    //.maps((x)) => ... loops over the indices from 0 to 7 and returns an array of numbers from 8 to 1.
    //Together, these two lines create an array of ranks (8 to 1) and an array of files (a to h) for the chessboard.

    const ranks = Array(8).fill().map((x, i) => 8 - i);
    const files = Array(8).fill().map((x, i) => String.fromCharCode(97 + i));

    const getClassName = (i, j) => {
            let c = 'tile'
            c += (i + j) % 2 === 0 ? ' tile-light' : ' tile-dark'
            return c
        };

    return <div className="board">
        <Ranks ranks={ranks} />
        <div className="tiles">
            {ranks.map((rank,i) => files.map((file,j) => 
            <div key={file+'-'+rank} className={getClassName(i,j)}>{rank}{file}</div>
                )
            )}

        </div>
        <Files files={files} />
    </div>
}

export default Board;