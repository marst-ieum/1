export function playRandom(title, content) {
    title.textContent = "🎯 랜덤 뽑기";

    content.innerHTML = `
        <p>아래 목록에서 무작위로 하나를 뽑아보세요!</p>

        <textarea id="random-list" rows="6" style="
            width: 100%;
            max-width: 400px;
            padding: 12px;
            border-radius: 10px;
            background: #303249;
            color: white;
            border: 1px solid #555;
            box-sizing: border-box;
        ">치킨
피자
햄버거
초밥
라면</textarea>

        <br><br>

        <button class="game-action" id="random-pick">
            뽑기!
        </button>

        <h2 id="random-result">결과를 기다리는 중...</h2>
    `;

    const list = document.getElementById("random-list");
    const button = document.getElementById("random-pick");
    const result = document.getElementById("random-result");

    button.addEventListener("click", () => {
        const items = list.value
            .split("\n")
            .map(item => item.trim())
            .filter(item => item.length > 0);

        if (items.length === 0) {
            result.textContent = "⚠️ 먼저 목록을 입력해주세요!";
            return;
        }

        const selected = items[
            Math.floor(Math.random() * items.length)
        ];

        result.textContent = `🎉 선택된 항목: ${selected}`;
    });
}
