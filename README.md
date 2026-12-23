# MathMagic Aim

Extensão experimental de treinamento de trajetória para **GunBound World (GBW.gg)**. O objetivo é visualizar e comparar previsões balísticas e aprender ângulos/potência. Não é um sistema de garantia de acerto.

## Instalação (Chrome / Edge)

1. Baixe ou clone este repositório.
2. Abra `chrome://extensions` (Edge: `edge://extensions`).
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação** e selecione a pasta do projeto.
5. Abra ou recarregue uma partida em GBW.gg.

Após cada atualização manual dos arquivos, clique em **Recarregar** na página de extensões e atualize a partida.

## Uso básico

- O overlay acompanha a cena ao vivo e apresenta previsões quando os dados de câmera/estado estão disponíveis.
- Use **Ctrl + clique** na área de jogo para marcar um ponto-alvo e solicitar a trajetória calculada (a interação pode depender do estado da partida e do módulo de overlay).
- **Esc** limpa o alvo e a previsão.
- O HUD compacto **MathMagic Aim** fica no canto inferior direito e mostra mobile atual, último ângulo nativo observado e última força/tiro detectados no evento de disparo (somente observação local; se não houver evento, exibe estado vazio).
- Os dados de calibração são armazenados localmente no navegador; não há login próprio nem serviço remoto da extensão.

## Componentes

- `state-tracker.js`: observação e leitura de snapshots de estado.
- `camera-live-core.js`, `camera-live.js`: coleta observacional de câmera/posição.
- `terrain-live.js`: leitura opcional da máscara de terreno para o mobile compatível.
- `reference-shots.js`, `shot-models.js`, `mobile-params.js`: referências e parâmetros de trajetória.
- `physics.js`, `solver.js`: estimativa balística e ajuste por amostras.
- `shot-specials.js`, `trico-t2.js`, `turtle-t2.js`, `boomer-curves.js`, `tornado-projection.js`: modelos especiais, com cobertura variável por mobile/tiro.
- `trajectory.js`: overlay, seleção de alvo e fluxo de calibração.

## Precisão e limitações

- Os modelos não têm todos o mesmo nível de validação. Alguns são descritivos ou experimentais, outros usam amostras reais limitadas.
- Uma previsão visual não garante impacto: vento, terreno, colisões, tiros especiais, atualização do jogo e estados de câmera podem introduzir diferenças.
- O modelo pode indicar pouca referência disponível ou marcar a previsão como provisória. Trate isso como aviso real, não como detalhe cosmético.
- O loader depende de detalhes internos do site GBW.gg. Quando o bundle ou protocolo mudar, a extensão pode parar de coletar dados; os hooks devem falhar sem bloquear o jogo.
- A extensão foi concebida para observação/treinamento. Não envia comandos de rede nem altera o estado do jogo deliberadamente. A calibração pode observar eventos de disparo e ajustar dados locais.

## Checklist manual de regressão

Faça estes testes após atualizar a extensão ou quando GBW.gg mudar:

1. Fora de uma partida: nenhum erro fatal no console e o jogo continua navegável.
2. Entrando em uma partida: overlay aparece e a marca MathMagic Aim fica visível.
3. Snapshot ausente/antigo ou partida carregando: não mostrar previsão baseada em dados stale.
4. Partida multiplayer: reconhecer a cena sem assumir que só há um jogador.
5. Ctrl + clique dentro do canvas: marcar alvo; fora do canvas ou sobre painel: não marcar.
6. Esc: limpar alvo/resultado sem interferir no jogo.
7. Troca de turno, mobile, tiro, direção ou canvas: cancelar/invalidar previsão anterior.
8. Sem dados de terreno: solver funciona em modo aproximado e informa a limitação.
9. Nak T2 com máscara: só usar máscara se sceneId, revisão e mapId coincidirem.
10. Calibração: só aprender com evento válido, tiro/potência/ângulo compatíveis e dados recentes.
11. Recarregar a extensão e a partida: sem duplicar overlay, listeners ou hooks.
12. Conferir previsão contra tiros reais e registrar mobile, tiro, ângulo, potência, vento e erro de impacto antes de chamar um modelo de calibrado.

