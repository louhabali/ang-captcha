import { Injectable } from "@angular/core";
import { Level, State } from "../models/state";

@Injectable({
  providedIn: 'root',
})
export class StateService {
  private readonly maxLevel = 3;
  private readonly storageKey = 'appState';
  private state: State;

  constructor() {
    this.state = this.loadStateSafely();
  }

  // SAFE LOADING
  private loadStateSafely(): State {
    try {
      const raw = localStorage.getItem(this.storageKey);

      if (!raw) {
        const fresh = new State();
        this.saveState(fresh);
        return fresh;
      }

      const parsed = JSON.parse(raw);
      return State.fromJSON(parsed);

    } catch (error) {
      console.error('State corrupted. Resetting...', error);

      // Remove broken data
      localStorage.removeItem(this.storageKey);

      // Create fresh state
      const fresh = new State();
      this.saveState(fresh);
      return fresh;
    }
  }

  public saveState(state: State = this.state): void {
    localStorage.setItem(this.storageKey, JSON.stringify(state.toJSON()));
  }

  public isMaxLevel(): boolean {
    return this.state.level >= this.maxLevel;
  }

  public getMaxLevel(): number {
    return this.maxLevel;
  }

  // ---------- LEVEL METHODS ----------

  public getCurrentLevel(): Level {
    return this.state.levels[this.state.level - 1];
  }

  public getLevelSolution(n: number): string {
    return this.state.levels[n - 1].solution;
  }

  public getLevelProblem(n: number): string {
    return this.state.levels[n - 1].problem;
  }

  public getLevel(): number {
    return this.state.level;
  }

  public getLevelByIndex(n: number): Level {
    return this.state.levels[n - 1];
  }

  public resetLevel(): void {
    this.state.level = 1;
    this.state.isDone = false;
    this.state.isStarted = false;
    this.state.scores.clear();
    for (let lvl of this.state.levels) {
      lvl.reset();
    }
    this.saveState();
  }

  public increaseLevel(): void {
    if (this.state.level < this.maxLevel) {
      this.state.level++;
      this.saveState();
    }
  }

  public start() {
    this.state.isStarted = true;
    this.saveState();
  }

  public decreaseLevel(): void {
    if (this.state.level > 1) {
      this.state.level--;
      this.saveState();
    }
  }
  public markAsDone(): void {
    this.state.isDone = true;
    this.saveState();
  }

  public isDone(): boolean {
    return this.state.isDone;
  }

  public getState(): State {
    return this.state;
  }

  // ---------- SCORES METHODS ----------

  public getProgressPercentage(): number {
    return (this.state.level / this.maxLevel) * 100;
  }


  public setScore(level: string, score: string): void {
    this.state.scores.set(level, score);
    this.saveState();
  }

  public getScore(level: string): string | undefined {
    return this.state.scores.get(level);
  }

  public getAllScores(): Map<string, string> {
    return this.state.scores;
  }

  public clearScores(): void {
    this.state.scores.clear();
    this.saveState();
  }
}
