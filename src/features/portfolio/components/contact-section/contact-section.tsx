'use client';

import { Form, reset } from '@formisch/react';
import { cn } from 'cn';
import { SendIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { InputField, TextareaField } from '@/components/ui/shared-form-fields';
import { Github, Instagram, Linkedin } from '@/components/ui/sns-icon';
import { Spinner } from '@/components/ui/spinner';
import type { SNSItem } from '../../portfolio-types';
import { SectionHeader } from '../section-header';
import { useContact } from './use-contact';

export const snsData: SNSItem[] = [
  { logo: Github, href: 'https://github.com/dhaboav' },
  { logo: Linkedin, href: 'https://www.linkedin.com/in/dhaboav' },
  { logo: Instagram, href: 'https://www.instagram.com/dhaboav' },
];

export function ContactSection() {
  const { form, isLoading, handleSubmit } = useContact();

  return (
    <section id="contact" className="section-container">
      <div className="content-container layout">
        <SectionHeader index="04" title="Contact" note="open a channel" />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.6fr_auto] lg:px-0">
          <div className="flex flex-col gap-6">
            <p className="text-muted-foreground text-base leading-relaxed lg:text-lg">
              Open to job opportunities, collaborations, and new challenges. Feel free to reach out!
            </p>
            <div className="text-foreground/80 flex gap-6">
              {snsData.map(({ logo: Logo, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary text-2xl transition-colors"
                >
                  <Logo />
                </a>
              ))}
            </div>
          </div>

          <Card>
            <CardContent className="px-4 py-6 lg:p-6">
              <Form of={form} id="contact-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid items-start gap-4 lg:grid-cols-2">
                  <InputField of={form} path={['name']} label="name" placeholder="Your name" />
                  <InputField
                    of={form}
                    path={['email']}
                    label="email"
                    placeholder="your@email.com"
                    type="email"
                  />
                </div>

                <TextareaField
                  of={form}
                  path={['message']}
                  label="message"
                  placeholder="What are you building?"
                  className="min-h-30"
                />

                <div className="flex items-center gap-3">
                  <Button
                    type="button"
                    disabled={isLoading}
                    variant="outline"
                    onClick={() => reset(form)}
                    className="bg-input h-12 px-6 font-medium"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className={cn(
                      'h-12 flex-1 font-medium transition-all',
                      isLoading && 'cursor-not-allowed opacity-70',
                    )}
                  >
                    {isLoading ? (
                      <>
                        <Spinner />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <SendIcon className="mr-2 h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </div>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
