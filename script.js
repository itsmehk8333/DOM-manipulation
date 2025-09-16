// DOM elements
const countDisplay = document.getElementById('countDisplay');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const clearBtn = document.getElementById('clearBtn');
const errorMsg = document.getElementById('errorMsg');

let count = 1;

function render() {
  countDisplay.textContent = count;

  // show clear button only if count > 0
  clearBtn.style.display = (count > 0) ? 'inline-block' : 'none';

  // 🔹 Show error when count === 0
  if (count === 0) {
    errorMsg.style.display = 'block';
    decrementBtn.classList.add('disabled');
  } else {
    errorMsg.style.display = 'none';
    decrementBtn.classList.remove('disabled');
  }
}

// increment
incrementBtn.addEventListener('click', () => {
  count++;
  render();
});

// decrement
decrementBtn.addEventListener('click', () => {
  if (count > 0) {
    count--;
  }
  render();
});

// clear
clearBtn.addEventListener('click', () => {
  count = 0;
  render();
});

// initial render
render();
