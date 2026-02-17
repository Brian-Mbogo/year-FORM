// Wait until the HTML is fully loaded before accessing elements.
document.addEventListener('DOMContentLoaded', function () {
  // Cache references to all elements used by the script.
  const form = document.getElementById('birthForm');
  const resultDiv = document.getElementById('result');
  const statusDiv = document.getElementById('formStatus');
  const nameInput = document.getElementById('name');
  const yearInput = document.getElementById('year');

  // Stop if any expected element is missing.
  if (!form || !resultDiv || !nameInput || !yearInput || !statusDiv) return;

  // Handle form submission.
  form.addEventListener('submit', function (e) {
    // Keep the page from reloading on submit.
    e.preventDefault();

    // Read current input values.
    const name = nameInput.value.trim();
    const year = Number.parseInt(yearInput.value, 10);
    const currentYear = new Date().getFullYear();

    // Basic validation.
    if (!name || Number.isNaN(year)) {
      resultDiv.innerHTML =
        '<p class="text-red-600"><strong>Error:</strong> Enter a valid name and year.</p>';
      statusDiv.textContent = '';
      return;
    }

    // Calculate values based on the birth year.
    const age = currentYear - year;
    const evenOrOdd = year % 2 === 0 ? 'Even' : 'Odd';
    const leapYear =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 'Yes' : 'No';

    // Determine generation label by year range.
    let generation = '';

    if (year >= 2013) generation = 'Generation Alpha';
    else if (year >= 1997) generation = 'Generation Z';
    else if (year >= 1981) generation = 'Millennials';
    else if (year >= 1965) generation = 'Generation X';
    else if (year >= 1946) generation = 'Baby Boomers';
    else generation = 'Silent Generation';

    // Show submission status above the form title.
    statusDiv.textContent = `Form submitted for "${name}".`;

    // Render all calculated values.
    resultDiv.innerHTML = `
      <p><strong>Name:</strong> "${name}"</p>
      <p><strong>Age:</strong> "${age}"</p>
      <p><strong>Birth Year:</strong> "${evenOrOdd}"</p>
      <p><strong>Leap Year:</strong> "${leapYear}"</p>
      <p><strong>Generation:</strong> "${generation}"</p>
    `;

    // Clear inputs so the next person's details can be entered immediately.
    nameInput.value = '';
    yearInput.value = '';
    nameInput.focus();
  });
});
