export interface Shift {
  id: string;
  logo: string;
  address: string;
  companyName: string;
  dateStartByCity: string;
  timeStartByCity: string;
  timeEndByCity: string;
  currentWorkers: number;
  planWorkers: number;
  workTypes: string;
  priceWorker: number;
  customerFeedbacksCount: number;
  customerRating: number;
}

export interface ShiftDetails extends Shift {
  id: string;
  description?: string;
  requirements?: string;
  benefits?: string;
  contactInfo?: string;
}