## Segurança e privacidade

A extensão não solicita credenciais nem possui backend. Os dados de calibração são locais. Os scripts de observação devem validar origem, tamanho e formato dos dados recebidos e evitar executar conteúdo recebido como código.

## Checks automatizados

Com Node.js instalado, na raiz do repositório execute:

```bash
node scripts/check-repo.mjs
```

O script valida o JSON do Manifest V3, branding/versão, arquivos JS declarados no manifesto, duplicações e sintaxe JavaScript usando `node --check`. Ele não substitui testes de integração nem valida a física dentro do jogo.

## Desenvolvimento

O projeto usa JavaScript vanilla e Manifest V3. Não há etapa de build configurada atualmente. Faça alterações pequenas, revise os arquivos que dependem de cada módulo e execute o checklist manual antes de publicar uma versão.

## Limites de precisão e calibração

- A extensão apresenta estimativas experimentais, não uma garantia de acerto.
- Os parâmetros por mobile e tiro ainda dependem de validação com disparos reais; o catálogo `mobile-params.js` se declara não calibrado.
- A calibração automática existente ajusta apenas o atraso de liberação da barra de força com base em eventos de disparo observados. Ela **não** calibra gravidade, velocidade, vento, ângulo, colisão ou raio de explosão.
- A máscara de terreno usada no Nak T2 é provisória e o alinhamento câmera/terreno ainda não foi validado; a extensão deve sinalizar esse estado.
- Não use a automação de força se a partida, o turno, o ângulo ou os dados da câmera estiverem inconsistentes. Interromper a carga pode liberar o tiro, conforme o comportamento do jogo.
- Para avançar a calibração balística, registre para cada tiro: mobile, tiro (1/2/SS), mapa, vento, ângulo, força, posição inicial, ponto de impacto observado e diferença entre previsto e real. Use uma amostra variada e repetível antes de ajustar coeficientes.

### Testes manuais obrigatórios antes de confiar nas previsões

1. Confirmar que o overlay aparece apenas em uma partida ativa e some em lobby, loading ou fim de partida.
2. Testar cada mobile e cada tipo de tiro em vento zero, vento positivo e negativo.
3. Comparar trajetória prevista e real em distâncias curtas, médias e longas.
4. Verificar mudança de câmera, escala, espelhamento, terreno destruído e mudança de turno.
5. Confirmar que Ctrl seleciona alvo, Esc limpa seleção e Alt esquerdo só inicia carga quando os dados e a solução estão atualizados.
6. Confirmar que a extensão não envia dados de conta, chat ou partidas para serviços externos.


## Registro de disparos para calibração

Para comparar previsão e resultado observado, mantenha um registro local por tiro com estes campos (CSV ou JSON): data/hora, mobile, tiro (shot1/shot2/SS), mapa/revisão, facing, ângulo nativo, inclinação do corpo, potência enviada/observada, vento (potência e direção), posição de lançamento, ponto de impacto observado, ponto previsto, erro em pixels e notas (terreno destruído, tornado/espelho ou efeito especial). Não inclua nome de conta, ID de usuário, chat, cookies, tokens ou conteúdo de rede.

**Amostra inválida para calibração:** dados incompletos, snapshot antigo, tiro de outro jogador, ângulo/potência não confirmados, câmera/escala desconhecida, terreno modificado sem revisão correspondente ou efeito especial não modelado. Marque esses registros como descartados, em vez de ajustar o solver.

## Níveis de confiabilidade

- **Experimental-base:** modelo genérico ou extrapolado; use como orientação visual.
- **Experimental-específico:** modelo com tratamento especial, mas ainda sujeito a limites documentados.
- **Provisório / aproximação:** máscara de terreno, emergência Nak ou interação especial ainda não confirmada por impactos reais.
- **Validado para cenário limitado:** só usar esse rótulo quando houver comparação repetível com tiros reais, condições de vento/mapa/tiro descritas e erro documentado. Não generalizar para outros mobiles ou condições.
