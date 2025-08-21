/* JavaScript */
window.onload = function() {
  console.log('Application started successfully.');

  // Example function to handle login
  function loginUser(email, password) {
    fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: email, password: password })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        console.log('Login successful');
        // Redirect to dashboard
      } else {
        console.error('Login failed: ' + data.message);
        // Display error message
      }
    })
    .catch(error => console.error('Error:', error));
  }

  // Example function to fetch family data
  function fetchFamilies() {
    fetch('/api/families')
      .then(response => response.json())
      .then(data => {
        console.log('Families:', data);
        // Render family data
      })
      .catch(error => console.error('Error fetching families:', error));
  }

  // Call fetchFamilies on page load
  fetchFamilies();
};