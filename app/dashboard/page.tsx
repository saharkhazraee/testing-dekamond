
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../styles/Dashboard.module.scss';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/auth');
    }
  }, [router]);

  return (
    <div className={styles.container}>
      <h1> به داشبورد خوش آمدید</h1>
    </div>
  );
}
