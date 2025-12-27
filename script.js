const winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];


const Gameboard=()=>{
    let board=["","","","","","","","",""];

    const getboard=()=>board;

    const placemark=(index, marker)=>{
        if(board[index]!=="") return false;
        board[index]=marker;
        return true;
    };

    const reset=()=>{
        board=["","","","","","","","",""];
    };

    return {getboard, placemark, reset};
};

const Player=(player, marker)=>{
    return{player, marker};
};

const Gamecontroller = (() => {
    const board = Gameboard();
    const player1 = Player("Player 1", "X");
    const player2 = Player("Player 2", "O");

    let currentPlayer = player1;
    let gameOver = false;

    const checkWinner = () => {
        const boardState = board.getboard();
        return winningCombinations.some(combo => {
            const [a, b, c] = combo;
            return (
                boardState[a] &&
                boardState[a] === boardState[b] &&
                boardState[a] === boardState[c]
            );
        });
    };

    const playRound = (index) => {
        if (gameOver) return DisplayController.setMessage("Game is over. Reset to play again.");

        const success = board.placemark(index, currentPlayer.marker);
        if (!success) return DisplayController.setMessage("Space already taken!");

        console.log(board.getboard());

        if (checkWinner()) {
            DisplayController.setMessage(`${currentPlayer.player} wins!`);
            gameOver = true;
            return;
        }

        // Check for a tie (if no empty strings left)
        if (!board.getboard().includes("")) {
            DisplayController.setMessage("It's a tie!");
            gameOver = true;
            return;
        }

        // Switch player only if no one won yet
        currentPlayer = currentPlayer === player1 ? player2 : player1;
        DisplayController.setMessage(`It's ${currentPlayer.player}'s turn.`);
    };

    const restartGame = () => {
        board.reset();
        currentPlayer = player1;
        gameOver = false;
        DisplayController.setMessage("Game Reset.");
    };

    const setPlayerNames = (name1, name2)=>{
        player1.player = name1 || "Player 1";
        player2.player = name2 || "Player 2";

        DisplayController.showMarkers(player1, player2);
    };

    const getBoard = () => board.getboard();

    return { playRound, restartGame, getBoard, setPlayerNames };


    
})();

const DisplayController = (() => {
  const boardDiv = document.getElementById("board");

  const renderBoard = () => {
    boardDiv.innerHTML = ""; 

    const board = Gamecontroller.getBoard();

    board.forEach((mark, index) => {
      const cell = document.createElement("div");
      cell.textContent = mark;
      cell.dataset.index = index;

      boardDiv.appendChild(cell);
    });
  };

  const messageDiv=document.getElementById("message");

  const setMessage=(text)=>{
    messageDiv.textContent=text;
  };

  const p1Marker = document.getElementById("player1-marker");
  const p2Marker = document.getElementById("player2-marker");

  const showMarkers = (p1, p2)=>{
    p1Marker.textContent = `Marker: ${p1.marker}`;
    p2Marker.textContent = `Marker: ${p2.marker}`;
  };
  const resetUI = () => {
    document.getElementById("player1-name").value = "";
    document.getElementById("player2-name").value = "";

    document.getElementById("player1-marker").textContent = "";
    document.getElementById("player2-marker").textContent = "";

    setMessage("Enter player names and click Start Game");
    };

  

  boardDiv.addEventListener("click", (e)=>{
    const index= e.target.dataset.index;
    if(index===undefined) return;

    Gamecontroller.playRound(Number(index));
    renderBoard();
  })

  return { renderBoard, setMessage, showMarkers, resetUI };
})();

document.getElementById("restart").addEventListener("click", () => {
  Gamecontroller.restartGame();
  DisplayController.renderBoard();
});

document.getElementById("start").addEventListener("click", () =>{
    const name1 = document.getElementById("player1-name").value;
    const name2 = document.getElementById("player2-name").value;

    Gamecontroller.restartGame();
    Gamecontroller.setPlayerNames(name1, name2);
    DisplayController.renderBoard();
    DisplayController.setMessage("Game started!");
});

DisplayController.renderBoard();

document.addEventListener("DOMContentLoaded", () => {
  Gamecontroller.restartGame();
  DisplayController.resetUI();
  DisplayController.renderBoard();
});









