/**
 * Datos personales y de contacto.
 * Todo lo marcado con [EDITAR] debe reemplazarse por información real.
 * Un valor que contenga "[EDITAR" se muestra resaltado y NO se convierte en enlace.
 */
export const site = {
  name: 'Jesús Moscote',
  fullName: 'Jesús Daniel Moscote Fernández',
  initials: 'JM',
  role: 'Estudiante de Ingeniería de Sistemas',
  university: 'Universidad de la Costa',
  title: 'Jesús Moscote · Desarrollo web y software a la medida',
  description:
    'Jesús Moscote, estudiante de octavo semestre de Ingeniería de Sistemas en la Universidad de la Costa (Barranquilla). Desarrollo web y móvil, software a la medida, bases de datos, nube e inteligencia de negocios, apoyado en IA.',

  semester: 'Octavo semestre',
  gpa: '4,17',
  city: 'Barranquilla, Atlántico',
  country: 'Colombia',
  availability: 'Disponible para práctica profesional',
  languages: 'Español · Inglés básico',

  contact: {
    email: 'jmoscotefernandez@gmail.com',
    linkedin: '[EDITAR: URL de LinkedIn]',
    github: 'https://github.com/jmoscote10',
    // Formato internacional sin signos (57 = Colombia)
    whatsapp: '573003824415',
  },

  /**
   * Servicio que recibe el formulario y lo reenvía por correo, con archivo adjunto.
   * FormSubmit (https://formsubmit.co) es gratis y no requiere cuenta: el primer envío
   * dispara un correo de activación que hay que confirmar una sola vez.
   * Tras activarlo, FormSubmit da un alias aleatorio que puede reemplazar el correo en esta URL.
   * Si se deja vacío, el formulario abre el cliente de correo del visitante (sin adjuntos).
   */
  formEndpoint: 'https://formsubmit.co/jmoscotefernandez@gmail.com',

  /** Tamaño máximo del archivo adjunto, en MB. */
  maxUploadMB: 5,
};
