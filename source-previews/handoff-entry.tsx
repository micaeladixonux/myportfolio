import { HandoffTile } from './handoff/tile';
import './tile.css';
import React from 'react';
import {createRoot} from 'react-dom/client';
import {AgentPrototype} from './handoff/prototype';
import './handoff/source.css';
import './handoff/embed.css';
createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('tile') ? <HandoffTile/> : <AgentPrototype variant="v3" handoffDemo/>);
if(new URLSearchParams(location.search).has('tile'))document.documentElement.classList.add('motion-tile');
