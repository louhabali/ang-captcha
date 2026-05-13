import { CaptchaImage, getRandomImages } from "./CaptchaImage";

export class State {
  public levels: Level[];

  constructor(
    public level: number = 1,
    public scores: Map<string, string> = new Map(),
    public isDone: boolean = false,
    public isStarted: boolean = false,
    levels?: Level[]
  ) {
    if (levels && levels.length === 3) {
      this.levels = levels;
    } else {
      this.levels = [
        new Level(1, ''),
        new Level(2, ''),
        new Level(3, ''),
      ];
    }
  }

  public toJSON() {
    return {
      level: this.level,
      isStarted: this.isStarted,
      scores: Array.from(this.scores.entries()),
      isDone: this.isDone,
      levels: this.levels.map(lvl => ({
        n: lvl.n,
        input: lvl.input,
        solution: lvl.solution,
        problem: lvl.problem,
        numberOfAttempts: lvl.numberOfAttempts,
        isPassed: lvl.isPassed,
        captchaImages: lvl.captchaImages?.map(img => ({
          url: img.url,
          type: img.type,
          selected: img.selected
        }))
      }))
    };
  }



  public static fromJSON(json: any): State {
    const level = typeof json?.level === 'number' ? json.level : 1;
    const isStarted = typeof json?.isStarted === 'boolean' ? json.isStarted : false; // <-- added here
    const scores = Array.isArray(json?.scores) ? new Map(json.scores) : new Map();
    const isDone = typeof json?.isDone === 'boolean' ? json.isDone : false;

    const levels: Level[] = Array.isArray(json?.levels)
      ? json.levels.map((l: any) =>
        new Level(
          l.n,
          l.input ?? '',
          l.solution ?? '',
          l.problem ?? '',
          typeof l.numberOfAttempts === 'number' ? l.numberOfAttempts : 0,
          !!l.isPassed,
          l.captchaImages ?? []
        )
      )
      : [
        new Level(1, ''),
        new Level(2, ''),
        new Level(3, ''),
      ];

    return new State(level, scores, isDone, isStarted, levels); 
  }


}

export class Level {
  constructor(
    public n: number,
    public input: string,
    public solution: string = '',
    public problem: string = '',
    public numberOfAttempts: number = 0,
    public isPassed: boolean = false,
    public captchaImages: CaptchaImage[] = []
  ) {
    if (n == 3 && captchaImages.length === 0) {
      this.captchaImages = getRandomImages();
    }
    if (!this.solution && !this.problem) {
      this.generateChallenge();
    }
  }

  private generateChallenge() {
    if (this.n === 1) {
      this.solution = this.randomString(5);
      this.problem = this.solution;
    } else if (this.n === 2) {
      const { problem, solution } = this.randomMathExpression();
      this.problem = problem;
      this.solution = solution.toString();
    }
  }

  public isCorrect(): boolean {
    if (this.n === 3) {
      return this.captchaImages.every(img => {
        if (img.selected && img.type === 'jerry') return false;
        if (!img.selected && img.type === 'tom') return false;
        return true;
      });

    }
    return this.input === this.solution;

  }


  public incrementAttempts() {
    this.numberOfAttempts++;
  }

  public reset() {
    this.input = '';
    this.numberOfAttempts = 0;
    this.isPassed = false;
    this.captchaImages = getRandomImages();
    this.generateChallenge();
  }

  private randomString(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private randomMathExpression(): { problem: string; solution: number } {
    const operators = ['+', '-', '*', '/'] as const;

    const num1 = Math.floor(Math.random() * 9) + 1;
    const num2 = Math.floor(Math.random() * 9) + 1;
    const op = operators[Math.floor(Math.random() * operators.length)];

    let solution!: number;

    switch (op) {
      case '+': solution = num1 + num2; break;
      case '-': solution = num1 - num2; break;
      case '*': solution = num1 * num2; break;
      case '/': solution = Math.floor(num1 / num2); break;
    }

    return {
      problem: `${num1} ${op} ${num2}`,
      solution
    };
  }

  public getInstruction(): string {
    switch (this.n) {
      case 1:
        return 'Copy the text shown in the captcha';
      case 2:
        return 'Solve the math expression';
      case 3:
        return 'Select all Tom cats';
      default:
        return 'No instruction available';
    }
  }

}
