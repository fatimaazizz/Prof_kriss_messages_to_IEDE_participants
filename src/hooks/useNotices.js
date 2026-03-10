import { useQuery } from '@tanstack/react-query';

// Mock Google Sheets data
const mockNotices = [
  {
    id: 1,
    date: '2026-03-06',
    notice: 'g guide.',
    noticeBy: 'HR Department',
    noticeType: 'Resource',
    attachments: [
      {
        name: 'Onboarding_Guide.pdf',
        url: 'https://example.com/files/onboarding_guide.pdf',
        type: 'document'
      }
    ],
    images: [
      {
        url: 'https://nocode.meituan.com/photo/search?keyword=welcome,team&width=400&height=300',
        alt: 'Welcome Team Image'
      }
    ]
  },
  {
    id: 2,
    date: '2026-03-05',
    notice: 'Next team meeting: March 10th at 2:00 PM, Conference Room A',
    noticeBy: 'Project Manager',
    noticeType: 'Meeting',
    attachments: [
      {
        name: 'Meeting_Agenda.docx',
        url: 'https://example.com/files/meeting_agenda.docx',
        type: 'document'
      },
      {
        name: 'Previous_Meeting_Minutes.pdf',
        url: 'https://example.com/files/meeting_minutes.pdf',
        type: 'document'
      }
    ]
  },
  {
    id: 3,
    date: '2026-03-04',
    notice: 'Please complete the safety training course by March 15th',
    noticeBy: 'Safety Department',
    noticeType: 'Action',
    images: [
      {
        url: 'https://nocode.meituan.com/photo/search?keyword=safety,training&width=400&height=300',
        alt: 'Safety Training'
      }
    ]
  },
  {
    id: 4,
    date: '2026-03-03',
    notice: 'Employee handbook has been updated, please review the latest version',
    noticeBy: 'HR Department',
    noticeType: 'Resource',
    attachments: [
      {
        name: 'Employee_Handbook_2026.pdf',
        url: 'https://example.com/files/employee_handbook.pdf',
        type: 'document'
      }
    ]
  },
  {
    id: 5,
    date: '2026-03-02',
    notice: 'Monthly review meeting: March 8th at 10:00 AM',
    noticeBy: 'Department Head',
    noticeType: 'Meeting',
    attachments: [
      {
        name: 'Review_Template.xlsx',
        url: 'https://example.com/files/review_template.xlsx',
        type: 'document'
      }
    ],
    images: [
      {
        url: 'https://nocode.meituan.com/photo/search?keyword=meeting,conference&width=400&height=300',
        alt: 'Conference Meeting'
      }
    ]
  },
  {
    id: 6,
    date: '2026-03-01',
    notice: 'Please submit your weekly work report',
    noticeBy: 'Direct Supervisor',
    noticeType: 'Action',
    attachments: [
      {
        name: 'Weekly_Report_Template.docx',
        url: 'https://example.com/files/weekly_report.docx',
        type: 'document'
      }
    ]
  },
  {
    id: 7,
    date: '2026-02-28',
    notice: 'Team building activity materials have been uploaded',
    noticeBy: 'Administration',
    noticeType: 'Resource',
    attachments: [
      {
        name: 'Team_Building_Activities.pdf',
        url: 'https://example.com/files/team_building.pdf',
        type: 'document'
      },
      {
        name: 'Activity_Schedule.ics',
        url: 'https://example.com/files/activity_schedule.ics',
        type: 'document'
      }
    ],
    images: [
      {
        url: 'https://nocode.meituan.com/photo/search?keyword=team,building&width=400&height=300',
        alt: 'Team Building Activity'
      },
      {
        url: 'https://nocode.meituan.com/photo/search?keyword=group,activity&width=400&height=300',
        alt: 'Group Activity'
      }
    ]
  },
  {
    id: 8,
    date: '2026-02-27',
    notice: 'Project kickoff meeting: March 5th at 3:00 PM',
    noticeBy: 'Project Manager',
    noticeType: 'Meeting',
    attachments: [
      {
        name: 'Project_Charter.pdf',
        url: 'https://example.com/files/project_charter.pdf',
        type: 'document'
      }
    ]
  },
  {
    id: 9,
    date: '2026-02-26',
    notice: 'Please update your contact information',
    noticeBy: 'HR Department',
    noticeType: 'Action',
    images: [
      {
        url: 'https://nocode.meituan.com/photo/search?keyword=contact,information&width=400&height=300',
        alt: 'Contact Information'
      }
    ]
  },
  {
    id: 10,
    date: '2026-02-25',
    notice: 'Company policy updates have been published',
    noticeBy: 'Legal Department',
    noticeType: 'Resource',
    attachments: [
      {
        name: 'Policy_Updates_Summary.pdf',
        url: 'https://example.com/files/policy_updates.pdf',
        type: 'document'
      },
      {
        name: 'Full_Policy_Document.pdf',
        url: 'https://example.com/files/full_policy.pdf',
        type: 'document'
      }
    ]
  }
];

const fetchNotices = async () => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockNotices.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const useNotices = () => {
  return useQuery({
    queryKey: ['notices'],
    queryFn: fetchNotices,
  });
};
