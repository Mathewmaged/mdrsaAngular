import { INavData } from '@coreui/angular';

export const navItems: INavData[] =
  [
    // {
    //   name: 'Dashboard',
    //   url: '/dashboard',
    //   iconComponent: { name: 'cil-speedometer' },
    //   badge: {
    //     color: 'info',
    //     text: 'NEW'
    //   }
    // },
    // {
    //   title: true,
    //   name: 'Theme'
    // },
    // {
    //   name: 'Colors',
    //   url: '/theme/colors',
    //   iconComponent: { name: 'cil-drop' }
    // },
    // {
    //   name: 'Typography',
    //   url: '/theme/typography',
    //   linkProps: { fragment: 'someAnchor' },
    //   iconComponent: { name: 'cil-pencil' }
    // },
    {
      name: 'المكونات',
      title: true
    },
    {
      name: 'الفروع',
      url: '/branches',
      iconComponent: { name: 'cil-speedometer' },
      children: [
        {
          name: 'الفروع',
          url: '/branches/branchList'
        },
        {
          name: 'اضافة فرع',
          url: '/branches/addBranch'
        }
      ]
    },
    {
      name: 'تقرير ادارة الاشراف الشهري',
      url: '/mainHead',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'التقرير الشهري للطلاب الجدد',
          url: '/mainHead/finalNewStudentReportList'
        },
        {
          name: 'التقرير الشهري للطلاب المنقطعين',
          url: '/mainHead/finalAbrbtionStudentReportList'
        },
        {
          name: 'التقرير الشهري للطلاب ختمة الاجزاء',
          url: '/mainHead/finalEnddedPartSheetListComponent'
        },
        {
          name: 'التقرير الشهري للاجتماع الشهري',
          url: '/mainHead/finalMonthlyReportSheetListComponent'
        },
        {
          name: 'التقرير الشهري لتقييم الشهري للمعلمات',
          url: '/mainHead/FinalMonthlyEvaluationReportListComponent'
        },
      ]
    },
    {
      name: 'الإشراف',
      url: '/Head',
      iconComponent: { name: 'cil-layers' },
      children: [
        // {
        //   name: 'قائمة انتظار التسميع',
        //   url: '/Head/waittingList'
        // },
        {
          name: 'تقرير الطلاب المنقطعين',
          url: '/Head/abrbtionStudentReportList'
        },
        {
          name: 'تقرير الطلاب الجدد',
          url: '/Head/newStudentReportList'
        },
        {
          name: 'تقرير الطلاب ختمة الاجزاء',
          url: '/Head/enddedPartSheetListComponent'
        },
        // {
        //   name: 'الطلاب ختمة الاجزاء',
        //   url: '/Head/SavedPartSheetListComponent'
        // },
        {
          name: 'تقرير الاجتماع الشهري',
          url: '/Head/MonthlyReportSheetListComponent'
        },
        {
          name: 'تقرير التقييم الشهري للمعلمات',
          url: '/Head/MonthlyEvaluationReportListComponent'
        }
      ]
    },
    {
      name: 'الفصول',
      url: '/studentClass',
      iconComponent: { name: 'cil-pencil' },
      children: [
        {
          name: 'اضافة فصل',
          url: '/studentClass/addClass'
        },
        {
          name: 'الفصول',
          url: '/studentClass/ClassList'
        }
      ]
    },
    {
      name: 'اشتراكات شهرية',
      url: '/Subscriptions',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'اضافة اشتراكات شهرية',
          url: '/Subscriptions/addSubscriptions'
        },
        {
          name: 'عرض اشتراكات شهرية',
          url: '/Subscriptions/listSubscriptions'
        },
        {
          name: 'عرض اجمالي الاشتراكات',
          url: '/Subscriptions/listTotalSubscriptions'
        }
      ]
    },
    {
      name: 'مصاريف يومية',
      url: '/Expenses',
      iconComponent: { name: 'cil-calculator' },
      children: [
        {
          name: 'اضافة مصاريف يومية',
          url: '/Expenses/addExpenses'
        },
        {
          name: 'عرض مصاريف يومية',
          url: '/Expenses/listExpenses'
        }
      ]
    },
    {
      name: 'المستخدمين',
      url: '/users',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'المستخدمين',
          url: '/users/usersList'
        },
        {
          name: 'اضافة مستخدم',
          url: '/users/addUser'
        }
      ]
    },
    {
      name: 'حضور الموظفين',
      url: '/userAttendance',
      iconComponent: { name: 'cil-bell' },
      children: [
        {
          name: 'تسجيل حضور الموظفين',
          url: '/userAttendance/addUserAttendance'
        },
        {
          name: 'كشف حضور الموظفين',
          url: '/userAttendance/UserAttendanceList'
        }
      ]
    },
    {
      name: 'الطلاب',
      url: '/students',
      iconComponent: { name: 'cil-star' },
      children: [
        {
          name: 'اضافة طالب',
          url: '/students/addStudent'
        },
        {
          name: 'تسجيل حضور الطلاب',
          url: '/students/attendance'
        },
        {
          name: 'جميع الطلاب',
          url: '/students/allStudents'
        }
      ]
    },
    {
      name: 'السجلات',
      url: '/logs',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'المصروفات',
          url: '/logs/expenseLogs'
        },
        {
          name: 'الطلاب',
          url: '/logs/studentLogs'
        },
        {
          name: 'الاشتراكات الشهرية للطلاب',
          url: '/logs/monthlySubscriptionLogs'
        },
      ]
    },
    {
      name: 'الميديا',
      url: '/media',
      iconComponent: { name: 'cil-puzzle' },
      children: [
        {
          name: 'الاعلانات',
          url: '/media/Ads'
        },
        // {
        //   name: 'اضافة فرع',
        //   url: '/branches/addBranch'
        // }
      ]
    },
    // {
    //   name: 'Base',
    //   url: '/base',
    //   iconComponent: { name: 'cil-puzzle' },
    //   children: [
    //     {
    //       name: 'Accordion',
    //       url: '/base/accordion'
    //     },
    //     {
    //       name: 'Breadcrumbs',
    //       url: '/base/breadcrumbs'
    //     },
    //     {
    //       name: 'Cards',
    //       url: '/base/cards'
    //     },
    //     {
    //       name: 'Carousel',
    //       url: '/base/carousel'
    //     },
    //     {
    //       name: 'Collapse',
    //       url: '/base/collapse'
    //     },
    //     {
    //       name: 'List Group',
    //       url: '/base/list-group'
    //     },
    //     {
    //       name: 'Navs & Tabs',
    //       url: '/base/navs'
    //     },
    //     {
    //       name: 'Pagination',
    //       url: '/base/pagination'
    //     },
    //     {
    //       name: 'Placeholder',
    //       url: '/base/placeholder'
    //     },
    //     {
    //       name: 'Popovers',
    //       url: '/base/popovers'
    //     },
    //     {
    //       name: 'Progress',
    //       url: '/base/progress'
    //     },
    //     {
    //       name: 'Spinners',
    //       url: '/base/spinners'
    //     },
    //     {
    //       name: 'Tables',
    //       url: '/base/tables'
    //     },
    //     {
    //       name: 'Tabs',
    //       url: '/base/tabs'
    //     },
    //     {
    //       name: 'Tooltips',
    //       url: '/base/tooltips'
    //     }
    //   ]
    // },
    // {
    //   name: 'Buttons',
    //   url: '/buttons',
    //   iconComponent: { name: 'cil-cursor' },
    //   children: [
    //     {
    //       name: 'Buttons',
    //       url: '/buttons/buttons'
    //     },
    //     {
    //       name: 'Button groups',
    //       url: '/buttons/button-groups'
    //     },
    //     {
    //       name: 'Dropdowns',
    //       url: '/buttons/dropdowns'
    //     }
    //   ]
    // },
    // {
    //   name: 'Forms',
    //   url: '/forms',
    //   iconComponent: { name: 'cil-notes' },
    //   children: [
    //     {
    //       name: 'Form Control',
    //       url: '/forms/form-control'
    //     },
    //     {
    //       name: 'Select',
    //       url: '/forms/select'
    //     },
    //     {
    //       name: 'Checks & Radios',
    //       url: '/forms/checks-radios'
    //     },
    //     {
    //       name: 'Range',
    //       url: '/forms/range'
    //     },
    //     {
    //       name: 'Input Group',
    //       url: '/forms/input-group'
    //     },
    //     {
    //       name: 'Floating Labels',
    //       url: '/forms/floating-labels'
    //     },
    //     {
    //       name: 'Layout',
    //       url: '/forms/layout'
    //     },
    //     {
    //       name: 'Validation',
    //       url: '/forms/validation'
    //     }
    //   ]
    // },
    // {
    //   name: 'Charts',
    //   url: '/charts',
    //   iconComponent: { name: 'cil-chart-pie' }
    // },
    // {
    //   name: 'Icons',
    //   iconComponent: { name: 'cil-star' },
    //   url: '/icons',
    //   children: [
    //     {
    //       name: 'CoreUI Free',
    //       url: '/icons/coreui-icons',
    //       badge: {
    //         color: 'success',
    //         text: 'FREE'
    //       }
    //     },
    //     {
    //       name: 'CoreUI Flags',
    //       url: '/icons/flags'
    //     },
    //     {
    //       name: 'CoreUI Brands',
    //       url: '/icons/brands'
    //     }
    //   ]
    // },
    // {
    //   name: 'Notifications',
    //   url: '/notifications',
    //   iconComponent: { name: 'cil-bell' },
    //   children: [
    //     {
    //       name: 'Alerts',
    //       url: '/notifications/alerts'
    //     },
    //     {
    //       name: 'Badges',
    //       url: '/notifications/badges'
    //     },
    //     {
    //       name: 'Modal',
    //       url: '/notifications/modal'
    //     },
    //     {
    //       name: 'Toast',
    //       url: '/notifications/toasts'
    //     }
    //   ]
    // },
    // {
    //   name: 'Widgets',
    //   url: '/widgets',
    //   iconComponent: { name: 'cil-calculator' },
    //   badge: {
    //     color: 'info',
    //     text: 'NEW'
    //   }
    // },
    // {
    //   title: true,
    //   name: 'Extras'
    // },
    // {
    //   name: 'Pages',
    //   url: '/login',
    //   iconComponent: { name: 'cil-star' },
    //   children: [
    //     {
    //       name: 'Login',
    //       url: '/login'
    //     },
    //     {
    //       name: 'Register',
    //       url: '/register'
    //     },
    //     {
    //       name: 'Error 404',
    //       url: '/404'
    //     },
    //     {
    //       name: 'Error 500',
    //       url: '/500'
    //     }
    //   ]
    // },
    // {
    //   title: true,
    //   name: 'Links',
    //   class: 'py-0'
    // },
    // {
    //   name: 'Docs',
    //   url: 'https://coreui.io/angular/docs/templates/installation',
    //   iconComponent: { name: 'cil-description' },
    //   attributes: { target: '_blank', class: '-text-dark' },
    //   class: 'mt-auto'
    // },
    // {
    //   name: 'Try CoreUI PRO',
    //   url: 'https://coreui.io/product/angular-dashboard-template/',
    //   iconComponent: { name: 'cil-layers' },
    //   attributes: { target: '_blank' }
    // }
  ];
