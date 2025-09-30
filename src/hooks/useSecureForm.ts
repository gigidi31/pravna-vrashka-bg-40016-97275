/**
 * Secure Form Hook
 * Provides CSRF protection and rate limiting for forms
 */
import { useState, useCallback } from 'react';
import { RateLimiter, generateSecureToken } from '@/lib/security';
import { useToast } from '@/hooks/use-toast';

const rateLimiter = new RateLimiter(5, 60000); // 5 attempts per minute

export const useSecureForm = (formId: string) => {
  const { toast } = useToast();
  const [csrfToken] = useState(() => generateSecureToken());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = useCallback(async <T>(
    submitFn: () => Promise<T>
  ): Promise<{ success: boolean; data?: T }> => {
    // Security: Check rate limit
    if (!rateLimiter.check(formId)) {
      toast({
        title: "Твърде много опити",
        description: "Моля, изчакайте минута преди да опитате отново.",
        variant: "destructive",
      });
      return { success: false };
    }

    // Security: Prevent double submission
    if (isSubmitting) {
      return { success: false };
    }

    setIsSubmitting(true);

    try {
      const data = await submitFn();
      rateLimiter.reset(formId); // Reset on success
      return { success: true, data };
    } catch (error) {
      console.error('Form submission error:', error);
      return { success: false };
    } finally {
      setIsSubmitting(false);
    }
  }, [formId, isSubmitting, toast]);

  return {
    csrfToken,
    isSubmitting,
    handleSubmit,
  };
};
