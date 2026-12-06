import Link from "next/link";
import { delivery } from "@/config/hosting";

/** Einwilligungstext für Kontakt- und Anfrageformular – je nach Versandweg. */
export function ConsentText() {
  return (
    <>
      {delivery === "web3forms" ? (
        <>
          Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet und dafür über den
          Formulardienst Web3Forms (Server in den USA) per E-Mail übermittelt werden. Mir ist bewusst, dass dort kein
          dem EU-Recht gleichwertiges Datenschutzniveau garantiert ist. Weitere Informationen in der{" "}
        </>
      ) : (
        <>
          Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Weitere
          Informationen in der{" "}
        </>
      )}
      <Link href="/datenschutz" className="text-sage-800 underline underline-offset-2 hover:text-sage-900">
        Datenschutzerklärung
      </Link>
      .
    </>
  );
}
