let userYear = document.querySelector('.age-input')

document.querySelector('.js-calculate')
  .addEventListener('click', () => {
    let result = 2025 - userYear.value
    document.querySelector('.user-age').innerHTML = `You are ${result} years old`
    if(document.querySelector('.user-age').innerHTML === 'You are NaN years old') {
      document.querySelector('.user-age').innerHTML = 'Not a year. Please type in a year'
    }
  })