export const navItemsmanager: INavData[] =
  [
    // {
    //   name: 'Dashboard',
    //   url: '/dashboard',
    //   iconComponent: { name: 'cil-speedometer' },
    //   badge: {
    //     color: 'info',
    //     text: 'NEW'
    //   }
    // },
    // {
    //   title: true,
    //   name: 'Theme'
    // },
    // {
    //   name: 'Colors',
    //   url: '/theme/colors',
    //   iconComponent: { name: 'cil-drop' }
    // },
    // {
    //   name: 'Typography',
    //   url: '/theme/typography',
    //   linkProps: { fragment: 'someAnchor' },
    //   iconComponent: { name: 'cil-pencil' }
    // },
    {
      name: 'المكونات',
      title: true
    },
    {
      name: 'الفروع',
      url: '/branches',
      iconComponent: { name: 'cil-speedometer' },
      children: [
        {
          name: 'الفروع',
          url: '/branches/branchList'
        },
        {
          name: 'اضافة فرع',
          url: '/branches/addBranch'
        }
      ]
    },
    {
      name: 'الإشراف',
      url: '/Head',
      iconComponent: { name: 'cil-layers' },
      children: [
        // {
        //   name: 'قائمة انتظار التسميع',
        //   url: '/Head/waittingList'
        // },
        {
          name: 'تقرير الطلاب المنقطعين',
          url: '/Head/abrbtionStudentReportList'
        },
        {
          name: 'تقرير الطلاب الجدد',
          url: '/Head/newStudentReportList'
        },
        {
          name: 'تقرير الطلاب ختمة الاجزاء',
          url: '/Head/enddedPartSheetListComponent'
        },
        // {
        //   name: 'الطلاب ختمة الاجزاء',
        //   url: '/Head/SavedPartSheetListComponent'
        // },
        {
          name: 'تقرير الاجتماع الشهري',
          url: '/Head/MonthlyReportSheetListComponent'
        },
        {
          name: 'تقرير التقييم الشهري للمعلمات',
          url: '/Head/MonthlyEvaluationReportListComponent'
        }
      ]
    },
    {
      name: 'الفصول',
      url: '/studentClass',
      iconComponent: { name: 'cil-pencil' },
      children: [
        {
          name: 'اضافة فصل',
          url: '/studentClass/addClass'
        },
        {
          name: 'الفصول',
          url: '/studentClass/ClassList'
        }
      ]
    },
    {
      name: 'اشتراكات شهرية',
      url: '/Subscriptions',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'اضافة اشتراكات شهرية',
          url: '/Subscriptions/addSubscriptions'
        },
        {
          name: 'عرض اشتراكات شهرية',
          url: '/Subscriptions/listSubscriptions'
        },
        {
          name: 'عرض اجمالي الاشتراكات',
          url: '/Subscriptions/listTotalSubscriptions'
        }
      ]
    },
    {
      name: 'مصاريف يومية',
      url: '/Expenses',
      iconComponent: { name: 'cil-calculator' },
      children: [
        {
          name: 'اضافة مصاريف يومية',
          url: '/Expenses/addExpenses'
        },
        {
          name: 'عرض مصاريف يومية',
          url: '/Expenses/listExpenses'
        }
      ]
    },
    {
      name: 'المستخدمين',
      url: '/users',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'المستخدمين',
          url: '/users/usersList'
        },
        {
          name: 'اضافة مستخدم',
          url: '/users/addUser'
        }
      ]
    },
    {
      name: 'حضور الموظفين',
      url: '/userAttendance',
      iconComponent: { name: 'cil-bell' },
      children: [
        {
          name: 'تسجيل حضور الموظفين',
          url: '/userAttendance/addUserAttendance'
        },
        {
          name: 'كشف حضور الموظفين',
          url: '/userAttendance/UserAttendanceList'
        }
      ]
    },
    {
      name: 'الطلاب',
      url: '/students',
      iconComponent: { name: 'cil-star' },
      children: [
        {
          name: 'اضافة طالب',
          url: '/students/addStudent'
        },
        {
          name: 'تسجيل حضور الطلاب',
          url: '/students/attendance'
        },
        {
          name: 'جميع الطلاب',
          url: '/students/allStudents'
        }
      ]
    },

    // {
    //   name: 'Base',
    //   url: '/base',
    //   iconComponent: { name: 'cil-puzzle' },
    //   children: [
    //     {
    //       name: 'Accordion',
    //       url: '/base/accordion'
    //     },
    //     {
    //       name: 'Breadcrumbs',
    //       url: '/base/breadcrumbs'
    //     },
    //     {
    //       name: 'Cards',
    //       url: '/base/cards'
    //     },
    //     {
    //       name: 'Carousel',
    //       url: '/base/carousel'
    //     },
    //     {
    //       name: 'Collapse',
    //       url: '/base/collapse'
    //     },
    //     {
    //       name: 'List Group',
    //       url: '/base/list-group'
    //     },
    //     {
    //       name: 'Navs & Tabs',
    //       url: '/base/navs'
    //     },
    //     {
    //       name: 'Pagination',
    //       url: '/base/pagination'
    //     },
    //     {
    //       name: 'Placeholder',
    //       url: '/base/placeholder'
    //     },
    //     {
    //       name: 'Popovers',
    //       url: '/base/popovers'
    //     },
    //     {
    //       name: 'Progress',
    //       url: '/base/progress'
    //     },
    //     {
    //       name: 'Spinners',
    //       url: '/base/spinners'
    //     },
    //     {
    //       name: 'Tables',
    //       url: '/base/tables'
    //     },
    //     {
    //       name: 'Tabs',
    //       url: '/base/tabs'
    //     },
    //     {
    //       name: 'Tooltips',
    //       url: '/base/tooltips'
    //     }
    //   ]
    // },
    // {
    //   name: 'Buttons',
    //   url: '/buttons',
    //   iconComponent: { name: 'cil-cursor' },
    //   children: [
    //     {
    //       name: 'Buttons',
    //       url: '/buttons/buttons'
    //     },
    //     {
    //       name: 'Button groups',
    //       url: '/buttons/button-groups'
    //     },
    //     {
    //       name: 'Dropdowns',
    //       url: '/buttons/dropdowns'
    //     }
    //   ]
    // },
    // {
    //   name: 'Forms',
    //   url: '/forms',
    //   iconComponent: { name: 'cil-notes' },
    //   children: [
    //     {
    //       name: 'Form Control',
    //       url: '/forms/form-control'
    //     },
    //     {
    //       name: 'Select',
    //       url: '/forms/select'
    //     },
    //     {
    //       name: 'Checks & Radios',
    //       url: '/forms/checks-radios'
    //     },
    //     {
    //       name: 'Range',
    //       url: '/forms/range'
    //     },
    //     {
    //       name: 'Input Group',
    //       url: '/forms/input-group'
    //     },
    //     {
    //       name: 'Floating Labels',
    //       url: '/forms/floating-labels'
    //     },
    //     {
    //       name: 'Layout',
    //       url: '/forms/layout'
    //     },
    //     {
    //       name: 'Validation',
    //       url: '/forms/validation'
    //     }
    //   ]
    // },
    // {
    //   name: 'Charts',
    //   url: '/charts',
    //   iconComponent: { name: 'cil-chart-pie' }
    // },
    // {
    //   name: 'Icons',
    //   iconComponent: { name: 'cil-star' },
    //   url: '/icons',
    //   children: [
    //     {
    //       name: 'CoreUI Free',
    //       url: '/icons/coreui-icons',
    //       badge: {
    //         color: 'success',
    //         text: 'FREE'
    //       }
    //     },
    //     {
    //       name: 'CoreUI Flags',
    //       url: '/icons/flags'
    //     },
    //     {
    //       name: 'CoreUI Brands',
    //       url: '/icons/brands'
    //     }
    //   ]
    // },
    // {
    //   name: 'Notifications',
    //   url: '/notifications',
    //   iconComponent: { name: 'cil-bell' },
    //   children: [
    //     {
    //       name: 'Alerts',
    //       url: '/notifications/alerts'
    //     },
    //     {
    //       name: 'Badges',
    //       url: '/notifications/badges'
    //     },
    //     {
    //       name: 'Modal',
    //       url: '/notifications/modal'
    //     },
    //     {
    //       name: 'Toast',
    //       url: '/notifications/toasts'
    //     }
    //   ]
    // },
    // {
    //   name: 'Widgets',
    //   url: '/widgets',
    //   iconComponent: { name: 'cil-calculator' },
    //   badge: {
    //     color: 'info',
    //     text: 'NEW'
    //   }
    // },
    // {
    //   title: true,
    //   name: 'Extras'
    // },
    // {
    //   name: 'Pages',
    //   url: '/login',
    //   iconComponent: { name: 'cil-star' },
    //   children: [
    //     {
    //       name: 'Login',
    //       url: '/login'
    //     },
    //     {
    //       name: 'Register',
    //       url: '/register'
    //     },
    //     {
    //       name: 'Error 404',
    //       url: '/404'
    //     },
    //     {
    //       name: 'Error 500',
    //       url: '/500'
    //     }
    //   ]
    // },
    // {
    //   title: true,
    //   name: 'Links',
    //   class: 'py-0'
    // },
    // {
    //   name: 'Docs',
    //   url: 'https://coreui.io/angular/docs/templates/installation',
    //   iconComponent: { name: 'cil-description' },
    //   attributes: { target: '_blank', class: '-text-dark' },
    //   class: 'mt-auto'
    // },
    // {
    //   name: 'Try CoreUI PRO',
    //   url: 'https://coreui.io/product/angular-dashboard-template/',
    //   iconComponent: { name: 'cil-layers' },
    //   attributes: { target: '_blank' }
    // }
  ];
