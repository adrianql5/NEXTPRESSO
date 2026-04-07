/* JS de contacto: validación en vivo y mensaje de envío. */
/* P4.1 – Efecto 2: Validación del formulario de contacto */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formulario-contacto');
  if (!form) return;

  const fields = {
    nombre: document.getElementById('nombre'),
    email: document.getElementById('email'),
    asunto: document.getElementById('asunto'),
    mensaje: document.getElementById('mensaje')
  };
  const successMsg = document.getElementById('formulario-exito');

  if (Object.values(fields).some(f => !f) || !successMsg) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const rules = {
    nombre: v => v ? '' : 'Introduce tu nombre.',
    email: v => !v ? 'Introduce tu correo.' : emailRe.test(v) ? '' : 'Email no válido.',
    asunto: v => v.length < 4 ? 'Mínimo 4 caracteres.' : '',
    mensaje: v => v.length < 12 ? 'Mínimo 12 caracteres.' : ''
  };

  // Marca visualmente cada campo y actualiza su mensaje asociado.
  const setState = (field, valid, msg = '') => {
    const err = document.getElementById(`error-${field.id}`);
    field.classList.toggle('is-error', valid === false);
    field.classList.toggle('is-success', valid === true);
    field.setAttribute('aria-invalid', valid === false ? 'true' : 'false');
    if (err) {
      err.textContent = msg;
      err.classList.toggle('estado-error', valid === false);
      err.classList.toggle('estado-exito', valid === true);
    }
  };

  // Valida un campo concreto según su id.
  const validate = field => {
    const msg = rules[field.id]?.(field.value.trim()) ?? '';
    setState(field, msg === '', msg || 'Correcto.');
    return msg === '';
  };

  Object.values(fields).forEach(field => {
    // Valida al salir del campo y mientras el usuario corrige errores.
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('is-error') || field.value.trim()) validate(field);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!Object.values(fields).every(validate)) { successMsg.hidden = true; return; }
    // Simula el envío mostrando confirmación y limpiando el formulario.
    successMsg.hidden = false;
    successMsg.textContent = 'Mensaje enviado. ¡Gracias por contactar con Nextpresso!';
    form.reset();
    Object.values(fields).forEach(f => setState(f, null, ''));
  });
});
