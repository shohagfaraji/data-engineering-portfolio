"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return visible ? (
    <a className="back-to-top" href="#top" aria-label="Back to top" title="Back to top">
      <ArrowUp size={20} aria-hidden="true" />
    </a>
  ) : null;
}
