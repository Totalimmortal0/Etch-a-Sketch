const container = document.querySelector(".container")
const btn = document.querySelector(".button")

let randomNum = (max, min) => {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function createGrid(squaresPerSide) {
        for (let i = 0; i < (squaresPerSide * squaresPerSide); i++) {
        const newDiv = document.createElement("div")
        newDiv.classList.add("square")
        
        const flexValue = `0 1 calc(${100 / squaresPerSide}%)`
        newDiv.style.setProperty("flex", flexValue)
        newDiv.style.opacity = "1"
        container.appendChild(newDiv)
    }
}

function activateGrid() {
    const squares = document.querySelectorAll(".square")
    squares.forEach((square) => {
        square.addEventListener("mouseenter", () => {
            square.classList.add("hovered")
            square.style.backgroundColor = `rgb(${randomNum(255, 0)}, ${randomNum(255, 0)}, ${randomNum(255, 0)})`
            if (square.style.opacity > 0) square.style.opacity = square.style.opacity - 0.1
            
        })
    })
}

createGrid(16)
activateGrid()

btn.addEventListener("click", () => {
    let input = Number(prompt("How many squares per side?"))
    if (Number.isNaN(input) || input > 100 || input < 1) {
        alert("Number has to be between 1 and 100")
    } else {
        container.replaceChildren()
        createGrid(input)
        activateGrid()
    }
})