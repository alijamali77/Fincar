function validateCompany(name, logo, email, password) {
    // Name validation
    const nameStatus = !name
        ? { valid: false, message: "The name can't be empty" }
        : name.length < 2
            ? { valid: false, message: "The name must be at least 2 letters" }
            : name.length > 50
                ? { valid: false, message: "The name can't be more than 50 letters" }
                : { valid: true, message: "The name is valid" };

    // Logo validation
    const maxSize = 2 * 1024 * 1024;
    const logoStatus = !logo
        ? { valid: false, message: "The image can't be empty" }
        : logo.size > maxSize
            ? { valid: false, message: "Image is too large! Image must be smaller than 2 MB" }
            : { valid: true, message: "The image is valid" };

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailStatus = !email
        ? { valid: false, message: "The email can't be empty" }
        : !emailRegex.test(email)
            ? { valid: false, message: "Please enter a valid email address" }
            : { valid: true, message: "The email is valid" };

    // Password validation
    const passwordStatus = !password
        ? { valid: false, message: "The password can't be empty" }
        : password.length < 8
            ? { valid: false, message: "The password must be at least 8 characters" }
            : !/[A-Z]/.test(password)
                ? { valid: false, message: "The password must contain at least one uppercase letter" }
                : !/[a-z]/.test(password)
                    ? { valid: false, message: "The password must contain at least one lowercase letter" }
                    : !/[0-9]/.test(password)
                        ? { valid: false, message: "The password must contain at least one number" }
                        : !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
                            ? { valid: false, message: "The password must contain at least one special character" }
                            : { valid: true, message: "The password is valid" };

    return {
        name: nameStatus,
        logo: logoStatus,
        emailClientErrors: emailStatus,
        passwordClientErrors: passwordStatus
    };
}

export default validateCompany;
