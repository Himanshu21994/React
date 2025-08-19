import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return (
    <div>
      <h1>Custom APP</h1>
    </div>
  );
}

const ReactElement = {
    type:'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'visit google'
};

const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit google</a>
);

const  anotherUser= "Rohit"

const reactElement = React.createElement(
  'a',
  { href: 'https://google.com', target: '_blank' },
  'Visit google',
  anotherUser
);

createRoot(document.getElementById('root')).render(
  reactElement
)
