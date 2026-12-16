/* =====================================================================
   CONFIGURAÇÃO DO SITE  (é o único arquivo que o comprador precisa editar)
   Abra com o Bloco de Notas, altere o que está entre aspas e salve.
   Depois envie a pasta de novo ao Netlify.
   ===================================================================== */
window.CONFIG = {

  /* --- Marca --- */
  MARCA: "Clauber Play",            // nome completo (aba do navegador, textos, rodapé)
  LOGO: ["Clauber", "Play"],        // logo no topo: parte normal + parte em destaque (vermelha)
  SELO: "IPTV",                     // etiqueta amarela ao lado do logo

  /* --- Contato e vendas --- */
  WHATSAPP: "5598986001270",        // SEU número: 55 + DDD + número, só dígitos. Ex.: 5511999998888
  PAGAMENTO: "Pix",                 // formas aceitas. Ex.: "Pix" ou "Pix ou cartão"
  TESTE_GRATIS: true,               // true = mostra botão de teste grátis | false = esconde
  TEXTO_TESTE: "Pedir teste grátis",
  MENSAGEM_COBRANCA: "Posso te passar os dados do Pix para renovar?", // usada no painel (botão Cobrar)

  /* Mensagem amistosa de lembrete (7 dias antes do vencimento), enviada pelo painel > Lembretes.
     Pode usar: {nome} {marca} {plano} {data} {quando} {pix}
     ({quando} vira "hoje", "amanhã" ou "daqui a N dias"). */
  MENSAGEM_LEMBRETE: "Olá, {nome}! 😊 Tudo bem? Passando para avisar que o seu acesso ao {marca} (plano {plano}) vence {quando}, em {data}. Para continuar assistindo sem interrupção, é só renovar. {pix} Qualquer dúvida, estou por aqui! 🙌",

  /* --- Onde salvar os cadastros feitos no site ---
     NETLIFY: deixe FORM_ENDPOINT vazio ("") - os cadastros vão para Netlify > Forms.
     GITHUB PAGES (ou outro): o GitHub não guarda formulários. Crie um formulário grátis
     em um serviço como Formspree (formspree.io) e cole aqui o endereço dele.
     Ex.: FORM_ENDPOINT: "https://formspree.io/f/abcdwxyz"
     Se o serviço exigir uma chave (ex.: Web3Forms), coloque em FORM_EXTRA:
     FORM_EXTRA: { access_key: "SUA-CHAVE" }  */
  FORM_ENDPOINT: "",
  FORM_EXTRA: {},

  /* --- Texto "Atualizado em ..." (deixe vazio "" para usar a data de hoje) --- */
  ATUALIZADO: "15 de dezembro de 2026",

  /* --- Planos (valores iniciais) ---
     dias: duração em dias | preco: valor em reais | destaque: selo opcional ("" = sem selo)
     Depois você pode mudar nomes e preços pelo painel (Planos e valores) sem editar aqui. */
  PLANOS: [
    { nome: "Basic",    dias: 30,  preco: 35 },
    { nome: "Medium",   dias: 90,  preco: 90 },
    { nome: "Platinum", dias: 180, preco: 200, destaque: "MENOR CUSTO" }
  ],

  /* --- O que todo plano inclui (aparece nos cartões e na seção "O que todo plano inclui") --- */
  INCLUI: [
    "Canais ao vivo, filmes e séries",
    "Acesso por usuário e senha",
    "Funciona em Smart TV, TV Box, celular e PC",
    "Suporte pelo WhatsApp",
    "Sem fidelidade e sem multa",
    "Sem renovação automática"
  ]
};
