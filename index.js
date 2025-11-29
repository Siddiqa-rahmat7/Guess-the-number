const prompt = require("prompt-sync")({ sigint: true });
let a = Math.floor(Math.random() * 100);
let inp;
let score = 0;
while (true){
    score = score + 1;
    inp = parseInt(prompt("Enter the number :" ));
    if(inp == a){
        console.log("Congradulation! You guess the correct number." )
        console.log(`You guess the actual number in ${score} chances. `)
        break;
    }
    else if (inp > a && inp < 100){
    console.log("your number is greater than the actual number.")
    }
    else if (inp < a && inp > 0){
        console.log("your number is smaller than the actual number.")
    }
    else {
        console.log("Enter number between 1 to 100")
    }
}