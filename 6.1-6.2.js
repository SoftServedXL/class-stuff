const clickSound = new Audio('dry-fart.mp3');
clickSound.volume = 0.5;
//makes sure no numbers
function isOnlyLetters(word) {
  for (let i = 0; i < word.length; i++) 
  {

    const code = word.charCodeAt(i);
    //uses ascii
    if (!(code >= 65 && code <= 90) && !(code >= 97 && code <= 122)) {
      return false;
    }
  }
  return word.length > 0;
}
//more element id for html
const form = document.getElementById('wordForm');
const result = document.getElementById('result');

form.onsubmit = function(event) {
  event.preventDefault();
 // match id
  const word = document.getElementById('word').value.trim(); 

  if (word.length > 0) 
  {
      //plays sound
    clickSound.play();
  }

  if (isOnlyLetters(word)) 
   {
    //matches word super with fart
    result.innerHTML = '' + word + ' Fart!!!';
  } else {
    result.innerHTML = 'Please enter only letters. No numbers, spaces, no symbols.';
  }
};