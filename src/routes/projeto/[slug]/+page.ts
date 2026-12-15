import { error } from '@sveltejs/kit'
import { projectFor, projects } from '#lib/projects.ts'
import type { EntryGenerator, PageLoad } from './$types'

export const entries: EntryGenerator = () => projects.map(({ slug }) => ({ slug }))

export const load: PageLoad = ({ params }) => {
  const project = projectFor(params.slug)
  if (!project) error(404, 'Projeto não encontrado')
  return { project }
}
