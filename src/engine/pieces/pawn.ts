import Piece from './piece';
import Player from '../player';
import Board from '../board';
import Square from "../square";

export default class Pawn extends Piece {
    public constructor(player: Player) {
        super(player);
    }

    public getAvailableMoves(board: Board): Square[] {

        const position = board.findPiece(this)
        let squares: Square[] = [];

        if (this.player === Player.WHITE) {
            squares.push(Square.at(position.row + 1, position.col + 0))
            if (position.row === 1) {
                squares.push(Square.at(position.row + 2, position.col + 0))
            }
        } else {
            squares.push(Square.at(position.row - 1, position.col + 0))
            if (position.row === 6) {
                squares.push(Square.at(position.row - 2, position.col + 0))
            }
        }
        return squares;
    }
}
