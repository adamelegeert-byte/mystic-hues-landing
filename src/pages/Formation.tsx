import { useEffect } from "react";

// La formation (Labo Ads Manager) est une page statique servie depuis
// public/labo-ads/index.html. Cette route /formation y redirige.
const LABO_URL = "/labo-ads/index.html";

const Formation = () => {
  useEffect(() => {
    window.location.replace(LABO_URL);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <a href={LABO_URL} className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
        Ouvrir la formation Meta Ads
      </a>
    </div>
  );
};

export default Formation;
