export function playSlot(title, content) {
    title.textContent = "🎰 슬롯머신";

    content.innerHTML = `
        <p>같은 숫자 3개를 맞춰보세요!</p>

        <div id="slot-result" style="
            display: flex;
            justify-content: center;
            gap: 15px;
            margin: 30px 0;
            font-size: 65px;
        ">
            <span>❔</span>
            <span>❔</span>
            <span>❔</span>
        </div>

        <button class="game-action" id="slot-spin">
            돌리기!
        </button>

        <h2 id="slot-message"></h2>
    `;

    const result = document.getElementById("slot-result");
    const button = document.getElementById("slot-spin");
    const message = document.getElementById("slot-message");

    const symbols = ["🍒", "🍋", "🍇", "🍉", "⭐", "💎"];

    button.addEventListener("click", () => {
        const slots = Array.from(
            { length: 3 },
            () => symbols[Math.floor(Math.random() * symbols.length)]
        );

        result.innerHTML = slots
            .map(symbol => `<span>${symbol}</span>`)
            .join("");

        if (slots[0] === slots[1] && slots[1] === slots[2]) {
            message.textContent = "🎉 JACKPOT! 완벽하게 맞췄어요!";
        } else if (
            slots[0] === slots[1] ||
            slots[1] === slots[2] ||
            slots[0] === slots[2]
        ) {
            message.textContent = "👏 두 개 일치! 아깝네요!";
        } else {
            message.textContent = "😢 꽝! 다시 도전하세요!";
        }
    });
}
