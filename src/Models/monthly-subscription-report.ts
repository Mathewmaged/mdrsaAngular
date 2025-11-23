import { MonthlySubscriptionStudents } from './monthly-subscription-students';
export class MonthlySubscriptionReport {
    title: any;
    id:any;
    branchId: any;
    userId: any;
    createDate: any;
    notes:any;
    studentAffairsCheck:any = false;
    accountantCheck:any = false;
    adminCheck:any = false;
    studentsMonthlySubscription: MonthlySubscriptionStudents[] = [];
}
