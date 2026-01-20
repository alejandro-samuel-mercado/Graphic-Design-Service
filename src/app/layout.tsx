import "./globals.css";

export const metadata = {
  title: "Estudio Creativo - Lucas Mora",
  description: "Diseño, animación y experiencias digitales",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-neutral-950 text-neutral-200 antialiased">
        {children}
      </body>
    </html>
  );
}
