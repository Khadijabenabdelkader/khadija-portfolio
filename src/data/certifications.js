import { Cpu, BrainCircuit } from 'lucide-react';

/*
 * Certificate files live unchanged in public/certification/.
 * Previews in public/images/cert-*.webp are renders of page 1 of each PDF.
 * Titles and certificate types follow what is printed on the certificates.
 */
const file = (name) => encodeURI(`/certification/${name}`);

export const certifications = [
  {
    id: 'hat-akt26',
    accent: 'hpc',
    icon: Cpu,
    org: 'Al-Khawarizmi Tour 2026 (AKT26)',
    type: 'Certificate of Participation',
    title: 'HPC and AI Online Hackathon',
    short: 'HaT @ AKT26',
    date: 'November 11, 2026',
    team: 'Team Algora',
    highlight: 'Team Algora was one of the 40 teams selected for the final stage.',
    description:
      'Took part in the hackathon’s webinar sessions and practical homework assignments, exploring topics at the intersection of Artificial Intelligence and High-Performance Computing.',
    learned: [
      ['Data quality & preprocessing', 'Cleaning a real air-quality dataset, imputing missing values, and building leak-free ML pipelines.'],
      ['AI methods', 'Regression, classification, and clustering on Beijing air-quality data.'],
      ['High-Performance Computing', 'Optimizing Cholesky factorization in Julia with parallel tiles, mixed precision, BLAS/LAPACK, and the roofline model.'],
      ['Quantum computing for HPC', 'Exploring concepts from qubits to wind-farm optimization.'],
    ],
    tags: ['Artificial Intelligence', 'Machine Learning', 'High-Performance Computing', 'Quantum Computing', 'Julia'],
    preview: '/images/cert-hat-akt26.webp',
    previewAlt: 'Certificate of Participation from Al-Khawarizmi Tour 2026 presented to Khadija ben Abdelkader, team Algora, for the Hackathon dedicated to High Performance Computing and Artificial Intelligence, dated November 11, 2026.',
    pdf: file('HaT AKT26 Certificate - Khadija ben Abdelkader - 1213_Copie scannée.pdf'),
  },
  {
    id: 'nvidia-dl',
    accent: 'nvidia',
    icon: BrainCircuit,
    org: 'NVIDIA',
    type: 'Certificate of Competency',
    title: 'Fundamentals of Deep Learning',
    short: 'NVIDIA Deep Learning',
    description:
      'A learning experience focused on Deep Learning concepts and the technologies behind neural networks and their applications in Artificial Intelligence.',
    tags: ['Deep Learning', 'Neural Networks', 'Artificial Intelligence', 'NVIDIA'],
    preview: '/images/cert-nvidia-dl.webp',
    previewAlt: 'NVIDIA Certificate of Competency awarded to Khadija Ben Abdelkader for demonstrating competence in the completion of Fundamentals of Deep Learning.',
    pdf: file('nvidia.pdf'),
  },
];
