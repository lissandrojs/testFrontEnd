import { FALLBACK_MENUS, FALLBACK_ITEMS } from "../constants/fallback";

const BASE = "https://my-json-server.typicode.com/EnkiGroup/DesafioFrontEnd2026Jr";

const MailService = {
  async getMenus() {
    const res = await fetch(`${BASE}/menus`);
    if (!res.ok) throw new Error("menus");
    return res.json();
  },

  async getItems(subMenuId) {
    const res = await fetch(`${BASE}/items/${subMenuId}`);
    if (!res.ok) throw new Error("items");
    const data = await res.json();
    return Array.isArray(data) ? data : (data.subMenuItems ?? []);
  },

  fallbackMenus: () => FALLBACK_MENUS,
  fallbackItems: () => FALLBACK_ITEMS,
};

export default MailService;
