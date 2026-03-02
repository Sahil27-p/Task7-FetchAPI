function loadUsers() {

    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {

        let container = document.getElementById("userContainer");
        container.innerHTML = "";

        data.forEach(user => {
            container.innerHTML += `
                <div class="userCard">
                    <h3>${user.name}</h3>
                    <p>Email: ${user.email}</p>
                    <p>City: ${user.address.city}</p>
                </div>
            `;
        });

    })
    .catch(error => {
        document.getElementById("userContainer").innerHTML =
            "Error loading data!";
    });

}