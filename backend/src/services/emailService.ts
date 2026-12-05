export class EmailService {
  public async send(to: string, template: string, data: Record<string, unknown>): Promise<void> {
    console.log(`[EMAIL] to: ${to} | template: ${template}`, data);
  }
}

export const emailService = new EmailService();
