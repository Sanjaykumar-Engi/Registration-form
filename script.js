function togglePassword()
{
    var password = document.getElementById("myInput");
    var confirmPassword = document.getElementById("confirmPassword");

    if(password.type === "password")
    {
        password.type = "text";
        confirmPassword.type = "text";
    }
    else
    {
        password.type = "password";
        confirmPassword.type = "password";
    }
}
function toggleConfirmPassword()
{
    var confirmPassword = document.getElementById("confirmPassword");

    if(confirmPassword.type === "password")
    {
        confirmPassword.type = "text";
    }
    else
    {
        confirmPassword.type = "password";
    }
}


// Name Validation
function validateName()
{
    var name = document.getElementById("name");
    var value = name.value.trim();
    var nameError = document.getElementById("nameError");
    var pattern = /^[A-Za-z ]+$/;


    if(value === "")
    {
        nameError.textContent = "Name is required";
        name.classList.add("invalid");
        name.classList.remove("valid");
        return false;
    }

    else if(!pattern.test(value))
    {
        nameError.textContent = "Name field should contain only letters";
        name.classList.add("invalid");
        name.classList.remove("valid");
        return false;
    }
    else
    {
        nameError.textContent = "";
        name.classList.remove("invalid");
        name.classList.add("valid");
        return true;
    }
}


// Email Validation
function validateEmail()
{
    var email = document.getElementById("email");
    var value = email.value.trim();
    var emailError = document.getElementById("emailError");

    var pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(value === "")
    {
        emailError.textContent = "Email is required";
        email.classList.add("invalid");
        email.classList.remove("valid");
        return false;
    }

    if(!pattern.test(value))
    {
        emailError.textContent = "Enter a valid email";
        email.classList.add("invalid");
        email.classList.remove("valid");
        return false;
    }

    emailError.textContent = "";
    email.classList.remove("invalid");
    email.classList.add("valid");

    return true;
}


// Password Validation
function validatePassword()
{
    var password = document.getElementById("myInput");
    var value = password.value;

    var passwordError = document.getElementById("passwordError");

    var strongPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

    if(value === "")
    {
        passwordError.textContent = "Password is required";
        password.classList.add("invalid");
        password.classList.remove("valid");
        return false;
    }

    if(value.length < 6)
    {
        passwordError.textContent = "Password must be at least 6 characters";
        password.classList.add("invalid");
        password.classList.remove("valid");
        return false;
    }

    if(!strongPattern.test(value))
    {
        passwordError.textContent =
        "Must contain uppercase, lowercase and number";

        password.classList.add("invalid");
        password.classList.remove("valid");
        return false;
    }

    passwordError.textContent = "";
    password.classList.remove("invalid");
    password.classList.add("valid");

    return true;
}


// Confirm Password Validation
function validateConfirmPassword()
{
    var password = document.getElementById("myInput").value;

    var confirmPassword =
    document.getElementById("confirmPassword");

    var confirmValue = confirmPassword.value;

    var confirmPasswordError =
    document.getElementById("confirmPasswordError");

    if(confirmValue === "")
    {
        confirmPasswordError.textContent =
        "Please confirm your password";

        confirmPassword.classList.add("invalid");
        confirmPassword.classList.remove("valid");

        return false;
    }

    if(password !== confirmValue)
    {
        confirmPasswordError.textContent =
        "Passwords do not match";

        confirmPassword.classList.add("invalid");
        confirmPassword.classList.remove("valid");

        return false;
    }

    confirmPasswordError.textContent = "";

    confirmPassword.classList.remove("invalid");
    confirmPassword.classList.add("valid");

    return true;
}


// Enable Register Button
function checkForm()
{
    var submitBtn = document.getElementById("submitBtn");

    if(
        validateName() &&
        validateEmail() &&
        validatePassword() &&
        validateConfirmPassword()
    )
    {
        submitBtn.disabled = false;
    }
    else
    {
        submitBtn.disabled = true;
    }
}