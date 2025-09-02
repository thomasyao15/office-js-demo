export interface DocumentSection {
  id: string;
  title: string;
  number: string;
  content: string[];
  optimizedContent: string[];
  type: 'paragraph' | 'numbered' | 'bulleted';
}

export const documentSections: DocumentSection[] = [
  {
    id: 'purpose',
    title: 'Purpose',
    number: '1.0',
    type: 'paragraph',
    content: [
      'The primary objective of this comprehensive board paper is to seek formal approval and endorsement from the executive board for the proposed digital transformation initiative that encompasses multiple facets of our organizational infrastructure, including but not limited to the complete modernization of our technology stack, the implementation of cutting-edge artificial intelligence and machine learning capabilities, and the establishment of a robust data governance framework that will position our organization at the forefront of industry innovation.',
      'Furthermore, this extensive proposal outlines the multifaceted strategic implications of this transformation, detailing the anticipated impact on our operational efficiency, market positioning, competitive advantage, and long-term sustainability in an increasingly digital-first business environment where technological capabilities are becoming the primary differentiator between industry leaders and laggards.',
    ],
    optimizedContent: [
      'This paper seeks board approval for a digital transformation initiative covering technology modernization, AI/ML implementation, and data governance.',
      'The proposal addresses strategic impacts on efficiency, market position, and long-term competitiveness.',
    ],
  },
  {
    id: 'background',
    title: 'Background',
    number: '2.0',
    type: 'numbered',
    content: [
      '1.1 The current technological landscape within our organization has evolved organically over the past fifteen years, resulting in a complex ecosystem of legacy systems, disparate platforms, and siloed data repositories that increasingly struggle to meet the demands of modern business operations and customer expectations.',
      '1.2 Multiple internal assessments conducted by our technology steering committee, in collaboration with external consultancy firms specializing in digital transformation, have consistently highlighted significant inefficiencies in our current infrastructure, including redundant processes, manual data entry requirements, and limited integration capabilities between critical business systems.',
      '1.3 Our primary competitors have already embarked on similar transformation journeys, with several reporting substantial improvements in operational metrics, customer satisfaction scores, and overall market valuation following their successful implementation of modernized technology platforms and data-driven decision-making processes.',
    ],
    optimizedContent: [
      '1.1 Our 15-year-old technology infrastructure consists of legacy systems and siloed data that cannot meet current business needs.',
      '1.2 Internal and external assessments identify major inefficiencies: redundant processes, manual data entry, and poor system integration.',
      '1.3 Competitors report significant improvements in operations, customer satisfaction, and market value after digital transformation.',
    ],
  },
  {
    id: 'analysis',
    title: 'Market Analysis',
    number: '3.0',
    type: 'bulleted',
    content: [
      '• The comprehensive market research conducted by our strategic planning division indicates that organizations that have successfully implemented digital transformation initiatives have experienced an average revenue growth of thirty-five percent over a three-year period, significantly outperforming their industry peers who maintained traditional operational models.',
      '• Customer behavior patterns have shifted dramatically in recent years, with seventy-eight percent of our target demographic expressing a strong preference for digital-first interactions, seamless omnichannel experiences, and personalized service offerings that can only be delivered through advanced technological capabilities and sophisticated data analytics.',
      '• Industry analysts from leading research firms project that companies failing to modernize their technology infrastructure within the next twenty-four months risk losing up to forty percent of their market share to more agile, digitally-enabled competitors who can respond more quickly to changing market conditions and customer needs.',
    ],
    optimizedContent: [
      '• Organizations with digital transformation show 35% revenue growth over three years, outperforming traditional peers.',
      '• 78% of target customers prefer digital-first, omnichannel experiences requiring advanced technology.',
      '• Analysts predict 40% market share loss within 24 months for companies not modernizing.',
    ],
  },
  {
    id: 'risk-assessment',
    title: 'Risk Assessment',
    number: '4.0',
    type: 'paragraph',
    content: [
      'The comprehensive risk assessment conducted by our enterprise risk management team has identified several critical factors that must be carefully considered and actively managed throughout the transformation journey, including potential disruptions to business continuity during system migrations, the challenge of managing organizational change resistance from employees accustomed to existing processes, and the substantial financial investment required for technology acquisition, implementation, and ongoing maintenance.',
      'Additionally, cybersecurity considerations represent a paramount concern as we expand our digital footprint and increase our reliance on cloud-based infrastructure, necessitating robust security protocols, continuous monitoring capabilities, and comprehensive employee training programs to mitigate the risk of data breaches, system vulnerabilities, and other cyber threats that could potentially compromise sensitive organizational and customer information.',
    ],
    optimizedContent: [
      'Key risks include business continuity during migration, employee change resistance, and significant financial investment requirements.',
      'Cybersecurity is critical as we expand our digital footprint, requiring robust protocols, monitoring, and training to prevent breaches.',
    ],
  },
  {
    id: 'recommendations',
    title: 'Recommendations',
    number: '5.0',
    type: 'numbered',
    content: [
      '1. The board should approve the immediate commencement of the digital transformation initiative with an allocated budget of forty-five million dollars over a three-year implementation period, structured in quarterly phases with clearly defined milestones, deliverables, and success metrics that will enable continuous monitoring and adjustment of the program.',
      '2. Establishment of a dedicated transformation office reporting directly to the chief executive officer, staffed with experienced professionals from both internal departments and external specialists who possess proven track records in large-scale digital transformation projects within similar industry contexts.',
      '3. Implementation of a comprehensive change management program that includes extensive stakeholder engagement activities, regular communication updates, skills development initiatives, and support mechanisms to ensure successful adoption of new technologies and processes across all organizational levels.',
    ],
    optimizedContent: [
      '1. Approve $45M budget over three years with quarterly phases, clear milestones, and success metrics.',
      '2. Create transformation office reporting to CEO, staffed with internal and external digital transformation experts.',
      '3. Launch change management program with stakeholder engagement, communication, training, and adoption support.',
    ],
  },
];