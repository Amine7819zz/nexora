import "./globals.css";

export const metadata = {
  title: "NEXORA AI — Assistant téléphonique IA 24h/24",
  description:
    "NEXORA AI répond à vos appels, prend vos rendez-vous et vous envoie un résumé de chaque appel."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
