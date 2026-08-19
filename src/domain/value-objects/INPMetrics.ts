export interface INPMetricsProps {
  interactionId: string;
  interactionType: string;
  inputDelay: number;
  processingDuration: number;
  presentationDelay: number;
  timestamp: number;
}

const INP_THRESHOLD_MS = 200;

export class INPMetrics {
  private readonly interactionId: string;
  private readonly interactionType: string;
  private readonly inputDelay: number;
  private readonly processingDuration: number;
  private readonly presentationDelay: number;
  private readonly timestamp: number;

  constructor(props: INPMetricsProps) {
    this.interactionId = props.interactionId;
    this.interactionType = props.interactionType;
    this.inputDelay = Math.max(0, props.inputDelay);
    this.processingDuration = Math.max(0, props.processingDuration);
    this.presentationDelay = Math.max(0, props.presentationDelay);
    this.timestamp = props.timestamp;
  }

  getTotal(): number {
    return this.inputDelay + this.processingDuration + this.presentationDelay;
  }

  isWithinBudget(): boolean {
    return this.getTotal() <= INP_THRESHOLD_MS;
  }

  getInteractionId(): string { return this.interactionId; }
  getInteractionType(): string { return this.interactionType; }
  getInputDelay(): number { return this.inputDelay; }
  getProcessingDuration(): number { return this.processingDuration; }
  getPresentationDelay(): number { return this.presentationDelay; }
  getTimestamp(): number { return this.timestamp; }

  toJSON() {
    return {
      interactionId: this.interactionId,
      interactionType: this.interactionType,
      inputDelay: Number(this.inputDelay.toFixed(2)),
      processingDuration: Number(this.processingDuration.toFixed(2)),
      presentationDelay: Number(this.presentationDelay.toFixed(2)),
      total: Number(this.getTotal().toFixed(2)),
      withinBudget: this.isWithinBudget(),
      timestamp: this.timestamp,
    };
  }
}