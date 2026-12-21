import { playReaction } from "./games/reaction.js";
import { playDice } from "./games/dice.js";
import { playSlot } from "./games/slot.js";
import { playRandom } from "./games/random.js";

const title = document.getElementById("game-title");
const content = document.getElementById("game-content");

window.startGame = function (game) {
    switch (game) {
        case "reaction":
            playReaction(title, content);
            break;

        case "dice":
            playDice(title, content);
            break;

        case "slot":
            playSlot(title, content);
            break;

        case "random":
            playRandom(title, content);
            break;
    }
};
