import Piece from './piece';
import Player from '../player';
import Board from '../board';
import Square from "../square";

export default class Bishop extends Piece {
    public constructor(player: Player) {
        super(player);
    }

    public getAvailableMoves(board: Board) {

        const position = board.findPiece(this)
        let squares: Square[] = [];

        // we write the problem as ax+b
        // positive diagonal: positive slope a, quadrants I + III
        let b: number = position.row - position.col
        let a: number = 1
        for (let column = 0; column < 8; column++) {
            let row = a * column + b
            if (row >= 0 && row < 8 && !(row === position.row && column === position.col)) {
                squares.push(Square.at(row, column))
            }
        }

        // negative (anti-)diagonal: positive slope a, quadrants I + III
        b = position.row + position.col;
        a = - 1
        for (let column = 0; column < 8; column++) {
            let row = a * column + b
            if (row >= 0 && row < 8 && !(row === position.row && column === position.col)) {
                squares.push(Square.at(row, column))
            }
        }
        return squares;
    }
}
