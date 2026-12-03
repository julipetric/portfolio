import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

type Props = {
  current?: "home" | "work";
  children: ReactNode;
};

// Landmarks shared by every page: banner, main (the skip-link target) and footer.
export function Shell({ current, children }: Props) {
  return (
    <>
      <Header current={current} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
