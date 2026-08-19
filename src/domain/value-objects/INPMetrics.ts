export interface INPMetricsProps {
  inputDelay: number;
  processingDuration: number;
  presentationDelay: number;
}

export class INPMetrics {
  private readonly inputDelay: number;
  private readonly processingDuration: number;
  private readonly presentationDelay: number;

  constructor({
    inputDelay,
    processingDuration,
    presentationDelay,
  }: INPMetricsProps) {
    if (inputDelay < 0) {
      throw new Error('Input delay cannot be negative.');
    }

    if (processingDuration < 0) {
      throw new Error('Processing duration cannot be negative.');
    }

    if (presentationDelay < 0) {
      throw new Error('Presentation delay cannot be negative.');
    }

    this.inputDelay = inputDelay;
    this.processingDuration = processingDuration;
    this.presentationDelay = presentationDelay;
  }

  public getInputDelay(): number {
    return this.inputDelay;
  }

  public getProcessingDuration(): number {
    return this.processingDuration;
  }

  public getPresentationDelay(): number {
    return this.presentationDelay;
  }

  public getTotal(): number {
    return (
      this.inputDelay +
      this.processingDuration +
      this.presentationDelay
    );
  }

  public isGood(): boolean {
    return this.getTotal() < 200;
  }

  public isPoor(): boolean {
    return this.getTotal() > 500;
  }

  public getRating(): 'good' | 'needs-improvement' | 'poor' {
    const total = this.getTotal();

    if (total < 200) {
      return 'good';
    }

    if (total <= 500) {
      return 'needs-improvement';
    }

    return 'poor';
  }
}