/**
 * TYNDALL — RegionalPuzzleNetwork
 * Orchestrates multi-biome optical puzzle networks, connecting regional optical
 * conduits across all 5 biomes to the master planetary synthesis graph.
 */

import { PuzzleGraph } from '../puzzles/PuzzleGraph';
import { BiomeType } from '../../world/streaming/WorldMap';

export interface RegionalPuzzle {
  id: string;
  biome: BiomeType;
  title: string;
  graph: PuzzleGraph;
  isSolved: boolean;
}

export class RegionalPuzzleNetwork {
  private _puzzles: Map<string, RegionalPuzzle> = new Map();
  private _onPuzzleSolved: ((puzzle: RegionalPuzzle) => void) | null = null;

  constructor() {
    this._initRegionalPuzzles();
  }

  private _initRegionalPuzzles(): void {
    const list = [
      { id: 'PUZZLE_VEIL_FOREST_CANOPY', biome: BiomeType.VEIL_FOREST, title: 'Veil Forest Root Nexus' },
      { id: 'PUZZLE_GLASS_DESERT_MIRAGE', biome: BiomeType.GLASS_DESERT, title: 'Glass Desert Mirage Array' },
      { id: 'PUZZLE_DROWNED_CITY_ALTAR', biome: BiomeType.DROWNED_CITY, title: 'Drowned City Cathedral Altar' },
      { id: 'PUZZLE_BLACK_MOUNTAIN_FISSURE', biome: BiomeType.BLACK_MOUNTAIN, title: 'Black Mountain Obsidian Conduits' },
      { id: 'PUZZLE_AETHER_SPECTRUM', biome: BiomeType.AETHER, title: 'The Aether Planetary Rings' }
    ];

    for (const p of list) {
      const graph = new PuzzleGraph(p.id, p.title, `Regional optical circuit for ${p.biome}`);
      this._puzzles.set(p.id, {
        id: p.id,
        biome: p.biome,
        title: p.title,
        graph,
        isSolved: false
      });
    }
  }

  public getPuzzle(id: string): RegionalPuzzle | undefined {
    return this._puzzles.get(id);
  }

  public solvePuzzle(id: string): boolean {
    const p = this._puzzles.get(id);
    if (p && !p.isSolved) {
      p.isSolved = true;
      p.graph.isSolved = true;
      console.log(`[RegionalPuzzleNetwork] Regional puzzle SOLVED: ${p.title} (${p.biome})`);
      if (this._onPuzzleSolved) {
        this._onPuzzleSolved(p);
      }
      return true;
    }
    return false;
  }

  public get solvedCount(): number {
    let count = 0;
    for (const p of this._puzzles.values()) {
      if (p.isSolved) count++;
    }
    return count;
  }

  public setOnPuzzleSolved(cb: (puzzle: RegionalPuzzle) => void): void {
    this._onPuzzleSolved = cb;
  }
}
