import { CaptchaImage, getRandomImages } from "./CaptchaImage";

export class State {
  public levels: Level[];

  constructor(
    // Current level player is on
    public level: number = 1,

    // True when all levels are completed
    public isDone: boolean = false,

    // True when game has started
    public isStarted: boolean = false,

    // Optional existing levels (used when restoring saved state)
    levels?: Level[]
  ) {

    // If levels are provided, use them
    if (levels && levels.length === 3) {
      this.levels = levels;
    } else {

      // Otherwise create default levels
      this.levels = [
        new Level(1, ''),
        new Level(2, ''),
        new Level(3, ''),
      ];
    }
  }

  /*
   * Converts State instance into a plain JSON object.
   * Useful for:
   * - localStorage
   * - APIs
   * - database storage
   */
  public toJSON() {
    return {
      level: this.level,
      isStarted: this.isStarted,

      isDone: this.isDone,

      // Convert each level into a plain object
      levels: this.levels.map(lvl => ({
        n: lvl.n,
        input: lvl.input,
        solution: lvl.solution,
        problem: lvl.problem,
        numberOfAttempts: lvl.numberOfAttempts,
        isPassed: lvl.isPassed,

        // Convert captcha images
        captchaImages: lvl.captchaImages?.map(img => ({
          url: img.url,
          type: img.type,
          selected: img.selected
        }))
      }))
    };
  }

  /*
   * Recreates a State object from saved JSON.
   * Opposite of toJSON().
   */
  public static fromJSON(json: any): State {

    const level =
      typeof json?.level === 'number'
        ? json.level
        : 1;

    const isStarted =
      typeof json?.isStarted === 'boolean'
        ? json.isStarted
        : false;



    const isDone =
      typeof json?.isDone === 'boolean'
        ? json.isDone
        : false;

    // Restore levels
    const levels: Level[] = Array.isArray(json?.levels)
      ? json.levels.map((l: any) =>
        new Level(
          l.n,
          l.input ?? '',
          l.solution ?? '',
          l.problem ?? '',
          typeof l.numberOfAttempts === 'number'
            ? l.numberOfAttempts
            : 0,
          !!l.isPassed,
          l.captchaImages ?? []
        )
      )
      : [
        new Level(1, ''),
        new Level(2, ''),
        new Level(3, ''),
      ];

    return new State(
      level,
      isDone,
      isStarted,
      levels
    );
  }
}

/*
 * Represents a single captcha level.
 *
 * Level 1 => Text captcha
 * Level 2 => Math captcha
 * Level 3 => Image captcha
 */
export class Level {
  constructor(

    // Level number
    public n: number,

    // User answer
    public input: string,

    // Correct answer
    public solution: string = '',

    // Question shown to user
    public problem: string = '',

    // Number of failed attempts
    public numberOfAttempts: number = 0,

    // Whether level has been completed
    public isPassed: boolean = false,

    // Images used in level 3
    public captchaImages: CaptchaImage[] = []
  ) {

    // Generate image captcha if level 3
    if (n == 3 && captchaImages.length === 0) {
      this.captchaImages = getRandomImages();
    }

    // Generate challenge if none exists
    if (!this.solution && !this.problem) {
      this.generateChallenge();
    }
  }

  /*
   * Creates challenge based on level type.
   */
  private generateChallenge() {

    // Text captcha
    if (this.n === 1) {
      this.solution = this.randomString(5);
      this.problem = this.solution;
    }

    // Math captcha
    else if (this.n === 2) {
      const { problem, solution } =
        this.randomMathExpression();

      this.problem = problem;
      this.solution = solution.toString();
    }
  }

  /*
   * Checks whether the user solved the captcha.
   */
  public isCorrect(): boolean {

    // Image captcha validation
    if (this.n === 3) {

      return this.captchaImages.every(img => {

        // Jerry selected => wrong
        if (img.selected && img.type === 'jerry')
          return false;

        // Tom not selected => wrong
        if (!img.selected && img.type === 'tom')
          return false;

        return true;
      });
    }

    // Text and math captcha validation
    return this.input === this.solution;
  }

  /*
   * Increase failed attempts count.
   */
  public incrementAttempts() {
    this.numberOfAttempts++;
  }

  /*
   * Resets current level.
   * Creates a completely new challenge.
   */
  public reset() {

    this.input = '';

    this.numberOfAttempts = 0;

    this.isPassed = false;

    // New image set
    this.captchaImages = getRandomImages();

    // New challenge
    this.generateChallenge();
  }

  /*
   * Generates random string captcha.
   *
   * Example:
   * "A8cP2"
   */
  private randomString(length: number): string {

    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

    let result = '';

    for (let i = 0; i < length; i++) {

      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    return result;
  }

  /*
   * Generates random math challenge.
   *
   * Example:
   * 3 + 4 = 7
   */
  private randomMathExpression(): {
    problem: string;
    solution: number;
  } {

    const operators =
      ['+', '-', '*', '/'] as const;

    const num1 =
      Math.floor(Math.random() * 9) + 1;

    const num2 =
      Math.floor(Math.random() * 9) + 1;

    const op =
      operators[
        Math.floor(Math.random() * operators.length)
      ];

    let solution!: number;

    switch (op) {
      case '+':
        solution = num1 + num2;
        break;

      case '-':
        solution = num1 - num2;
        break;

      case '*':
        solution = num1 * num2;
        break;

      case '/':
        solution = Math.floor(num1 / num2);
        break;
    }

    return {
      problem: `${num1} ${op} ${num2}`,
      solution
    };
  }

  /*
   * Returns instruction displayed to user.
   */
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