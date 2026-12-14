import { Suspense } from "react";
import { preconnect, prefetchDNS } from "react-dom";
import ConfettiBurstLazy from "./confetti-burst-lazy";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(3000),
      },
    );

    if (!response.ok) {
      return null;
    }

    const total = response.headers.get("x-pagination-total-rows");
    return total ? Number(total) : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  if (totalContents === null) {
    return null;
  }

  return (
    <p className="construction-total">
      Já foram publicados{" "}
      <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos no
      TabNews.
    </p>
  );
}

export default function Home() {
  prefetchDNS("https://www.tabnews.com.br");
  preconnect("https://www.tabnews.com.br");

  return (
    <main className="construction">
      <ConfettiBurstLazy />

      <div className="construction-glow" aria-hidden="true" />

      <div className="construction-content">
        <p className="construction-brand">TabNews</p>

        <h1 className="construction-title">Quebrado de propósito</h1>

        <p className="construction-message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <Suspense fallback={null}>
          <TotalContents />
        </Suspense>

        <a
          className="construction-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Acesse o site oficial
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </main>
  );
}
