
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../styles/AuthForm.module.scss';
import Input from '../../components/Input';
import Button from '../../components/Button';

export default function AuthPage() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const validatePhone = (value: string) => {
    const regex = /^09\d{9}$/;
    return regex.test(value);
  };

  const handleLogin = async () => {
    if (!validatePhone(phone)) {
      setError('شماره تلفن معتبر نیست');
      return;
    }
    const res = await fetch('https://randomuser.me/api/?results=1&nat=us');
    const data = await res.json();
    localStorage.setItem('user', JSON.stringify(data.results[0]));
    router.push('/dashboard');
  };

  return (
    <div className={styles.container} dir='rtl' >
      <h1>ورود</h1>
      <Input
        label="شماره تلفن"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="مثلاً 09123456789"
        error={error}
      />
      <Button onClick={handleLogin} >ورود</Button>
    </div>
  );
}
