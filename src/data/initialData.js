export const initialData = {
  categories: {
    'cspm-executive': {
      id: 'cspm-executive',
      name: 'CSPM Executive Dashboard',
      widgets: {
        'widget-1': { 
          id: 'widget-1', 
          name: 'Cloud Accounts', 
          text: 'Total: 2 Connected (2 Active)' 
        },
        'widget-2': { 
          id: 'widget-2', 
          name: 'Cloud Account Risk Assessment', 
          text: '9659 Total, 7253 Passed (76%)' 
        }
      }
    },
    'cwpp-dashboard': {
      id: 'cwpp-dashboard',
      name: 'CWPP Dashboard',
      widgets: {
        'widget-3': { 
          id: 'widget-3', 
          name: 'Top 5 Namespace Specific Alerts', 
          text: 'No Graph data available!' 
        },
        'widget-4': { 
          id: 'widget-4', 
          name: 'Workload Alerts', 
          text: '36 Critical, 681 Medium' 
        }
      }
    },
    'registry-scan': {
      id: 'registry-scan',
      name: 'Registry Scan',
      widgets: {
        'widget-5': { 
          id: 'widget-5', 
          name: 'Image Risk Assessment', 
          text: '1470 Total Vulnerabilities' 
        },
        'widget-6': { 
          id: 'widget-6', 
          name: 'Image Security Issues', 
          text: '2 Critical, 9 High' 
        }
      }
    }
  },
  allWidgets: {
    'widget-1': { id: 'widget-1', name: 'Cloud Accounts', text: 'Total: 2 Connected (2 Active)' },
    'widget-2': { id: 'widget-2', name: 'Cloud Account Risk Assessment', text: '9659 Total, 7253 Passed (76%)' },
    'widget-3': { id: 'widget-3', name: 'Top 5 Namespace Specific Alerts', text: 'No Graph data available!' },
    'widget-4': { id: 'widget-4', name: 'Workload Alerts', text: '36 Critical, 681 Medium' },
    'widget-5': { id: 'widget-5', name: 'Image Risk Assessment', text: '1470 Total Vulnerabilities' },
    'widget-6': { id: 'widget-6', name: 'Image Security Issues', text: '2 Critical, 9 High' }
  }
};