import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

function Home({ totalContents }) {
  return (
    <main
      style={{
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        minHeight: "100vh",
        margin: 0,
        padding: "24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        background: "linear-gradient(180deg, #0d1117 0%, #161b22 100%)",
        color: "#e6edf3",
      }}
    >
      <Confetti recycle={false} />
      <h1
        style={{
          fontSize: "clamp(2.5rem, 7vw, 4.5rem)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          margin: "0 0 16px",
        }}
      >
        Página em construção
      </h1>
      <p
        style={{
          maxWidth: "600px",
          fontSize: "1.2rem",
          lineHeight: 1.6,
          color: "#8b949e",
          margin: "0 0 48px",
        }}
      >
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <div
        style={{
          padding: "24px 40px",
          border: "1px solid #30363d",
          borderRadius: "12px",
          backgroundColor: "#161b22",
          marginBottom: "40px",
        }}
      >
        <div style={{ fontSize: "3rem", fontWeight: 800, color: "#ffffff" }}>
          {totalContents}
        </div>
        <div
          style={{ fontSize: "0.95rem", color: "#8b949e", marginTop: "4px" }}
        >
          conteúdos publicados no TabNews
        </div>
      </div>
      <a
        href="https://www.tabnews.com.br"
        style={{
          padding: "14px 28px",
          borderRadius: "8px",
          backgroundColor: "#238636",
          color: "#ffffff",
          fontSize: "1rem",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        Acessar o TabNews oficial →
      </a>
    </main>
  );
}

export async function getStaticProps() {
  const response = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
  );

  if (!response.ok) {
    throw new Error(`Falha ao buscar conteúdos: ${response.status}`);
  }

  const totalContents = Number(
    response.headers.get("x-pagination-total-rows"),
  ).toLocaleString("pt-BR");

  return { props: { totalContents }, revalidate: 60 };
}

export default Home;
