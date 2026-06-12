let btn = document.querySelector('button');
let currentPlayer = "X";

btn.addEventListener('click', function () {
    let h2 = document.querySelector('h2');
    h2.textContent = "X's Turn"

    function changePlayer() {
        const box = document.querySelectorAll('.box');
        box.forEach((e) => {
            e.addEventListener("click", function () {
                if (e.textContent === "") {
                    e.textContent = currentPlayer
                    currentPlayer = (currentPlayer === "X") ? "O" : "X"
                    h2.textContent = `${currentPlayer}'s Turn`;
                }
            })
        })
    }
})