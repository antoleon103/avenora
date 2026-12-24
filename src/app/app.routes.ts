
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Avenora | Where Little Minds Grow',
    loadComponent: () =>
      import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'explore',
    title: 'Explore Activities | Avenora',
    loadComponent: () =>
      import('./features/explore/explore').then((m) => m.Explore),
  },
  {
    path: 'about',
    title: 'About Avenora | Our Story',
    loadComponent: () =>
      import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'activity/count-the-stars',
    title: 'Count the Stars | Avenora',
    loadComponent: () =>
      import('./features/activity-player/activity-player').then(
        (m) => m.ActivityPlayer,
      ),
  },
  {
    path: 'activity/letter-safari',
    title: 'Letter Safari | Avenora',
    loadComponent: () =>
      import('./features/letter-safari/letter-safari').then(
        (m) => m.LetterSafari,
      ),
  },
  {
    path: 'activity/shape-builder',
    title: 'Shape Builder | Avenora',
    loadComponent: () =>
      import('./features/shape-builder/shape-builder').then(
        (m) => m.ShapeBuilder,
      ),
  },
  {
    path: 'activity/animal-match',
    title: 'Animal Match | Avenora',
    loadComponent: () =>
      import('./features/animal-match/animal-match').then(
        (m) => m.AnimalMatch,
      ),
  },
  {
    path: 'activity/the-little-cloud',
    title: 'The Little Cloud | Avenora',
    loadComponent: () =>
      import('./features/the-little-cloud/the-little-cloud').then(
        (m) => m.TheLittleCloud,
      ),
  },
  {
    path: 'activity/color-garden',
    title: 'Color Garden | Avenora',
    loadComponent: () =>
      import('./features/color-garden/color-garden').then(
        (m) => m.ColorGarden,
      ),
  },
  {
    path: 'activity/word-detective',
    title: 'Word Detective | Avenora',
    loadComponent: () =>
      import('./features/word-detective/word-detective').then(
        (m) => m.WordDetective,
      ),
  },
  {
    path: 'activity/number-trail',
    title: 'Number Trail Adventures | Avenora',
    loadComponent: () =>
      import('./features/number-trail-adventures/number-trail-adventures').then(
        (m) => m.NumberTrailAdventures,
      ),
  },
  {
    path: 'activity/number-trail/flower-meadow',
    title: 'Flower Meadow | Avenora',
    loadComponent: () =>
      import('./features/number-trail/number-trail').then(
        (m) => m.NumberTrail,
      ),
  },
  {
    path: 'activity/pattern-puzzle',
    title: 'Pattern Puzzle | Avenora',
    loadComponent: () =>
      import('./features/pattern-puzzle/pattern-puzzle').then(
        (m) => m.PatternPuzzle,
      ),
  },
  {
    path: 'activity/story-maker',
    title: 'Story Maker | Avenora',
    loadComponent: () =>
      import('./features/story-maker/story-maker').then(
        (m) => m.StoryMaker,
      ),
  },
  {
    path: 'contact',
    title: 'Contact Us | Avenora',
    loadComponent: () =>
      import('./features/contact/contact').then((m) => m.Contact),
  },
  {
  path: 'for-parents',
  title: 'For Parents | Avenora',
  loadComponent: () =>
    import('./features/for-parents/for-parents')
      .then((m) => m.ForParents),
},
{
  path: 'register',
  title: 'Create Parent Account | Avenora',
  loadComponent: () =>
    import('./features/auth/register/register').then((m) => m.Register),
},
{
  path: 'verify-email',
  title: 'Verify Your Email | Avenora',
  loadComponent: () =>
    import('./features/auth/verify-email/verify-email').then(
      (m) => m.VerifyEmail,
    ),
},
{
  path: 'login',
  title: 'Parent Sign In | Avenora',
  loadComponent: () =>
    import('./features/auth/login/login').then((m) => m.Login),
},
{
  path: 'forgot-password',
  title: 'Forgot Password | Avenora',
  loadComponent: () =>
    import('./features/auth/forgot-password/forgot-password').then(
      (m) => m.ForgotPassword,
    ),
},
{
  path: 'reset-password',
  title: 'Reset Password | Avenora',
  loadComponent: () =>
    import('./features/auth/reset-password/reset-password').then(
      (m) => m.ResetPassword,
    ),
},
{
  path: 'parent-dashboard',
  title: 'Parent Dashboard | Avenora',
  loadComponent: () =>
    import('./features/parent-dashboard/parent-dashboard').then(
      (m) => m.ParentDashboard,
    ),
},
{
  path: 'child-profiles',
  title: 'Child Profiles | Avenora',
  loadComponent: () =>
    import('./features/child-profiles/child-profiles').then(
      (m) => m.ChildProfiles,
    ),
},
  {
    path: '**',
    redirectTo: '',
  },
];
