const mockAddresses = [
  'Main Street & 1st Avenue',
  'Central Park North',
  'Municipal Building Plaza',
  'Riverside Drive, Block 12',
  'Downtown Shopping District',
  'Industrial Zone, Sector 3',
  'Residential Area, Pine Street',
  'City Hall Surroundings',
  'Metro Station Exit 2',
  'Public Library Square',
  'Hospital Road Junction',
  'School District Area',
  'Community Center Parking',
  'Market Street Intersection',
  'Civic Center Plaza'
];

const mockZones = [
  'Zone A - Downtown',
  'Zone B - Residential North',
  'Zone C - Industrial East',
  'Zone D - Commercial West',
  'Zone E - Suburban South'
];

const mockTitles = [
  'Pothole on busy intersection',
  'Broken streetlight affecting safety',
  'Overflowing garbage bins',
  'Damaged sidewalk causing accessibility issues',
  'Traffic signal malfunction',
  'Illegal dumping in public area',
  'Water main leak',
  'Graffiti on public building',
  'Missing stop sign',
  'Blocked storm drain',
  'Playground equipment needs repair',
  'Tree branches blocking road signs',
  'Noise complaints from construction',
  'Insufficient parking signage',
  'Public restroom maintenance needed'
];

const mockReporters = [
  'Sarah Johnson',
  'Michael Chen',
  'Emily Rodriguez',
  'David Wilson',
  'Lisa Thompson',
  'James Anderson',
  'Maria Garcia',
  'Robert Taylor',
  'Jennifer Martinez',
  'Christopher Lee'
];

const mockPhones = [
  '(555) 123-4567',
  '(555) 234-5678',
  '(555) 345-6789',
  '(555) 456-7890',
  '(555) 567-8901',
  '(555) 678-9012',
  '(555) 789-0123',
  '(555) 890-1234',
  '(555) 901-2345',
  '(555) 012-3456'
];

export function generateMockIssues() {
  const issues = [];
  const categories = ['infrastructure', 'sanitation', 'safety', 'environment', 'transportation'];
  const statuses = ['new', 'pending', 'completed', 'inverted'];
  const priorities = ['low', 'medium', 'high', 'critical'];

  for (let i = 0; i < 20; i++) {
    const createdAt = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000); // Random date within last 30 days
    const deadline = new Date(createdAt.getTime() + (Math.random() * 14 + 1) * 24 * 60 * 60 * 1000); // 1-15 days from creation
    const reporterName = mockReporters[Math.floor(Math.random() * mockReporters.length)];
    
    issues.push({
      id: `issue-${i + 1}`,
      reportId: `RPT-${String(i + 1).padStart(4, '0')}`,
      title: mockTitles[Math.floor(Math.random() * mockTitles.length)],
      description: `Detailed description of the issue reported by a citizen. This issue requires immediate attention and proper resolution to maintain the quality of life in our district.`,
      category: categories[Math.floor(Math.random() * categories.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      location: {
        lat: 0.2 + Math.random() * 0.6, // Random position between 0.2 and 0.8
        lng: 0.2 + Math.random() * 0.6, // Random position between 0.2 and 0.8
        address: mockAddresses[Math.floor(Math.random() * mockAddresses.length)],
        zone: mockZones[Math.floor(Math.random() * mockZones.length)]
      },
      reportedBy: reporterName,
      reporterContact: {
        phone: mockPhones[Math.floor(Math.random() * mockPhones.length)],
        email: `${reporterName.toLowerCase().replace(' ', '.')}@email.com`
      },
      assignedTo: Math.random() > 0.3 ? 'Municipal Services Team' : undefined,
      audioDescription: Math.random() > 0.7 ? 'Audio description available' : undefined,
      createdAt,
      updatedAt: new Date(createdAt.getTime() + Math.random() * 24 * 60 * 60 * 1000), // Updated sometime after creation
      deadline,
    });
  }

  return issues.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}