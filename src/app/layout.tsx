import type { Metadata } from "next";
import Nav from "./components/navbar";
import Footer from "./components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tale SEO Agency",
  description: "SEO Digital Agency",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Bootstrap - THIS WAS MISSING! */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.2/dist/css/bootstrap.min.css"
        />
        {/* Your template CSS files */}
        <link rel="stylesheet" href="/css/animate.css" />
        <link rel="stylesheet" href="/css/flex-slider.css" />
        <link rel="stylesheet" href="/css/fontawesome.css" />
        <link rel="stylesheet" href="/css/templatemo-tale-seo-agency.css" />
      </head>
      <body>
        <div className="App">
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
        {/* Bootstrap JS */}
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.2/dist/js/bootstrap.bundle.min.js"
          async
        ></script>
      </body>
    </html>
  );
}