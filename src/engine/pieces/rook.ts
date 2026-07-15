import Piece from './piece';
import Player from '../player';
import Board from '../board';
import Square from "../square";

export default class Rook extends Piece {
    public constructor(player: Player) {
        super(player);
    }

    public getAvailableMoves(board: Board) {

        const position = board.findPiece(this)
        let squares: Square[] = [];

        for (let row: number = 0; row < 8; row++) {
            if (row === position.row) continue;
            squares.push(Square.at(row, position.col))
        }

        for (let column: number = 0; column < 8; column++) {
            if (column === position.col) continue;
            squares.push(Square.at(position.row, column))
        }

        return squares;
    }
}
