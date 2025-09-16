// DOM elements
const countDisplay = document.getElementById('countDisplay');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const clearBtn = document.getElementById('clearBtn');
const errorMsg = document.getElementById('errorMsg');

let count = 0;

// render UI according to current count
function render() {
  countDisplay.textContent = count;
  // show clear button only if count > 0
  clearBtn.style.display = (count > 0) ? 'inline-block' : 'none';
  // hide error message by default
  errorMsg.style.display = 'none';
}

// increment handler
incrementBtn.addEventListener('click', () => {
  count = count + 1;
  render();
});

// decrement handler
decrementBtn.addEventListener('click', () => {
  if (count === 0) {
    // show red error message if trying to go below 0
    errorMsg.style.display = 'block';
    return;
  }
  count = count - 1;
  render();
});

// clear handler
clearBtn.addEventListener('click', () => {
  count = 0;
  render();
});

// initial render on load
render();
