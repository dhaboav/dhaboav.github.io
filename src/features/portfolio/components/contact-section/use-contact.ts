'use client';

import { type SubmitHandler, reset, useForm } from '@formisch/react';
import { useState } from 'react';

import { toast } from '@/components/ui/toast';

import { ContactFormSchema } from './contact-schema';

export function useContact() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm({
    schema: ContactFormSchema,
    initialInput: {
      name: '',
      email: '',
      message: '',
    },
  });

  const handleSubmit: SubmitHandler<typeof ContactFormSchema> = async (values) => {
    if (isLoading) return;

    setIsLoading(true);

    const submitPromise = (async () => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to send message');
      }

      reset(form);
    })();

    try {
      await toast.promise(submitPromise, {
        loading: 'Sending...',
        success: 'Message sent successfully',
        error: 'Failed to send message',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    form,
    isLoading,
    handleSubmit,
  };
}
