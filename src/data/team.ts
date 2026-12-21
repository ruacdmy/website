type Member = {
  name: string;
  role?: string;
  reading?: string;
  message?: string;
  icon?: string;
  socials?: { label: string; url: string }[];
};

export const members: Member[] = [
  {
    name: 'Glim Glen',
    role: '理事長',
    reading: 'ぐりむ ぐれん',
    message: '世界中に音街ウナの魅力が伝わってほしい！',
    icon: '/team/Glim_Glen.png',
    socials: [
      {
        label: 'Prairie Card',
        url: 'https://my.prairie.cards/u/GlimGlen',
      },
    ],
  },
  {
    name: 'Shicoku',
    role: '学長',
    reading: 'しこく',
    message: 'ゆるくたのしく気ままにがんばります',
    icon: '/team/shicoku.png',
    socials: [
      {
        label: 'Home Page',
        url: 'https://shicoku.com',
      },
    ],
  },
  {
    name: 'サイスク',
    role: '教員',
    reading: 'さいすくぼーる',
    message: '音街ウナを広められるように頑張ります！',
    icon: '/team/saikus.jpg',
    socials: [
      {
        label: 'X',
        url: 'https://x.com/Asagiri_ao1',
      },
    ],
  },
];
