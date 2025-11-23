import { UserModel } from './user-model';
export class MonthlyReportModel {

    id: any;
    title: any;
    notes: any;
    positives: any;
    negatives: any;
    procedures: any;
    createDate: any;
    monthId: any;
    monthName: any;
    yearName: any;
    branchName: any;
    userName: any;
    branchId: any;
    userId: any;
    userIds: any;
    users: UserModel[] = [];
}
