// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
  namespace App {
    interface PageState {
      // Where the visitor opened a project from, so "back" can return there.
      source?: 'hero' | 'portfolio'
    }
  }
}

export {}
