/** The records the service handles. */

export interface Invoice {
  readonly number: string;
  readonly customer: string;
  /** The day the invoice was issued, as YYYY-MM-DD. */
  readonly issuedOn: string;
  readonly amountCents: number;
}
