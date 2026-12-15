import { createRootRoute, HeadContent, Link, Outlet, Scripts } from '@tanstack/react-router'
import { Layout } from '../components/Layout'
import { Symbols } from '../components/Icon'
import css from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#f9f8f4' },
      { title: 'Yasmin Damha | Arquitetura e Interiores em São Carlos' },
      {
        name: 'description',
        content:
          'Conheça os projetos residenciais, comerciais e de interiores de Yasmin Damha, arquiteta em São Carlos, SP.',
      },
    ],
    links: [
      { rel: 'icon', href: '/assets/marca/icone.png' },
      { rel: 'stylesheet', href: css },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        <Symbols />
        {children}
        <Scripts />
      </body>
    </html>
  ),
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
  notFoundComponent: () => (
    <section className="section-pad">
      <h1 className="display">Página não encontrada</h1>
      <Link className="text-link" to="/">
        Voltar ao início
      </Link>
    </section>
  ),
})
