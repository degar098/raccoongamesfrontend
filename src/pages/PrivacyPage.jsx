import { useIdioma } from '../i18n/IdiomaContext';

function PrivacyPage() {
  const { t } = useIdioma();
  const { titulo, fecha, intro, secciones, nota } = t.privacidad;
  return (
    <article className="pixel bg-panel p-6 sm:p-10">
      <h1 className="text-4xl font-bold">{titulo}</h1>
      <p className="mt-1 text-sm text-suave">{fecha}</p>
      <p className="mt-6">{intro}</p>
      <div className="gap-x-12 lg:columns-2 2xl:columns-3">
        {
          secciones.map((seccion) => (
            <section key={seccion.titulo} className="break-inside-avoid pt-8">
              <h2 className="text-2xl font-semibold">{seccion.titulo}</h2>
              <ul className="mt-2 list-[square] space-y-1.5 pl-5">
                { seccion.puntos.map((punto) => <li key={punto}>{punto}</li>) }
              </ul>
            </section>
          ))
        }
      </div>
      <p className="mt-10 text-sm text-suave">{nota}</p>
    </article>
  )
}

export default PrivacyPage;
