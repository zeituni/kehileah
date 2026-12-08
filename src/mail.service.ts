import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { Activity } from './activities.service';
import { log } from 'console';

@Injectable()
export class MailService {
  async sendRegistration(activity: Activity, data: { name: string; email: string; phone: string; className: string }) {
    log('Preparing to send registration email for ', activity.instructorEmail, 'via mail service', process.env.SMTP_HOST, 'with user', process.env.SMTP_USER);
    if (!activity.instructorEmail || !process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      throw new ServiceUnavailableException('שירות שליחת הדוא״ל עדיין אינו מוגדר');
    }
    log('Sending registration email to', activity.instructorEmail, 'for activity', activity.name);
    let transport: nodemailer.Transporter;
    try {
      transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
    } catch (error) {
      console.error('Failed to create SMTP transport', error);
      throw new ServiceUnavailableException('Unable to configure email service');
    }
    log('SMTP transport created with host', process.env.SMTP_HOST, 'and user', process.env.SMTP_USER);
    const lines = [
      `רישום חדש לחוג: ${activity.name}`,
      `שם: ${data.name}`,
      `דוא״ל: ${data.email}`,
      `טלפון: ${data.phone}`,
      `כיתה: ${data.className}`,
    ];
    await transport.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: activity.instructorEmail,
      replyTo: data.email,
      subject: `${activity.registrationTitle}: ${activity.name}`,
      text: lines.join('\n'),
    });

    const instructorPhone = activity.instructorPhone || 'לא צוין מספר טלפון';
    const confirmationLines = [
      `תודה שנרשמת לחוג ${activity.name}`,
      `לפרטים נוספים ניתן ליצור קשר עם מפעיל החוג ${activity.instructor} טלפון -  ${instructorPhone}`,
    ];
    await transport.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: data.email,
      replyTo: activity.instructorEmail,
      subject: `רישום לחוג ${activity.name}`,
      text: confirmationLines.join('\n'),
    });
  }
}
