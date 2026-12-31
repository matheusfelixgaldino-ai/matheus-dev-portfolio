/*
 * Cartões da seção "Outros projetos".
 * Para trocar ou acrescentar fotos, coloque os arquivos em src/assets/img (a foto e a miniatura "-m")
 * e inclua um item em "photos". A primeira foto é a que aparece ao abrir o site.
 */
import qf from '../assets/img/qf.webp'
import partida from '../assets/img/jogo-partida.webp'
import partidaM from '../assets/img/jogo-partida-m.webp'
import lobby from '../assets/img/jogo-lobby.webp'
import lobbyM from '../assets/img/jogo-lobby-m.webp'
import cidade from '../assets/img/jogo-cidade.webp'
import cidadeM from '../assets/img/jogo-cidade-m.webp'
import treino from '../assets/img/jogo-treino.webp'
import treinoM from '../assets/img/jogo-treino-m.webp'
import bandeja from '../assets/img/choca-bandeja.webp'
import bandejaM from '../assets/img/choca-bandeja-m.webp'
import visor from '../assets/img/choca-visor.webp'
import visorM from '../assets/img/choca-visor-m.webp'
import controlador from '../assets/img/choca-controlador.webp'
import controladorM from '../assets/img/choca-controlador-m.webp'
import lampada from '../assets/img/choca-lampada.webp'
import lampadaM from '../assets/img/choca-lampada-m.webp'

export const projects = [
  {
    title: 'QueroFree',
    tone: 'c-blue',
    glow: '#5C8DFF',
    description: 'Plataforma que conecta freelancers a contratantes, feita em equipe de 7 na faculdade.',
    tech: 'React, TypeScript, Node.js e SQLite',
    codeUrl: 'https://github.com/matheusfelixgaldino-ai/QueroFree',
    wide: true,
    photos: [{ src: qf, alt: 'Página inicial do QueroFree', width: 1100, height: 726 }],
  },
  {
    title: 'Simulador de Gravidade',
    tone: 'c-orange',
    glow: '#FF8B1F',
    description: 'Jogo no Roblox com ilhas, evolução de força, pets e auras.',
    tech: 'Roblox Studio e Blender',
    photos: [
      { label: 'Partida', src: partida, thumb: partidaM, alt: 'Personagem puxando objetos com a força da gravidade no mapa da fazenda' },
      { label: 'Lobby', src: lobby, thumb: lobbyM, alt: 'Ilha flutuante do lobby, com portais, ovos de pets e a câmara de treino ao fundo' },
      { label: 'Cidade', src: cidade, thumb: cidadeM, alt: 'Ilha da cidade, com ruas e prédios' },
      { label: 'Treino', src: treino, thumb: treinoM, alt: 'Câmara de treino à noite, com luzes neon' },
    ],
  },
  {
    title: 'Chocadeira automática',
    tone: 'c-neon',
    glow: '#1FE0FF',
    description: 'TCC do técnico em Mecatrônica, em equipe de 3, para controlar temperatura e umidade. Fiz a lógica de controle, participei da usinagem e serralheria e apresentei à banca.',
    tech: 'Controlador de temperatura, sensores e lâmpada de aquecimento',
    photos: [
      { label: 'Bandeja', src: bandeja, thumb: bandejaM, alt: 'Bandeja da chocadeira com um ovo sobre a tela e as hastes' },
      { label: 'Visor', src: visor, thumb: visorM, alt: 'Ovo visto pela janela na tampa de isopor' },
      { label: 'Controlador', src: controlador, thumb: controladorM, alt: 'Controlador digital de temperatura ligado na tampa' },
      { label: 'Aquecimento', src: lampada, thumb: lampadaM, alt: 'Lâmpada acesa que aquece a chocadeira' },
    ],
  },
]
