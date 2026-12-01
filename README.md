# Posts Dashboard (Atod Tech assessment)

A responsive Next.js dashboard that lists posts from JSONPlaceholder in a paginated table and lets you create a new post.

**Live demo:** https://atod-posts-dashboard.vercel.app
**Repository:** https://github.com/AirneyxTech/atod-posts-dashboard

## Stack

- Next.js 15 (App Router) with TypeScript
- Tailwind CSS
- TanStack React Query + Axios
- Formik + Yup

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

No environment variables are needed. The API base URL is set once in `src/lib/axios.ts`.

## Features

- Responsive layout: sidebar on large screens, collapsible menu on small screens
- Posts table (ID, User ID, Title, Body preview) with loading, error (with retry) and empty states
- Client-side pagination, 10 posts per page
- Create post modal with Formik + Yup validation, errors under each field, submit button disabled while the request runs
- Success message, and the new post shows at the top of the table
- Bonus: search posts by title

## Project structure

```
src/
  app/            layout, page, React Query provider
  components/     DashboardLayout, PostsDashboard, PostsTable, Pagination, Modal,
                  CreatePostForm, FormFields, Button, StateMessages
  hooks/          usePosts (useQuery), useCreatePost (useMutation)
  lib/            shared Axios instance, API functions, error helper
  types/          Post and NewPost types
```

## Main decisions

- **Shared Axios instance and API module.** The base URL lives in one place and components never call Axios directly.
- **Cache update instead of refetch.** JSONPlaceholder does not save new posts and always replies with id 101. After a successful POST the mutation writes the new post into the React Query cache with a unique local id, so repeated creates do not clash. `staleTime` is `Infinity` so a refetch does not wipe the new post.
- **Accessible modal built by hand.** `role="dialog"`, `aria-modal`, labelled title, focus moves into the dialog, Tab is trapped, Escape closes it, and focus returns to the button that opened it.
- **Forms.** Every field has a visible label, errors are linked with `aria-describedby`, and the form uses `noValidate` so Yup is the single source of validation.
- **Table on mobile.** The table scrolls horizontally inside a focusable region so it stays keyboard usable.

## Assumptions

- User ID is a select from 1 to 10, which matches the validation rule.
- Body preview is cut at 80 characters.
- Created posts exist only in the browser cache and disappear on reload, because the API does not store them.

## What I would improve with more time

- Unit and component tests (Vitest and React Testing Library)
- Post details page, edit and delete actions
- Skeleton loaders and optimistic updates
- Dark mode
- Server-side pagination and sorting by column