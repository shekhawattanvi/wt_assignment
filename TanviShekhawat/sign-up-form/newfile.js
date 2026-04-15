let signupform = document.getElementById("signupForm");
signupform.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confPassword = document.getElementById("confPassword").value.trim();
    let error = document.getElementById("error");

    if (name === "" || mobile === "" || email === "" || password === "" || confPassword === "") {
        error.textContent = "*All the fields are required";
        return;
    }

    if (mobile.length !== 10 || isNaN(mobile)) {
        error.textContent = "*Invalid Mobile Number";
        return;
    }

    if (!email.includes("@") || !email.includes(".") || email.indexOf("@") > email.lastIndexOf(".")) {
        error.textContent = "*Invalid Email";
        return;
    }

    if (password.length < 6) {
        error.textContent = "*Invalid Password";
        return;
    }

    if (password !== confPassword) {
        error.textContent = "*Password does not match";
        return;
    }

    error.textContent = "";

    console.table({ name, mobile, email, password, confPassword });
    document.getElementById("signupForm").reset();
    alert("submission successful");
    window.location.href = "/arcade/arcade.html";
    localStorage.setItem("signupData", JSON.stringify({ name, mobile, email, password }));

});