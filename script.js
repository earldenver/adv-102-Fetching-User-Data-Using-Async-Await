// Get the div where we will show the users
const usersDiv = document.getElementById("users");

// Async function to get users
async function getUsers() {
  try {
    // Fetch data from API
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // Convert to JSON
    const users = await response.json();

    // Clear "Loading..."
    usersDiv.innerHTML = "";

    // Loop through users
    users.forEach(user => {
      // Create a div for each user
      const div = document.createElement("div");
      div.className = "user-card";

      // Show Name, Email, City
      div.innerHTML =
        "Name: " + user.name + "<br>" +
        "Email: " + user.email + "<br>" +
        "City: " + user.address.city;

      // Add to page
      usersDiv.appendChild(div);
    });

  } catch (error) {
    usersDiv.innerHTML = "Error loading users";
    console.log(error);
  }
}

// Call the function
getUsers();