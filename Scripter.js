// Part 1: Variables and Conditionals
const outputDiv = document.getElementById('output');
const submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener('click', () => {
    const userInput = document.getElementById('userInput').value;
    let message;

    if (userInput) {
        message = `You entered: ${userInput}`;
    } else {
        message = 'Please enter something!';
    }

    outputDiv.textContent = message;
});

// Part 2: Functions
function calculateTotal(price, quantity) {
    return price * quantity;
}

function formatString(str) {
    return str.trim().toUpperCase();
}

// Example usage
console.log(calculateTotal(10, 3)); // 30
console.log(formatString('  hello world  ')); // 'HELLO WORLD'

// Part 3: Loops
const numbers = [1, 2, 3, 4, 5];

// For loop example
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// forEach loop example
numbers.forEach((num) => {
    console.log(num * 2);
});

// Part 4: DOM Manipulation
const newElementBtn = document.createElement('button');
newElementBtn.textContent = 'Add New Element';
document.body.appendChild(newElementBtn);

newElementBtn.addEventListener('click', () => {
    const newDiv = document.createElement('div');
    newDiv.textContent = 'This is a new element!';
    document.body.appendChild(newDiv);
});

// Toggle class example
const toggleBtn = document.createElement('button');
toggleBtn.textContent = 'Toggle Output Style';
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
    outputDiv.classList.toggle('highlight');
});

// Add CSS for highlight class
const style = document.createElement('style');
style.textContent = `
    .highlight {
        background-color: yellow;
        font-weight: bold;
    }
`;
document.head.appendChild(style);