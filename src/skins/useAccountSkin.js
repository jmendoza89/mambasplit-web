import { useEffect } from "react";
import { applySkin } from "./skin";

// Signed in: follow the account's theme. Signed out: always Classic.
// isAuthenticated matters when a stale token fails on reload: me stays null throughout.
export default function useAccountSkin(me, isAuthenticated) {
  useEffect(() => {
    if (me) applySkin(me.theme);
    else if (!isAuthenticated) applySkin("default");
  }, [me, isAuthenticated]);
}
