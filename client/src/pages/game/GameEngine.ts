export type EmotionType = "panic" | "fear" | "fomo" | "greed" | "stable";

export interface Tile {
  id: string;
  emotion: EmotionType;
  x: number;
  y: number;
  isActive: boolean;
}

export interface GameState {
  score: number;
  timer: number;
  gameActive: boolean;
  tiles: Tile[];
  currentCombo: number;
  totalMoves: number;
  panicClicks: number;
  fomoChoices: number;
  greedChoices: number;
  freezeMoments: number;
  stabilityMoves: number;
  reactionTimes: number[];
}

const GRID_SIZE = 4;
const GAME_DURATION = 35;
const TILE_UPDATE_INTERVAL = 600;

const emotionWeights = {
  panic: -50,
  fear: -30,
  fomo: -40,
  greed: -25,
  stable: 100
};

export class GameEngine {
  private state: GameState;
  private lastTileUpdate: number = 0;
  private lastClickTime: number = Date.now();

  constructor() {
    this.state = this.initializeGame();
  }

  private initializeGame(): GameState {
    const tiles: Tile[] = [];
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
      tiles.push({
        id: `tile-${i}`,
        emotion: this.randomEmotion(),
        x: i % GRID_SIZE,
        y: Math.floor(i / GRID_SIZE),
        isActive: false
      });
    }

    return {
      score: 0,
      timer: GAME_DURATION,
      gameActive: true,
      tiles,
      currentCombo: 0,
      totalMoves: 0,
      panicClicks: 0,
      fomoChoices: 0,
      greedChoices: 0,
      freezeMoments: 0,
      stabilityMoves: 0,
      reactionTimes: []
    };
  }

  private randomEmotion(): EmotionType {
    const emotions: EmotionType[] = ["panic", "fear", "fomo", "greed", "stable"];
    const weights = [20, 25, 22, 18, 15];
    const random = Math.random() * 100;
    let sum = 0;

    for (let i = 0; i < emotions.length; i++) {
      sum += weights[i];
      if (random < sum) return emotions[i];
    }
    return "stable";
  }

  public update(deltaTime: number): GameState {
    if (!this.state.gameActive) return this.state;

    this.state.timer -= deltaTime;
    if (this.state.timer <= 0) {
      this.state.gameActive = false;
      this.state.timer = 0;
    }

    const now = Date.now();
    if (now - this.lastTileUpdate > TILE_UPDATE_INTERVAL) {
      this.updateTiles();
      this.lastTileUpdate = now;
    }

    return this.state;
  }

  private updateTiles(): void {
    const randomTiles = Math.floor(Math.random() * 3) + 2;
    const indices = new Set<number>();

    while (indices.size < randomTiles) {
      indices.add(Math.floor(Math.random() * this.state.tiles.length));
    }

    indices.forEach(idx => {
      this.state.tiles[idx] = {
        ...this.state.tiles[idx],
        emotion: this.randomEmotion()
      };
    });
  }

  public clickTile(tileId: string): void {
    const tile = this.state.tiles.find(t => t.id === tileId);
    if (!tile) return;

    const reactionTime = Date.now() - this.lastClickTime;
    this.lastClickTime = Date.now();

    this.state.totalMoves++;
    this.state.reactionTimes.push(reactionTime);

    switch (tile.emotion) {
      case "panic":
        this.state.panicClicks++;
        this.state.score += emotionWeights.panic;
        this.state.currentCombo = 0;
        break;
      case "fear":
        this.state.score += emotionWeights.fear;
        this.state.currentCombo = 0;
        break;
      case "fomo":
        this.state.fomoChoices++;
        this.state.score += emotionWeights.fomo;
        this.state.currentCombo = 0;
        break;
      case "greed":
        this.state.greedChoices++;
        this.state.score += emotionWeights.greed;
        this.state.currentCombo = 0;
        break;
      case "stable":
        this.state.stabilityMoves++;
        this.state.score += emotionWeights.stable;
        this.state.currentCombo++;
        if (this.state.currentCombo > 1) {
          this.state.score += this.state.currentCombo * 20;
        }
        break;
    }

    this.state.score = Math.max(0, this.state.score);
  }

  public getState(): GameState {
    return this.state;
  }

  public isGameOver(): boolean {
    return !this.state.gameActive;
  }
}
