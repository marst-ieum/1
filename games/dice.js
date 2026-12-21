export function playDice(title, content) {
    title.textContent = "🎲 주사위 게임";

    content.innerHTML = `
        <p>버튼을 눌러 주사위를 굴려보세요!</p>

        <div id="dice-result" style="
            font-size: 100px;
            margin: 30px 0;
        ">🎲</div>

        <h2 id="dice-number">아직 굴리지 않았어요</h2>

        <button class="game-action" id="roll-dice">
            주사위 굴리기
        </button>
    `;

    const result = document.getElementById("dice-result");
    const number = document.getElementById("dice-number");
    const button = document.getElementById("roll-dice");

    const diceFaces = [
        "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"
    ];

    button.addEventListener("click", () => {
        const roll = Math.floor(Math.random() * 6) + 1;

        result.textContent = diceFaces[roll - 1];
        number.textContent = `${roll}이 나왔습니다!`;

        if (roll === 6) {
            number.textContent += " 🎉 대박!";
        } else if (roll === 1) {
            number.textContent += " 아쉽네요!";
        }
    });
}
