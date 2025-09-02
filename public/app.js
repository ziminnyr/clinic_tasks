function validatePhoneInput(event) {
  const input = event.target;
  // Разрешаем: цифры, +, -, (, ), пробел
  const allowedChars = /[0-9+\-()\s]/;

  if (!allowedChars.test(event.key)) {
    event.preventDefault();
    return false;
  }
}

// Добавляем обработчик события на поле телефона
document.addEventListener("DOMContentLoaded", function () {
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("keypress", validatePhoneInput);

    // Также можно добавить проверку при вставке текста
    phoneInput.addEventListener("input", function (e) {
      this.value = this.value.replace(/[^0-9+\-()\s]/g, "");
    });
  }
});
