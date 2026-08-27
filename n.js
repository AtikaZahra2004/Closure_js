function outerFunction() {
    let count = 0; // ye variable outer function ka hai

    function innerFunction() {
        count++; // inner function isko use kar raha hai
        console.log(count);
    }

    return innerFunction; // outer function inner ko return kar raha hai
}

const counter = outerFunction(); // outerFunction() khatam ho gaya

counter(); // 1
counter(); // 2
counter(); // 3