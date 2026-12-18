$(function () {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showMessage($message, text, type) {
    $message
      .removeClass('alert-danger alert-success')
      .addClass(`alert-${type} show`)
      .text(text);
  }

  function validateField($input, isValid, errorText) {
    const $feedback = $input.siblings('.invalid-feedback');

    $input.toggleClass('is-invalid', !isValid);
    if ($feedback.length) {
      $feedback.text(errorText);
    }

    return isValid;
  }

  function validateEmail($input) {
    const email = $input.val().trim();
    const valid = emailPattern.test(email);
    const error = email ? 'E-mail inválido. Digite um endereço válido.' : 'Informe seu e-mail.';

    return validateField($input, valid, error);
  }

  function bindInputFeedback($form, $message) {
    $form.find('input').on('input', function () {
      $(this).removeClass('is-invalid');
      $(this).siblings('.invalid-feedback').text('');
      $message.removeClass('show');
    });
  }

  function startLocalSession(email, rememberEmail) {
    localStorage.setItem('alfaLoggedIn', 'true');
    localStorage.setItem('alfaUserEmail', email);
    if (rememberEmail) {
      localStorage.setItem('alfaRememberedEmail', email);
    } else {
      localStorage.removeItem('alfaRememberedEmail');
    }
    window.location.href = 'index.html';
  }

  const $loginForm = $('#login-form');
  if ($loginForm.length) {
    const $email = $('#email');
    const $password = $('#password');
    const $message = $('#message');
    const $rememberMe = $('#remember-me');
    const rememberedEmail = localStorage.getItem('alfaRememberedEmail');

    if (rememberedEmail) {
      $email.val(rememberedEmail);
      $rememberMe.prop('checked', true);
    }

    bindInputFeedback($loginForm, $message);

    $loginForm.on('submit', function (event) {
      event.preventDefault();

      const emailValid = validateEmail($email);
      const password = $password.val();
      const passwordValid = password.length >= 6;

      validateField(
        $password,
        passwordValid,
        password ? 'Senha inválida. Use pelo menos 6 caracteres.' : 'Informe sua senha.'
      );

      if (!emailValid || !passwordValid) {
        showMessage($message, 'Confira os campos destacados para continuar.', 'danger');
        return;
      }

      startLocalSession($email.val().trim(), $rememberMe.is(':checked'));
    });

    $('#visitor-login').on('click', function () {
      startLocalSession('visitante@alfa.local', $rememberMe.is(':checked'));
    });
  }

  const $recoverForm = $('#recover-form');
  if ($recoverForm.length) {
    const $email = $('#email');
    const $message = $('#message');

    bindInputFeedback($recoverForm, $message);

    $recoverForm.on('submit', function (event) {
      event.preventDefault();

      if (!validateEmail($email)) {
        showMessage($message, 'Informe um e-mail válido para continuar.', 'danger');
        return;
      }

      showMessage($message, 'Solicitação demonstrativa de recuperação concluída.', 'success');
    });
  }

  const $registerForm = $('#register-form');
  if ($registerForm.length) {
    const $name = $('#name');
    const $email = $('#email');
    const $password = $('#password');
    const $confirmPassword = $('#confirmPassword');
    const $message = $('#message');

    bindInputFeedback($registerForm, $message);

    $registerForm.on('submit', function (event) {
      event.preventDefault();

      const name = $name.val().trim();
      const emailValid = validateEmail($email);
      const password = $password.val();
      const passwordValid = password.length >= 6;
      const confirmationValid = password === $confirmPassword.val() && password.length > 0;

      validateField($name, name.length > 0, 'Informe seu nome completo.');
      validateField(
        $password,
        passwordValid,
        password ? 'Senha inválida. Use pelo menos 6 caracteres.' : 'Informe sua senha.'
      );
      validateField(
        $confirmPassword,
        confirmationValid,
        'As senhas não coincidem.'
      );

      if (!name || !emailValid || !passwordValid || !confirmationValid) {
        showMessage($message, 'Confira os campos destacados para continuar.', 'danger');
        return;
      }

      localStorage.setItem('alfaRegisteredName', name);
      localStorage.setItem('alfaRegisteredEmail', $email.val().trim());
      localStorage.setItem('alfaUserEmail', $email.val().trim());
      window.location.href = 'login.html';
    });

    $('#fill-sample').on('click', function () {
      $name.val('Estudante UniAlfa');
      $email.val('estudante@unialfa.local');
      $password.val('unialfa123');
      $confirmPassword.val('unialfa123');
      $registerForm.find('.is-invalid').removeClass('is-invalid');
      $registerForm.find('.invalid-feedback').text('');
      $message.removeClass('show');
    });
  }
});
