"use strict"
{
    // REQUIRED VARIABLES

    const winsRequired = 3;
    const maxMoves = 5;

    let movesDone = 0;
    let gameEnded = false;
    let winner = "";

    let nameRegex = new RegExp(/^([A-Z]{1}[a-z]+[ ]?)+$/);
    let moveRegex = new RegExp(/^[RPS]{1}$/);

    let playerOne = {
        name: "",
        move: "",
        wins: 0,
    };
    let playerTwo = {
        name: "",
        move: "",
        wins: 0,
    }

    /**
     * Handles the round winner by inspecting their moves, increasing win values and game's total movements.
     * @returns In case of winning, 1 (P1) and 2 (P2), otherwise -1
     */
    function handleRoundWinner() {
        let returnValue = "None"; // "None": Tie, 1: P1 wins, 2: P2 wins

        switch (playerOne.move) {
            case "R":
                if (playerTwo.move == "P") { // ROCK (1) VS PAPER (2)
                    playerTwo.wins += 1; 
                    returnValue = 2; 
                } 
                else if (playerTwo.move == "S") { // ROCK (1) VS SCISSORS (2)
                    playerOne.wins += 1; 
                    returnValue = 1; 
                } 
                break;
            case "P":
                if (playerTwo.move == "R") { // PAPER (1) VS ROCK (2)
                    playerOne.wins += 1; 
                    returnValue = 1;
                } 
                else if (playerTwo.move == "S") { // PAPER (1) VS SCISSORS (2)
                    playerTwo.wins += 1;
                    returnValue = 2;
                } 
                break;
            case "S":
                if (playerTwo.move == "R") { // SCISSORS (1) VS ROCK (2)
                    playerTwo.wins += 1;
                    returnValue = 2;
                } 
                else if (playerTwo.move == "P") { // SCISSORS (1) VS PAPER (2)
                    playerOne.wins += 1;
                    returnValue = 1;
                } 
                break;
        }

        movesDone += 1;
        return returnValue;
    }

    // ---

    // NAME INPUT: Until name matches requirements, keep asking

    while (nameRegex.test(playerOne.name) != true) 
        playerOne.name = prompt("J1: Type in your name (EJ: Abigail Scott)");
    
    while (nameRegex.test(playerTwo.name) != true) 
        playerTwo.name = prompt("J2: Type in your name (EJ: Daniel Perez)");

    // ---

    // GAME FUNCTIONALITY

    while (!gameEnded) {
        // Until moves are either R (Rock), P (Paper) or S (Scissors), keep asking
        while (moveRegex.test(playerOne.move) != true) 
            playerOne.move = prompt("J1: Choose your move (R: Rock, P: Paper, S: Scissors)");

        while (moveRegex.test(playerTwo.move) != true) 
            playerTwo.move = prompt("J2: Choose your move (R: Rock, P: Paper, S: Scissors)");

        // Calls the function and decides who won according to returned value
        let roundWinner = handleRoundWinner();
        if (roundWinner == 1) { roundWinner = `P1 (${playerOne.name})`; }
        else if (roundWinner == 2) { roundWinner == `P2 (${playerTwo.name})`; }

        // Ternary operator: if no one meets the win criteria or the game hasn't reached the max moves, show alert
        playerOne.wins == winsRequired || playerTwo.wins == winsRequired || movesDone == maxMoves
        ? gameEnded = true
        : alert(`
            Current moves: ${movesDone}
            P1 (${playerOne.name})'s choice: ${playerOne.move}
            P2 (${playerTwo.name})'s choice: ${playerTwo.move}
            Round winner: ${roundWinner}
            Current score: ${playerOne.wins} vs ${playerTwo.wins}
            `);

        playerOne.move = "";
        playerTwo.move = "";
    }

    // ---

    // GAME ENDED: Assign winner depending on winner
    if (playerOne.wins > playerTwo.wins) { winner = `P1 (${playerOne.name})`; }
    else if (playerOne.wins < playerTwo.wins) { winner = `P2 (${playerTwo.name})`; }
    else { winner = "No one"; }

    alert(`
        Total moves: ${movesDone}
        P1 (${playerOne.name}) won ${playerOne.wins} times.
        P2 (${playerTwo.name}) won ${playerTwo.wins} times.
        Of which ${movesDone - (playerOne.wins + playerTwo.wins)} were ties.
        ${winner} wins!
        `);
}