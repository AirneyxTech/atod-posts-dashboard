'use client';

import { Form, Formik, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import Button from './Button';
import { SelectField, TextAreaField, TextField } from './FormFields';
import { useCreatePost } from '@/hooks/useCreatePost';
import { getErrorMessage } from '@/lib/errors';

interface FormValues {
  title: string;
  body: string;
  userId: string;
}

const INITIAL_VALUES: FormValues = { title: '', body: '', userId: '' };

const USER_ID_RANGE_MESSAGE = 'User ID must be a whole number from 1 to 10';

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  body: Yup.string()
    .trim()
    .required('Body is required')
    .min(10, 'Body must be at least 10 characters'),
  userId: Yup.number()
    .typeError('User ID is required')
    .required('User ID is required')
    .integer(USER_ID_RANGE_MESSAGE)
    .min(1, USER_ID_RANGE_MESSAGE)
    .max(10, USER_ID_RANGE_MESSAGE),
});

const USER_IDS = Array.from({ length: 10 }, (_, index) => index + 1);

interface CreatePostFormProps {
  onCancel: () => void;
  onCreated: () => void;
}

export default function CreatePostForm({ onCancel, onCreated }: CreatePostFormProps) {
  const { mutateAsync, isError, error } = useCreatePost();

  async function handleSubmit(values: FormValues, helpers: FormikHelpers<FormValues>) {
    try {
      await mutateAsync({
        title: values.title.trim(),
        body: values.body.trim(),
        userId: Number(values.userId),
      });
      helpers.resetForm();
      onCreated();
    } catch {
      // The error message is shown below through the mutation state.
    }
  }

  return (
    <Formik<FormValues>
      initialValues={INITIAL_VALUES}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form noValidate className='space-y-4'>
          <TextField name='title' label='Title' type='text' autoComplete='off' />
          <TextAreaField name='body' label='Body' rows={4} />
          <SelectField name='userId' label='User ID'>
            <option value=''>Select a user ID</option>
            {USER_IDS.map((id) => (
              <option key={id} value={String(id)}>
                {id}
              </option>
            ))}
          </SelectField>

          {isError && (
            <div
              role='alert'
              className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800'
            >
              Could not create the post. {getErrorMessage(error)}
            </div>
          )}

          <div className='flex justify-end gap-2 pt-2'>
            <Button variant='secondary' onClick={onCancel} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Creating…' : 'Create post'}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
