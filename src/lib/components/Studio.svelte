<script lang="ts">
  import Icon from './Icon.svelte'

  // Opens WhatsApp with the visitor's message ready to review; nothing is stored.
  function contact(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('nome')).trim()
    const email = String(fields.get('email')).trim()
    const message = String(fields.get('mensagem')).trim()
    if (!message) {
      const field = form.querySelector('textarea')!
      field.setCustomValidity('Escreva uma mensagem para continuar.')
      field.reportValidity()
      return
    }
    const url = new URL(form.action)
    url.searchParams.set(
      'text',
      ['Olá, Yasmin! Meu nome é ' + name + '.', message, email && 'Meu e-mail é ' + email]
        .filter(Boolean)
        .join('\n\n'),
    )
    window.open(url.href, '_blank', 'noopener,noreferrer')
  }
</script>

<section class="studio section-pad" id="escritorio" aria-labelledby="studio-title">
  <div class="portrait">
    <img
      loading="lazy"
      width="1200"
      height="1600"
      src="/assets/marca/yasmin-damha.webp"
      alt="A arquiteta Yasmin Damha em uma sala de estar."
    />
  </div>
  <div class="profile">
    <p class="kicker">O escritório</p>
    <h2 class="display" id="studio-title">Yasmin Damha</h2>
    <div class="bio">
      <p>
        Arquiteta e urbanista em São Carlos, no interior de São Paulo, Yasmin Damha desenvolve
        projetos de arquitetura e interiores para casas, apartamentos e espaços de trabalho.
      </p>
      <p>
        O ponto de partida é a rotina de quem vai usar cada ambiente. Da distribuição dos cômodos à
        escolha das cores e texturas, o escritório acompanha cada etapa do projeto e da execução.
      </p>
    </div>
    <a href="#contato" class="text-link">
      Falar com o escritório <Icon name="northeast" />
    </a>
  </div>
</section>

<section class="contact section-pad" id="contato" aria-labelledby="contact-title">
  <div class="contact-main">
    <div class="contact-copy">
      <p class="kicker">Contato</p>
      <h2 class="display" id="contact-title">Vamos conversar?</h2>
      <address>
        <a href="https://wa.me/5516997389333" target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> (16) 99738-9333
        </a>
        <a href="mailto:damha.arquitetura@gmail.com">damha.arquitetura@gmail.com</a>
        <a
          href="https://www.google.com/maps/search/?api=1&amp;query=Rua%20Nove%20de%20Julho%2C%202140%2C%20S%C3%A3o%20Carlos%2C%20SP%2C%2013560-042"
          class="address"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>
            Rua Nove de Julho, 2140
            <br />
            São Carlos, SP &nbsp; 13560-042
          </span>
          <Icon name="northeast" />
        </a>
      </address>
    </div>
    <form
      onsubmit={contact}
      id="contact-form"
      action="https://wa.me/5516997389333"
      target="_blank"
      rel="noopener noreferrer"
    >
      <label>
        Seu nome
        <input
          type="text"
          name="nome"
          required
          maxlength="90"
          pattern=".*\S.*"
          autocomplete="name"
        />
      </label>
      <label>
        E-mail <span>(opcional)</span>
        <input type="email" name="email" maxlength="150" autocomplete="email" />
      </label>
      <label>
        Conte um pouco sobre o seu projeto
        <textarea
          rows="3"
          name="mensagem"
          oninput={(event) => event.currentTarget.setCustomValidity('')}
          maxlength="1200"
          required></textarea>
      </label>
      <button class="outline" type="submit">
        Continuar no WhatsApp <Icon name="northeast" />
      </button>
    </form>
  </div>
  <footer>
    <a class="brand" href="#inicio">
      <img
        src="/assets/marca/logotipo-branco.webp"
        width="620"
        height="318"
        alt="Yasmin Damha, voltar ao início"
      />
    </a>
    <small>
      © <span id="year">{new Date().getFullYear()}</span> Yasmin Damha
    </small>
    <a class="up-link" href="#inicio">
      Voltar ao início <Icon name="arrow" direction="up" />
    </a>
  </footer>
</section>
