export type Role = 'tank' | 'dps' | 'support';

export interface Hero {
  id: string;
  name: string;
  role: Role;
  imgUrl: string;
}

const BASE_URL = 'https://raw.githubusercontent.com/andrerfcsantos/overwatch-hero-picker/master/assets/images/heroes';

export const HEROES: Hero[] = [
  // Tanks
  { id: 'dva', name: 'D.Va', role: 'tank', imgUrl: `${BASE_URL}/dva.png` },
  { id: 'doomfist', name: 'Doomfist', role: 'tank', imgUrl: `${BASE_URL}/doomfist.png` },
  { id: 'hazard', name: 'Hazard', role: 'tank', imgUrl: `${BASE_URL}/hazard.png` },
  { id: 'junker-queen', name: 'Junker Queen', role: 'tank', imgUrl: `${BASE_URL}/junker-queen.png` },
  { id: 'mauga', name: 'Mauga', role: 'tank', imgUrl: `${BASE_URL}/mauga.png` },
  { id: 'orisa', name: 'Orisa', role: 'tank', imgUrl: `${BASE_URL}/orisa.png` },
  { id: 'ramattra', name: 'Ramattra', role: 'tank', imgUrl: `${BASE_URL}/ramattra.png` },
  { id: 'reinhardt', name: 'Reinhardt', role: 'tank', imgUrl: `${BASE_URL}/reinhardt.png` },
  { id: 'roadhog', name: 'Roadhog', role: 'tank', imgUrl: `${BASE_URL}/roadhog.png` },
  { id: 'sigma', name: 'Sigma', role: 'tank', imgUrl: `${BASE_URL}/sigma.png` },
  { id: 'winston', name: 'Winston', role: 'tank', imgUrl: `${BASE_URL}/winston.png` },
  { id: 'wrecking-ball', name: 'Wrecking Ball', role: 'tank', imgUrl: `${BASE_URL}/wrecking-ball.png` },
  { id: 'zarya', name: 'Zarya', role: 'tank', imgUrl: `${BASE_URL}/zarya.png` },
  { id: 'domina', name: 'Domina', role: 'tank', imgUrl: `${BASE_URL}/domina.png` }, // 2026
  
  // DPS
  { id: 'ashe', name: 'Ashe', role: 'dps', imgUrl: `${BASE_URL}/ashe.png` },
  { id: 'bastion', name: 'Bastion', role: 'dps', imgUrl: `${BASE_URL}/bastion.png` },
  { id: 'cassidy', name: 'Cassidy', role: 'dps', imgUrl: `${BASE_URL}/cassidy.png` },
  { id: 'echo', name: 'Echo', role: 'dps', imgUrl: `${BASE_URL}/echo.png` },
  { id: 'genji', name: 'Genji', role: 'dps', imgUrl: `${BASE_URL}/genji.png` },
  { id: 'hanzo', name: 'Hanzo', role: 'dps', imgUrl: `${BASE_URL}/hanzo.png` },
  { id: 'junkrat', name: 'Junkrat', role: 'dps', imgUrl: `${BASE_URL}/junkrat.png` },
  { id: 'mei', name: 'Mei', role: 'dps', imgUrl: `${BASE_URL}/mei.png` },
  { id: 'pharah', name: 'Pharah', role: 'dps', imgUrl: `${BASE_URL}/pharah.png` },
  { id: 'reaper', name: 'Reaper', role: 'dps', imgUrl: `${BASE_URL}/reaper.png` },
  { id: 'sojourn', name: 'Sojourn', role: 'dps', imgUrl: `${BASE_URL}/sojourn.png` },
  { id: 'soldier-76', name: 'Soldier: 76', role: 'dps', imgUrl: `${BASE_URL}/soldier-76.png` },
  { id: 'sombra', name: 'Sombra', role: 'dps', imgUrl: `${BASE_URL}/sombra.png` },
  { id: 'symmetra', name: 'Symmetra', role: 'dps', imgUrl: `${BASE_URL}/symmetra.png` },
  { id: 'torbjorn', name: 'Torbjörn', role: 'dps', imgUrl: `${BASE_URL}/torbjorn.png` },
  { id: 'tracer', name: 'Tracer', role: 'dps', imgUrl: `${BASE_URL}/tracer.png` },
  { id: 'venture', name: 'Venture', role: 'dps', imgUrl: `${BASE_URL}/venture.png` },
  { id: 'widowmaker', name: 'Widowmaker', role: 'dps', imgUrl: `${BASE_URL}/widowmaker.png` },
  { id: 'sierra', name: 'Sierra', role: 'dps', imgUrl: `${BASE_URL}/sierra.png` }, // 2026

  // Supports
  { id: 'ana', name: 'Ana', role: 'support', imgUrl: `${BASE_URL}/ana.png` },
  { id: 'baptiste', name: 'Baptiste', role: 'support', imgUrl: `${BASE_URL}/baptiste.png` },
  { id: 'brigitte', name: 'Brigitte', role: 'support', imgUrl: `${BASE_URL}/brigitte.png` },
  { id: 'illari', name: 'Illari', role: 'support', imgUrl: `${BASE_URL}/illari.png` },
  { id: 'juno', name: 'Juno', role: 'support', imgUrl: `${BASE_URL}/juno.png` },
  { id: 'kiriko', name: 'Kiriko', role: 'support', imgUrl: `${BASE_URL}/kiriko.png` },
  { id: 'lifeweaver', name: 'Lifeweaver', role: 'support', imgUrl: `${BASE_URL}/lifeweaver.png` },
  { id: 'lucio', name: 'Lúcio', role: 'support', imgUrl: `${BASE_URL}/lucio.png` },
  { id: 'mercy', name: 'Mercy', role: 'support', imgUrl: `${BASE_URL}/mercy.png` },
  { id: 'moira', name: 'Moira', role: 'support', imgUrl: `${BASE_URL}/moira.png` },
  { id: 'zenyatta', name: 'Zenyatta', role: 'support', imgUrl: `${BASE_URL}/zenyatta.png` },
  { id: 'jetpack-cat', name: 'Jetpack Cat', role: 'support', imgUrl: `${BASE_URL}/jetpack-cat.png` }, // 2026
];