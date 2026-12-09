import { useCallback, useEffect, useState } from "react";
import { Download } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
}

const isAppInstalled = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

/**
 * Shared install logic. Used by the desktop button below and
 * by the mobile hamburger menu item in Header.
 */
export const usePWAInstall = () => {
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  useEffect(() => {
    setIsInstalled(isAppInstalled());

    const handleBeforeInstallPrompt = (event: Event) => {
      if (isAppInstalled()) {
        return;
      }

      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const install = useCallback(async () => {
    if (!installPrompt) {
      return;
    }

    setIsInstalling(true);

    try {
      await installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      setInstallPrompt(null);

      if (outcome === "accepted") {
        setIsInstalled(true);
      }
    } catch (error) {
      console.error("Unable to open the app installation prompt:", error);
      setInstallPrompt(null);
    } finally {
      setIsInstalling(false);
    }
  }, [installPrompt]);

  return {
    canInstall: !isInstalled && !!installPrompt,
    isInstalling,
    install,
  };
};

/**
 * Desktop install button (minimal, matches header tabs).
 * Mobile uses the menu item rendered inside Header's hamburger menu.
 */
const PWAInstallButton = () => {
  const { canInstall, isInstalling, install } = usePWAInstall();

  if (!canInstall) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={install}
      disabled={isInstalling}
      aria-label="Install app"
      className="
        relative overflow-hidden group
        marcellus-sc-regular font-medium
        px-5 py-0 bg-transparent
        outline-none focus:outline-none focus:ring-0
        disabled:opacity-60 disabled:pointer-events-none
      "
    >
      {/* default state (slides up on hover) */}
      <span className="flex items-center justify-center gap-2 text-gray-300 transition-all duration-300 group-hover:-translate-y-16">
        <Download size={14} aria-hidden="true" />
        Install App
      </span>

      {/* hover state (slides in from bottom, gradient like nav tabs) */}
      <span className="absolute left-0 top-full flex w-full items-center justify-center gap-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent transition-all duration-300 group-hover:top-0">
        <Download size={14} aria-hidden="true" className="text-purple-400" />
        Install App
      </span>
    </button>
  );
};

export default PWAInstallButton;
