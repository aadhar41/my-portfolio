import { useEffect, useState } from 'react';
import { publicApi } from '../lib/api.js';
import * as fallbackData from '../data/sampleData.js';

const defaultTerminalStack = [
  { label: 'Backend', value: 'PHP 8 · Laravel · Yii2 · REST APIs' },
  { label: 'MERN', value: 'React · Vite · Node.js · Express' },
  { label: 'Data', value: 'MySQL · MongoDB · Query Tuning' },
  { label: 'Focus', value: 'Payments · Auth · High-Uptime Systems' },
  { label: 'Location', value: fallbackData.profile?.location || 'Jaipur, Rajasthan, India' },
];

const defaultMetrics = [
  { value: '10+ yrs', label: 'Backend & Full-Stack Experience' },
  { value: '30%', label: 'Query Performance Gain at SimplifyVMS' },
  { value: '99.5%', label: 'Production System Uptime' },
  { value: '15+', label: 'Web & Mobile APIs Delivered' },
];

export function usePortfolioData() {
  const [data, setData] = useState({
    profile: {
      ...fallbackData.profile,
      statusText: 'Open to Senior Backend & Full-Stack Roles',
      contactHeading: "Let's build reliable systems together.",
      contactSubtext:
        'Open to conversations about senior backend, Laravel, and full-stack MERN roles.',
      terminalStack: defaultTerminalStack,
      metrics: defaultMetrics,
    },
    skills: fallbackData.skills,
    projects: fallbackData.projects,
    experience: fallbackData.experience,
  });
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [profile, skills, projects, experience] = await Promise.all([
          publicApi.getProfile(),
          publicApi.getSkills(),
          publicApi.getProjects(),
          publicApi.getExperience(),
        ]);

        if (!active) return;

        setData({ profile, skills, projects, experience });
        setSource('api');
        setError(null);
      } catch (err) {
        if (!active) return;
        console.warn('API unavailable, rendering fallback sampleData:', err.message);
        setSource('fallback');
        setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return { ...data, loading, source, error };
}
