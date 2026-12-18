import type { Recognition } from '@/types/content';

/**
 * Shown as "Recognition & activities", not "Certifications": most of these are
 * participation or appreciation certificates, and labelling them honestly reads better to recruiters.
 *
 * The IEEE certificate's printed text is blurred in the only copy, so its date is left blank.
 * Swap in a clean scan of the original when there is one.
 */
export const recognition: Recognition[] = [
  {
    title: 'Certificate of Achievement for the Concordia College Management Portal',
    issuer: 'Concordia College, Canal Campus',
    date: 'August 2026',
    kind: 'Achievement',
    image: '/certificates/concordia-achievement.jpg',
  },
  {
    title: 'Student Voice Leader',
    issuer: 'Superior University, Office of Engagement',
    date: '2021 – 2022',
    kind: 'Leadership',
    image: '/certificates/student-voice-leader.jpg',
  },
  {
    title: 'Babson Collaborative Global Student Challenge',
    issuer: 'Superior University & Babson College',
    date: 'March 2024',
    kind: 'Participation',
    image: '/certificates/babson-challenge.jpg',
  },
  {
    title: 'Namal Tech Expo 2025',
    issuer: 'Namal University, Mianwali',
    date: 'April 2025',
    kind: 'Participation',
    image: '/certificates/namal-tech-expo.jpg',
  },
  {
    title: 'Certificate of Appreciation, IEEE Ideation Competition',
    issuer: 'Superior University & IEEE Superior Chapter',
    date: '',
    kind: 'Appreciation',
    image: '/certificates/ieee-appreciation.jpg',
  },
];
