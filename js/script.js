/* =====================================================
   My Quiz - Your Unit 2 Project
   =====================================================

   Follow the instructions below. Each step has a hint
   in the comments. Write YOUR code right below each hint.

   Don't forget: first open index.html and add ids to the
   two paragraph elements so your JS can find them!

   Heads-up: This project uses if/else statements, which
   you'll officially learn in Unit 3. The pattern is
   already written in for you. Just fill in the blanks.
   ===================================================== */


// =====================================================
// STEP 1: Set up your score and feedback variables
// =====================================================
// Hint: Make a variable to track the score. Start it at 0.
// Since the score will change, use let.
// Write your code here:
let score = "0";

// Hint: Make a variable to hold the feedback text.
// Start it as an empty string ""
// Write your code here:
let feedback = "";


// =====================================================
// QUESTION 1: MATH QUESTION
// =====================================================
// Ask: "What is 12 + 8?"
// Correct answer: 20
// =====================================================

// Hint: Use prompt() to ask the question. Remember, prompt()
// gives you back a STRING, so you'll need to convert it to a
// number using Number() or parseInt().
// Save the converted answer in a variable.
// Write your code here:
let answer1 = Number(prompt("What is 12 + 8?"));



// The if/else template is below. Fill in the blanks.
// Replace YOUR_ANSWER_VARIABLE with the variable name you used above.
/*
if (YOUR_ANSWER_VARIABLE === 20) {
  // Hint: Add 1 to score
  // Hint: Update feedback using a template literal, like:
  //       feedback = `${feedback}Q1: Correct!\n`;
} else {
  // Hint: Update feedback to say Q1 was wrong (it was 20)
  //       Remember to use backticks and ${feedback} so you don't erase what's already there!
}
*/
if (answer1 === 20) {
  score++;
  feedback += "Q1: Correct! ";
  console.log("Q1 Correct");
} else {
  feedback += "Q1 Incorrect. (it was 20) ";
  console.log("Q1: Incorrect");
}


// =====================================================
// QUESTION 2: TEXT QUESTION
// =====================================================
// Ask: "What color do you get when you mix red and blue?"
// Correct answer: purple
// =====================================================

// Hint: Use prompt() to ask the question.
// You don't need to convert this one (it's supposed to be text).
// But you SHOULD convert it to lowercase using .toLowerCase()
// so "Purple" and "PURPLE" and "purple" all count as correct.
// Write your code here:
let answer2 = prompt("What color do you get when you mix red and blue?").toLowerCase();
// Fill in the if/else:
/*
if (YOUR_ANSWER_VARIABLE === "purple") {
  // Hint: Add 1 to score
  // Hint: Update feedback using a template literal to add "Q2: Correct!\n"
} else {
  // Hint: Update feedback to say Q2 was wrong (it was purple)
}
*/
if (answer2 === 'purple')  {
  score++;
  feedback += "Q2: Correct! ";
  console.log("Q1 Correct");
} else {
  feedback += "Q2 Incorrect. (it was purple) ";
  console.log("Q2 Incorrect");
}


// =====================================================
// QUESTION 3: STRING METHOD QUESTION
// =====================================================
// Ask: "Name a country that contains the letter 'z'"
// Correct answer: any country with a 'z' in it
// =====================================================

// Hint: Use prompt() to ask the question.
// Convert the answer to lowercase so the letter check works
// for any capitalization.
// Write your code here:
let answer3 = prompt("Name a country that contains the letter 'z'").toLowerCase();

// For this one, we check if the answer INCLUDES the letter "z"
// Use the .includes() string method!
/*
if (YOUR_ANSWER_VARIABLE.includes("z")) {
  // Hint: Add 1 to score
  // Hint: Update feedback using a template literal to add "Q3: Correct!\n"
} else {
  // Hint: Update feedback to say no 'z' was found in that answer
}
*/
if (answer3.includes("z")) {
  score++;
  feedback +="Q3: Correct! ";
  console.log("Q3 Correct");
} else {
  feedback +="Q3 Incorrect. No 'z' was found in that answer ";
  console.log("Q3 Incorrect");
}

let answer4 = prompt("Type this word in ALL CAPS: HELLO").toUpperCase();

if (answer4 === "HELLO") {
  score++;
  feedback += "Q4: Correct! ";
  console.log("Q4 Correct");
} else {
  feedback += "Q4 Incorrect. HELLO in all caps is the answer ";
  console.log("Q4 Incorrect");
}

let answer5 = prompt("Name a fruit that contains the letter 'a':").toLowerCase
();

if (answer5.includes("a")) {
  score++;
  feedback += "Q5: Correct! ";
  console.log("Q5 Correct");
} else {
  feedback += "Q5 Incorrect. No 'a' found in that answer ";
  console.log("Q5 Incorrect");
}











// =====================================================
// STEP 4: Show the results on the page
// =====================================================
// Reminder: The pattern is:
//   document.getElementById("theId").textContent = "some text";
//
// For the score, use a TEMPLATE LITERAL (backticks) to make
// a message like: `You got ${score} out of 3!`

// Hint: Update the score paragraph with a template literal
// that shows the score out of 3.
// Write your code here:
let summary = `You got ${score} out of 5 correct!`;

document.getElementById("score").textContent = summary;
// Hint: Update the feedback paragraph so it shows the feedback variable.
// Write your code here:
document.getElementById("feedback").textContent = feedback;


// =====================================================
// STEP 5: Console logs for checking your work
// =====================================================
// Hint: Log the final score to the console


// Hint: Log the typeof the score (it should be a number!)



// =====================================================
// BONUS (Optional):
// =====================================================
// If your score is 3, change the background color of the page
// to "lightgreen". Use document.body.style.backgroundColor = "...";
// You'll need an if statement for this!
// Write your code here:

if (score === 5) {
  document.body.style.backgroundColor = "lightgreen";
} else {
  document.body.style.backgroundColor = "linear-gradient (135deg, #fff0f5 0%, #e6e6fa 100%)";
}


// =====================================================
// DONE! Save everything and open index.html in a browser.
// The quiz will pop up as soon as the page loads.
// If something doesn't work, open the console (F12) and look
// for errors. Common problems:
//   - Did you add ids to your HTML?
//   - Do the ids in your JS match the ids in your HTML exactly?
//   - Did you remove the /* */ around the if/else templates?
//   - Did you save BOTH files?
// =====================================================
