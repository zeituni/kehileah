import { Body, Controller, Get, Param, Post, Query, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { ActivitiesService } from './activities.service';
import { MailService } from './mail.service';

const classes = ['א1', 'א2', 'חמנייה', 'פלג', 'אדמה', 'שקד', 'לוטוס', 'תלתן', 'ערבה', 'אופק', 'צבעוני', 'יער', 'קשת'];

@Controller()
export class ActivitiesController {
  constructor(private readonly activities: ActivitiesService, private readonly mail: MailService) {}

  @Get('kehilea-activities')
  @Render('activities')
  home(@Query('registered') registered?: string) { return { activities: this.activities.all(), query: { registered } }; }

  @Get('register/:id')
  @Render('register')
  registration(@Param('id') id: string) { return { activity: this.activities.find(id), classes }; }

  @Post('register/:id')
  async submit(@Param('id') id: string, @Body() body: Record<string, string>, @Res() res: Response) {
    const activity = this.activities.find(id);
    const data = {
      name: (body.name || '').trim(),
      email: (body.email || '').trim(),
      phone: (body.phone || '').trim(),
      className: (body.className || '').trim(),
    };
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
    if (!data.name || !data.phone || !emailOk || !classes.includes(data.className)) {
      return res.status(400).render('register', { activity, classes, error: 'יש למלא את כל השדות בפרטים תקינים.', values: data });
    }
    await this.mail.sendRegistration(activity, data);
    return res.redirect('/kehilea-activities?registered=1');
  }
}



