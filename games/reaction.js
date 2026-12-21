export function playReaction(title, content) {
    title.textContent = "⚡ 반응속도 테스트";

    content.innerHTML = `
        <p>화면이 초록색으로 바뀌면 최대한 빠르게 클릭하세요!</p>

        <div id="reaction-box"
             style="
                margin: 25px auto;
                max-width: 400px;
                padding: 55px 15px;
                background: #303249;
                border-radius: 15px;
                cursor: pointer;
                font-size: 20px;
                font-weight: bold;
             ">
            준비되면 시작하세요!
        </div>

        <button class="game-action" id="reaction-start">
            시작하기
        </button>

        <p id="reaction-result"></p>
    `;

    const box = document.getElementById("reaction-box");
    const start = document.getElementById("reaction-start");
    const result = document.getElementById("reaction-result");

    let state = "idle";
    let startTime = 0;
    let timeout = null;

    start.addEventListener("click", () => {
        clearTimeout(timeout);

        state = "waiting";
        start.disabled = true;
        result.textContent = "";

        box.style.background = "#303249";
        box.textContent = "초록색이 될 때까지 기다리세요...";

        const delay = Math.random() * 3000 + 1500;

        timeout = setTimeout(() => {
            state = "ready";
            startTime = performance.now();

            box.style.background = "#16a34a";
            box.textContent = "지금 클릭!!!";
        }, delay);
    });

    box.addEventListener("click", () => {
        if (state === "waiting") {
            clearTimeout(timeout);

            state = "idle";
            box.style.background = "#dc2626";
            box.textContent = "너무 빨랐어요!";
            result.textContent = "반칙입니다! 다시 도전하세요.";

            start.disabled = false;
            return;
        }

        if (state === "ready") {
            const reactionTime = Math.round(
                performance.now() - startTime
            );

            state = "idle";

            box.style.background = "#303249";
            box.textContent = `${reactionTime} ms`;

            result.textContent =
                reactionTime < 200
                    ? "와! 엄청 빠르네요!"
                    : reactionTime < 350
                    ? "좋은 반응속도예요!"
                    : "조금 더 연습해 보세요!";

            start.disabled = false;
        }
    });
}
