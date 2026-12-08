const userInput = document.querySelector(".userInput");
const form = document.querySelector("form");
const result = document.querySelector(".result");

let randomNumber = Math.round(Math.random() * 100);

form.addEventListener('submit', (e) => {
    e.preventDefault()
    const userInputValue =  parseInt(userInput.value);

    if(userInputValue < randomNumber) {
        result.innerText = 'Top low!'
    }else if (userInputValue > randomNumber) {
        result.innerText = 'To high!'
    }else {
        result.innerText = 'Congrats!'
    }

    form.reset()

})