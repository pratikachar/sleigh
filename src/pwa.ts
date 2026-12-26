interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let installUiBound = false;

function isStandaloneDisplay(): boolean {
  const standaloneMedia = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  const navigatorStandalone =
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return standaloneMedia || navigatorStandalone;
}

function isAppleMobile(): boolean {
  const ua = navigator.userAgent || '';
  const iosDevice = /iPad|iPhone|iPod/.test(ua);
  const iPadDesktopUa = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return iosDevice || iPadDesktopUa;
}

function registerServiceWorker(): void {
  if (!('serviceWorker' in navigator)) return;

  const register = () => {
    navigator.serviceWorker
      .register('sw.js', { updateViaCache: 'none' })
      .catch(() => {
        // Service workers require HTTPS/localhost and may be blocked in embedded views
      });
  };

  if (document.readyState === 'complete') {
    register();
  } else {
    window.addEventListener('load', register, { once: true });
  }
}

function setupInstallUi(): void {
  if (installUiBound) return;
  const installBtn = document.getElementById('install-btn') as HTMLButtonElement | null;
  const modal = document.getElementById('install-modal') as HTMLElement | null;
  const closeBtn = document.getElementById('install-modal-close') as HTMLButtonElement | null;
  const iOSSteps = document.getElementById('install-steps-ios') as HTMLElement | null;
  const genericSteps = document.getElementById('install-steps-generic') as HTMLElement | null;
  const modalLead = document.getElementById('install-modal-lead') as HTMLElement | null;

  if (!installBtn || !modal || !closeBtn) return;
  installUiBound = true;

  const appleMobile = isAppleMobile();
  if (iOSSteps) iOSSteps.hidden = !appleMobile;
  if (genericSteps) genericSteps.hidden = appleMobile;
  if (modalLead && appleMobile) {
    modalLead.textContent = 'Add Sleigh Dash to your Home Screen to play full-screen, even offline.';
  }

  const syncInstalledState = () => {
    const installed = isStandaloneDisplay();
    installBtn.hidden = installed;
    if (installed) {
      closeModal();
    }
  };

  let lastFocus: HTMLElement | null = null;

  function openModal(): void {
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modal!.hidden = false;
    requestAnimationFrame(() => modal!.classList.add('open'));
    closeBtn!.focus({ preventScroll: true });
  }

  function closeModal(): void {
    if (modal!.hidden) return;
    modal!.classList.remove('open');
    window.setTimeout(() => {
      if (!modal!.classList.contains('open')) modal!.hidden = true;
    }, 180);
    lastFocus?.focus({ preventScroll: true });
  }

  installBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    if (isStandaloneDisplay()) {
      installBtn.hidden = true;
      return;
    }

    if (deferredPrompt) {
      const promptEvent = deferredPrompt;
      deferredPrompt = null;
      installBtn.classList.remove('prompt-ready');
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice.outcome === 'accepted') {
          installBtn.hidden = true;
        }
      } catch {
        openModal();
      }
      return;
    }

    openModal();
  });

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModal();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        e.preventDefault();
        closeModal();
      }
    },
    true,
  );

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    installBtn.classList.add('prompt-ready');
    installBtn.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installBtn.classList.remove('prompt-ready');
    installBtn.hidden = true;
    closeModal();
  });

  window.matchMedia?.('(display-mode: standalone)').addEventListener?.('change', syncInstalledState);

  // The install button lives in the main menu; keep it hidden when launched as an installed app.
  syncInstalledState();
}

export function setupPwa(): void {
  registerServiceWorker();
  setupInstallUi();
}