export const navItemsSh2on: INavData[] =
  [

    {
      name: 'المكونات',
      title: true
    },
    {
      name: 'الإشراف',
      url: '/Head',
      iconComponent: { name: 'cil-layers' },
      children: [
        // {
        //   name: 'قائمة انتظار التسميع',
        //   url: '/Head/waittingList'
        // },
        {
          name: 'تقرير الطلاب المنقطعين',
          url: '/Head/abrbtionStudentReportList'
        },
        {
          name: 'تقرير الطلاب الجدد',
          url: '/Head/newStudentReportList'
        },
        {
          name: 'تقرير الطلاب ختمة الاجزاء',
          url: '/Head/enddedPartSheetListComponent'
        },
        // {
        //   name: 'الطلاب ختمة الاجزاء',
        //   url: '/Head/SavedPartSheetListComponent'
        // },
        {
          name: 'تقرير الاجتماع الشهري',
          url: '/Head/MonthlyReportSheetListComponent'
        },
        {
          name: 'تقرير التقييم الشهري للمعلمات',
          url: '/Head/MonthlyEvaluationReportListComponent'
        }
      ]
    },
    {
      name: 'الفصول',
      url: '/studentClass',
      iconComponent: { name: 'cil-pencil' },
      children: [
        {
          name: 'اضافة فصل',
          url: '/studentClass/addClass'
        },
        {
          name: 'الفصول',
          url: '/studentClass/ClassList'
        }
      ]
    },
    {
      name: 'اشتراكات شهرية',
      url: '/Subscriptions',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'اضافة اشتراكات شهرية',
          url: '/Subscriptions/addSubscriptions'
        },
        {
          name: 'عرض اشتراكات شهرية',
          url: '/Subscriptions/listSubscriptions'
        },
        {
          name: 'عرض اجمالي الاشتراكات',
          url: '/Subscriptions/listTotalSubscriptions'
        }
      ]
    },
    {
      name: 'مصاريف يومية',
      url: '/Expenses',
      iconComponent: { name: 'cil-calculator' },
      children: [
        {
          name: 'اضافة مصاريف يومية',
          url: '/Expenses/addExpenses'
        },
        {
          name: 'عرض مصاريف يومية',
          url: '/Expenses/listExpenses'
        }
      ]
    },
    {
      name: 'المستخدمين',
      url: '/users',
      iconComponent: { name: 'cil-notes' },
      children: [
        {
          name: 'المستخدمين',
          url: '/users/usersList'
        },
        {
          name: 'اضافة مستخدم',
          url: '/users/addUser'
        }
      ]
    },
    {
      name: 'حضور الموظفين',
      url: '/userAttendance',
      iconComponent: { name: 'cil-bell' },
      children: [
        {
          name: 'تسجيل حضور الموظفين',
          url: '/userAttendance/addUserAttendance'
        },
        {
          name: 'كشف حضور الموظفين',
          url: '/userAttendance/UserAttendanceList'
        }
      ]
    },
    {
      name: 'الطلاب',
      url: '/students',
      iconComponent: { name: 'cil-star' },
      children: [
        {
          name: 'اضافة طالب',
          url: '/students/addStudent'
        },
        {
          name: 'تسجيل حضور الطلاب',
          url: '/students/attendance'
        },
        {
          name: 'جميع الطلاب',
          url: '/students/allStudents'
        }
      ]
    },

  ];
export const navItemsTeacher: INavData[] =
  [

    {
      name: 'المكونات',
      title: true
    },
    {
      name: 'الطلاب',
      url: '/students',
      iconComponent: { name: 'cil-star' },
      children: [
        // {
        //   name: 'اضافة طالب',
        //   url: '/students/addStudent'
        // },
        {
          name: 'تسجيل حضور الطلاب',
          url: '/students/attendance'
        },
        // {
        //   name: 'جميع الطلاب',
        //   url: '/students/allStudents'
        // }
      ]
    },

  ];
