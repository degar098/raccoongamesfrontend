function PrivacyPage() {
  const sections = [
    {
      title: 'Datos que recopilamos',
      items: [
        'Cuenta: nombre de usuario y correo electrónico. La contraseña se guarda cifrada (bcrypt); nunca se guarda ni se muestra en texto plano.',
        'Pedidos: los juegos que compras, cantidades, precios, método de pago y estatus del pedido.',
        'Pago con tarjeta: solo guardamos los últimos 4 dígitos de la tarjeta. El número completo, la fecha de vencimiento y el código de seguridad no se envían ni se almacenan.',
        'Envío: nombre del destinatario, dirección y teléfono, solo cuando pides que te enviemos juegos físicos.',
        'Recoger en tienda: el nombre de la persona que recoge el pedido.',
      ]
    },
    {
      title: 'Para qué usamos tus datos',
      items: [
        'Crear y administrar tu cuenta e iniciar sesión.',
        'Procesar tus pedidos, enviarlos o entregarlos en tienda y entregarte los códigos digitales.',
        'Mostrarte tu historial de pedidos en tu perfil.',
      ]
    },
    {
      title: 'Cookies',
      items: [
        'Usamos una sola cookie de sesión (httpOnly) para mantener tu sesión iniciada. No usamos cookies de publicidad ni de rastreo.',
        'Tu carrito se guarda en la memoria del navegador mientras usas la tienda y se borra al cerrar sesión.',
      ]
    },
    {
      title: 'Con quién compartimos tus datos',
      items: [
        'No vendemos ni compartimos tus datos personales con terceros.',
        'La base de datos se aloja en un servicio en la nube y las portadas de los juegos se almacenan en Cloudinary; estos servicios no reciben tus datos de pago.',
      ]
    },
    {
      title: 'Tus derechos',
      items: [
        'Puedes consultar tus datos y cambiar tu nombre de usuario y contraseña desde "Mi perfil".',
        'Puedes cancelar tus pedidos mientras estén pendientes.',
        'Para solicitar la eliminación de tu cuenta, comunícate con el administrador de la tienda.',
      ]
    },
  ];

  return (
    <div className="flex justify-center py-5">
      <div className="bg-zinc-800 max-w-3xl w-full p-10 rounded-md">
        <h1 className="text-3xl font-bold mb-2">Política de Privacidad</h1>
        <p className="text-sm text-zinc-400 mb-6">Última actualización: diciembre de 2026</p>
        <p className="text-zinc-300 mb-6">
          En RaccoonGames cuidamos la información que nos compartes. Aquí explicamos qué datos
          guardamos, para qué los usamos y cómo los protegemos.
        </p>
        {
          sections.map((section) => (
            <section key={section.title} className="mb-6">
              <h2 className="text-xl font-bold mb-2">{section.title}</h2>
              <ul className="list-disc pl-6 space-y-1 text-zinc-300">
                {
                  section.items.map((item) => <li key={item}>{item}</li>)
                }
              </ul>
            </section>
          ))
        }
        <p className="text-xs text-zinc-500 mt-8">
          RaccoonGames es un proyecto académico del Instituto Tecnológico de Zacatecas.
        </p>
      </div>
    </div>
  )
}

export default PrivacyPage
