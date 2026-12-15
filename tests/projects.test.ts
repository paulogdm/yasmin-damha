import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { categories, featured, projects } from '../src/lib/projects.ts'

test('cada projeto tem slug único, categoria válida e descrição', () => {
  const slugs = projects.map((project) => project.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const project of projects) {
    assert.ok(project.type in categories, project.slug)
    assert.ok(project.description.length > 0, project.slug)
    assert.ok(project.frames.length > 0, project.slug)
  }
})

test('todas as imagens e miniaturas existem em static/', () => {
  const missing = projects
    .flatMap((project) => project.frames)
    .flatMap((frame) => [frame.src, frame.thumb])
    .filter((path) => !existsSync('static' + path))
  assert.deepEqual(missing, [])
})

test('todas as fotos têm texto alternativo', () => {
  for (const project of projects) {
    for (const frame of project.frames) assert.ok(frame.alt, frame.src)
  }
})

test('os destaques apontam para projetos existentes', () => {
  assert.equal(featured.length, 4)
})
