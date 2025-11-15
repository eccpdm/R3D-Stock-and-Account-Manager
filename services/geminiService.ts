import { Client } from '../types';

interface ParsedInvoiceData {
  clientName: string;
  lineItems: any[];
}

// AI functionality has been disabled as per user request.
export const parseInvoicePrompt = async (prompt: string, clients: Client[]): Promise<ParsedInvoiceData | null> => {
  console.warn("AI invoice parsing is disabled.");
  return Promise.resolve(null);
};
