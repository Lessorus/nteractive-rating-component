const ratingForm = document.querySelector('.rating-form');
const thankYouCard = document.querySelector('.thank-you-card');
const submitButton = document.querySelector('.submit-btn')




const ratingResult = document.getElementById('rating-result')

submitButton.addEventListener('click', (e) => {
e.preventDefault();
let isValid = true;


const queryChecked = document.querySelector('input[name="rating"]:checked') || null;

if (queryChecked) {
  ratingResult.textContent = queryChecked.value;
} else {
    isValid = false;
    const error = document.getElementById('rating-error')
    error.style.display = 'flex';
}
if (isValid === true) {
ratingForm.style.display = 'none';
thankYouCard.style.display = 'flex';
}});