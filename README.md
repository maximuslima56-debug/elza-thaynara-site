# Elza Thaynara Lash Designer

Protótipo inicial do site de catálogo e agendamento.

## Catálogo organizado
- Extensão de cílios
- Cílios em tufos
- Sobrancelhas
- Micropigmentação
- Maquiagem
- Depilação

Cada serviço aparece individualmente, com sua variação e preço da tabela informada. O catálogo utiliza recortes das ilustrações da imagem de referência enviada pela cliente (cílios, sobrancelhas, cera de depilação e olho/maquiagem), sem copiar textos, preços ou botões da arte. Os painéis de manicure, limpeza de pele e hidratação facial não são usados. Não existe serviço de limpeza de pele e ele não aparece no catálogo.

## Regra de sinal desejada
- Sinal de R$ 20,00 antecipado por Pix ou cartão.
- O restante é pago presencialmente.
- O horário só deve ser confirmado depois da aprovação do pagamento do sinal.

## Limitações importantes desta versão
Este ZIP continua sendo apenas um protótipo de interface. O pagamento Pix/cartão ainda NÃO está conectado a um provedor, não existe confirmação real de pagamento e não há bloqueio compartilhado de horários. O formulário demonstra a regra do sinal, mas não cobra o valor. Antes de aceitar clientes, será necessário integrar um provedor de pagamento com webhook, banco de dados e autenticação segura.

Os pedidos atualmente ficam apenas no armazenamento local do navegador (`localStorage`) e não são compartilhados entre dispositivos.

## Executar
```bash
npm install
npm run dev
```

## Publicar
Comando de build: `npm run build`
Pasta de saída: `dist`

Envie todos os arquivos e pastas desta pasta para o repositório GitHub, mantendo a estrutura.
