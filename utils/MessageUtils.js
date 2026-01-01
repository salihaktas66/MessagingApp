let sonId = 2; 

function idOlustur() {
  sonId += 1;
  return sonId;
}

const simdi = Date.now();

export const initialMessages = [
  {
    id: 2,
    type: 'text',
    text: 'Evet hocam ödevlerimi yapıyorum.',
    createdAt: simdi - 10000, 
    gonderen: 'Salih Aktaş',
  },
  {
    id: 1,
    type: 'text',
    text: 'Salih ödevlerini yapıyor musun?',
    createdAt: simdi - 3600000, 
    gonderen: 'Metin Özşahin',
  },
];

export function createTextMessage(text) {
  return {
    type: 'text',
    id: idOlustur(),
    text,
    createdAt: Date.now(), 
    gonderen: 'Salih Aktaş',
  };
}

export function createImageMessage(uri) {
  return {
    type: 'image',
    id: idOlustur(),
    uri,
    createdAt: Date.now(),
    gonderen: 'Salih Aktaş',
  };
}

export function createLocationMessage(coords) {
  return {
    type: 'location',
    id: idOlustur(),
    coordinate: coords,
    createdAt: Date.now(),
    gonderen: 'Salih Aktaş',
  };
}