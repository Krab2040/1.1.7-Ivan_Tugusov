import { createElement } from 'react';
import ReactDOM from 'react-dom/client';

const element = createElement('h3', { className: 'title' }, 'Вас заботит, что большое дерево не приносит пользы? Но зачем так печалиться? Почему бы не пересадить его в бесплодную местность, в широкую степь? Около него будут блуждать в недеянии, под ним будут спать в скитаниях. Дерево не погибнет раньше времени ни от топора, ни от секиры. Не принося никому пользы, оно не принесет и вреда.©');
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);