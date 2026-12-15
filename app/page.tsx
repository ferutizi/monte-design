import { CasaMarea } from "./_components/CasaMarea";
import { alquilerVacacional } from "./_lib/datosEstructurados";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(alquilerVacacional).replace(/</g, "\\u003c"),
        }}
      />
      <CasaMarea />
    </>
  );
}
