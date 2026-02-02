let correctEmail = "email@gmail.com";
    let correctPassword = "1234";

    document.getElementById("btn").onclick = function (event) {
      event.preventDefault(); // يمنع الفورم من التحديث

    let inputEmail = document.getElementById("email").value;
    let inputPassword = document.getElementById("password").value;

    if (
        inputEmail === correctEmail &&
        inputPassword === correctPassword )
    {
        window.location.href = "../Real_estate/index.html";
    } else {
        alert("Try again 😢");
    }
    };