import { LnkNewStudentReport } from "./lnk-new-student-report";

export class NewAttendanceSheet {
    id: any;
    title: any;
    monthId: any;
    branchId: any;
    userId: any;
    createDate: any;
    notes:any
    lnkNewStudentReport: LnkNewStudentReport[] = [];
}
