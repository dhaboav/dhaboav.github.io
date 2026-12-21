import * as v from 'valibot';

export const ContactFormSchema = v.object({
  name: v.pipe(
    v.string(),
    v.nonEmpty('Please enter your name.'),
    v.minLength(4, 'Name must be at least 4 characters.'),
    v.maxLength(32, 'Name must be at most 32 characters.'),
  ),
  email: v.pipe(
    v.string(),
    v.nonEmpty('Please enter your email.'),
    v.email('The email address is badly formatted.'),
  ),
  message: v.pipe(
    v.string(),
    v.nonEmpty('Please enter your message.'),
    v.minLength(6, 'Message must be at least 6 characters.'),
    v.maxLength(256, 'Name must be at most 256 characters.'),
  ),
});
