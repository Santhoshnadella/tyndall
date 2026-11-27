import { describe, it, expect } from 'vitest';
import { PauseSettingsMenu, REALM_TELEPORTS } from '../../src/ui/PauseSettingsMenu';
import { QualityProfileManager } from '../../src/engine/optimization/QualityProfileManager';
import { AccessibilitySettingsManager } from '../../src/engine/optimization/AccessibilitySettingsManager';

describe('PauseSettingsMenu (REVAMP-06)', () => {
  it('initializes closed, toggles cleanly, and defines all 5 realm fast-travel targets', () => {
    const qm = new QualityProfileManager(null);
    const am = new AccessibilitySettingsManager();
    const menu = new PauseSettingsMenu(qm, am, null);

    expect(menu.isOpen).toBe(false);
    menu.open();
    expect(menu.isOpen).toBe(true);
    menu.toggle();
    expect(menu.isOpen).toBe(false);

    expect(REALM_TELEPORTS.length).toBe(5);
    expect(REALM_TELEPORTS.map((r) => r.id)).toEqual([
      'VEIL_FOREST',
      'GLASS_DESERT',
      'DROWNED_CITY',
      'BLACK_MOUNTAIN',
      'AETHER',
    ]);

    menu.dispose();
  });
});
