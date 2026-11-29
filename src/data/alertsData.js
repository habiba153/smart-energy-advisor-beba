
export const statistics = [
  { title: 'Total Alerts', value: 12 },
  { title: 'Critical Alerts', value: 3 },
  { title: 'Warnings', value: 5 },
  { title: 'Resolved', value: 4 },
]

export const alerts = [
  {
    title: 'High Power Consumption',
    description: 'Total power consumption exceeded the configured limit of 3000 W.',
    device: 'Main Power Supply',
    time: '10 minutes ago',
    type: 'Critical',
  },
  {
    title: 'Abnormal Voltage Reading',
    description: 'An unusual voltage reading was detected in the electrical system.',
    device: 'Main Electrical Panel',
    time: '25 minutes ago',
    type: 'Warning',
  },
  {
    title: 'Device Running Continuously',
    description: 'The air conditioner has been running for an unusually long period.',
    device: 'Air Conditioner',
    time: '1 hour ago',
    type: 'Warning',
  },
  {
    title: 'Connection Restored',
    description: 'The monitoring system connection has been restored successfully.',
    device: 'Energy Monitoring System',
    time: '2 hours ago',
    type: 'Resolved',
  },
]

export const flaggedReadings = [
  {
    parameter: 'Voltage',
    value: '245 V',
    expected: '220 V',
    device: 'Main Electrical Panel',
    time: '10:25 AM',
    status: 'Abnormal',
  },
  {
    parameter: 'Power',
    value: '3,450 W',
    expected: 'Below 3,000 W',
    device: 'Main Power Supply',
    time: '10:40 AM',
    status: 'Exceeded',
  },
  {
    parameter: 'Current',
    value: '12.5 A',
    expected: 'Below 10 A',
    device: 'Air Conditioner',
    time: '11:05 AM',
    status: 'Abnormal',
  },
]
