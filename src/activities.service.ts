import { Injectable, NotFoundException } from '@nestjs/common';

export interface Activity {
  id: string;
  name: string;
  description: string;
  schedule: string;
  cost: string;
  instructor: string;
  registrationTitle: string;
  instructorEmail: string;
  instructorPhone?: string;
}

const activities: Activity[] = [
  {
    id: 'tai-chi', name: 'טאי צ\'י', description: "שמי ניר אני לומד טאי צ'י משנת 1996 במרכז הישראלי לטאי צ'י. חבר ומדריך במרכז הישראלי לטאי צ'י משנת 2009. מה זה טאי צ'י?  טאי צ'י זו אמנות לחימה סינית (קונג פו) שמקורותיה במדרשי הזן. למה ללמוד טאי צ'י? ו דרך שמפתחת תנועתיות אצל האדם, מלמדת מהי הרמוניה, מלמדת שחרור וענווה יחד עם חוזק פנימי וכוח מתפרץ. למי זה מתאים? לאנשים מעל גיל 18. למי שמחפש הרמוניה בחיים. למי שמעוניין לשפר יציבה ולשפר את היכולות הקוגניטיביות באמצעות עבודה בזוגות", schedule: 'יום ראשון 20:00',
    cost: '100 ש"ח לחודש', instructor: 'ניר וייס (קשת)',
    registrationTitle: 'רישום לחוג',
    instructorEmail: 'Nirweiss.nw@gmail.com',
    instructorPhone: '054-6480497',
  },
  {
    id: 'dungeons-and-dragons', name: 'מבוכים ודרקונים',
    description: 'בחוג מבוכים ודרקונים הילדים יוצרים דמויות משלהם ויוצאים יחד להרפתקאות בעולמות קסומים, מתמודדים עם אתגרים, פותרים תעלומות ופוגשים יצורים מופלאים. באמצעות המשחק הילדים מפתחים את הדמיון, היצירתיות, הביטחון העצמי, החשיבה האסטרטגית והיכולת לעבוד בשיתוף פעולה. החוג מתאים לשחקנים מתחילים ומנוסים כאחד.',
    schedule: 'יום ראשון, 16:30–17:30 – כיתות ב׳–ה׳, בהדרכת רוני. יום שלישי, 16:30–17:30 – כיתות ו׳–ח׳, בהדרכת אוליבר.',
    cost: '325 ש"ח לחודש, שיעור ניסיון ראשון בחינם', instructor: 'דני סגל (לוטוס)', registrationTitle: 'רישום לחוג', instructorEmail: 'danys2001@gmail.com',
    instructorPhone: '054-2551415',
  },
  {
    id: 'yoga-tevel', name: 'יוגה עם תבל',
    description: 'חיבור אישי של מעל 15 שנים בדרך היוגה ורצון להעביר את יתרונות היוגה לכולן/ם. המטרה היא להעניק לכל מתרגל ומתרגלת כלים לאורח חיים בריא יותר ולגוף חזק ועמיד. אשטנגה מסורתית לכל הרמות, ויניאסה רכה וגם ויניאסה דינאמית. התרגול נעשה מתוך הקשבה לגוף, לנשימה ולתודעה.',
    schedule: 'יום חמישי 18:30–19:30',
    cost: '40 ש"ח לשיעור', instructor: 'תבל בן נעים (אדמה)', registrationTitle: 'רישום לחוג', instructorEmail: 'tevelbn84@gmail.com',
    instructorPhone: '052-4336375',
  },
  {
    id: 'yoga-yael', name: 'יוגה עם יעל',
    description: '​הזמנה חמה לקחת שעה לעצמכם, ממש כאן בבית הספר. תרגול ויניאסה ואשטנגה קשוב, זורם ומחזק, שמתאים לכולם - מהצעד הראשון על המזרן ועד למתרגלים מנוסים. מקום לנשום, להשתחרר ולמלא מצברים בתוך השגרה. פשוט לבוא כמו שאתם, לתרגל ולהרגיש טוב.',
    schedule: 'יום שלישי 20:15-21:15',
    cost: '40 ש"ח לשיעור', instructor: 'יעל בלום קשת (חמנייה)', registrationTitle: 'רישום לחוג', instructorEmail: 'Byaeli@gmail.com',
    instructorPhone: '054-2428093',
  },
  {
    id: 'running', name: 'אימוני ריצה למתחילים ומתקדמים',
    description: 'בעל ניסיון של 35 שנה כספורטאי פעיל ו-20 שנה כמאמן מוסמך. את דרכי התחלתי בעולם השחייה והטריאתלון, שם גם אימנתי קבוצות תחרותיות ולימדתי שחייה במשך שנים רבות. בעשור האחרון אני מאמן קבוצת ריצה חברתית בירושלים, וממשיך לרוץ בעצמי את כל המרחקים – מהקצרים ועד למרתון. אני מאמין בתהליך המבוסס על סבלנות, התמדה וראייה לטווח ארוך, מתוך מטרה להפוך את הריצה לחלק בלתי נפרד משגרת החיים של כל מתאמן.',
    schedule: 'יום רביעי 19:00',
    cost: 'ללא עלות כרגע', instructor: 'ערן דרקסלר (אדמה)', registrationTitle: 'רישום לחוג', instructorEmail: 'eran.drachsler@gmail.com',
    instructorPhone: '052-3848221',
  },
];

@Injectable()
export class ActivitiesService {
  all() { return activities; }
  find(id: string) {
    const activity = activities.find((item) => item.id === id);
    if (!activity) throw new NotFoundException('החוג לא נמצא');
    return activity;
  }
}
