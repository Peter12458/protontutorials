
const password = "Potential";
const protectedPageUrl = "materials.html";

document.getElementById("protectedLink").addEventListener("click", function (event) {
    event.preventDefault();
    const inputPassword = prompt("Enter password to access this page");
    if (inputPassword === password) {
        window.location.href = protectedPageUrl;
    } else {
        window.location.href = "index.html";
    }
})



