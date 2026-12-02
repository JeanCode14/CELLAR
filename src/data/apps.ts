import cellarIcon from "@/assets/cellar_icon.webp";
import reactalisIcon from "@/assets/reactalis_icon.svg";
import anovalisIcon from "@/assets/anovalis_icon.svg";

export type AppStatus = "test" | "prototype" | "conception" | "disponible" | "preparation";
export type AppId = "cellar" | "reactalis" | "anovalis" | "equip" | "data";
export type AppPage = "/cellar" | "/reactalis" | "/anovalis";

export interface SuiteApp {
  id: AppId;
  name: string;
  status: AppStatus;
  /** Couleur secondaire propre au logiciel (charte CYTOVEX). */
  color: string;
  /** Couleur de texte lisible sur fond clair (variable CSS, adaptée au mode sombre). */
  accent: string;
  icon?: string;
  /** Page de présentation du logiciel sur le site, quand elle existe. */
  page?: AppPage;
}

/**
 * Logiciels CYTOVEX. Les textes (domaine, description) sont traduits dans src/i18n/*.ts, rubrique « apps ».
 * EQUIP et DATA sont des noms de travail, à valider avant leur adoption.
 * Couleurs : turquoise pour RÉACTALIS, violet #6C4FC1 pour ANOVALIS, orange réservé à DATA.
 */
export const suiteApps: SuiteApp[] = [
  { id: "cellar", name: "CELLAR", status: "test", color: "#6aa8de", accent: "var(--color-science)", icon: cellarIcon, page: "/cellar" },
  { id: "reactalis", name: "RÉACTALIS", status: "prototype", color: "#25b7a5", accent: "var(--color-reactalis)", icon: reactalisIcon, page: "/reactalis" },
  { id: "anovalis", name: "ANOVALIS", status: "conception", color: "#a592e8", accent: "var(--color-anovalis)", icon: anovalisIcon, page: "/anovalis" },
  { id: "equip", name: "EQUIP", status: "preparation", color: "#7a8fd6", accent: "#7a8fd6" },
  { id: "data", name: "DATA", status: "preparation", color: "#e08a2e", accent: "#e08a2e" },
];
