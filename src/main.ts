import { Game } from './core/Game';

/**
 * TYNDALL — Application Entry Point
 * Bootstraps the game instance, catches unhandled exceptions, and mounts to DOM.
 */
async function bootstrap(): Promise<void> {
  const game = new Game();

  try {
    await game.initialize('game-canvas-container');
    game.start();

    // Attach to global window for debugging and automated verification
    (window as any).__TYNDALL_GAME__ = game;
  } catch (error: any) {
    console.error('[TYNDALL] Fatal bootstrap error:', error);
    const modal = document.getElementById('error-modal');
    const msg = document.getElementById('error-message');
    if (modal && msg) {
      modal.style.display = 'block';
      msg.textContent = error?.message || String(error);
    }
  }
}

// Start application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
