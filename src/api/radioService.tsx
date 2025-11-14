export interface RadioInfo {
  status: string;
  musica_atual: string;
  proxima_musica?: string;
  capa_musica?: string| null;
  titulo?: string;
  genero?: string;
}

//TROCAR AINDA 
const API_URL = 'https://radiovox.conectastm.com/api-json/T0RjMU9BPT0rRA';

export async function getRadioInfo(): Promise<RadioInfo | null> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Erro ao buscar dados da rádio');

    const data = await response.json();

    let musica = '-';
    if (typeof data.musica_atual === 'string' && data.musica_atual.trim() !== '') {
      musica = data.musica_atual;
    } else if (typeof data.musica_atual === 'object' && data.musica_atual !== null) {
      const { titulo, artista } = data.musica_atual;
      musica = titulo ? titulo : '-';
    }

    let capaValida: string | null = null;

    if (data.capa_musica && typeof data.capa_musica === 'string') {
      const url = data.capa_musica.trim();

      const ehValida =
        url.startsWith('https://') &&
        !url.toLowerCase().includes('default.jpg') &&
        !url.toLowerCase().includes('no-cover') &&
        !url.toLowerCase().includes('radio fm 96') &&
        !url.toLowerCase().includes('generic');

      if (ehValida) capaValida = url;
    }

    return {
      status: data.status,
      musica_atual: musica,
      proxima_musica: data.proxima_musica || '',
      capa_musica: capaValida, 
      titulo: data.titulo || '',
      genero: data.genero || '',
    };
  } catch (error) {
    console.error('Erro na API da rádio:', error);
    return null;
  }
}