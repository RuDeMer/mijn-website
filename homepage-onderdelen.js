/* homepage-onderdelen.js voor Ruben's rommelhoekje: gereedschap, animaties, iconen, scorebord, sticker, coulissen en de stijl van de kaarten. Upload een nieuwe versie van dit bestand om de homepage bij te werken. */
;(function () {
var s = document.createElement('style'); s.id = 'onderdelen-stijl'; s.textContent = "\n.rek { position: relative; }\n.rek.zijkant { position: absolute; top: 7rem; height: 50rem; width: calc((100% - var(--inhoud)) / 2 - 2rem); display: none; z-index: 0; }\n.rek.zijkant.links { left: 1rem; }\n.rek.zijkant.rechts { right: 1rem; }\n.muurlaag { position: absolute; left: 0; top: 0; width: 100%; pointer-events: none; z-index: 3; }\n.gs { position: absolute; pointer-events: none; user-select: none; -webkit-user-select: none; filter: drop-shadow(3px 5px 0 rgba(0,0,0,.25)); z-index: 1; }\n.gs svg { display: block; pointer-events: none; overflow: visible; }\n.gs svg * { pointer-events: visiblePainted; cursor: grab; }\n.gs.sleept { z-index: 30; filter: drop-shadow(9px 16px 0 rgba(0,0,0,.22)); }\n.gs.sleept svg * { cursor: grabbing; }\n.gs-haak { position: absolute; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #A8B3CC; box-shadow: 0 2px 0 rgba(0,0,0,.45); pointer-events: none; z-index: 2; transition: opacity .2s; }\n@media (pointer: coarse) { .gs svg * { cursor: pointer; } }\n.gs-sleept, .gs-sleept * { -webkit-user-select: none !important; user-select: none !important; cursor: grabbing !important; }\n\n.dag b { display: inline-block; }\n.label-icoon svg { transform-origin: 50% 80%; }\n/* sinds 0.6 is het gereedschap verborgen: al vanaf het begin (anders is het heel even te zien, tot home_v6 er is), en de rommeltjes en de hoge advertentie komen samen met de rest van de pagina tevoorschijn */\n.rek, .gs, .muurlaag, .terughangen { display: none !important; }\nbody:not(.hp-klaar) #rm-laag, body:not(.hp-klaar) .tg-reclame-hoog { opacity: 0; }\n@media (prefers-reduced-motion: no-preference) { body.hp-klaar #rm-laag, body.hp-klaar .tg-reclame-hoog { transition: opacity .25s ease; } }\n"; document.head.appendChild(s);
})();
;(function () {

const SPELICONEN = {"tijd": "<ellipse cx=\"30\" cy=\"60\" rx=\"18\" ry=\"3\" fill=\"#231A26\" opacity=\".2\"/><path d=\"M45 23 C50 25 50 31 49 37\" fill=\"none\" stroke=\"#C8323C\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M18 12 C18 24 27 27 28 31 C27 35 18 38 18 50 H42 C42 38 33 35 32 31 C33 27 42 24 42 12Z\" fill=\"#DCEBF5\" stroke=\"#231A26\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M21.5 16.5 Q30 26 38.5 16.5Z\" fill=\"#E9B949\"/><path d=\"M21 49.5 Q30 38 39 49.5Z\" fill=\"#E9B949\"/><path d=\"M30 30 V44\" stroke=\"#E9B949\" stroke-width=\"1.6\"/><path d=\"M15 12 V50 M45 12 V50\" stroke=\"#231A26\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><rect x=\"11\" y=\"6\" width=\"38\" height=\"6\" rx=\"2\" fill=\"#7A4E2D\" stroke=\"#231A26\" stroke-width=\"2.2\"/><rect x=\"11\" y=\"50\" width=\"38\" height=\"6\" rx=\"2\" fill=\"#7A4E2D\" stroke=\"#231A26\" stroke-width=\"2.2\"/><g transform=\"rotate(12 54 44)\"><path d=\"M48 36 H61 V52 H48 L44 44Z\" fill=\"#F2DDA0\" stroke=\"#231A26\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"48.6\" cy=\"44\" r=\"1.6\" fill=\"#231A26\"/><path d=\"M52 41 h6 M52 45 h6 M52 49 h4\" stroke=\"#C8323C\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></g>", "glas": "<ellipse cx=\"32\" cy=\"60\" rx=\"22\" ry=\"3.5\" fill=\"#231A26\" opacity=\".22\"/><path d=\"M12 30a20 20 0 0 1 40 0z\" fill=\"#E9C043\"/><rect x=\"12\" y=\"30\" width=\"20\" height=\"15\" fill=\"#2B5EA8\"/><rect x=\"32\" y=\"30\" width=\"20\" height=\"15\" fill=\"#C0392B\"/><rect x=\"12\" y=\"45\" width=\"28\" height=\"13\" fill=\"#23855A\"/><rect x=\"40\" y=\"45\" width=\"12\" height=\"13\" fill=\"#8E2453\"/><path d=\"M17 28a15 15 0 0 1 9-11\" stroke=\"#fff\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" opacity=\".55\"/><path d=\"M15.5 34h5M15.5 49h4\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".35\"/><path d=\"M12 58V30a20 20 0 0 1 40 0v28zM12 30h40M12 45h40M32 30v15M40 45v13\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/><polygon points=\"32,12 34.4,18.6 41.4,18.8 35.9,23.1 37.9,29.8 32,25.8 26.1,29.8 28.1,23.1 22.6,18.8 29.6,18.6\" fill=\"#FFF1A8\" stroke=\"#1F2333\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>", "quiz": "<ellipse cx=\"32\" cy=\"55\" rx=\"24\" ry=\"6\" fill=\"#231A26\" opacity=\".25\"/><rect x=\"9\" y=\"39\" width=\"46\" height=\"14\" rx=\"4\" fill=\"#3B3170\" stroke=\"#231A26\" stroke-width=\"3\"/><path d=\"M15 39c0-10 7.5-17 17-17s17 7 17 17z\" fill=\"#E8262E\" stroke=\"#231A26\" stroke-width=\"3\"/><path d=\"M22 31c2-3.6 5-5.6 9-6\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M8 13 32 4l24 9-24 9z\" fill=\"#231A26\"/><path d=\"M21 17v6c3 2.5 19 2.5 22 0v-6\" fill=\"#2F2440\" stroke=\"#231A26\" stroke-width=\"2\"/><path d=\"M32 13l18 3v11\" stroke=\"#E9B949\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"28\" r=\"2.6\" fill=\"#E9B949\"/>", "gracht": "<circle cx=\"32\" cy=\"32\" r=\"28\" fill=\"#8EC5EE\" stroke=\"#231A26\" stroke-width=\"3\"/><path d=\"M15 47V27h4v-5h4v-5h4v-5h10v5h4v5h4v5h4v20z\" fill=\"#9A4A30\" stroke=\"#231A26\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M32 12V8\" stroke=\"#231A26\" stroke-width=\"2\"/><rect x=\"22\" y=\"30\" width=\"6\" height=\"7\" fill=\"#F2EEE4\" stroke=\"#231A26\" stroke-width=\"1.5\"/><rect x=\"36\" y=\"30\" width=\"6\" height=\"7\" fill=\"#F2EEE4\" stroke=\"#231A26\" stroke-width=\"1.5\"/><rect x=\"29\" y=\"19\" width=\"6\" height=\"6\" fill=\"#F2EEE4\" stroke=\"#231A26\" stroke-width=\"1.5\"/><path d=\"M29 47v-7h6v7\" fill=\"#2E4634\" stroke=\"#231A26\" stroke-width=\"1.5\"/><path d=\"M6.5 47h51a28 28 0 0 1-51 0z\" fill=\"#2F6FB5\" stroke=\"#231A26\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M14 52q3-2 6 0t6 0 6 0 6 0 6 0 6 0\" stroke=\"#FBF6E9\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>", "koor": "<path d=\"M3 4h10c-2.5 14-2.5 36 1 56H3z\" fill=\"#A52634\" stroke=\"#231A26\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M61 4H51c2.5 14 2.5 36-1 56h11z\" fill=\"#A52634\" stroke=\"#231A26\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M3 4h58v6H3z\" fill=\"#E9B949\" stroke=\"#231A26\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M17 62c1-9 6-13 15-13s14 4 15 13z\" fill=\"#1F2333\" stroke=\"#231A26\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M28 50l4 5 4-5\" fill=\"#FFFFFF\" stroke=\"#231A26\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"33\" r=\"13.5\" fill=\"#F2C3A0\" stroke=\"#231A26\" stroke-width=\"2.2\"/><path d=\"M18.6 31c0-10 6-15.5 13.4-15.5S45.4 21 45.4 31c-3-5-7.4-7-13.4-7s-10.4 2-13.4 7z\" fill=\"#3A2618\" stroke=\"#231A26\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M25 32q2.6 2.2 5.2 0M33.8 32q2.6 2.2 5.2 0\" fill=\"none\" stroke=\"#231A26\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><ellipse cx=\"32\" cy=\"40\" rx=\"3.6\" ry=\"4.6\" fill=\"#7A1E26\" stroke=\"#231A26\" stroke-width=\"1.8\"/><circle cx=\"24.5\" cy=\"37\" r=\"2\" fill=\"#E88A8A\" opacity=\".7\"/><circle cx=\"39.5\" cy=\"37\" r=\"2\" fill=\"#E88A8A\" opacity=\".7\"/><path d=\"M47 14v12\" stroke=\"#231A26\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><ellipse cx=\"44.6\" cy=\"26.4\" rx=\"3.3\" ry=\"2.6\" fill=\"#231A26\" transform=\"rotate(-20 44.6 26.4)\"/><path d=\"M47 14c3 1 4.5 3 4 6\" fill=\"none\" stroke=\"#231A26\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>", "schuiver": "<rect x=\"9\" y=\"4\" width=\"46\" height=\"13\" rx=\"5\" fill=\"#C8323C\" stroke=\"#231A26\" stroke-width=\"3\"/><circle cx=\"17\" cy=\"10.5\" r=\"2\" fill=\"#FFE76A\"/><circle cx=\"25\" cy=\"10.5\" r=\"2\" fill=\"#FFE76A\"/><circle cx=\"32\" cy=\"10.5\" r=\"2\" fill=\"#FFE76A\"/><circle cx=\"39\" cy=\"10.5\" r=\"2\" fill=\"#FFE76A\"/><circle cx=\"47\" cy=\"10.5\" r=\"2\" fill=\"#FFE76A\"/><rect x=\"11\" y=\"17\" width=\"42\" height=\"29\" fill=\"#2F4C8F\" stroke=\"#231A26\" stroke-width=\"3\"/><rect x=\"11\" y=\"27\" width=\"28\" height=\"7\" fill=\"#C9D0D8\" stroke=\"#231A26\" stroke-width=\"2.2\"/><ellipse cx=\"19\" cy=\"25.5\" rx=\"5\" ry=\"2\" fill=\"#E9B949\" stroke=\"#231A26\" stroke-width=\"1.8\"/><ellipse cx=\"30\" cy=\"25\" rx=\"5\" ry=\"2\" fill=\"#E9B949\" stroke=\"#231A26\" stroke-width=\"1.8\"/><ellipse cx=\"44\" cy=\"40\" rx=\"5.5\" ry=\"2.2\" fill=\"#E9B949\" stroke=\"#231A26\" stroke-width=\"1.8\"/><ellipse cx=\"33\" cy=\"41\" rx=\"5.5\" ry=\"2.2\" fill=\"#E9B949\" stroke=\"#231A26\" stroke-width=\"1.8\"/><rect x=\"7\" y=\"46\" width=\"50\" height=\"13\" rx=\"3\" fill=\"#C8323C\" stroke=\"#231A26\" stroke-width=\"3\"/><ellipse cx=\"48\" cy=\"49.5\" rx=\"4.8\" ry=\"2\" fill=\"#FFE76A\" stroke=\"#231A26\" stroke-width=\"1.6\"/><ellipse cx=\"21\" cy=\"50\" rx=\"4.8\" ry=\"2\" fill=\"#E9B949\" stroke=\"#231A26\" stroke-width=\"1.6\"/>", "helpdesk": "<g stroke=\"#231A26\" stroke-width=\"2.2\" stroke-linejoin=\"round\"><rect x=\"14\" y=\"5\" width=\"32\" height=\"54\" rx=\"6\" fill=\"#3B4FB8\"/><rect x=\"18\" y=\"12\" width=\"24\" height=\"38\" rx=\"2\" fill=\"#F1F2F6\"/></g><path d=\"M21 17h12a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-8l-4 3z\" fill=\"#FFFFFF\" stroke=\"#231A26\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M39 31H27a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h8l4 3z\" fill=\"#DCE4FF\" stroke=\"#231A26\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"54\" r=\"2\" fill=\"#F1F2F6\"/><path d=\"M50 10v26\" stroke=\"#231A26\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M50 10h11l-3.4 5 3.4 5H50z\" fill=\"#C8323C\" stroke=\"#231A26\" stroke-width=\"2\" stroke-linejoin=\"round\"/>", "casino": "<g transform=\"rotate(-12 24 30)\"><rect x=\"8\" y=\"8\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#FBF6E9\" stroke=\"#231A26\" stroke-width=\"2.2\"/><path d=\"M14.5 14.5v6.5M14.5 14.5l3.2 6.5M14.5 17.8h2.4\" stroke=\"#C8323C\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M22 34c-5-3.2-7.4-5.8-7.4-8.3a3.7 3.7 0 0 1 7.4-.9 3.7 3.7 0 0 1 7.4.9c0 2.5-2.4 5.1-7.4 8.3z\" fill=\"#C8323C\"/></g><circle cx=\"41\" cy=\"41\" r=\"18\" fill=\"#C8323C\" stroke=\"#231A26\" stroke-width=\"2.2\"/><g fill=\"#FBF6E9\"><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(0 41 41)\"/><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(45 41 41)\"/><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(90 41 41)\"/><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(135 41 41)\"/><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(180 41 41)\"/><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(225 41 41)\"/><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(270 41 41)\"/><rect x=\"39\" y=\"23.6\" width=\"4\" height=\"5.4\" rx=\"1\" transform=\"rotate(315 41 41)\"/></g><circle cx=\"41\" cy=\"41\" r=\"11\" fill=\"#E8545D\" stroke=\"#FBF6E9\" stroke-width=\"1.6\"/><path d=\"M34.6 45.6l-1.3-8.2 4.7 3.7 3-5.8 3 5.8 4.7-3.7-1.3 8.2z\" fill=\"#FFD45C\" stroke=\"#231A26\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>", "groepjes": "<g stroke=\"#231A26\" stroke-width=\"2.2\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"6\" width=\"25\" height=\"23\" rx=\"5\" fill=\"#FFB357\" transform=\"rotate(-7 17.5 17.5)\"/><rect x=\"34\" y=\"5\" width=\"25\" height=\"23\" rx=\"5\" fill=\"#5FCDB8\" transform=\"rotate(6 46.5 16.5)\"/><rect x=\"5\" y=\"35\" width=\"25\" height=\"23\" rx=\"5\" fill=\"#D54373\" transform=\"rotate(5 17.5 46.5)\"/><rect x=\"34\" y=\"35\" width=\"25\" height=\"23\" rx=\"5\" fill=\"#333F98\" transform=\"rotate(-5 46.5 46.5)\"/></g><circle cx=\"17.5\" cy=\"18\" r=\"4.2\" fill=\"#231A26\"/><path d=\"M46.5 11.5l5.6 9.6h-11.2z\" fill=\"#231A26\"/><rect x=\"13.5\" y=\"42.5\" width=\"8\" height=\"8\" rx=\"1\" fill=\"#fff\"/><path d=\"M46.50 40.80 L48.03 44.90 L52.40 45.08 L48.97 47.80 L50.14 52.02 L46.50 49.60 L42.86 52.02 L44.03 47.80 L40.60 45.08 L44.97 44.90Z\" fill=\"#FFD45C\"/>", "kaarten": "<g transform=\"rotate(-14 26 36)\"><rect x=\"10\" y=\"12\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#2F4C8F\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"14\" y=\"16\" width=\"20\" height=\"32\" rx=\"2\" fill=\"none\" stroke=\"#F2DDA0\" stroke-width=\"1.6\"/><path d=\"M24 25l5 7-5 7-5-7z\" fill=\"#F2DDA0\"/></g><g transform=\"rotate(11 40 34)\"><rect x=\"25\" y=\"12\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M39 41c-6.5-4.2-9.5-7.6-9.5-10.8a4.8 4.8 0 0 1 9.5-1.2 4.8 4.8 0 0 1 9.5 1.2c0 3.2-3 6.6-9.5 10.8z\" fill=\"#C8323C\"/><path d=\"M29 15.5v6M29 15.5l3 6M29 18.5h2.4\" stroke=\"#C8323C\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/></g>", "woord": "<g transform=\"rotate(-8 18 34)\"><rect x=\"5\" y=\"20\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#5F6470\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M12 27h10M17 27v11\" stroke=\"#E6E3DA\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"rotate(6 46 30)\"><rect x=\"35\" y=\"16\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#F2DDA0\" stroke=\"#C8323C\" stroke-width=\"2.4\" stroke-dasharray=\"4 2.4\"/><path d=\"M41 34l6-12 6 12M43.2 29.6h7.6\" stroke=\"#9E2430\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><rect x=\"20\" y=\"30\" width=\"26\" height=\"26\" rx=\"4\" fill=\"#2E8B62\" stroke=\"#1F2333\" stroke-width=\"2\"/><circle cx=\"41\" cy=\"35\" r=\"2\" fill=\"#fff\"/><path d=\"M25 37l3 12 5-8 5 8 3-12\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "doos": "<path d=\"M8 26l24-10 24 10v24L32 60 8 50z\" fill=\"#C99A5B\" stroke=\"#7A4E2D\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M8 26l24 10 24-10M32 36v24\" stroke=\"#7A4E2D\" stroke-width=\"2\" fill=\"none\"/><path d=\"M8 26l-4-9 24-9 4 8zM56 26l4-9-24-9-4 8z\" fill=\"#DDB27A\" stroke=\"#7A4E2D\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"38\" y=\"40\" width=\"12\" height=\"8\" rx=\"1\" fill=\"#FBF6E9\" transform=\"rotate(-22 44 44)\"/>", "puzzel": "<path d=\"M12 18h12a6 6 0 1 1 12 0h12v12a6 6 0 1 1 0 12v12H36a6 6 0 1 0-12 0H12V42a6 6 0 1 0 0-12z\" fill=\"#C8323C\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/>", "dobbelsteen": "<g transform=\"rotate(-10 32 32)\"><rect x=\"12\" y=\"12\" width=\"40\" height=\"40\" rx=\"8\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"2.4\"/><g fill=\"#1F2333\"><circle cx=\"22\" cy=\"22\" r=\"3.4\"/><circle cx=\"42\" cy=\"22\" r=\"3.4\"/><circle cx=\"32\" cy=\"32\" r=\"3.4\"/><circle cx=\"22\" cy=\"42\" r=\"3.4\"/><circle cx=\"42\" cy=\"42\" r=\"3.4\"/></g></g>", "controller": "<path d=\"M18 22h28c7 0 12 6 13 15l1 8c1 7-6 10-10 5l-5-6H19l-5 6c-4 5-11 2-10-5l1-8c1-9 6-15 13-15z\" fill=\"#2F4C8F\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M19 30v10M14 35h10\" stroke=\"#F2DDA0\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"31\" r=\"3\" fill=\"#C8323C\"/><circle cx=\"50\" cy=\"37\" r=\"3\" fill=\"#E9B949\"/>", "potlood": "<g transform=\"rotate(40 32 32)\"><rect x=\"25\" y=\"4\" width=\"14\" height=\"40\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"25\" y=\"4\" width=\"14\" height=\"7\" fill=\"#C8323C\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M25 44l7 14 7-14z\" fill=\"#F1D9B5\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M30 54l2 4 2-4z\" fill=\"#1F2333\"/><path d=\"M32 11v33\" stroke=\"#B8862F\" stroke-width=\"1.5\"/></g>", "ster": "<path d=\"M32 6l7.6 16.4 17.9 2.1-13.3 12.2 3.6 17.7L32 45.6l-15.8 8.8 3.6-17.7L6.5 24.5l17.9-2.1z\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M24 30a8 8 0 0 0 16 0\" stroke=\"#1F2333\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>", "hamer": "<g transform=\"rotate(-35 32 32)\"><rect x=\"28\" y=\"20\" width=\"8\" height=\"40\" rx=\"3\" fill=\"#B5793F\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"14\" y=\"8\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#8C939E\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"44\" y=\"6\" width=\"8\" height=\"18\" rx=\"2\" fill=\"#6F7785\" stroke=\"#1F2333\" stroke-width=\"2\"/></g>", "vlaai": "<defs><clipPath id=\"vlaai-icoon-knip\"><circle cx=\"31\" cy=\"32\" r=\"19\"/></clipPath></defs><ellipse cx=\"34\" cy=\"37\" rx=\"28\" ry=\"25\" fill=\"#1F2333\" opacity=\".18\"/><circle cx=\"31\" cy=\"32\" r=\"27\" fill=\"#C98A43\" stroke=\"#1F2333\" stroke-width=\"2\"/><circle cx=\"31\" cy=\"32\" r=\"23.5\" fill=\"none\" stroke=\"#E0AE66\" stroke-width=\"3.2\" stroke-dasharray=\"4 2.6\"/><circle cx=\"31\" cy=\"32\" r=\"19\" fill=\"#A8162B\"/><g clip-path=\"url(#vlaai-icoon-knip)\" stroke=\"#E0AE66\" stroke-width=\"3.6\"><g transform=\"rotate(45 31 32)\"><path d=\"M8 24h46M8 32h46M8 40h46\"/></g><g transform=\"rotate(-45 31 32)\"><path d=\"M8 24h46M8 32h46M8 40h46\"/></g></g>", "hotel": "<rect x=\"10\" y=\"14\" width=\"44\" height=\"44\" fill=\"#C8323C\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"6\" y=\"10\" width=\"52\" height=\"6\" fill=\"#23252B\"/><g fill=\"#9FD3E8\" stroke=\"#1F2333\" stroke-width=\"1.5\"><rect x=\"15\" y=\"21\" width=\"8\" height=\"8\"/><rect x=\"28\" y=\"21\" width=\"8\" height=\"8\"/><rect x=\"41\" y=\"21\" width=\"8\" height=\"8\"/><rect x=\"15\" y=\"34\" width=\"8\" height=\"8\"/><rect x=\"41\" y=\"34\" width=\"8\" height=\"8\"/></g><rect x=\"27\" y=\"40\" width=\"10\" height=\"18\" fill=\"#7A4E2D\" stroke=\"#1F2333\" stroke-width=\"1.5\"/><path d=\"M24 38h16l2 4H22z\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"4\" width=\"28\" height=\"7\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"1.5\"/><g fill=\"#1F2333\"><rect x=\"21\" y=\"6\" width=\"2\" height=\"3\"/><rect x=\"25\" y=\"6\" width=\"2\" height=\"3\"/><rect x=\"29\" y=\"6\" width=\"2\" height=\"3\"/><rect x=\"33\" y=\"6\" width=\"2\" height=\"3\"/><rect x=\"37\" y=\"6\" width=\"2\" height=\"3\"/><rect x=\"41\" y=\"6\" width=\"2\" height=\"3\"/></g>", "beker": "<path d=\"M20 10h24v14a12 12 0 0 1-24 0z\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M20 14h-6a6 6 0 0 0 6 10M44 14h6a6 6 0 0 1-6 10\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"2.5\"/><path d=\"M29 36h6v8h-6z\" fill=\"#C99A2E\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"22\" y=\"44\" width=\"20\" height=\"7\" rx=\"1.5\" fill=\"#7A4E2D\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M27 15v9\" stroke=\"#FFF3C4\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M32 52v0\" /><rect x=\"27\" y=\"46\" width=\"10\" height=\"3\" fill=\"#E9B949\"/>", "pakje": "<path d=\"M14 8l4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4v52l-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4z\" fill=\"#2F8BD6\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"16\" y=\"14\" width=\"34\" height=\"8\" rx=\"1.5\" fill=\"#23252B\"/><rect x=\"17\" y=\"25\" width=\"32\" height=\"26\" rx=\"3\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"1.5\"/><path d=\"M33 30l2.5 5.5 6 .6-4.5 4 1.3 5.9L33 43l-5.3 3 1.3-5.9-4.5-4 6-.6z\" fill=\"#E9B949\" stroke=\"#8C6A0A\" stroke-width=\"1.2\"/><path d=\"M14 8h40\" stroke=\"#6EE8F0\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/><rect x=\"22\" y=\"54\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#1E4F8C\"/>", "steek": "<circle cx=\"31\" cy=\"33\" r=\"27\" fill=\"#E2B47E\" stroke=\"#1F2333\" stroke-width=\"2.6\"/><circle cx=\"31\" cy=\"33\" r=\"21.5\" fill=\"#FBF7EF\" stroke=\"#1F2333\" stroke-width=\"2.2\"/><path d=\"M10 25a22 22 0 0 1 12-13\" fill=\"none\" stroke=\"#F6D9A8\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"25\" y=\"1.5\" width=\"12\" height=\"8\" rx=\"2.5\" fill=\"#B5652F\" stroke=\"#1F2333\" stroke-width=\"2.2\"/><circle cx=\"31\" cy=\"5.5\" r=\"1.6\" fill=\"#F6CB2F\"/><circle cx=\"17\" cy=\"27\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"17\" cy=\"32\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"17\" cy=\"37\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"22\" cy=\"22\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"22\" cy=\"27\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"22\" cy=\"32\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"22\" cy=\"37\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"22\" cy=\"42\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"27\" cy=\"17\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"27\" cy=\"22\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"27\" cy=\"27\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"27\" cy=\"32\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"27\" cy=\"37\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"27\" cy=\"42\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"27\" cy=\"47\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"32\" cy=\"17\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"32\" cy=\"22\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"32\" cy=\"27\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"32\" cy=\"32\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"32\" cy=\"37\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"32\" cy=\"42\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"32\" cy=\"47\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"37\" cy=\"17\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"37\" cy=\"22\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"37\" cy=\"27\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"37\" cy=\"32\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"37\" cy=\"37\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"37\" cy=\"42\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"37\" cy=\"47\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"42\" cy=\"22\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"42\" cy=\"27\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"42\" cy=\"32\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"42\" cy=\"37\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"42\" cy=\"42\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"47\" cy=\"27\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"47\" cy=\"32\" r=\".6\" fill=\"#C9B79A\"/><circle cx=\"47\" cy=\"37\" r=\".6\" fill=\"#C9B79A\"/><path d=\"M18.7 22.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#F28CA0\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M23.7 22.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#F28CA0\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M33.7 22.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M38.7 22.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M18.7 27.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#F28CA0\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M23.7 27.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M28.7 27.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M33.7 27.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M38.7 27.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M23.7 32.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M28.7 32.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M33.7 32.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M28.7 37.7l4.6 4.6m0-4.6l-4.6 4.6\" stroke=\"#D9455F\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M31 41c4 6 10 9 17 8\" fill=\"none\" stroke=\"#E8577A\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M46 50l13 9\" stroke=\"#1F2333\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><path d=\"M46 50l13 9\" stroke=\"#D8DEE4\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><ellipse cx=\"48.4\" cy=\"51.7\" rx=\"1.6\" ry=\".8\" transform=\"rotate(35 48.4 51.7)\" fill=\"#1F2333\"/>", "recht": "<rect x=\"12\" y=\"20\" width=\"40\" height=\"32\" rx=\"2.5\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-dasharray=\"3.2 3\" opacity=\".4\"/><g transform=\"rotate(-13 32 9)\"><path d=\"M32 9L19 21M32 9L45 21\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"12\" y=\"20\" width=\"40\" height=\"32\" rx=\"2.5\" fill=\"#C99566\" stroke=\"#1F2333\" stroke-width=\"2.4\"/><rect x=\"17.5\" y=\"25.5\" width=\"29\" height=\"21\" fill=\"#C3D8EB\" stroke=\"#1F2333\" stroke-width=\"1.6\"/><path d=\"M17.5 39.5c5-4.5 10-5.5 15-3s9.5 2.5 14 .5v9.5h-29z\" fill=\"#9CC6A6\"/><path d=\"M22 39v-5l3.5-3 3.5 3v5\" fill=\"#E0857A\" stroke=\"#1F2333\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"40.5\" cy=\"30.5\" r=\"3\" fill=\"#F2D58C\" stroke=\"#1F2333\" stroke-width=\"1.2\"/></g><circle cx=\"32\" cy=\"9\" r=\"2.8\" fill=\"#BDC5CD\" stroke=\"#1F2333\" stroke-width=\"1.6\"/><path d=\"M38 60.5c7 1.2 13.5-.8 18-6.5\" fill=\"none\" stroke=\"#7FB08F\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M51.5 53.2l4.8.6.4 4.6\" fill=\"none\" stroke=\"#7FB08F\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "opgevoel": "<path d=\"M2.5 46a29.5 29.5 0 0 1 59 0z\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M9 46a23 23 0 0 1 6.74-16.26\" fill=\"none\" stroke=\"#C8323C\" stroke-width=\"7.5\"/><path d=\"M15.74 29.74a23 23 0 0 1 32.52 0\" fill=\"none\" stroke=\"#E9B949\" stroke-width=\"7.5\"/><path d=\"M48.26 29.74A23 23 0 0 1 55 46\" fill=\"none\" stroke=\"#2E8B62\" stroke-width=\"7.5\"/><path d=\"M32 46l15.5-13.5\" stroke=\"#1F2333\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"46\" r=\"5.5\" fill=\"#C8323C\" stroke=\"#1F2333\" stroke-width=\"2.6\"/><rect x=\"1.5\" y=\"46\" width=\"61\" height=\"10\" rx=\"3.5\" fill=\"#2F4C8F\" stroke=\"#1F2333\" stroke-width=\"2.8\"/><path d=\"M54 3l2.3 5.2 5.2 2.3-5.2 2.3L54 18l-2.3-5.2-5.2-2.3 5.2-2.3z\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>", "mengelmoes": "<g transform=\"rotate(-9 21 37)\"><rect x=\"7.5\" y=\"24.5\" width=\"29\" height=\"29\" rx=\"8\" fill=\"#2F5BD3\"/><rect x=\"5\" y=\"22\" width=\"29\" height=\"29\" rx=\"8\" fill=\"#A9C8FF\" stroke=\"#1F2333\" stroke-width=\"2.6\"/><path d=\"M19.5 28.5c-4 4.8-6.2 8-6.2 11a6.2 6.2 0 0 0 12.4 0c0-3-2.2-6.2-6.2-11z\" fill=\"#2F5BD3\" stroke=\"#1F2333\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M16.6 39.6a3 3 0 0 0 2.2 2.8\" fill=\"none\" stroke=\"#FBF6E9\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><g transform=\"rotate(10 43 29)\"><rect x=\"31.5\" y=\"16.5\" width=\"29\" height=\"29\" rx=\"8\" fill=\"#FF4FA3\"/><rect x=\"29\" y=\"14\" width=\"29\" height=\"29\" rx=\"8\" fill=\"#FFE27A\" stroke=\"#1F2333\" stroke-width=\"2.6\"/><path d=\"M43.6 19.5c.8 4 6.4 6.3 6.4 12.2a6.4 6.4 0 0 1-12.8 0c0-3.2 1.9-4.6 3-6.6 1 1.9 1.8 2.8 2.9 3.1.9-2.9.9-5.6.5-8.7z\" fill=\"#FF7A2E\" stroke=\"#1F2333\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M43.2 35.7c-1.4 0-2.4-1-2.4-2.4 0-1.2.8-2 1.5-3 .5 1 1 1.4 1.7 1.6.6-.6.9-1.3 1-2.1.7.9 1.1 1.8 1.1 2.8 0 1.8-1.3 3.1-2.9 3.1z\" fill=\"#FFD60A\"/></g><path d=\"M50.5 47.5l2.2 5.4 5.4 2.2-5.4 2.2-2.2 5.4-2.2-5.4-5.4-2.2 5.4-2.2z\" fill=\"#FF4FA3\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"9\" cy=\"10\" r=\"2.2\" fill=\"#00A57A\"/><circle cx=\"16\" cy=\"6.5\" r=\"1.5\" fill=\"#FF4FA3\"/><circle cx=\"14.5\" cy=\"13\" r=\"1.2\" fill=\"#2F5BD3\"/>", "wheels": "<path d=\"M4 24h14M2 33h12M5 42h11\" stroke=\"#1F2333\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"33\" r=\"23\" fill=\"#1F2333\"/><circle cx=\"38\" cy=\"33\" r=\"18\" fill=\"#F28C28\"/><circle cx=\"38\" cy=\"33\" r=\"13\" fill=\"#4A2818\"/><path d=\"M38 20v26M25 33h26M29 24l18 18M47 24L29 42\" stroke=\"#F2DDA0\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"33\" r=\"6\" fill=\"#F6F0E4\" stroke=\"#1F2333\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"32\" r=\"1.4\" fill=\"#1F2333\"/><circle cx=\"40\" cy=\"32\" r=\"1.4\" fill=\"#1F2333\"/>", "steiger": "<path d=\"M14 58V12M50 58V12M14 26h36M14 44h36M14 26l36 18\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M14 58V12M50 58V12M14 26h36M14 44h36M14 26l36 18\" fill=\"none\" stroke=\"#B8C0C8\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"6\" width=\"52\" height=\"9\" rx=\"2.5\" fill=\"#E0A64E\" stroke=\"#1F2333\" stroke-width=\"3\"/><path d=\"M18 10.5h6M32 10.5h6M46 10.5h4\" stroke=\"#B07A2E\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"26\" r=\"3.2\" fill=\"#2F6FB5\" stroke=\"#1F2333\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"44\" r=\"3.2\" fill=\"#2F6FB5\" stroke=\"#1F2333\" stroke-width=\"2\"/><circle cx=\"14\" cy=\"44\" r=\"3.2\" fill=\"#2F6FB5\" stroke=\"#1F2333\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"26\" r=\"3.2\" fill=\"#2F6FB5\" stroke=\"#1F2333\" stroke-width=\"2\"/>", "fiets": "<circle cx=\"17\" cy=\"42\" r=\"11\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"4\"/><circle cx=\"47\" cy=\"42\" r=\"11\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"4\"/><circle cx=\"17\" cy=\"42\" r=\"2.5\" fill=\"#8C939E\"/><circle cx=\"47\" cy=\"42\" r=\"2.5\" fill=\"#8C939E\"/><path d=\"M17 42l10-18h16l4 18M27 24l8 18h-18M43 24l-2-7h-6\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 42l10-18h16l4 18M27 24l8 18h-18M43 24l-2-7h-6\" fill=\"none\" stroke=\"#8E1F2A\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 20h10\" stroke=\"#1F2333\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M33 13h8\" stroke=\"#1F2333\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M46 8c3 0 6 2 6 5\" fill=\"none\" stroke=\"#E9B949\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M49 4c5 1 8 4 8 9\" fill=\"none\" stroke=\"#E9B949\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>", "bel": "<ellipse cx=\"32\" cy=\"61\" rx=\"15\" ry=\"2.6\" fill=\"#231A26\" opacity=\".2\"/><g stroke=\"#1F2333\" stroke-width=\"2.6\"><circle cx=\"13\" cy=\"11\" r=\"8\" fill=\"#E8414E\"/><circle cx=\"30\" cy=\"11\" r=\"8\" fill=\"#3A86E8\"/><circle cx=\"47\" cy=\"11\" r=\"8\" fill=\"#F5C330\"/><circle cx=\"21.5\" cy=\"25.5\" r=\"8\" fill=\"#3DB06A\"/></g><path d=\"M40 25.5h-3.5M55 25.5h3.5M47.5 18v-2.5M47.5 33v2.5M42.2 20.2l-2.2-2.2M52.8 20.2l2.2-2.2M42.2 30.8l-2.2 2.2M52.8 30.8l2.2 2.2\" stroke=\"#E8414E\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"47.5\" cy=\"25.5\" r=\"5\" fill=\"#9B5BD4\" stroke=\"#1F2333\" stroke-width=\"2.4\"/><g fill=\"#fff\" opacity=\".8\"><circle cx=\"10\" cy=\"8\" r=\"2.2\"/><circle cx=\"27\" cy=\"8\" r=\"2.2\"/><circle cx=\"44\" cy=\"8\" r=\"2.2\"/><circle cx=\"18.5\" cy=\"22.5\" r=\"2.2\"/></g><path d=\"M34.5 44l3.2-5.5M40 35l2-3.4\" stroke=\"#1F2333\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".5\"/><path d=\"M18 60a14 14 0 0 1 28 0z\" fill=\"#B9834F\" stroke=\"#1F2333\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"49\" r=\"7\" fill=\"#9B5BD4\" stroke=\"#1F2333\" stroke-width=\"2.6\"/><circle cx=\"29.5\" cy=\"46.5\" r=\"2\" fill=\"#fff\" opacity=\".8\"/>", "rob": "<path d=\"M6 12q0-6 6-6h40q6 0 6 6v20q0 6-6 6H26l-10 9v-9h-4q-6 0-6-6z\" fill=\"#FFE76A\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"29\" text-anchor=\"middle\" font-family=\"Impact, Arial Black, sans-serif\" font-size=\"16\" font-weight=\"900\" fill=\"#C8323C\" transform=\"rotate(-6 32 26)\">ROB</text><path d=\"M38 60h14q3 0 3-3l2-10q0-3-3-3h-7l1-6q0-4-3-4l-6 9v17z\" fill=\"#F2C2A8\" stroke=\"#1F2333\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><rect x=\"32\" y=\"45\" width=\"6\" height=\"15\" rx=\"1.5\" fill=\"#2F6FD6\" stroke=\"#1F2333\" stroke-width=\"2.4\"/>", "arend": "<ellipse cx=\"32\" cy=\"60\" rx=\"18\" ry=\"3\" fill=\"#231A26\" opacity=\".2\"/><path d=\"M14 50h36\" stroke=\"#1F2333\" stroke-width=\"2.4\"/><path d=\"M28 50l4-30 4 30z\" fill=\"#7A6248\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M27 40h10M29 30h6\" stroke=\"#1F2333\" stroke-width=\"1.8\"/><path d=\"M10 26q10-8 18-2l4 3 4-3q8-6 18 2q-8 0-12 6l-10 2-10-2q-4-6-12-6z\" fill=\"#5A3A22\" stroke=\"#1F2333\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"27\" r=\"3.2\" fill=\"#F4F0E6\" stroke=\"#1F2333\" stroke-width=\"1.6\"/><path d=\"M32 29l1.6 2.4h-3.2z\" fill=\"#E9B949\"/>", "rommelkroon": "<rect x=\"6\" y=\"6\" width=\"52\" height=\"52\" rx=\"5\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"3\"/><path d=\"M6 23h52M6 40h52M23 6v52M40 6v52\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"7.5\" y=\"7.5\" width=\"15\" height=\"15\" fill=\"#F4A6A6\"/><rect x=\"40.5\" y=\"24\" width=\"16\" height=\"15\" fill=\"#A9C4F5\"/><rect x=\"24\" y=\"41\" width=\"15\" height=\"15.5\" fill=\"#B8E0A0\"/><path d=\"M27 34l-1.5-10 5 4 3.5-7 3.5 7 5-4-1.5 10z\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M45 13l7 7M52 13l-7 7\" stroke=\"#1F2333\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".6\"/>", "ritme": "<rect x=\"8\" y=\"22\" width=\"26\" height=\"26\" rx=\"3\" fill=\"#8AFF6A\" stroke=\"#1F2333\" stroke-width=\"3\"/><rect x=\"14\" y=\"30\" width=\"4\" height=\"5\" fill=\"#1F2333\"/><rect x=\"24\" y=\"30\" width=\"4\" height=\"5\" fill=\"#1F2333\"/><rect x=\"15\" y=\"39\" width=\"12\" height=\"2.6\" fill=\"#1F2333\"/><path d=\"M44 10v24\" stroke=\"#1F2333\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M44 10l12 4v7l-12-4\" fill=\"#FF5AA8\" stroke=\"#1F2333\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><ellipse cx=\"40\" cy=\"35\" rx=\"5.5\" ry=\"4.2\" fill=\"#FF5AA8\" stroke=\"#1F2333\" stroke-width=\"2.6\"/><path d=\"M4 56h56\" stroke=\"#5EE6FF\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M44 56l6-8 6 8z\" fill=\"#1F2333\"/>", "vlieger": "<path d=\"M6 34L58 8 34 56l-6-16z\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M58 8L28 40l-22-6z\" fill=\"#DCE4F5\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M58 8L28 40l6 16\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M4 50q8-4 14 0M10 58q6-3 12 0\" fill=\"none\" stroke=\"#5EC2E8\" stroke-width=\"3\" stroke-linecap=\"round\"/>", "blok": "<path d=\"M32 6L56 18 32 30 8 18z\" fill=\"#5FA83E\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M8 18l24 12v28L8 46z\" fill=\"#8A5A36\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M56 18L32 30v28l24-12z\" fill=\"#6E4426\" stroke=\"#1F2333\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M8 18l24 12 24-12\" fill=\"none\" stroke=\"#7CC452\" stroke-width=\"2\"/><path d=\"M14 24v6M22 28v8M42 30v6M50 26v8\" stroke=\"#5FA83E\" stroke-width=\"3\" stroke-linecap=\"round\"/>", "pretpark": "<circle cx=\"32\" cy=\"26\" r=\"20\" fill=\"none\" stroke=\"#C8323C\" stroke-width=\"4\"/><circle cx=\"32\" cy=\"26\" r=\"20\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"1.5\" opacity=\".6\"/><path d=\"M32 6v40M12 26h40M18 12l28 28M46 12L18 40\" stroke=\"#E9B949\" stroke-width=\"2.5\"/><circle cx=\"32\" cy=\"26\" r=\"4\" fill=\"#1F2333\"/><path d=\"M20 58l12-32 12 32\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"4\" stroke-linejoin=\"round\"/><rect x=\"6\" y=\"56\" width=\"52\" height=\"5\" rx=\"2\" fill=\"#2E8B62\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"27\" y=\"2\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#2F8BD6\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"47\" y=\"22\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#F6CB2F\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"7\" y=\"22\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#E8577A\" stroke=\"#1F2333\" stroke-width=\"2\"/>", "duiker": "<ellipse cx=\"32\" cy=\"60\" rx=\"18\" ry=\"3\" fill=\"#231A26\" opacity=\".2\"/><ellipse cx=\"16\" cy=\"38\" rx=\"3\" ry=\"4\" fill=\"#DCA686\" stroke=\"#1F2333\" stroke-width=\"1.6\"/><ellipse cx=\"48\" cy=\"38\" rx=\"3\" ry=\"4\" fill=\"#DCA686\" stroke=\"#1F2333\" stroke-width=\"1.6\"/><path d=\"M17 32c0 14 6 23 15 23s15-9 15-23c0-8-6-12-15-12s-15 4-15 12z\" fill=\"#EFC6A6\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M15 31c-1-12 7-20 18-20 9 0 15 5 16 12l-2 6c-3-5-7-8-12-8-6 0-9 2-14 3l-3 8z\" fill=\"#33231C\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M21 19c5-5 14-6 21-2M25 23c4-3 9-3 13-2\" stroke=\"#6A4E3C\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"27\" width=\"36\" height=\"14\" rx=\"6\" fill=\"#22262E\" stroke=\"#1F2333\" stroke-width=\"2\"/><rect x=\"17\" y=\"29.5\" width=\"30\" height=\"9\" rx=\"4\" fill=\"#9FD3E0\"/><path d=\"M19 30.5h11l-1.2 5.5c-.4 1.6-2 2-4.5 2s-4-.6-4.6-2z M34 30.5h11l-.7 5.5c-.6 1.6-2.1 2-4.6 2s-4.1-.4-4.5-2z\" fill=\"none\" stroke=\"#8A93A3\" stroke-width=\"1.4\"/><circle cx=\"25\" cy=\"33.5\" r=\"1.6\" fill=\"#2A201C\"/><circle cx=\"39\" cy=\"33.5\" r=\"1.6\" fill=\"#2A201C\"/><path d=\"M20 31l3-.5\" stroke=\"#FFFFFF\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M24 45.5c3-1.2 5-1.2 8-.2 3-1 5-1 8 .2\" stroke=\"#4B3629\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"27\" y=\"47\" width=\"10\" height=\"4.5\" rx=\"2\" fill=\"#22262E\" stroke=\"#1F2333\" stroke-width=\"1.2\"/><path d=\"M29 53.5c1 1.6 5 1.6 6 0\" stroke=\"#4B3629\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"51\" cy=\"17\" r=\"3\" fill=\"#CFF4FF\" stroke=\"#1F2333\" stroke-width=\"1.4\"/><circle cx=\"55\" cy=\"10\" r=\"2\" fill=\"#CFF4FF\" stroke=\"#1F2333\" stroke-width=\"1.2\"/>", "idee": "<rect x=\"10\" y=\"22\" width=\"44\" height=\"34\" rx=\"4\" fill=\"#C8323C\" stroke=\"#1F2333\" stroke-width=\"2.5\"/><rect x=\"18\" y=\"28\" width=\"28\" height=\"6\" rx=\"3\" fill=\"#1F2333\"/><path d=\"M14 56h36v4H14z\" fill=\"#9E2430\" stroke=\"#1F2333\" stroke-width=\"2\"/><circle cx=\"44\" cy=\"16\" r=\"11\" fill=\"#FFE76A\" stroke=\"#1F2333\" stroke-width=\"2.5\"/><path d=\"M40 26h8v5h-8z\" fill=\"#9AA6C2\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M41 15q3-4 6 0\" stroke=\"#E9B949\" stroke-width=\"2\" fill=\"none\"/><path d=\"M44 1v-3M55 6l3-2M33 6l-3-2M58 16h3M30 16h-3\" stroke=\"#E9B949\" stroke-width=\"2.5\" stroke-linecap=\"round\" transform=\"translate(0 2)\"/><rect x=\"20\" y=\"40\" width=\"24\" height=\"10\" rx=\"2\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M20 40l12 6 12-6\" fill=\"none\" stroke=\"#1F2333\" stroke-width=\"2\"/>", "label": "<path d=\"M14 10h24l16 16-24 28-20-18z\" fill=\"#F2DDA0\" stroke=\"#1F2333\" stroke-width=\"2\" stroke-linejoin=\"round\" transform=\"rotate(8 32 32)\"/><circle cx=\"24\" cy=\"21\" r=\"4\" fill=\"#2F4C8F\" stroke=\"#1F2333\" stroke-width=\"2\"/><path d=\"M24 17c-6-8-14-6-16-1\" stroke=\"#1F2333\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>", "reclame": "<rect x=\"10\" y=\"8\" width=\"32\" height=\"52\" rx=\"6\" fill=\"#1F2333\"/><rect x=\"14\" y=\"14\" width=\"24\" height=\"38\" rx=\"3\" fill=\"#FBF6E9\"/><path d=\"M22 25 L32 33 L22 41 Z\" fill=\"#C8323C\" stroke=\"#1F2333\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"56\" r=\"1.8\" fill=\"#6A6F80\"/><path d=\"M47.0 4.0 L49.9 8.0 L54.6 6.5 L54.7 11.4 L59.4 13.0 L56.5 17.0 L59.4 21.0 L54.7 22.6 L54.6 27.5 L49.9 26.0 L47.0 30.0 L44.1 26.0 L39.4 27.5 L39.3 22.6 L34.6 21.0 L37.5 17.0 L34.6 13.0 L39.3 11.4 L39.4 6.5 L44.1 8.0Z\" fill=\"#E9B949\" stroke=\"#1F2333\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><rect x=\"45.4\" y=\"10\" width=\"3.2\" height=\"9\" rx=\"1.6\" fill=\"#1F2333\"/><circle cx=\"47\" cy=\"23\" r=\"1.9\" fill=\"#1F2333\"/>", "huis": "<ellipse cx=\"32\" cy=\"60\" rx=\"18\" ry=\"3\" fill=\"#231A26\" opacity=\".2\"/><path d=\"M23 42l-3 13M41 42l3 13M19 51h7M38 51h7\" stroke=\"#7A4E2D\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"17\" y=\"24\" width=\"30\" height=\"19\" rx=\"1.5\" fill=\"#FBF6E9\" stroke=\"#1F2333\" stroke-width=\"2.4\"/><path d=\"M12 26L32 9l20 17z\" fill=\"#C8323C\" stroke=\"#1F2333\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><rect x=\"23\" y=\"28\" width=\"18\" height=\"12\" fill=\"#3B4C6E\" stroke=\"#1F2333\" stroke-width=\"1.8\"/><path d=\"M26 40v-5l2-4 2 3h4l2-3 2 4v5z\" fill=\"#7F796B\" stroke=\"#1F2333\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"29.6\" cy=\"36.4\" r=\"1\" fill=\"#D0CC7C\"/><circle cx=\"34.4\" cy=\"36.4\" r=\"1\" fill=\"#D0CC7C\"/><path d=\"M31.3 38.2h1.4l-.7.8z\" fill=\"#D88F7E\"/><path d=\"M40 41c1.5 3-.5 5.5 2 8\" stroke=\"#40342A\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M41.6 46.6c.3 1.3.4 2 .9 2.6\" stroke=\"#B28B5C\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M38 18l1-6h4v9\" fill=\"#B5B0A4\" stroke=\"#1F2333\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>", "cryptisch": "<ellipse cx=\"32\" cy=\"60\" rx=\"21\" ry=\"3\" fill=\"#231A26\" opacity=\".2\"/><g transform=\"rotate(-5 32 32)\"><path d=\"M9 9l4 2.2 4-2.2 4 2.2 4-2.2 4 2.2 4-2.2 4 2.2 4-2.2 4 2.2 4-2.2 4 2.2v39.6l-4-2.2-4 2.2-4-2.2-4 2.2-4-2.2-4 2.2-4-2.2-4 2.2-4-2.2-4 2.2-4-2.2z\" fill=\"#F3EEDF\" stroke=\"#231A26\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M14 19h23\" stroke=\"#231A26\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M14 27h13M14 32h13M14 37h13M14 42h10\" stroke=\"#8A8577\" stroke-width=\"2.1\" stroke-linecap=\"round\"/><path d=\"M36 30.5a7 7 0 1 1 9.6 6.3c-2.2 1-2.9 2.4-2.9 5\" fill=\"none\" stroke=\"#C8323C\" stroke-width=\"4.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"42.7\" cy=\"47.3\" r=\"2.8\" fill=\"#C8323C\"/></g>", "letterval": "<rect x=\"4\" y=\"30\" width=\"56\" height=\"30\" rx=\"4\" fill=\"#7A4E2D\" stroke=\"#231A26\" stroke-width=\"2.4\"/><g stroke=\"#231A26\" stroke-width=\"2\"><rect x=\"9\" y=\"34\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#5E9E3E\"/><rect x=\"25\" y=\"34\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#D9533D\"/><rect x=\"41\" y=\"34\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#E8862A\"/><rect x=\"25\" y=\"6\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#4F7FBF\"/></g><path d=\"M32 22v8\" stroke=\"#231A26\" stroke-width=\"2.6\" stroke-dasharray=\"3 3\"/><text x=\"16\" y=\"45.5\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"11\" text-anchor=\"middle\" fill=\"#fff\">L</text><text x=\"32\" y=\"45.5\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"11\" text-anchor=\"middle\" fill=\"#fff\">E</text><text x=\"48\" y=\"45.5\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"11\" text-anchor=\"middle\" fill=\"#fff\">T</text><text x=\"32\" y=\"17.5\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"11\" text-anchor=\"middle\" fill=\"#fff\">V</text>", "klinker": "<g stroke=\"#231A26\" stroke-width=\"2.2\"><rect x=\"5\" y=\"5\" width=\"26\" height=\"26\" fill=\"#D8D2C3\"/><rect x=\"33\" y=\"5\" width=\"26\" height=\"26\" fill=\"#EDE8DB\"/><rect x=\"5\" y=\"33\" width=\"26\" height=\"26\" fill=\"#EDE8DB\"/><rect x=\"33\" y=\"33\" width=\"26\" height=\"26\" fill=\"#D8D2C3\"/></g><path d=\"M12 27V9\" stroke=\"#231A26\" stroke-width=\"2.6\"/><path d=\"M12 9l12 5-12 5z\" fill=\"#C8323C\"/><text x=\"46\" y=\"27\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"20\" text-anchor=\"middle\" fill=\"#231A26\">K</text><text x=\"18\" y=\"55\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"20\" text-anchor=\"middle\" fill=\"#C8323C\">A</text><text x=\"46\" y=\"55\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2E8B3A\">2</text>"};
document.querySelectorAll('.label:not(.leeg) .label-kaart').forEach(a => {
  let s = a.querySelector('.label-icoon');
  if (!s) { s = document.createElement('span'); s.className = 'label-icoon'; s.setAttribute('aria-hidden', 'true'); a.prepend(s); }
  const n = SPELICONEN[a.dataset.icoon] ? a.dataset.icoon : 'doos';
  s.innerHTML = '<svg viewBox="0 0 64 64" focusable="false">' + SPELICONEN[n] + '</svg>';
});

// ================================================================ HOMEPAGE 0.8: overzichtelijk in categorieën
(function v8() {
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', v8); return; }
  if (!document.querySelector('.held') || !document.querySelector('.label-kaart')) return; // alleen op de homepage
  const CATEGORIEEN = [
    { id: 'werelden', naam: 'Werelden om te ontdekken', kort: 'Werelden', paginas: ['rubendeduiker', 'rommelhotel', 'rommelland', 'rommelblok', 'rommelarend', 'rommelgracht'], woorden: /avontuur|wereld|hotel|3d|ontdek|duik|gracht/ },
    { id: 'verzamelen', naam: 'Verzamelen en bouwen', kort: 'Verzamelen', paginas: ['mengelmoes', 'rommelbeesten', 'vlaaienbakker'], woorden: /verzamel|bouw|bak|klik/ },
    { id: 'snel', naam: 'Snel een potje', kort: 'Snel een potje', paginas: ['rommelschuiver', 'helpdesk', 'rommelcasino', 'huisopstelten', 'opgevoel', 'rommelwheels', 'productiefiets', 'vouwvlieger', 'rommelritme', 'rommelpoker', 'rob'], woorden: /ritme|kaart|vlieg|race|arcade|fiets|ren|casino|fiche|chat|helpdesk/ },
    { id: 'puzzels', naam: 'Puzzels', kort: 'Puzzels', paginas: ['terugindetijd', 'rommelglas', 'proefwerk', 'rommelgroepjes', 'rommelwoord', 'cryptisch', 'letterval', 'klinkermijnen', 'reclame', 'steigerstress', 'rommelkroon', 'rommelbel'], woorden: /puzzel|woord|raad|denk|steiger|reclame|cryptisch|letter|klinker/ },
    { id: 'rustig', naam: 'Even rustig', kort: 'Rustig', paginas: ['coulissenkoor', 'rommelrecht', 'rommelsteek'], woorden: /rustig|borduur|steek|ontspan|kleur|koor|zing/ },
    { id: 'meer', naam: 'Rond het rommelhoekje', kort: 'Meer', paginas: ['scorebord', 'ideeenbox'], woorden: /tool|bord|box|idee|score/ },
  ];
  const pagina = a => ((a.getAttribute('href') || '').split('/').pop() || '').replace(/\.html?$/, '').toLowerCase();
  const leesJSON = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  // de woordspellen (Cryptisch, Letterval, Klinkermijnen): één teken per dag in d ('.' niet gespeeld, 1-9 gelukt, x niet gelukt), dag 0 is 8 oktober 2026
  const woordVg = (k, open) => { const s = leesJSON(k); if (!s || typeof s.d !== 'string') return null; const n = new Date(), i = Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(2026, 9, 8)) / 864e5), x = s.d[i] || '.', ok = c => /[1-9]/.test(c || '.');
    let r = 0; for (let j = ok(x) ? i : i - 1; j >= 0 && ok(s.d[j]); j--) r++; return [(ok(x) ? 'Vandaag gelukt' : x === 'x' ? 'Vandaag niet gelukt' : open) + (r > 1 ? ' · reeks van ' + r + ' dagen' : ''), null]; };
  // grote getallen zoals de Vlaaienbakker ze schrijft (fmt() in vlaaienbakker.html): tot een miljoen voluit, dan met een naam tot deciljard, daarboven m × 10^e
  // grote getallen zoals de Vlaaienbakker ze schrijft: met een naam tot centiljard (10^603), daarboven als macht; met de keuze van de speler (getal in vlaaienbakker-v1)
  const STAM = [['', 'm', 'b', 'tr', 'quadr', 'quint', 'sext', 'sept', 'oct', 'non'], ['', 'un', 'duo', 'tre', 'quattuor', 'quin', 'sex', 'septen', 'octo', 'novem'], ['', 'dec', 'vigint', 'trigint', 'quadragint', 'quinquagint', 'sexagint', 'septuagint', 'octogint', 'nonagint']];
  const getalNaam = i => { const n = Math.ceil(i / 2); return (n < 10 ? STAM[0][n] : n === 100 ? 'cent' : STAM[1][n % 10] + STAM[2][Math.floor(n / 10)]) + (i % 2 ? 'iljoen' : 'iljard'); };
  // lange getalnamen mogen afbreken tussen hun delen (quattuor-septuagint-iljoen): onzichtbare afbreekstreepjes
  const zachtNaam = s => String(s).replace(/(quattuor|septen|novem|octo|quin|duo|tre|sex|un)(?=(dec|vigint|trigint|quadragint|quinquagint|sexagint|septuagint|octogint|nonagint)iljo?)/g, '$1­').replace(/([a-z]{4,})(iljoen|iljard)/g, '$1­$2');
  const hoog = e => String(e).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]), nl2 = (x, d) => x.toLocaleString('nl-NL', { maximumFractionDigits: d });
  const alsMacht = L => { let e = Math.floor(L), m = Math.pow(10, L - e); if (Math.round(m * 100) / 100 >= 10) { m /= 10; e++; } return nl2(m, 2) + ' × 10' + hoog(e); };
  // L: de 10-log; n: het gewone getal als dat er is (dan precies zoals het spel)
  const grootLog = (L, n, stijl) => {
    if (L < 6) return Math.floor(n != null ? n : Math.pow(10, L) + 1e-9).toLocaleString('nl-NL');
    if (stijl === 'macht') return alsMacht(L);
    let i = Math.floor((Math.floor(L + 1e-12) - 3) / 3); if (i > 200) return alsMacht(L);
    let w = n != null && n < 1e300 ? Math.floor(n) / Math.pow(10, 3 * i + 3) : Math.pow(10, L - (3 * i + 3)), d = w < 100 ? 2 : 1;
    if (Math.round(w * Math.pow(10, d)) / Math.pow(10, d) >= 1000) { i++; w /= 1000; d = 2; if (i > 200) return alsMacht(L); }
    return nl2(w, d) + ' ' + zachtNaam(getalNaam(i)) + (stijl === 'beide' ? ' (10' + hoog(Math.floor(L + 1e-12)) + ')' : '');
  };
  // een getal uit de opslag van de Vlaaienbakker, als 10-log: boven 10^300 staat het precies als tekst in s.groot[pad]
  const vbLog = (s, pad) => {
    const x = pad.split('.').reduce((o, k) => (o == null ? undefined : o[k]), s), P = pad.startsWith('gilde.') ? 1e270 : 1e300;
    const r = s.groot && /^\s*(\d+(?:\.\d+)?)(?:e([+-]?\d+))?\s*$/i.exec(String(s.groot[pad] || '')), g = r && parseFloat(r[1]) > 0 ? Math.log10(parseFloat(r[1])) + (r[2] ? parseInt(r[2], 10) : 0) : NaN;
    if (typeof x !== 'number' || !isFinite(x)) return isFinite(g) ? g : -Infinity;
    if (isFinite(g) && x >= P / 1e20) return g;
    return x > 0 ? Math.log10(x) : -Infinity;
  };
  // voortgang per spel, uit de opslag van dat spel. Elk spel bewaart zelf hoeveel er in totaal is (voortgangTotaal);
  // het getal erachter is de terugval voor opslag van vóór die tijd.
  const totaal = (s, n) => (s && s.voortgangTotaal > 0 ? s.voortgangTotaal : n);
  const VOORTGANG = {
    terugindetijd: () => { const s = leesJSON('terugindetijd-v1'); if (!s || typeof s.ken !== 'string') return null; const t = totaal(s, 383), n = (s.ken.match(/1/g) || []).length; return n ? [n + ' van ' + t + ' kaarten opgehangen', Math.min(1, n / t)] : null; },
    rommelglas: () => { const s = leesJSON('rommelglas-v1'); if (!s || !s.op || typeof s.op !== 'object') return null; const t = totaal(s, 468), n = Object.keys(s.op).filter(k => /^g\d+-\d+$/.test(k)).length; return n ? [n + ' van ' + t + ' ruitjes', Math.min(1, n / t)] : null; },
    proefwerk: () => { const s = leesJSON('rommelquiz-v1'); if (!s || !s.n) return null; const d = s.d && typeof s.d === 'object' ? s.d : {}, telt = x => Array.isArray(x) && typeof x[2] === 'string' && /[ghf]/.test(x[2]) && !x[3]; let dag = 0; try { const m = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); dag = Math.round(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5); } catch (e) {} let r = 0; for (let k = telt(d[dag]) ? dag : dag - 1; telt(d[k]); k--) r++; return [(r > 1 ? 'Reeks van ' + r + ' dagen · ' : '') + 'beste show ' + (+s.best || 0).toLocaleString('nl-NL') + ' punten', Math.min(1, (+s.hoog || 0) / 12)]; },
    huisopstelten: () => { const s = leesJSON('huisopstelten-v1'); if (!s || !s.k) return null; const t = totaal(s, 9), n = Object.values(s.k).reduce((a, k) => a + ((k && k.s) || []).filter(Boolean).length, 0); return n ? [n + ' van ' + t + ' sterren', Math.min(1, n / t)] : s.besteDag ? ['Uitdaging: ' + s.besteDag + ' punten', 0] : null; },
    rubendeduiker: () => { const s = leesJSON('rubendeduiker-v1'); if (!s || !s.dag) return null; const t = totaal(s, 5), h = Math.min(s.hfd || 1, t + 1); return h > t ? ['Verhaal uitgespeeld · dag ' + s.dag, 1] : ['Hoofdstuk ' + h + ' van ' + t + ' · dag ' + s.dag, Math.min(1, (h - 1) / t)]; },
    rommelkroon: () => { const s = leesJSON('rommelkroon-v1'), t = totaal(s, 500); const n = s && s.opgelost ? Object.keys(s.opgelost).length : 0; return n ? [n + ' van ' + t + ' puzzels', Math.min(1, n / t)] : null; },
    rommelbeesten: () => { const s = leesJSON('rommelbeesten-v1'), t = totaal(s, 350); const heb = b => (Array.isArray(b) ? (b[0] || 0) + (b[1] || 0) > 0 : !!(b && (b.n || b.g || b > 0))); const n = s && s.bezit ? Object.values(s.bezit).filter(heb).length : 0; return n ? [n + ' van ' + t + ' kaarten', Math.min(1, n / t)] : null; },
    vlaaienbakker: () => { const s = leesJSON('vlaaienbakker-v1'); if (!s) return null; const pad = vbLog(s, 'alles') >= vbLog(s, 'ooit') ? 'alles' : 'ooit', L = vbLog(s, pad); if (!(L >= 0)) return null; const x = pad.split('.').reduce((o, k) => o && o[k], s); return [grootLog(L, typeof x === 'number' && L < 300 ? x : null, ['naam', 'macht', 'beide'].includes(s.getal) ? s.getal : 'naam') + ' vlaaien' + (s.oer && s.oer.n > 0 ? ' · ' + s.oer.n + (s.oer.n === 1 ? ' Oerknal' : ' Oerknallen') : ''), null]; },
    vouwvlieger: () => { const s = leesJSON('vouwvlieger-v1'); return s && s.best ? ['Record: ' + s.best, Math.min(1, s.best / 100)] : null; },
    rommelritme: () => { const s = leesJSON('rommelritme-v1'); if (!s || !s.best) return null; const w = Object.values(s.best), lv = Math.max(totaal(s, 6), w.length); const som = w.reduce((a, b) => a + b, 0); return som ? ['Gemiddeld ' + Math.round(som / lv) + '% per level', Math.min(1, som / (lv * 100))] : null; },
    rommelwoord: () => { const s = leesJSON('rommelwoord-stats-v1'); if (!s) return null; const r = s.reeks || s.streak || 0, g = s.gespeeld || s.played || 0; return g ? [r ? 'Reeks van ' + r + ' dagen' : g + ' keer gespeeld', null] : null; },
    rommelhotel: () => { const s = leesJSON('rommelhotel-v1'), t = totaal(s, 39); const n = s && s.verhaal && s.verhaal.opgelost ? Object.keys(s.verhaal.opgelost).length : 0; return n ? [n + ' van ' + t + ' puzzels opgelost', Math.min(1, n / t)] : s ? ['Ga verder in het hotel', null] : null; },
    rommelpoker: () => { const s = leesJSON('rommelpoker-record'); if (!s || typeof s !== 'object') return null; const t = totaal(s, 24); return s.verst > 0 ? ['Verst: ' + Math.min(s.verst, t) + ' van ' + t + ' kraampjes' + (s.verst > t ? ' en verder' : ''), Math.min(1, s.verst / t)] : s.beste > 0 ? ['Beste hand: ' + Math.round(s.beste).toLocaleString('nl-NL') + ' punten', null] : null; },
    rommelarend: () => { const s = leesJSON('rommelarend-v1'), t = totaal(s, 18); const n = s && s.ontdekt ? s.ontdekt.length : 0; return n ? [n + ' van ' + t + ' plekken', Math.min(1, n / t)] : null; },
    rommelsteek: () => { const s = leesJSON('rommelsteek-v1'); if (!s) return null; const ids = Object.keys(s.af || {}), af = ids.length, vast = ids.filter(k => !/^dag/.test(k)).length, bezig = Object.values(s.werk || {}).filter(w => w.includes('1') && w.includes('0')).length; return af || bezig ? [af ? af + ' borduurwerk' + (af === 1 ? '' : 'en') + ' af' : 'Borduurwerk onderhanden', Math.min(1, vast / totaal(s, 113)) || null] : null; },
    cryptisch: () => woordVg('cryptisch-v1', 'De omschrijving van vandaag staat klaar'),
    letterval: () => woordVg('letterval-v1', 'Het rooster van vandaag staat klaar'),
    klinkermijnen: () => woordVg('klinkermijnen-v1', 'Het veld van vandaag staat klaar'),
    rommelgroepjes: () => { const s = leesJSON('rommelgroepjes-v1'); if (!s || !s.p) return null; let n = 0; try { const m = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); n = Math.round((Date.UTC(+m[1], m[2] - 1, +m[3]) - Date.UTC(2026, 9, 29)) / 864e5) + 1; } catch (e) {} const v = Object.values(s.p).map(String), op = v.filter(x => x[0] === 'w' || x[0] === 'a').length, t = Math.max(1, n, totaal(s, v.length)), x = String(s.p[n] || '')[0] || ''; let r = 0; if (x !== 'v') for (let d = x === 'w' ? n : n - 1; d > 0 && String(s.p[d] || '')[0] === 'w'; d--) r++; return [(x === 'w' ? 'Vandaag opgelost' : x === 'v' ? 'Vandaag niet gelukt' : 'De puzzel van vandaag staat klaar') + (r > 1 ? ' · reeks van ' + r + ' dagen' : ''), Math.min(1, op / t)]; },
    opgevoel: () => { const s = leesJSON('opgevoel-v1'); if (!s || !s.stat || !s.stat.dag || !s.stat.dag.n) return null; const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), v = s.dagen && s.dagen[k]; return [v ? 'Vandaag ' + v.t + ' van 500' : 'De dagronde van vandaag staat klaar', (v ? v.t : s.stat.dag.best) / 500]; },
    rommelrecht: () => { const s = leesJSON('rommelrecht-v1'), t = totaal(s, 139); if (!s) return null; const n = Object.keys(s.gehaald || {}).filter(k => !k.startsWith('dag-')).length; return n ? [n + ' van ' + t + ' puzzels netjes', Math.min(1, n / t)] : null; },
    mengelmoes: () => { const s = leesJSON('mengelmoes-v1'); if (!s || !Array.isArray(s.el) || s.el.length <= 4) return null; const n = s.el.length, e = s.el.filter(x => x && x[4]).length; return [n + ' stickers' + (e ? ' · ' + e + '× 1e druk' : ''), Math.min(1, n / 500)]; },
    rommelwheels: () => { const s = leesJSON('rommelwheels-v1'); if (!s || !s.levels) return null; let st = 0; for (const r of Object.values(s.levels)) st += (r.gehaald ? 1 : 0) + (r.alle ? 1 : 0) + (r.heel ? 1 : 0); const t = totaal(s, 39); return st ? [st + ' van ' + t + ' sterren', Math.min(1, st / t)] : null; },
    steigerstress: () => { const s = leesJSON('steiger-v1'); if (!s || !s.sterren) return null; const st = Object.values(s.sterren).reduce((a, b) => a + b, 0); return st ? [st + ' van 36 sterren', st / 36] : null; },
    productiefiets: () => { const s = leesJSON('productiefiets-v1'); if (!s || !s.best) return null; return ['Verste rit ' + s.bestMeter + ' m', Math.min(1, s.bestMeter / 5000)]; },
    rommelgracht: () => { const s = leesJSON('rommelgracht-apparaat'); const n = s && s.bezocht ? Object.keys(s.bezocht).length : 0; return n ? [n + (n === 1 ? ' winkel' : ' winkels') + ' aan de gracht bezocht', 0] : null; },
    coulissenkoor: () => { const s = leesJSON('coulissenkoor-v1'); if (!s) return null; const g = Object.keys(s.gezongen || {}).length, o = Object.keys(s.liedjes || {}).length, t = totaal(s, 11); return g ? [g + ' van ' + t + ' liedjes meegezongen', Math.min(1, g / t)] : o ? [o + (o === 1 ? ' opname' : ' opnames'), 0] : null; },
    helpdesk: () => { const s = leesJSON('helpdesk-v1'); if (!s || !s.lv) return null; let st = 0; for (const r of Object.values(s.lv)) st += ((r && r.s) || []).filter(Boolean).length; const t = totaal(s, 30); return st ? [st + ' van ' + t + ' sterren', Math.min(1, st / t)] : null; },
    rommelschuiver: () => { const s = leesJSON('rommelschuiver-v1'); if (!s || s.v !== 1) return null; const n = Array.isArray(s.vz) ? s.vz.length : 0, t = totaal(s, 24), m = s.st && +s.st.n > 0 ? +s.st.n : 0; return n ? [n + ' van ' + t + ' voorwerpen', Math.min(1, n / t)] : m ? [m + (m === 1 ? ' munt' : ' munten') + ' ingegooid', 0] : null; },
    rommelcasino: () => { const s = leesJSON('rommelcasino-v1'); if (!s) return null; const st = +s.ster || 0, t = totaal(s, 122); return st ? [st + ' van ' + t + ' sterren', Math.min(1, st / t)] : null; },
    reclame: () => { const s = leesJSON('reclame-v1'); if (!s || !s.s) return null; let st = 0; for (const v of Object.values(s.s)) for (const c of String(v)) st += Math.min(3, +c || 0); const t = totaal(s, 540); return st ? [st + ' van ' + t + ' sterren', Math.min(1, st / t)] : null; },
    rommelbel: () => { const s = leesJSON('rommelbel-v1'); if (!s) return null; const st = Object.values(s.sterren || {}).reduce((a, b) => a + b, 0), t = totaal(s, 90); return st || s.eindeloos ? [st + ' van ' + t + ' sterren', Math.min(1, st / t)] : null; },
    rob: () => { const s = leesJSON('rommelrob-v1'); return s && s.best ? ['Record: ' + s.best + ' duimpjes', null] : null; },
    rommelland: () => (localStorage.getItem('rommelland-v1') ? ['Ga verder in je wereld', null] : null),
    rommelblok: () => { try { const o = JSON.parse(localStorage.getItem('rommelblok-v3') || 'null'); return o && o.laatste ? ['Ga verder met bouwen', null] : null; } catch (e) { return null; } },
  };
  // ---------- de kaarten verzamelen en verdelen
  const main = document.querySelector('main'); if (!main) return;
  const rijen = [...main.querySelectorAll('.haak-rij')].filter(r => r.querySelector('.label-kaart[href]') && !r.closest('.coulissen, #coulissen'));
  if (!rijen.length) return;
  const labels = [];
  rijen.forEach(r => r.querySelectorAll(':scope > .label').forEach(l => labels.push(l)));
  const perCat = Object.fromEntries(CATEGORIEEN.map(c => [c.id, []]));
  let nieuwste = null;
  for (const l of labels) {
    if (l.classList.contains('leeg')) { l.remove(); continue; }
    const a = l.querySelector('.label-kaart'), p = pagina(a), soort = (l.querySelector('.soort') || {}).textContent || '';
    let cat = CATEGORIEEN.find(c => c.paginas.includes(p)) || CATEGORIEEN.find(c => c.woorden.test(soort.toLowerCase() + ' ' + p)) || CATEGORIEEN[2];
    perCat[cat.id].push(l);
    if (l.querySelector('.stempel') && p !== 'ideeenbox') nieuwste = l;
  }
  // de oude koppen en rijen opruimen
  const eersteKop = rijen[0].previousElementSibling && rijen[0].previousElementSibling.tagName === 'H2' ? rijen[0].previousElementSibling : null;
  const plek = document.createElement('div'); plek.className = 'v8';
  (eersteKop || rijen[0]).before(plek);
  rijen.forEach(r => { const k = r.previousElementSibling; if (k && k.tagName === 'H2' && !k.closest('.coulissen')) k.remove(); r.remove(); });
  // ---------- menu
  const actief = CATEGORIEEN.filter(c => perCat[c.id].length);
  let h = `<nav class="v8-nav" aria-label="Categorieën">${actief.map(c => `<a href="#cat-${c.id}">${c.kort}</a>`).join('')}</nav>`;
  // ---------- verder spelen
  const verder = [];
  for (const l of labels) { const a = l.querySelector('.label-kaart'); if (!a || l.classList.contains('leeg')) continue; const p = pagina(a), f = VOORTGANG[p]; if (!f) continue; let v = null; try { v = f(); } catch (e) {} if (v) verder.push({ a, p, v }); }
  if (verder.length) h += `<section class="v8-verder" aria-labelledby="v8-verder-kop"><h2 id="v8-verder-kop"><span>Verder spelen</span></h2><div class="v8-verder-rij">${verder.map(({ a, v }) => `<a class="v8-mini" href="${a.getAttribute('href')}"><span class="v8-mini-icoon" data-icoon="${a.dataset.icoon || ''}"></span><span class="v8-mini-tekst"><b>${(a.querySelector('.naam') || {}).textContent || ''}</b><small>${v[0]}</small>${v[1] != null ? `<i><em style="width:${Math.round(Math.max(0.03, v[1]) * 100)}%"></em></i>` : ''}</span></a>`).join('')}</div></section>`;
  // ---------- uitgelicht: het nieuwste spel
  if (nieuwste) { const a = nieuwste.querySelector('.label-kaart'); h += `<section class="v8-uitgelicht" aria-label="Nieuw in het rommelhoekje"><a href="${a.getAttribute('href')}"><span class="v8-uit-icoon" data-icoon="${a.dataset.icoon || ''}"></span><span class="v8-uit-tekst"><span class="v8-uit-stempel">Nieuw in het rommelhoekje</span><b>${(a.querySelector('.naam') || {}).textContent || ''}</b><span>${(a.querySelector('p') || {}).textContent || ''}</span></span><span class="v8-uit-doe">${(a.querySelector('.doe') || {}).textContent || 'Probeer het'}</span></a></section>`; }
  plek.innerHTML = h;
  for (const c of actief) {
    const sec = document.createElement('section'); sec.className = 'v8-cat'; sec.id = 'cat-' + c.id;
    sec.innerHTML = `<h2><span>${c.naam}</span></h2>`;
    const rij = document.createElement('div'); rij.className = 'haak-rij v8-rij';
    perCat[c.id].forEach(l => rij.appendChild(l));
    sec.appendChild(rij); plek.appendChild(sec);
  }
  // ---------- iconen: altijd de nieuwste (de homepage zelf heeft soms nog een oude lijst)
  // ontbreekt een icoon, of heeft een oude kaart een verkeerde naam? Raad het aan de pagina
  const RADEN = { terugindetijd: 'tijd', rommelglas: 'glas', proefwerk: 'quiz', rommelgracht: 'gracht', coulissenkoor: 'koor', helpdesk: 'helpdesk', rommelschuiver: 'schuiver', rommelcasino: 'casino', rommelgroepjes: 'groepjes', cryptisch: 'cryptisch', letterval: 'letterval', klinkermijnen: 'klinker', reclame: 'reclame', huisopstelten: 'huis', rubendeduiker: 'duiker', rommelland: 'pretpark', rommelblok: 'blok', vouwvlieger: 'vlieger', rommelritme: 'ritme', rommelkroon: 'rommelkroon', rommelarend: 'arend', rob: 'rob', rommelbel: 'bel', rommelsteek: 'steek', productiefiets: 'fiets', steigerstress: 'steiger', rommelwheels: 'wheels', mengelmoes: 'mengelmoes', opgevoel: 'opgevoel', rommelrecht: 'recht', rommelbeesten: 'pakje', rommelhotel: 'hotel', vlaaienbakker: 'vlaai', rommelpoker: 'kaarten', rommelwoord: 'woord', scorebord: 'beker', ideeenbox: 'idee' };
  document.querySelectorAll('.label-kaart[href]').forEach(a => { const g = RADEN[pagina(a)]; if (g && (typeof SPELICONEN === 'undefined' || !SPELICONEN[a.dataset.icoon] || a.dataset.icoon === 'doos')) a.dataset.icoon = g; });
  plek.querySelectorAll('[data-icoon]').forEach(s => { const a = labels.map(l => l.querySelector('.label-kaart')).find(x => x && x.getAttribute('href') === (s.closest('a') ? s.closest('a').getAttribute('href') : undefined)); if (a) s.dataset.icoon = a.dataset.icoon; });
  const vulIconen = () => {
    if (typeof SPELICONEN === 'undefined') return;
    document.querySelectorAll('.label:not(.leeg) .label-kaart').forEach(a => { let s = a.querySelector('.label-icoon'); if (!s) return; const n = SPELICONEN[a.dataset.icoon] ? a.dataset.icoon : 'doos'; s.innerHTML = '<svg viewBox="0 0 64 64" focusable="false">' + SPELICONEN[n] + '</svg>'; });
    document.querySelectorAll('.v8-mini-icoon, .v8-uit-icoon').forEach(s => { const n = SPELICONEN[s.dataset.icoon] ? s.dataset.icoon : 'doos'; s.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true">' + SPELICONEN[n] + '</svg>'; });
  };
  vulIconen(); document.addEventListener('DOMContentLoaded', vulIconen); addEventListener('load', vulIconen); setTimeout(vulIconen, 600);
  // ---------- voet
  const voet = document.querySelector('footer');
  if (voet && !voet.querySelector('.v8-links')) {
    const links = document.createElement('nav'); links.className = 'v8-links'; links.setAttribute('aria-label', 'Meer');
    links.innerHTML = '<a href="scorebord.html">Scorebord</a><a href="ideeenbox.html">Ideeënbox</a><a href="proefhoekje.html">Proefhoekje</a><button type="button" class="v8-koppel">Koppel je apparaten</button>';
    voet.prepend(links);
    links.querySelector('.v8-koppel').addEventListener('click', () => { if (window.Scorebord && Scorebord.koppel) Scorebord.koppel(); });
  }
  // kleine links naar het colofon, de privacyverklaring en de huisregels, naast het versienummer
  if (voet && !voet.querySelector('.v8-juridisch')) {
    const j = document.createElement('nav'); j.className = 'v8-juridisch'; j.setAttribute('aria-label', 'Over deze site');
    j.innerHTML = '<a href="colofon.html">Colofon</a><a href="privacy.html">Privacy</a><a href="huisregels.html">Huisregels</a>';
    const versie = voet.querySelector('.versie'); if (versie) versie.before(j); else voet.appendChild(j);
  }
  document.body.classList.add('v8-body');
  const st = document.createElement('style'); st.id = 'v8-stijl';
  st.textContent = `
    html, body.v8-body { overflow-x: hidden; overflow-x: clip; }
    .v8-body main { padding-top: 6vh; }
    .v8-body .held { margin-bottom: 1.4rem; }
    .v8-nav { position: sticky; top: 0; z-index: 20; display: flex; gap: .45rem; overflow-x: auto; padding: .6rem 0 .7rem; margin: 0 0 1.6rem; scrollbar-width: none; background: linear-gradient(var(--blauw, #2F4C8F) 70%, transparent); }
    .v8-nav::-webkit-scrollbar { display: none; }
    .v8-nav a { flex: 0 0 auto; font-weight: 800; font-size: .9rem; text-decoration: none; color: var(--inkt, #231A26); background: var(--manila, #F2DDA0); padding: .42rem .85rem; border-radius: 999px; box-shadow: 0 3px 0 rgba(0,0,0,.25); }
    .v8-nav a:hover, .v8-nav a:focus-visible { background: var(--papier, #FBF6E9); }
    .v8-cat, .v8-verder, .v8-uitgelicht { scroll-margin-top: 4.2rem; margin-bottom: 2.6rem; }
    .v8-body .v8-rij { display: grid; grid-template-columns: repeat(auto-fill, minmax(15.5rem, 1fr)); gap: 2.4rem 1.6rem; padding-top: 2.4rem; }
    .v8-body .v8-rij .label { width: auto; height: 100%; }
    .v8-body .v8-rij .label-kaart { height: 100%; display: flex; flex-direction: column; }
    .v8-body .v8-rij .label-kaart .doe { margin-top: auto; align-self: flex-start; }
    .v8-body .v8-rij .label-kaart p { margin-bottom: 1rem; }
    .v8-verder-rij { display: flex; gap: .8rem; overflow-x: auto; padding: 1rem .2rem .5rem; scrollbar-width: thin; }
    .v8-mini { flex: 0 0 auto; display: flex; gap: .65rem; align-items: center; min-width: 14rem; max-width: 17rem; background: var(--papier, #FBF6E9); color: var(--inkt, #231A26); text-decoration: none; border-radius: 10px; padding: .6rem .8rem; box-shadow: 0 4px 0 rgba(0,0,0,.28); }
    .v8-mini:hover, .v8-mini:focus-visible { transform: translateY(-2px); }
    .v8-mini-icoon { width: 2.8rem; height: 2.8rem; flex: 0 0 auto; } .v8-mini-icoon svg, .v8-uit-icoon svg { width: 100%; height: 100%; display: block; }
    .v8-mini-tekst { display: flex; flex-direction: column; gap: .15rem; min-width: 0; flex: 1; } .v8-mini-tekst b { font-size: 1rem; } .v8-mini-tekst small { font-size: .82rem; color: #5E5643; }
    .v8-mini-tekst i { display: block; height: .38rem; border-radius: 999px; background: #E2D8BE; overflow: hidden; margin-top: .15rem; } .v8-mini-tekst em { display: block; height: 100%; background: var(--rood, #C8323C); }
    .v8-uitgelicht a { display: grid; grid-template-columns: auto 1fr auto; gap: 1.2rem; align-items: center; text-decoration: none; color: var(--inkt, #231A26); background: linear-gradient(135deg, var(--manila, #F2DDA0), #F7E7B8); border-radius: 14px; padding: 1.1rem 1.4rem; box-shadow: 0 6px 0 rgba(0,0,0,.3); }
    .v8-uit-icoon { width: 5.2rem; height: 5.2rem; } .v8-uit-tekst { display: flex; flex-direction: column; gap: .2rem; } .v8-uit-tekst b { font-size: 1.6rem; line-height: 1.1; }
    .v8-uit-stempel { align-self: flex-start; background: var(--rood, #C8323C); color: #fff; font-weight: 800; font-size: .75rem; letter-spacing: .04em; text-transform: uppercase; padding: .15rem .55rem; border-radius: 3px; transform: rotate(-1.5deg); }
    .v8-uit-doe { font-weight: 800; background: var(--rood, #C8323C); color: #fff; padding: .6rem 1rem; border-radius: 8px; box-shadow: 0 3px 0 rgba(0,0,0,.3); white-space: nowrap; }
    .v8-uitgelicht a:hover .v8-uit-doe, .v8-uitgelicht a:focus-visible .v8-uit-doe { background: #A8162B; }
    .v8-links { display: flex; gap: 1rem; flex-wrap: wrap; align-items: center; margin-right: auto; }
    .v8-juridisch { display: flex; gap: .8rem; flex-wrap: wrap; align-items: center; font-size: .8rem; }
    .v8-juridisch a { color: var(--manila, #F2DDA0); font-weight: 600; text-underline-offset: 3px; opacity: .9; }
    .v8-juridisch a:hover, .v8-juridisch a:focus-visible { opacity: 1; }
    .v8-links a, .v8-links button { color: var(--manila, #F2DDA0); font: inherit; font-weight: 700; font-size: .9rem; background: none; border: 0; padding: 0; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
    .v8-body .kp-knopje { display: none; }
    @media (max-width: 700px) {
      .v8-body .rek.zijkant { display: none; }
      .v8-body .rek-held { min-height: 11.5rem; margin-top: 0; }
      .v8-body .v8-nav { margin-bottom: 1.2rem; }
      .v8-body .held-rij { gap: 1rem; }
      .v8-body .v8-rij { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.8rem .8rem; padding-top: 2rem; }
      .v8-body .v8-rij .label-kaart p { display: none; }
      .v8-body .v8-rij .label-icoon { width: 3.2rem; height: 3.2rem; }
      .v8-body .v8-rij .label-kaart .naam { font-size: 1.1rem; }
      .v8-body .v8-rij .label-kaart .doe { font-size: .8rem; }
      .v8-uitgelicht a { grid-template-columns: auto 1fr; } .v8-uit-doe { grid-column: 1 / -1; text-align: center; } .v8-uit-icoon { width: 3.8rem; height: 3.8rem; } .v8-uit-tekst b { font-size: 1.3rem; }
    }
    @media (prefers-reduced-motion: reduce) { .v8-mini:hover { transform: none; } }
  `;
  document.head.appendChild(st);
  window.__v8 = { perCat, verder: verder.length };
})();

})();
;(function () {
(function () {
  try { const h = sessionStorage.getItem('koppel-herstel'); if (h) { const d = JSON.parse(h); for (const [k, v] of Object.entries(d)) { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }
    // welke versie van de server nu op dit apparaat staat (zie koppelSync), zodat de volgende keer gewoon verder gaat
    const v = JSON.parse(sessionStorage.getItem('koppel-herstel-v') || 'null'), K = JSON.parse(localStorage.getItem('rommelhoekje-koppel') || 'null');
    if (v && K && K.code === v.code) { K.staat = Object.assign(K.staat || {}, v.staat || {}); localStorage.setItem('rommelhoekje-koppel', JSON.stringify(K)); }
    sessionStorage.removeItem('koppel-herstel'); sessionStorage.removeItem('koppel-herstel-v'); if (!['koppel-hulp', 'koppel-vervangen', 'koppel-samen', 'koppel-geweigerd', 'koppel-opnieuw', 'koppel-terug'].some(x => sessionStorage.getItem(x))) sessionStorage.setItem('koppel-melding', '1'); } } catch (e) {}
})();
(function () {
  // rommelhoekje-speler: gedeeld door alle pagina's van de site (zelfde adres = zelfde opslag)
  const SKEY = 'rommelhoekje-speler';
  // Op het scorebord: { geheim, naam }. Sinds 12 december 2026 kan je naam ook alleen bewaard worden (niet op het scorebord): { prive }.
  // Zo'n naam staat bewust nooit in naam: dan kan geen enkele (oudere) pagina hem op het scorebord zetten. Hij gaat wel mee met
  // koppelen, zodat Ruben hem in de werkplaats ziet.
  const netjesSpeler = s => {
    if (!s || typeof s !== 'object') return null;
    const n = x => String(x || '').replace(/\s+/g, ' ').trim().slice(0, 16);
    if (n(s.naam) && s.geheim) return { geheim: String(s.geheim), naam: n(s.naam) };
    const p = n(s.prive) || n(s.naam); return p ? { prive: p } : null;
  };
  let speler = null;
  try { speler = netjesSpeler(JSON.parse(localStorage.getItem(SKEY) || 'null')); } catch (e) { speler = null; }
  const bewaar = () => { try { if (speler) localStorage.setItem(SKEY, JSON.stringify(speler)); else localStorage.removeItem(SKEY); } catch (e) {} };

  // instellingen.json staat in de map van de site en wordt door de werkplaats beheerd
  const klaar = fetch('instellingen.json?' + Math.floor(Date.now() / 600000), { cache: 'no-cache' })
    .then(r => (r.ok ? r.json() : {})).catch(() => ({}))
    .then(inst => {
      inst = inst || {};
      // bezoekersteller van Cloudflare: geen cookies, geen persoonsgegevens
      if (inst.analyticsToken && /^[a-f0-9]{16,64}$/i.test(inst.analyticsToken) && !document.querySelector('script[src*="cloudflareinsights"]')) {
        const s = document.createElement('script');
        s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js?token=' + encodeURIComponent(inst.analyticsToken);
        document.head.appendChild(s);
      }
      return inst;
    });
  const adres = inst => (inst.scoreUrl || '').replace(/\/+$/, '');
  function nieuwGeheim() {
    if (window.crypto && crypto.getRandomValues) { const a = new Uint8Array(18); crypto.getRandomValues(a); return [...a].map(b => b.toString(16).padStart(2, '0')).join(''); }
    return Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
  async function mijnId() {
    if (!speler || !window.crypto || !crypto.subtle) return null;
    const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('rommelhoekje:' + speler.geheim));
    return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
  }
  const laatst = {};
  // ---------- alle spellen bijwerken, vanaf elke pagina van de site
  // Elk spel bewaart zijn beste score in deze browser. Doe je mee, dan sturen we die vanzelf door,
  // ook als je niet op de scorebordpagina komt. Alleen wat nieuw of beter is, gaat de deur uit.
  const lees = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  // De Vlaaienbakker: een getal boven 10^300 staat in zijn opslag op dat plafond, en precies als tekst in s.groot[pad] ("4.2e400").
  // vbLog geeft de 10-log (0 of niets: -Infinity), net als de scoreserver.
  const vbLog = (s, pad) => {
    if (!s) return -Infinity;
    const P = pad.startsWith('gilde.') ? 1e270 : 1e300, x = pad.split('.').reduce((o, k) => (o == null ? undefined : o[k]), s);
    const r = s.groot && /^\s*(\d+(?:\.\d+)?)(?:e([+-]?\d+))?\s*$/i.exec(String(s.groot[pad] || '')), g = r && parseFloat(r[1]) > 0 ? Math.log10(parseFloat(r[1])) + (r[2] ? parseInt(r[2], 10) : 0) : NaN;
    if (typeof x !== 'number' || !isFinite(x)) return isFinite(g) ? g : -Infinity;
    if (isFinite(g) && x >= P / 1e20) return g;
    return x > 0 ? Math.log10(x) : -Infinity;
  };
  // spellen die hun score als 10-log sturen, en borden die een oude scoreserver nog niet kent (dan zeggen we niets)
  const LOG_SPEL = { vlaai: 1 }, NIEUW_BORD = { oerknal: 1, vbpres: 1, kroonklok: 1, casino: 1, cryptisch: 1, letterval: 1, klinker: 1, helpdesk: 1, quiz: 1, glas: 1 };
  const vkey = spel => (LOG_SPEL[spel] ? spel + '~log' : spel);
  // de woordspellen (2026-11-06): je beste reeks (dagen op rij gelukt) en hoe vaak in één keer goed (het teken 1 of A)
  const woordBron = k => { const s = lees(k), d = s && typeof s.d === 'string' ? s.d : ''; let b = 0, r = 0, een = 0; for (const x of d) { if (/[0-9A-I]/.test(x)) { r++; b = Math.max(b, r); if (x === '1' || x === 'A') een++; } else r = 0; } return b ? [b, een] : null; };
  const BRONNEN = {
    cryptisch: () => woordBron('cryptisch-v1'), letterval: () => woordBron('letterval-v1'), klinker: () => woordBron('klinkermijnen-v1'),
    // Casino Rommelroyaal: alle punten van de hand van de dag (elke dag hooguit 100), en je beste week (de week begint op maandag)
    casino: () => { const s = lees('rommelcasino-v1'); if (!s || !s.dag || typeof s.dag !== 'object') return null; let t = 0; const w = {}; for (const [d, x] of Object.entries(s.dag)) { const p = Array.isArray(x) ? Math.max(0, Math.min(100, Math.round(+x[0] || 0))) : 0; t += p; const W = Math.floor((+d + 3) / 7); w[W] = (w[W] || 0) + p; } return t ? [t, Math.max(0, ...Object.values(w))] : null; },
    // Het Grote Proefwerk: alle punten van de shows van de dag (op de dag zelf gespeeld, hooguit 100.000 per dag), en je langste reeks
    quiz: () => { const s = lees('rommelquiz-v1'); if (!s || !s.d || typeof s.d !== 'object') return null; let t = 0; const ds = []; for (const [d, u] of Object.entries(s.d)) if (Array.isArray(u) && /[ghf]/.test(String(u[2])) && !u[3]) { t += Math.max(0, Math.min(100000, Math.round(+u[0] || 0))); ds.push(+d); } ds.sort((a, c) => a - c); let b = 0, r = 0; ds.forEach((d, k) => { r = k && d === ds[k - 1] + 1 ? r + 1 : 1; b = Math.max(b, r); }); return t ? [t, b] : null; },
    // Rommelglas (2026-12-09): de opgeloste ruitjes van de bestellingen, en je langste reeks met de puzzel van de dag (op de dag zelf opgelost)
    glas: () => { const s = lees('rommelglas-v1'); if (!s || !s.op || typeof s.op !== 'object') return null; const n = Object.keys(s.op).filter(k => /^g\d+-\d+$/.test(k)).length, dg = s.dag && typeof s.dag === 'object' ? s.dag : {}; const ds = Object.keys(dg).filter(d => Array.isArray(dg[d]) && +dg[d][2]).map(Number).sort((a, c) => a - c); let b = 0, r = 0; ds.forEach((d, k) => { r = k && d === ds[k - 1] + 1 ? r + 1 : 1; b = Math.max(b, r); }); return n || b ? [Math.min(2000, n), b] : null; },
    gevoel: () => { const s = lees('opgevoel-v1'); return s && s.stat && s.stat.dag && s.stat.dag.best ? [s.stat.dag.best, (s.reeks && s.reeks.lengte) || 0] : null; },
    groepjes: () => { const s = lees('rommelgroepjes-v1'); if (!s || !s.p) return null; let b = 0, r = 0, v = -9, z = 0; for (const d of Object.keys(s.p).map(Number).filter(n => n > 0).sort((a, c) => a - c)) { const x = String(s.p[d]); if (x[0] === 'w') { r = d === v + 1 ? r + 1 : 1; v = d; b = Math.max(b, r); } if ((x[0] === 'w' || x[0] === 'a') && x[1] === '0') z++; } return b ? [b, z] : null; },
    reclame: () => { const s = lees('reclame-v1'); if (!s || !s.s) return null; let n = 0; for (const v of Object.values(s.s)) for (const c of String(v)) n += Math.min(3, +c || 0); return n ? [n, (s.dag && s.dag.b) || 0] : null; },
    helpdesk: () => { const s = lees('helpdesk-v1'); if (!s || !s.lv) return null; let st = 0; for (const r of Object.values(s.lv)) st += ((r && r.s) || []).filter(Boolean).length; return st ? [st, (s.eind || []).length] : null; },
    huis: () => { const s = lees('huisopstelten-v1'); return s && s.besteDag > 0 ? [Math.round(s.besteDag), Object.values(s.k || {}).reduce((n, k) => n + ((k && k.s) || []).filter(Boolean).length, 0)] : null; },
    duiker: () => { const s = lees('rubendeduiker-v1'); return s && s.beste && s.beste.avond > 0 ? [Math.round(s.beste.avond), Object.keys(s.boek || {}).length] : null; },
    wheels: () => { const s = lees('rommelwheels-v1'); if (!s || !s.levels) return null; let p = 0, st = 0; for (const r of Object.values(s.levels)) { p += r.punten || 0; st += (r.gehaald ? 1 : 0) + (r.alle ? 1 : 0) + (r.heel ? 1 : 0); } return p ? [p, st] : null; },
    vlaai: () => { const s = lees('vlaaienbakker-v1'), L = vbLog(s, 'totaal'); return L >= 0 ? [L, Math.max(0, vbLog(s, 'vpsNu'))] : null; },
    oerknal: () => { const s = lees('vlaaienbakker-v1'), o = s && s.oer; return o && o.n > 0 ? [Math.floor(Math.pow(10, Math.min(15, vbLog(s, 'oer.ooit')))), o.n] : null; },
    vbpres: () => { const s = lees('vlaaienbakker-v1'); return s && Array.isArray(s.pres) && s.pres.length ? [s.pres.length, s.mijl || 0] : null; },
    woord: () => { const s = lees('rommelwoord-stats-v1'); return s && s.besteReeks > 0 ? [s.besteReeks, s.gewonnen || 0] : null; },
    poker: () => { const s = lees('rommelpoker-record'); return s && s.verst > 0 ? [s.verst, Math.round(s.beste || 0)] : null; },
    bel: () => { const s = lees('rommelbel-v1'); return s && s.eindeloos ? [s.eindeloos, Object.values(s.sterren || {}).reduce((a, b) => a + b, 0)] : null; },
    rob: () => { const s = lees('rommelrob-v1'); return s && s.best ? [s.best, s.totaal || 0] : null; },
    arend: () => { const s = lees('rommelarend-v1'); if (!s) return null; const p = (s.ontdekt || []).length * 100 + (s.veren || []).length * 25 + Object.values(s.races || {}).reduce((a, r) => a + ({ goud: 300, zilver: 200, brons: 100 }[r.medaille] || 0), 0); return p ? [p, (s.ontdekt || []).length] : null; },
    kroon: () => { const s = lees('rommelkroon-v1'); if (!s || !s.opgelost) return null; const o = Object.values(s.opgelost); return o.length ? [Math.min(2000, o.length), o.reduce((a, x) => a + x.tijd, 0)] : null; },
    kroonklok: () => { const s = lees('rommelkroon-v1'), k = s && s.klok; return k && k.b > 0 ? [Math.min(200, k.b), k.n || 0] : null; },
    ritme: () => { const s = lees('rommelritme-v1'); if (!s || !s.best) return null; const som = Object.values(s.best).reduce((a, b) => a + b, 0); return som > 0 ? [som, Object.values(s.pogingen || {}).reduce((a, b) => a + b, 0)] : null; },
    vlieger: () => { const s = lees('vouwvlieger-v1'); return s && s.best > 0 ? [s.best, s.sterren || 0] : null; },
    beest: () => { const s = lees('rommelbeesten-v1'); if (!s || !s.bezit) return null; let u = 0, t = 0; for (const [id, b] of Object.entries(s.bezit)) { const n = (b[0] || 0) + (b[1] || 0); t += n; if (n > 0 && /^zs/.test(id)) u++; } return u ? [u, t] : null; },
  };
  const VKEY = 'rommelhoekje-verstuurd';
  const onthoud = (spel, score, extra) => { const v = lees(VKEY) || {}, k = vkey(spel); const o = v[k]; if (!o || o.naam !== speler.naam || score > o.s || (score === o.s && extra > o.e)) { v[k] = { s: score, e: extra, naam: speler.naam }; try { localStorage.setItem(VKEY, JSON.stringify(v)); } catch (e) {} } };
  let bezig = false;
  async function synchroniseer() {
    if (bezig || !speler || !speler.naam) return; bezig = true;
    try {
      const inst = await klaar; if (!adres(inst)) return;
      const v = lees(VKEY) || {};
      for (const [spel, bron] of Object.entries(BRONNEN)) {
        let w = null; try { w = bron(); } catch (e) {}
        if (!w) continue;
        const o = v[vkey(spel)];
        if (o && o.naam === speler.naam && o.s >= w[0] && o.e >= w[1]) continue;
        await API.stuur(spel, w[0], w[1]);
      }
    } finally { bezig = false; }
  }

  const API = {
    klaar,
    actief: () => klaar.then(inst => !!adres(inst)),
    doetMee: () => !!(speler && speler.naam),
    naam: () => (speler && speler.naam) || '',
    // je naam, ook als hij alleen bewaard wordt: { naam, bord } (bord: false = niet op het scorebord), of null
    mijnNaam: () => (speler && (speler.naam || speler.prive) ? { naam: speler.naam || speler.prive, bord: !!speler.naam } : null),
    mijnId,
    // meedoen of je naam veranderen; een lege naam = stoppen. Met { bord: false } wordt de naam alleen bewaard (niet op het scorebord):
    // stond je erop, dan gaan je naam en scores er eerst af, net als bij stoppen.
    async zetNaam(naam, opties) {
      naam = String(naam || '').replace(/\s+/g, ' ').trim().slice(0, 16);
      if (!naam) { speler = null; bewaar(); return { ok: true }; }
      if (opties && opties.bord === false) {
        const inst = await klaar;
        if (speler && speler.geheim && adres(inst)) { try { await metTijd(adres(inst) + '/verwijder', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ geheim: speler.geheim }) }); } catch (e) {} }
        speler = { prive: naam }; bewaar();
        document.dispatchEvent(new CustomEvent('scorebord-naam'));
        return { ok: true };
      }
      const bestond = !!(speler && speler.geheim);
      speler = { geheim: (speler && speler.geheim) || nieuwGeheim(), naam };
      bewaar();
      let uitslag = { ok: true };
      const inst = await klaar;
      if (bestond && adres(inst)) {
        try { const r = await metTijd(adres(inst) + '/naam', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ geheim: speler.geheim, naam }) }); const j = await r.json().catch(() => ({})); if (!r.ok) { uitslag = { ok: false, fout: j.fout || 'Naam veranderen lukte niet.' }; document.dispatchEvent(new CustomEvent('scorebord-fout', { detail: uitslag.fout })); } } catch (e) {}
      }
      document.dispatchEvent(new CustomEvent('scorebord-naam'));
      for (const [spel, w] of Object.entries(laatst)) { delete laatst[spel]; await API.stuur(spel, w[0], w[1], true); }
      await synchroniseer();
      return uitslag;
    },
    // een score insturen (de server bewaart alleen je beste). De Vlaaienbakker stuurt de 10-log (LOG_SPEL): dan gaat ook het gewone getal
    // mee (hooguit 10^300), zodat een oudere scoreserver hem nog aanneemt.
    async stuur(spel, score, extra, direct) {
      laatst[spel] = [score, extra || 0];
      if (!API.doetMee()) return null;
      const inst = await klaar; if (!adres(inst)) return null;
      const rauw = L => (L < 15 ? Math.round(Math.pow(10, L)) : Math.pow(10, Math.min(300, L)));
      const lijf = LOG_SPEL[spel] ? { spel, naam: speler.naam, geheim: speler.geheim, score: rauw(score), extra: rauw(extra || 0), log: score, elog: extra || 0 } : { spel, naam: speler.naam, geheim: speler.geheim, score, extra: extra || 0 };
      try {
        const r = await metTijd(adres(inst) + '/score', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, keepalive: true, body: JSON.stringify(lijf) });
        const j = await r.json().catch(() => ({}));
        if (r.ok) onthoud(spel, score, extra || 0);
        if (!r.ok && j.fout && !NIEUW_BORD[spel] && !/^[kcp]w\d/.test(spel)) document.dispatchEvent(new CustomEvent('scorebord-fout', { detail: j.fout }));
        return r.ok ? j : null;
      } catch (e) { return null; }
    },
    async lijsten() {
      const inst = await klaar; if (!adres(inst)) return null;
      const r = await metTijd(adres(inst) + '/scores', { cache: 'no-store' });
      return r.ok ? r.json() : null;
    },
    async stopEnVerwijder() {
      const inst = await klaar;
      if (speler && speler.geheim && adres(inst)) { try { await metTijd(adres(inst) + '/verwijder', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ geheim: speler.geheim }) }); } catch (e) {} }
      speler = null; bewaar();
      document.dispatchEvent(new CustomEvent('scorebord-naam'));
    },
    // een klein blokje om mee te doen, voor in een spel
    async blokje(el, wat) {
      if (!el) return;
      el.dataset.sbWat = wat || 'je score';
      if (!(await API.actief())) { el.hidden = true; return; }
      tekenBlok(el);
    },
    // een nep-advertentie voor een ander spel van het rommelhoekje (banners.js), voor een rustig moment zoals het eindscherm.
    // Een spel roept dit zelf aan; de ruimte wordt meteen vrijgehouden. Opties (zie banners.js): vorm ('blok', 'hoog' of 'lijst'),
    // niet (pagina's die niet mogen), soms (hooguit eens per 10 minuten), wissel (false: niet rouleren).
    banner(el, opties) {
      if (!el) return;
      opties = opties || {};
      const pagina = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
      if (opties.soms) { try { const g = JSON.parse(localStorage.getItem('rommelbanner-v1') || '{}'), t = g && g.e && g.e[pagina]; if (t && Date.now() - t < 6e5 && Date.now() >= t) return; } catch (e) {} }
      if (!el.style.height) { const w = el.clientWidth || 300, v = opties.vorm || (w >= 744 ? 'balk' : 'blok'); el.style.minHeight = (v === 'balk' ? 108 : v === 'hoog' ? 618 : v === 'lijst' ? 232 : 268) + 'px'; }
      const ga = () => { if (window.RommelBanner) window.RommelBanner.toon(el, opties); else el.style.minHeight = ''; };
      if (window.RommelBanner) return ga();
      if (!bannerLaad) bannerLaad = new Promise(ok => { const s = document.createElement('script'); s.src = 'banners.js'; s.async = true; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });
      bannerLaad.then(ga);
    },
    // de feestdagen (feest.js, zie daar): f(stand) zodra bekend is welke feestdag het is (Nederlandse tijd), en opnieuw als het verandert.
    // stand = { feest: 'sint', 'kerst', 'oud', 'nieuwjaar' of null, fase, jaar, dag, versiering, heb(id): kreeg je dit al? }.
    // Zonder f: de stand nu (of null, als feest.js er nog niet is).
    feest(f) {
      if (window.RommelFeest) { if (typeof f === 'function') window.RommelFeest.klaar(f); return window.RommelFeest.nu(); }
      if (typeof f === 'function') (window.__feestWacht = window.__feestWacht || []).push(f);
      laadFeest(); return null;
    },
  };
  let bannerLaad = null;
  // feest.js op elke pagina met dit blok (één keer; de werkplaats heeft geen scripts van de site)
  function laadFeest() {
    if (window.__feestLaad || window.RommelFeest || (document.body && document.body.getAttribute('data-pagina') === 'werkplaats')) return;
    window.__feestLaad = 1; const s = document.createElement('script'); s.src = 'feest.js'; s.async = true; document.head.appendChild(s);
  }
  laadFeest();
  function tekenBlok(el) {
    el.hidden = false; el.innerHTML = '';
    el.classList.add('sb-blok');
    const p = document.createElement('p');
    if (API.doetMee()) {
      p.innerHTML = 'Je doet mee aan het <a href="scorebord.html">scorebord</a> als <b></b>.';
      p.querySelector('b').textContent = speler.naam;
      el.appendChild(p);
      return;
    }
    if (speler && speler.prive) {
      p.innerHTML = 'Je naam <b></b> staat niet op het scorebord. ';
      p.querySelector('b').textContent = speler.prive;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sb-knop'; b.textContent = 'Zet ' + el.dataset.sbWat + ' erop';
      b.addEventListener('click', () => { b.disabled = true; API.zetNaam(speler.prive); });
      const k = document.createElement('small'); k.textContent = 'Dan staat je naam bij je scores. Je kunt altijd stoppen op de scorebordpagina.';
      el.appendChild(p); el.appendChild(b); el.appendChild(k);
      return;
    }
    p.textContent = 'Zet ' + el.dataset.sbWat + ' op het scorebord van het rommelhoekje. Kies een naam:';
    const f = document.createElement('form'); f.className = 'sb-mee';
    f.innerHTML = '<input maxlength="16" placeholder="Je naam" aria-label="Je naam voor het scorebord" autocomplete="nickname"><button type="submit">Doe mee</button>';
    f.addEventListener('submit', async e => { e.preventDefault(); const n = f.querySelector('input').value.trim(); if (n.length < 2) { f.querySelector('input').focus(); return; } await API.zetNaam(n); });
    const k = document.createElement('small'); k.textContent = 'We bewaren alleen je naam en je beste score. Je kunt altijd stoppen op de scorebordpagina.';
    el.appendChild(p); el.appendChild(f); el.appendChild(k);
  }
  document.addEventListener('scorebord-naam', () => document.querySelectorAll('[data-sb-wat]').forEach(el => { if (!el.hidden) tekenBlok(el); }));
  // ---------- je naam kiezen (sinds 12 december 2026): op het scorebord, of alleen bewaard. Voor de welkomstkaart op de homepage en het
  // venster Je account. opties.klaar(u) krijgt { naam, bord } of null (naam weggehaald). Een naam van 2 tot 16 tekens, met een letter of cijfer.
  let nmTeller = 0;
  API.naamForm = function (el, opties) {
    if (!el) return;
    opties = opties || {};
    const nu = API.mijnNaam(), id = 'sb-nm-' + (++nmTeller), K = leesK(), uit = !!(K && K.uit);
    const f = document.createElement('form'); f.className = 'sb-nm'; f.noValidate = true;
    f.innerHTML = `<label class="sb-nm-label" for="${id}">Je naam</label>
      <input class="sb-nm-in" id="${id}" maxlength="16" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="next" placeholder="Je bijnaam of voornaam">
      <p class="sb-nm-tip">Een bijnaam of je voornaam. Geen achternaam.</p>
      <p class="sb-nm-vraag" id="${id}-v">Mag je naam op het scorebord?</p>
      <div class="sb-nm-keus" role="group" aria-labelledby="${id}-v">
        <button type="button" class="sb-nm-knop" data-bord="1"><b>🏆 Ja, zet mij op het scorebord</b><span>Iedereen ziet je naam bij je scores.</span></button>
        <button type="button" class="sb-nm-knop" data-bord="0"><b>🔒 Nee, alleen bewaren</b><span>${uit ? 'Niet op het scorebord. Hij blijft alleen op dit apparaat.' : 'Niet op het scorebord. Alleen Ruben ziet hem, als hij je helpt.'}</span></button>
      </div>
      <p class="sb-nm-fout" role="alert"></p>${nu && opties.weg !== false ? '<p class="sb-nm-tip"><button type="button" class="sb-nm-weg">Haal mijn naam weg</button></p>' : ''}`;
    const inv = f.querySelector('input'), fout = f.querySelector('.sb-nm-fout'), knoppen = [...f.querySelectorAll('.sb-nm-knop')];
    if (nu) { inv.value = nu.naam; const b = knoppen[nu.bord ? 0 : 1]; b.classList.add('sb-nm-nu'); b.querySelector('b').insertAdjacentHTML('beforeend', ' <i>nu</i>'); }
    const goed = () => { const n = inv.value.replace(/\s+/g, ' ').trim(); if (n.length < 2 || !/[\p{L}\p{N}]/u.test(n)) { fout.textContent = 'Kies een naam van minstens 2 letters.'; inv.focus(); return ''; } fout.textContent = ''; return n; };
    const bezig = aan => { knoppen.forEach(b => { b.disabled = aan; }); inv.disabled = aan; if (aan) fout.textContent = 'Even bezig...'; };
    // Enter in het invulveld kiest nog niets: dan ga je naar de vraag of je naam op het scorebord mag
    f.addEventListener('submit', e => { e.preventDefault(); if (goed()) knoppen[0].focus(); });
    inv.addEventListener('input', () => { if (fout.textContent) fout.textContent = ''; });
    knoppen.forEach(b => b.addEventListener('click', async () => {
      const n = goed(); if (!n) return;
      const bord = b.dataset.bord === '1', was = API.mijnNaam();
      if (!bord && was && was.bord && !confirm('Je naam en je scores gaan dan van het scorebord af. Je voortgang in de spellen blijft gewoon staan.\n\nDoorgaan?')) return;
      bezig(true);
      let u = { ok: true };
      if (!was || was.naam !== n || was.bord !== bord) u = (await API.zetNaam(n, { bord })) || { ok: true };
      bezig(false);
      if (!u.ok) { fout.textContent = u.fout || 'Dat lukte niet. Probeer het zo nog eens.'; return; }
      fout.textContent = '';
      if (opties.klaar) opties.klaar({ naam: n, bord });
    }));
    const weg = f.querySelector('.sb-nm-weg');
    if (weg) weg.addEventListener('click', async () => {
      const was = API.mijnNaam(); if (!was) return;
      if (!confirm(was.bord ? 'Je naam en je scores van het scorebord halen?' : 'Je bewaarde naam weghalen?')) return;
      bezig(true);
      if (was.bord) await API.stopEnVerwijder(); else { await API.zetNaam(''); document.dispatchEvent(new CustomEvent('scorebord-naam')); }
      bezig(false);
      if (opties.klaar) opties.klaar(null);
    });
    el.innerHTML = ''; el.appendChild(f);
    return f;
  };
  // stijl voor het blokje, met de kleuren van de site
  const st = document.createElement('style');
  st.textContent = '.sb-blok{background:var(--papier,#FBF6E9);color:var(--inkt,#1F2333);border-radius:8px;padding:.6rem .8rem;margin-top:.8rem;font-size:.92rem;line-height:1.4;text-align:left}.sb-blok p{margin:0 0 .4rem}.sb-blok p:last-child{margin:0}.sb-blok a{color:var(--rood-d,#9E2430);font-weight:700}.sb-mee{display:flex;gap:.4rem;flex-wrap:wrap}.sb-mee input{flex:1 1 8rem;min-width:0;font:inherit;padding:.4rem .6rem;border-radius:6px;border:2px solid var(--manila-d,#D9BE78);background:#fff}.sb-mee button{font:inherit;font-weight:700;border:0;border-radius:6px;padding:.4rem .8rem;background:var(--rood,#C8323C);color:#fff;cursor:pointer}.sb-blok small{display:block;color:var(--zacht,#5E5643);margin-top:.35rem;font-size:.78rem}.sb-blok .sb-knop{font:inherit;font-weight:700;border:0;border-radius:6px;padding:.4rem .8rem;background:var(--rood,#C8323C);color:#fff;cursor:pointer}.sb-nm{display:grid;gap:.35rem;text-align:left}.sb-nm p{margin:0}.sb-nm-label{font-weight:800}.sb-nm-in{font:inherit;font-size:max(16px,1rem);padding:.6rem .75rem;border-radius:10px;border:2.5px solid #231A26;background:#fff;color:#231A26;width:100%;max-width:22rem;box-sizing:border-box}.sb-nm-tip{font-size:.84rem;opacity:.8}.sb-nm-vraag{font-weight:800;margin-top:.45rem!important}.sb-nm-keus{display:grid;grid-template-columns:repeat(auto-fit,minmax(13rem,1fr));gap:.5rem}.sb-nm-knop{font:inherit;text-align:left;display:grid;align-content:start;gap:.15rem;padding:.65rem .8rem;border-radius:12px;border:2.5px solid #231A26;background:#FBF6E9;color:#231A26;cursor:pointer;box-shadow:0 3px 0 rgba(35,26,38,.25);min-height:44px}.sb-nm-knop span{font-size:.84rem;color:#5E5643;line-height:1.35}.sb-nm-knop:hover{background:#fff}.sb-nm-knop:disabled{opacity:.6;cursor:default}.sb-nm-knop.sb-nm-nu{background:#FFF1C9}.sb-nm-knop i{font-style:normal;font-size:.72rem;font-weight:800;background:#C8323C;color:#fff;border-radius:999px;padding:.05rem .45rem;margin-left:.2rem;vertical-align:.1em}.sb-nm-fout{color:#C8323C;font-weight:700;min-height:1.2em}.sb-nm-weg{font:inherit;font-weight:700;background:none;border:0;padding:0;color:inherit;text-decoration:underline;cursor:pointer}.sb-nm :focus-visible{outline:3px solid #C8323C;outline-offset:2px}';
  document.head.appendChild(st);

  // ==== REGELS begin
  // De regels voor het koppelen: hoe twee versies van een spel samengaan. Deze tekst staat letterlijk hetzelfde in het gedeelde
  // scorebord-blok van de site en in de scoreserver (de controle van de gedeelde blokken kijkt dat na). Verander hem dus altijd op allebei.
  //   b = de gezamenlijke basis (de laatste versie waar beide apparaten het over eens waren; mag ontbreken),
  //   s = wat de server al had (dat kwam eerst binnen), i = wat er nu binnenkomt (dat kwam later).
  // De soorten regels: samen (wat op een van de twee gehaald is, blijft), beste (hoogste of snelste), teller (wat er op elk apparaat bij
  // kwam, telt op; zonder basis de hoogste), keuze (een instelling: de laatste verandering wint), lopend (iets dat nog bezig is: de laatste
  // versie, nooit gemengd), eerste (dagpuzzels: de eerste uitslag van een dag telt) en geheel (één hele versie wint: die met de meeste
  // voortgang). Nooit geld, muntjes, kaarten of spullen samenvoegen: dan zou je iets kunnen verdubbelen. Een nieuw spel? Zet het in SPEL.
  const REGELS = (() => {
    const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
    const getal = (x, d = 0) => (typeof x === 'number' && isFinite(x) ? x : d);
    const lijst = x => (Array.isArray(x) ? x : []);
    const aantal = o => (isObj(o) ? Object.keys(o).length : 0);
    const som = o => (isObj(o) ? Object.values(o).reduce((a, x) => a + getal(x), 0) : 0);
    // hetzelfde, ook als de velden in een andere volgorde staan
    const zelfde = (a, b) => { if (a === b) return true; if (typeof a !== typeof b || !a || !b || typeof a !== 'object') return false; if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((x, k) => zelfde(x, b[k])); if (Array.isArray(b)) return false; const ka = Object.keys(a).filter(k => a[k] !== undefined), kb = Object.keys(b).filter(k => b[k] !== undefined); return ka.length === kb.length && ka.every(k => zelfde(a[k], b[k])); };
    const num = x => typeof x === 'number' && isFinite(x);
    // ---------- de soorten regels, voor één waarde
    const keuze = (b, s, i, c) => (!c.basis ? (i === undefined ? s : i) : zelfde(i, b) ? s : zelfde(s, b) ? i : i);
    const lopend = keuze;
    const eerste = (b, s, i) => (s === undefined ? i : s);
    const max = (b, s, i) => (num(s) && num(i) ? Math.max(s, i) : num(i) ? i : num(s) ? s : i === undefined ? s : i);
    // de snelste tijd: alleen getallen boven 0 tellen (0 betekent: nog geen tijd)
    const snelste = (b, s, i) => { const g = [s, i].filter(x => num(x) && x > 0); return g.length ? Math.min(...g) : i === undefined ? s : i; };
    const teller = (b, s, i, c) => (!num(s) || !num(i) ? max(b, s, i) : c.basis && num(b) && b <= s && b <= i ? s + i - b : Math.max(s, i));
    // een saldo dat op en neer gaat (alleen met een basis: wat er op elk apparaat bij kwam en af ging); zonder basis: niets (dan geheel)
    const saldo = (b, s, i, c) => (c.basis && num(b) && num(s) && num(i) ? s + i - b : undefined);
    const of = (b, s, i) => (s ? s : i ? i : i === undefined ? s : i);
    const samenLijst = (b, s, i, c) => (Array.isArray(s) && Array.isArray(i) ? [...new Set([...s, ...i])] : keuze(b, s, i, c));
    // ---------- een object veld voor veld: per veld een regel (of een object met regels), '*' voor alle andere velden
    function pas(regel, b, s, i, c) { return typeof regel === 'function' ? regel(b, s, i, c) : velden(regel, b, s, i, c); }
    function velden(schema, b, s, i, c) {
      if (!isObj(s) || !isObj(i)) return keuze(b, s, i, c);
      const bb = isObj(b) ? b : {}, r = {};
      for (const k of new Set([...Object.keys(s), ...Object.keys(i)])) {
        const regel = k in schema ? schema[k] : '*' in schema ? schema['*'] : keuze;
        const v = pas(regel, bb[k], s[k], i[k], c);
        if (v !== undefined) r[k] = v;
      }
      return r;
    }
    const elk = regel => ({ '*': regel });
    // ---------- hulpjes voor een paar spellen
    // Rommelpoker: ontdekt staat als een rijtje bitjes in base64 (6 per teken, nieuwe dingen achteraan)
    const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    const bitjes = (b, s, i, c) => {
      if (typeof s !== 'string' || typeof i !== 'string' || /[^A-Za-z0-9_-]/.test(s + i)) return keuze(b, s, i, c);
      let r = ''; for (let k = 0; k < Math.max(s.length, i.length); k++) r += B64[Math.max(0, B64.indexOf(s[k] || 'A')) | Math.max(0, B64.indexOf(i[k] || 'A'))];
      return r.replace(/A+$/, '');
    };
    // Rommelsteek: een patroon als rijtje 0 en 1 (een steekje gaat nooit weg)
    const steekjes = (b, s, i, c) => (typeof s === 'string' && typeof i === 'string' && s.length === i.length && /^[01]+$/.test(s + i) ? Array.from(s, (x, k) => (x === '1' || i[k] === '1' ? '1' : '0')).join('') : keuze(b, s, i, c));
    // Zoals in de reclame: de sterren van een spelletje als rijtje cijfers (0 tot 3), per level de meeste
    const cijfers = (b, s, i, c) => {
      if (typeof s !== 'string' || typeof i !== 'string' || /[^0-3]/.test(s + i)) return keuze(b, s, i, c);
      let r = ''; for (let k = 0; k < Math.max(s.length, i.length); k++) r += String(Math.max(+(s[k] || 0), +(i[k] || 0)));
      return r.replace(/0+$/, '');
    };
    // dezelfde dag op twee apparaten gespeeld: dan telt een teller voor die dag maar één keer
    const dagTeller = (b, s, i, c, zelfdeNieuweDag) => { const t = teller(b, s, i, c); return num(t) && c.basis && num(b) && zelfdeNieuweDag ? Math.max(t - 1, getal(s), getal(i)) : t; };
    const MEDAILLE = { goud: 3, zilver: 2, brons: 1 };
    const VV_PRIJS = { wit: 0, krant: 25, kraan: 50, neon: 90, goud: 150, regenboog: 300, startvouw: 40, magneet: 70, dubbel: 140, ruitjes: 35, muziek: 60, kaart: 110, sterrenkaart: 200, lijntje: 0, vonkjes: 30, wolkjes: 45, sterretjes: 80, kleurspoor: 160 };
    // Mengelmoes: dezelfde naam is dezelfde sticker (zoals norm() in het spel)
    const mmNaam = x => String(x || '').normalize('NFKC').toLocaleLowerCase('nl').trim().replace(/\s+/g, ' ');
    // de Vlaaienbakker: een getal boven 10^300 staat als tekst in groot[pad]; als 10-log (zoals vbLog in de scoreserver)
    const vlog = (s, pad) => {
      const x = pad.split('.').reduce((o, k) => (o == null ? undefined : o[k]), s), P = pad.startsWith('gilde.') ? 1e270 : 1e300;
      const r = s && s.groot && /^\s*(\d+(?:\.\d+)?)(?:e([+-]?\d+))?\s*$/i.exec(String(s.groot[pad] || '')), g = r && parseFloat(r[1]) > 0 ? Math.log10(parseFloat(r[1])) + (r[2] ? parseInt(r[2], 10) : 0) : NaN;
      if (!num(x)) return isFinite(g) ? g : 0;
      if (isFinite(g) && x >= P / 1e20) return g;
      return x > 0 ? Math.max(0, Math.log10(x)) : 0;
    };
    const rbHeb = x => (Array.isArray(x) ? getal(x[0]) + getal(x[1]) : 0);
    // Op Gevoel: de laatste 10 pogingen van een opdracht ([tijdstip, score]) van twee apparaten samen, en de geest van de beste poging
    const gvLaatste = (b, s, i, c) => { if (!Array.isArray(s) || !Array.isArray(i)) return keuze(b, s, i, c); const m = new Map(); for (const x of s.concat(i)) if (Array.isArray(x) && num(x[0])) m.set(x[0] + ':' + x[1], x); return [...m.values()].sort((p, q) => p[0] - q[0]).slice(-10); };
    const gvGeest = (b, s, i) => (!isObj(s) ? i : !isObj(i) ? s : getal(i.s) > getal(s.s) ? i : s);
    // Rommelkroon: per puzzel de beste keer (minder hints, dan sneller); per dag (en per week) liefst de keer die op de dag (of in de week)
    // zelf was, dan de snelste. 'Op de dag zelf' blijft aan als het één keer aan stond.
    const kroonBest = (b, s, i) => { if (!isObj(s) || !isObj(i)) return isObj(s) ? s : i; const hs = getal(s.hints, 99), hi = getal(i.hints, 99); return hi < hs || (hi === hs && getal(i.tijd, 1e12) < getal(s.tijd, 1e12)) ? i : s; };
    // Casino Rommelroyaal: een rijtje tellers (zoals rondes, ingezet en terug), per plek een teller
    // Helpdesk Hopeloos: de sterren van een gesprek als [bijna gelukt, snel, zonder rode vlag]; wat op een van de twee gehaald is, blijft
    const hdSterren = (b, s, i, c) => (Array.isArray(s) && Array.isArray(i) ? [0, 1, 2].map(k => (s[k] || i[k] ? 1 : 0)) : keuze(b, s, i, c));
    const tellers = (b, s, i, c) => (Array.isArray(s) && Array.isArray(i) ? Array.from({ length: Math.max(s.length, i.length) }, (x, k) => teller(lijst(b)[k], getal(s[k]), getal(i[k]), c)) : keuze(b, s, i, c));
    const kroonDag = (b, s, i) => { if (!Array.isArray(s) || !Array.isArray(i)) return Array.isArray(s) ? s : i; const w = getal(i[2]) > getal(s[2]) || (getal(i[2]) === getal(s[2]) && getal(i[0], 1e12) < getal(s[0], 1e12)) ? i : s; const r = w.slice(); r[2] = Math.max(getal(s[2]), getal(i[2])); return r; };
    // Rommelglas (2026-12-09): een opgelost ruitje als [tijd, hints]; per ruitje de beste keer (minder hints, dan sneller)
    const glasBest = (b, s, i) => (!Array.isArray(s) ? i : !Array.isArray(i) ? s : getal(i[1], 99) < getal(s[1], 99) || (getal(i[1], 99) === getal(s[1], 99) && getal(i[0], 1e12) < getal(s[0], 1e12)) ? i : s);
    // De woordspellen (2026-11-06): Rommelwoord (4 tot en met 8 letters), Cryptisch, Letterval en Klinkermijnen. Per spel (en per lengte) één
    // teken per dag, dag 0 is 8 oktober 2026: '.' niet gespeeld, 1-9 gelukt, A-I gelukt in de moeilijke stand, 0 gelukt van vóór de nieuwe
    // spellen (uit een lopende reeks), x en X niet gelukt. Per dag telt de eerste uitslag; een 0 maakt plaats voor een echte uitslag.
    const woordDagen = (b, s, i, c) => {
      if (typeof s !== 'string' || typeof i !== 'string' || /[^.0-9A-IxX]/.test(s + i)) return keuze(b, s, i, c);
      let r = '';
      for (let k = 0; k < Math.max(s.length, i.length); k++) { const x = s[k] || '.', y = i[k] || '.'; r += x === '.' ? y : y === '.' ? x : x === '0' && y !== '0' ? y : x; }
      return r.replace(/\.+$/, '');
    };
    // Letterval: de hints die je per dag gebruikte, een cijfer per dag. Per dag de meeste: zo komen er door het koppelen nooit hints bij
    // (het potje rekent het spel uit: 3, plus de dagen die je oploste, min alle gebruikte hints).
    const hintDagen = (b, s, i, c) => {
      if (typeof s !== 'string' || typeof i !== 'string' || /[^0-9]/.test(s + i)) return keuze(b, s, i, c);
      let r = ''; for (let k = 0; k < Math.max(s.length, i.length); k++) r += String(Math.max(+(s[k] || 0), +(i[k] || 0)));
      return r.replace(/0+$/, '');
    };
    // Het Grote Proefwerk (2026-12-07): de show van een dag als [punten, soort, rijtje, later]. Wat op de dag zelf gespeeld is, gaat voor op
    // later (uit het archief); dan de uitslag met de meeste beantwoorde vragen (een show die nog liep, ging verder), dan de meeste punten.
    const qzAntw = u => (Array.isArray(u) && typeof u[2] === 'string' ? (u[2].match(/[ghfGF]/g) || []).length : -1);
    const qzDag = (b, s, i) => { if (!Array.isArray(s) || !Array.isArray(i)) return Array.isArray(s) ? s : i; if (!s[3] !== !i[3]) return s[3] ? i : s; const as = qzAntw(s), ai = qzAntw(i); if (as !== ai) return ai > as ? i : s; return getal(i[0]) > getal(s[0]) ? i : s; };
    const woordMaat = x => { const t = typeof x === 'string' ? x : ''; return [(t.match(/[0-9A-I]/g) || []).length, (t.match(/[^.]/g) || []).length]; };
    // een spel dat nog loopt, op een dag die al een uitslag heeft, is klaar; van de tijden per dag blijven de laatste 120 dagen
    const woordNa = r => {
      if (isObj(r.bezig) && typeof r.d === 'string' && (r.d[getal(r.bezig.dag, -1)] || '.') !== '.') r.bezig = null;
      if (isObj(r.t)) { const d = Object.keys(r.t).sort((a, b) => a - b); for (const k of d.slice(0, Math.max(0, d.length - 120))) delete r.t[k]; }
      return r;
    };
    // ---------- de maat: hoe verder, hoe hoger (dezelfde maat als 'Verder spelen' op de homepage); bij gelijke stand telt het volgende getal
    const MAAT = {
      // de Vlaaienbakker: opnieuw begonnen, oerdeeg, Oerknallen, hoe vaak je aan het gilde verkocht, alles wat je ooit bakte, deze ronde.
      // Een verkoop aan het gilde zet deze ronde op 0: zonder de verkopen telde dat als achteruit, en zette de server de verkoop terug.
      'vlaaienbakker-v1': s => { const o = isObj(s.oer) ? s.oer : {}, g = isObj(s.gilde) ? s.gilde : {}; return [getal(s.opnieuw), vlog(s, 'oer.ooit'), getal(o.n), getal(g.resets), Math.max(vlog(s, 'alles'), vlog(s, 'ooit'), vlog(s, 'totaal')), vlog(s, 'totaal')]; },
      'vlaaienbakker-week-v1': s => [getal(s.week), getal(s.totaal)],
      'rommelbeesten-v1': s => { const b = isObj(s.bezit) ? Object.values(s.bezit) : []; return [b.filter(x => rbHeb(x) > 0).length, b.reduce((a, x) => a + rbHeb(x), 0), getal((s.stats || {}).pakjes)]; },
      'rommelkroon-v1': s => [aantal(s.opgelost), aantal(s.dag), aantal(s.bezig)],
      'rommelrecht-v1': s => [Object.keys(isObj(s.gehaald) ? s.gehaald : {}).filter(k => !k.startsWith('dag-')).length, Object.values(isObj(s.manieren) ? s.manieren : {}).reduce((a, m) => a + lijst(m).length, 0), aantal(s.dag)],
      'rommelarend-v1': s => [lijst(s.ontdekt).length, lijst(s.veren).length, Object.values(isObj(s.races) ? s.races : {}).reduce((a, r) => a + ((r && MEDAILLE[r.medaille]) || 0), 0)],
      'rommelbel-v1': s => [som(s.sterren), getal(s.eindeloos), getal(s.open)],
      'rommelritme-v1': s => [som(s.best), aantal(s.gehaald), som(s.pogingen)],
      'rommelsteek-v1': s => [Object.keys(isObj(s.af) ? s.af : {}).filter(k => !/^dag/.test(k)).length, aantal(s.af), Object.values(isObj(s.werk) ? s.werk : {}).reduce((a, w) => a + (String(w).split('1').length - 1), 0)],
      'rommelwheels-v1': s => { let st = 0, p = 0; for (const r of Object.values(isObj(s.levels) ? s.levels : {})) { if (!r) continue; st += (r.gehaald ? 1 : 0) + (r.alle ? 1 : 0) + (r.heel ? 1 : 0); p += getal(r.punten); } return [st, p, getal(s.gespeeld)]; },
      'rommelhotel-v1': s => { const v = isObj(s.verhaal) ? s.verhaal : {}; return [aantal(v.opgelost), getal(v.stap), lijst(s.badges).length, getal(s.munten)]; },
      'rommelpoker-record': s => [getal(s.verst), getal(s.beste)],
      'rommelpoker-spel-v2': s => [getal(s.i), getal(s.score)],
      'rommelwoord-stats-v1': s => [getal(s.gespeeld) || getal(s.played), getal(s.gewonnen) || getal(s.won)],
      'rommelwoord-dag-v1': s => [getal(s.dag), s.klaar ? 1 : 0, lijst(s.pogingen).length],
      'vouwvlieger-v1': s => [getal(s.sterren), getal(s.best), getal(s.gespeeld)],
      'rommelrob-v1': s => [getal(s.totaal), getal(s.best)],
      'productiefiets-v1': s => [getal(s.gespeeld), getal(s.bestMeter), getal(s.best)],
      'steiger-v1': s => [som(s.sterren), som(s.scores)],
      'mengelmoes-v1': s => [lijst(s.el).length],
      'opgevoel-v1': s => [aantal(s.dagen), Object.values(isObj(s.records) ? s.records : {}).reduce((a, r) => a + getal(r && r.n), 0)],
      'rubendeduiker-v1': s => [getal(s.hfd), getal(s.dag), aantal(s.boek)],
      'huisopstelten-v1': s => [Object.values(isObj(s.k) ? s.k : {}).reduce((a, k) => a + (isObj(k) ? lijst(k.s).filter(Boolean).length : 0), 0), getal(s.besteDag), lijst(s.album).length],
      'rommelland-v1': s => [getal(s.nieuw), getal(s.dag), aantal(s.doelen), getal(s.totaalGasten)],
      'reclame-v1': s => { const d = isObj(s.dag) ? s.dag : {}; let n = 0; for (const v of Object.values(isObj(s.s) ? s.s : {})) for (const x of String(v)) n += Math.min(3, +x || 0); return [n, getal(d.n), getal(d.b)]; },
      'rommelgroepjes-v1': s => { let o = 0, z = 0, g = 0; for (const v of Object.values(isObj(s.p) ? s.p : {})) { const x = String(v); g++; if (x[0] === 'w' || x[0] === 'a') { o++; if (x[1] === '0') z++; } } return [o, z, g]; },
      'rommelcasino-v1': s => [getal(s.n), aantal(s.u), aantal(s.dag)],
      'rommelwoord-extra-v1': s => Object.values(isObj(s.d) ? s.d : {}).map(woordMaat).reduce((a, m) => [a[0] + m[0], a[1] + m[1]], [0, 0]),
      'cryptisch-v1': s => woordMaat(s.d),
      'letterval-v1': s => woordMaat(s.d),
      'klinkermijnen-v1': s => woordMaat(s.d),
      'helpdesk-v1': s => { let st = 0, n = 0; for (const r of Object.values(isObj(s.lv) ? s.lv : {})) if (isObj(r)) { st += lijst(r.s).filter(Boolean).length; n += getal(r.n); } return [st, lijst(s.eind).length, lijst(s.grap).length, n]; },
      // het Coulissenkoor: liedjes meegezongen, dan je opnames
      'coulissenkoor-v1': s => [aantal(s.gezongen), aantal(s.liedjes)],
      // de Rommelschuiver: opnieuw begonnen, munten ingegooid, dan je verzameling (voorwerpen en goud), dan de kasten die je opende
      'rommelschuiver-v1': s => [getal(s.opnieuw), getal((s.st || {}).n), lijst(s.vz).length + lijst(s.goud).length, lijst(s.open).length],
      // Het Grote Proefwerk: shows van de dag (op de dag zelf), de punten daarvan samen, dan alle shows
      'rommelquiz-v1': s => { let n = 0, p = 0; for (const u of Object.values(isObj(s.d) ? s.d : {})) if (Array.isArray(u) && /[ghf]/.test(String(u[2])) && !u[3]) { n++; p += getal(u[0]); } return [n, p, getal(s.n)]; },
      // Rommelglas: opgeloste ruitjes, dan puzzels van de dag, dan ruitjes waar je aan bezig bent
      'rommelglas-v1': s => [aantal(s.op), aantal(s.dag), aantal(s.bezig)],
      'rommelhoekje-speler': s => [s && s.naam ? 1 : 0],
      // de feestdagen (2026-11-13): hoeveel dingen je kreeg, dan alle cijfers van de dagen samen
      'rommelhoekje-feest-v1': s => [lijst(s.st).length, Object.values(isObj(s.d) ? s.d : {}).reduce((a, x) => a + String(x).split('').reduce((b, c) => b + (+c || 0), 0), 0)],
    };
    const maatVan = (sleutel, s) => { try { return MAAT[sleutel] && isObj(s) ? MAAT[sleutel](s).map(x => getal(x)) : []; } catch (e) { return []; } };
    const vergelijk = (a, b) => { for (let k = 0; k < Math.max(a.length, b.length); k++) { const x = getal(a[k]), y = getal(b[k]); if (x !== y) return x > y ? 1 : -1; } return 0; };
    // ---------- de regels per spel. geheel: één hele versie wint (met de maat); keuze: de velden die toch per instelling meegaan.
    // velden: per veld een regel (wat er niet staat, is keuze); na: nog iets rechtzetten (geeft het null, dan wordt het toch geheel).
    const SPEL = {
      'vlaaienbakker-v1': { geheel: true, keuze: ['getal'] },
      'vlaaienbakker-week-v1': { geheel: true },
      'rommelbeesten-v1': { geheel: true, keuze: ['geluid'] },
      'rommelhotel-v1': { geheel: true, keuze: ['look', 'geluid', 'zoom'] },
      'rommelland-v1': { geheel: true },
      'rubendeduiker-v1': { geheel: true, keuze: ['inst'] },
      'rommelpoker-spel-v2': { geheel: true },
      'rommelblok-v2': { geheel: true },
      'rommelpoker-record': { velden: { verst: max, beste: max, win: elk(max), gezien: elk(bitjes), inst: keuze, voortgangTotaal: max,
        tel: { h: elk(teller), standGewonnen: max, maxSteen: max, maxIjzer: max, verst: max, beste: max, '*': teller } } },
      'rommelkroon-v1': {
        velden: {
          // per puzzel de beste keer, zoals de scoreserver het al deed; per dag liefst de keer op de dag zelf
          opgelost: elk(kroonBest), dag: elk(kroonDag),
          // (2026-11-03) de kroon van de week net als dag; Eindeloos (per maat en moeilijkheid) en Zen tellen op; Tegen de klok: het record en hoe vaak
          week: elk(kroonDag), eind: elk(teller), eindTijd: elk(snelste), klok: { b: max, n: teller }, zen: teller,
          // (voor later) per trucje de opgeloste oefeningen, je eigen puzzels (hooguit 30), gedeelde puzzels die je speelde (de beste keer),
          // en je vrienden: { code: tijdstip }, een negatief tijdstip is weggehaald; de nieuwste verandering wint, dus weghalen gaat ook mee
          school: elk(samenLijst), gemaakt: samenLijst, vreemd: elk(kroonBest), vrienden: elk((b, s, i) => (!num(s) ? i : !num(i) ? s : Math.abs(i) >= Math.abs(s) ? i : s)),
          bezig: elk(lopend), auto: keuze, inst: keuze, laatste: keuze, uitleg: of, voortgangTotaal: max,
        },
        na: r => {
          if (isObj(r.bezig)) for (const k of Object.keys(r.bezig)) if ((isObj(r.opgelost) && r.opgelost[k]) || (k[0] === 'd' && isObj(r.dag) && r.dag[k.slice(1)]) || (k[0] === 'w' && isObj(r.week) && r.week[k.slice(1)])) delete r.bezig[k];
          if (Array.isArray(r.gemaakt)) r.gemaakt = r.gemaakt.slice(-30);
          return r;
        },
      },
      'rommelrecht-v1': { velden: { v: max, gehaald: elk(of), manieren: elk(samenLijst), dag: elk(samenLijst), voortgangTotaal: max } },
      'rommelgroepjes-v1': { velden: { v: max, uitleg: of, laatst: max, voortgangTotaal: max,
        // per dag: de eerste definitieve uitslag telt (w, a, v of x); is er nog geen, dan de langste poging
        p: elk((b, s, i) => { if (typeof s !== 'string' || typeof i !== 'string') return s === undefined ? i : s; const ks = /^[wavx]/.test(s), ki = /^[wavx]/.test(i); return ks ? s : ki ? i : i.length >= s.length ? i : s; }) } },
      'rommelwoord-dag-v1': { velden: {}, na: (r, b, s, i) => {
        // zelfde dag: wie het eerst klaar was, anders de langste poging; een nieuwere dag wint van een oudere
        if (getal(s.dag) !== getal(i.dag)) return getal(i.dag) > getal(s.dag) ? i : s;
        if (s.klaar) return s; if (i.klaar) return i;
        return lijst(i.pogingen).length >= lijst(s.pogingen).length ? i : s;
      } },
      'rommelwoord-stats-v1': { velden: { gespeeld: teller, gewonnen: teller, verdeling: (b, s, i, c) => (Array.isArray(s) && Array.isArray(i) ? Array.from({ length: Math.max(s.length, i.length) }, (x, k) => teller(lijst(b)[k], getal(s[k]), getal(i[k]), c)) : keuze(b, s, i, c)), besteReeks: max, laatsteWinst: max },
        na: (r, b, s, i) => { r.reeks = getal(i.laatsteWinst, -9) > getal(s.laatsteWinst, -9) ? i.reeks : getal(s.laatsteWinst, -9) > getal(i.laatsteWinst, -9) ? s.reeks : Math.max(getal(s.reeks), getal(i.reeks)); if (num(r.besteReeks) && num(r.reeks)) r.besteReeks = Math.max(r.besteReeks, r.reeks); return r; } },
      // Op Gevoel (2026-11-14 erbij): per opdracht de laatste 10 pogingen samen, de geest van de beste poging, de moeilijke stand
      // (beste en hoe vaak), het logboek per dag (aantal, som en beste per opdracht, voor het profiel) en de uitdaging van de week
      'opgevoel-v1': {
        velden: { v: max, records: elk({ best: max, n: teller, som: teller, r: gvLaatste, g: gvGeest, mb: max, mn: teller }), dagen: elk(eerste), bezig: lopend, inst: keuze,
          log: elk(elk({ n: teller, s: teller, b: max })), week: elk({ best: max, n: teller }),
          stat: { dag: { n: teller, som: teller, best: max }, vrij: { n: teller, som: teller, best: max } }, reeks: (b, s, i) => s },
        na: (r, b, s, i) => {
          if (isObj(r.dagen)) { const d = Object.keys(r.dagen).sort(); for (const k of d.slice(0, Math.max(0, d.length - 120))) delete r.dagen[k]; }
          if (isObj(r.log)) { const d = Object.keys(r.log).sort(); for (const k of d.slice(0, Math.max(0, d.length - 120))) delete r.log[k]; }
          if (isObj(r.week)) { const d = Object.keys(r.week).sort(); for (const k of d.slice(0, Math.max(0, d.length - 26))) delete r.week[k]; }
          const rs = isObj(s.reeks) ? s.reeks : {}, ri = isObj(i.reeks) ? i.reeks : {}, nieuw = String(ri.laatste || '') > String(rs.laatste || '') ? ri : String(rs.laatste || '') > String(ri.laatste || '') ? rs : getal(ri.lengte) >= getal(rs.lengte) ? ri : rs;
          if (isObj(s.reeks) || isObj(i.reeks)) r.reeks = Object.assign({}, nieuw, { beste: Math.max(getal(rs.beste), getal(ri.beste), getal(nieuw.lengte)) });
          if (isObj(r.bezig) && isObj(r.dagen) && r.dagen[r.bezig.dag]) r.bezig = null;
          return r;
        },
      },
      'reclame-v1': {
        velden: { v: max, s: elk(cijfers), look: elk(keuze), voortgangTotaal: max, dag: (b, s, i) => s },
        na: (r, b, s, i, c) => {
          const x = isObj(s.dag) ? s.dag : null, y = isObj(i.dag) ? i.dag : null, z = isObj(b && b.dag) ? b.dag : {};
          if (!x || !y) { r.dag = x || y || r.dag; return r; }
          const nieuwer = getal(y.d) > getal(x.d), gelijk = getal(y.d) === getal(x.d);
          r.dag = Object.assign({}, x, { d: Math.max(getal(x.d), getal(y.d)), s: nieuwer ? getal(y.s) : gelijk ? Math.max(getal(x.s), getal(y.s)) : getal(x.s), r: nieuwer ? getal(y.r) : gelijk ? Math.max(getal(x.r), getal(y.r)) : getal(x.r),
            n: dagTeller(z.n, getal(x.n), getal(y.n), c, gelijk && getal(x.d) > getal(z.d)), b: Math.max(getal(x.b), getal(y.b), getal(x.r), getal(y.r)) });
          return r;
        },
      },
      'huisopstelten-v1': {
        velden: { v: max, k: elk((b, s, i) => (isObj(s) && isObj(i) ? Object.assign({}, s, { s: [0, 1, 2].map(k => (lijst(s.s)[k] || lijst(i.s)[k] ? 1 : 0)), t: snelste(undefined, s.t, i.t), c: max(undefined, s.c, i.c) }) : isObj(s) ? s : i)),
          album: samenLijst, besteDag: max, inst: keuze, voortgangTotaal: max, dag: (b, s, i) => s, dagen: (b, s, i) => s },
        na: (r, b, s, i, c) => {
          const x = isObj(s.dag) ? s.dag : null, y = isObj(i.dag) ? i.dag : null, z = isObj(b && b.dag) ? b.dag : {};
          r.dag = x && y ? (getal(y.n) > getal(x.n) ? y : x) : x || y || null;
          if (num(s.dagen) || num(i.dagen)) r.dagen = dagTeller(b && b.dagen, getal(s.dagen), getal(i.dagen), c, !!(x && y) && getal(x.n) === getal(y.n) && getal(x.n) > getal(z.n));
          return r;
        },
      },
      'rommelsteek-v1': { velden: { werk: elk(steekjes), af: elk(max), voortgangTotaal: max } },
      // Het Grote Proefwerk: per dag de show van de dag (qzDag); de tellers van alle shows en per onderwerp ([goed, gespeeld]) tellen op.
      // Een show van de dag die nog loopt, op een dag die al een uitslag heeft, is klaar.
      'rommelquiz-v1': {
        velden: { v: max, n: teller, best: max, dip: teller, hoog: max, fn: teller, st: elk(tellers), d: elk(qzDag), klas: keuze, inst: keuze, feest: keuze, bezig: lopend, dbezig: lopend },
        na: r => { if (isObj(r.dbezig) && isObj(r.d)) { const u = r.d[r.dbezig.dag]; if (Array.isArray(u) && u[1] !== 'b') r.dbezig = null; } return r; },
      },
      // Rommelglas (2026-12-09): per ruitje de beste keer; per bestelling de volgorde van het raam samen (wat je eerst oploste, blijft voorop);
      // de puzzel van de dag zoals bij Rommelkroon ([tijd, hints, op de dag zelf, spoor]: de uitslag van de dag zelf telt); de tips, brieven
      // en uitleg die je zag samen; een ruitje waar je aan bezig bent de laatste versie; je instellingen als keuze. Geen geld of spullen, dus
      // samenvoegen is veilig. Een opgelost ruitje (of een puzzel van de dag met een uitslag) is niet meer bezig.
      'rommelglas-v1': {
        velden: { v: max, ronde: max, op: elk(glasBest), volg: elk(samenLijst), dag: elk(kroonDag), bezig: elk(lopend), tips: elk(elk(of)), brieven: elk(of), brief: of, uitleg: of, inst: keuze, h: keuze, laatste: keuze, voortgangTotaal: max },
        na: r => { if (isObj(r.bezig)) for (const k of Object.keys(r.bezig)) if ((isObj(r.op) && r.op[k]) || (k[0] === 'd' && isObj(r.dag) && r.dag[k.slice(1)])) delete r.bezig[k]; return r; },
      },
      'rommelwheels-v1': {
        velden: { v: max, opbouw: max, gespeeld: teller, voortgangTotaal: max,
          levels: elk({ gehaald: of, alle: of, heel: of, besteTijd: snelste, oudeTijd: snelste, punten: max, maxSterren: max }),
          // zelfgemaakte levels, per level apart: nieuw op één apparaat blijft, weggehaald op één (en niet veranderd op het andere) is weg
          eigen: (b, s, i, c) => {
            if (!Array.isArray(s) || !Array.isArray(i)) return keuze(b, s, i, c);
            const id = l => (isObj(l) ? String(l.id) : ''), B = new Map(lijst(b).map(l => [id(l), l])), S = new Map(s.map(l => [id(l), l])), I = new Map(i.map(l => [id(l), l])), r = [];
            for (const k of new Set([...S.keys(), ...I.keys()])) {
              const x = S.get(k), y = I.get(k), z = B.get(k);
              if (x && y) r.push(c.basis ? keuze(z, x, y, c) : y);
              else if (x) { if (!(c.basis && z && zelfde(x, z))) r.push(x); }
              else if (!(c.basis && z && zelfde(y, z))) r.push(y);
            }
            return r.slice(0, 30);
          } } },
      'rommelarend-v1': { velden: { ontdekt: samenLijst, veren: samenLijst, gestart: of, voortgangTotaal: max,
        races: elk((b, s, i) => (isObj(s) && isObj(i) ? Object.assign({}, s, { tijd: snelste(undefined, s.tijd, i.tijd), medaille: (MEDAILLE[i.medaille] || 0) > (MEDAILLE[s.medaille] || 0) ? i.medaille : s.medaille }) : isObj(s) ? s : i)) } },
      'rommelbel-v1': { velden: { open: max, sterren: elk(max), scores: elk(max), eindeloos: max, gespeeld: teller, voortgangTotaal: max } },
      'rommelritme-v1': { velden: { best: elk(max), pogingen: elk(teller), gehaald: elk(of), combo: elk(max), ritme: elk(max), voortgangTotaal: max } },
      'vouwvlieger-v1': { velden: { best: max, sterren: teller, gespeeld: teller, spaar: saldo, skins: samenLijst, upg: samenLijst, sporen: samenLijst, rakelings: teller },
        // sterren uitgeven op twee apparaten tegelijk: kocht je op allebei hetzelfde, dan krijg je één keer je sterren terug.
        // Gaf je samen meer uit dan je had, dan voegen we niet samen (anders kreeg je iets gratis): dan wint de meeste voortgang.
        na: (r, b, s, i, c) => {
          if (!c.basis || !isObj(b) || !num(r.spaar)) return null;
          const alles = x => [...lijst(x.skins), ...lijst(x.upg), ...lijst(x.sporen)];
          const oud = new Set(alles(b)), beide = alles(s).filter(x => !oud.has(x) && alles(i).includes(x));
          r.spaar = getal(r.spaar) + beide.reduce((a, x) => a + getal(VV_PRIJS[x]), 0);
          return r.spaar >= 0 ? r : null;
        } },
      'rommelrob-v1': { velden: { best: max, bestSpam: max, totaal: teller, gespeeld: teller } },
      'productiefiets-v1': { velden: { best: max, bestMeter: max, gespeeld: teller, koffie: teller } },
      'steiger-v1': { velden: { sterren: elk(max), scores: elk(max) } },
      'mengelmoes-v1': { velden: { v: max, stats: { pogingen: teller, mislukt: teller, gestart: snelste }, el: (b, s, i) => s, werk: (b, s, i) => s },
        // je stickers op naam samen; de verwijzingen (recepten en het werkvlak) wijzen daarna naar de goede plek in de nieuwe lijst
        na: (r, b, s, i, c) => {
          const el = lijst(s.el).map(x => (Array.isArray(x) ? x.slice() : x)), plek = new Map(), naar = [];
          el.forEach((x, k) => { if (Array.isArray(x)) plek.set(mmNaam(x[0]), k); });
          lijst(i.el).forEach((x, k) => {
            if (!Array.isArray(x)) { naar[k] = -1; return; }
            const n = mmNaam(x[0]);
            if (plek.has(n)) { const j = plek.get(n); naar[k] = j; if (x[4] && Array.isArray(el[j])) el[j][4] = 1; return; }
            const y = x.slice(); y[2] = getal(y[2], -1) >= 0 ? getal(naar[y[2]], -1) : -1; y[3] = getal(y[3], -1) >= 0 ? getal(naar[y[3]], -1) : -1;
            naar[k] = el.length; plek.set(n, el.length); el.push(y);
          });
          r.el = el;
          // het werkvlak is iets dat bezig is: de laatste versie, met de verwijzingen goed gezet
          const w = lopend(b && b.werk, s.werk, i.werk, c);
          r.werk = w === i.werk && w !== s.werk ? lijst(w).map(x => (Array.isArray(x) && naar[x[0]] >= 0 ? [naar[x[0]], x[1], x[2]] : null)).filter(Boolean) : w;
          return r;
        } },
      'rommelblok-v3': { velden: { v: max, inst: elk(keuze),
        // je gedeelde werelden, per wereld; de sleutel van de eigenaar blijft bewaard
        samen: (b, s, i, c) => {
          if (!Array.isArray(s) || !Array.isArray(i)) return keuze(b, s, i, c);
          const r = s.filter(isObj).map(x => Object.assign({}, x)), m = new Map(r.map(x => [x.i, x]));
          for (const y of i.filter(isObj)) { const x = m.get(y.i); if (!x) { const z = Object.assign({}, y); r.push(z); m.set(y.i, z); } else if (!x.k && y.k) x.k = y.k; }
          return r.slice(0, 10);
        } } },
      // Casino Rommelroyaal: de fiches (en wat erbij hoort: de kassa, het aantal rondes en een ronde die nog loopt) komen in zijn geheel van de
      // versie met de meeste voortgang, nooit samengevoegd. Uitdagingen en de verzameling worden verdiend (niets is te koop): samen. De hand van
      // de dag: de eerste uitslag telt. geld: net als de spellen die geheel zijn, vraagt een tweede apparaat waar je verder wilt spelen.
      'rommelcasino-v1': { geld: true,
        velden: { v: max, u: elk(of), kast: samenLijst, dag: elk(eerste), dagb: lopend, kies: elk(keuze), inst: keuze, st: elk(tellers), bijna: elk(tellers), tel: elk(max), voortgangTotaal: max },
        na: (r, b, s, i) => { const w = vergelijk(maatVan('rommelcasino-v1', i), maatVan('rommelcasino-v1', s)) >= 0 ? i : s; for (const k of ['f', 'wg', 'kassa', 'n', 'bezig']) { if (k in w) r[k] = w[k]; else delete r[k]; } return r; } },
      // de woordspellen (2026-11-06): per dag de eerste uitslag, de tijd per dag de eerste, een spel dat nog loopt de laatste versie
      'rommelwoord-extra-v1': { velden: { v: max, d: elk(woordDagen), bezig: elk(lopend), inst: keuze },
        na: r => { if (isObj(r.bezig) && isObj(r.d)) for (const k of Object.keys(r.bezig)) if (isObj(r.bezig[k]) && (String(r.d[k] || '')[getal(r.bezig[k].dag, -1)] || '.') !== '.') delete r.bezig[k]; return r; } },
      'cryptisch-v1': { velden: { v: max, d: woordDagen, t: elk(eerste), bezig: lopend, inst: keuze }, na: woordNa },
      'letterval-v1': { velden: { v: max, d: woordDagen, h: hintDagen, t: elk(eerste), bezig: lopend, inst: keuze }, na: woordNa },
      'klinkermijnen-v1': { velden: { v: max, d: woordDagen, t: elk(eerste), bezig: lopend, inst: keuze }, na: woordNa },
      // Helpdesk Hopeloos (2026-11-09): per gesprek de beste sterren, de minste beurten en hoe vaak gespeeld; eindes en grappige antwoorden
      // samen; een gesprek dat nog loopt de laatste versie. Er is geen geld of spullen, dus samenvoegen is veilig.
      'helpdesk-v1': { velden: { v: max, lv: elk({ s: hdSterren, b: snelste, n: teller }), eind: samenLijst, grap: samenLijst, bezig: lopend, inst: keuze, voortgangTotaal: max } },
      // het Coulissenkoor: je opnames (link: [naam, tijd]; een nieuwe naam of weggooien gaat mee, hooguit de 30 nieuwste), de liedjes die je
      // meezong (wat op een van de twee gelukt is, blijft), en per stem wie er zingt en je instellingen (de laatste keuze wint). Geen geld of spullen.
      'coulissenkoor-v1': { velden: { v: max, koor: elk(keuze), inst: keuze, liedjes: elk(keuze), gezongen: elk(max), voortgangTotaal: max },
        na: r => { if (isObj(r.liedjes)) { const k = Object.keys(r.liedjes).sort((x, y) => getal(lijst(r.liedjes[y])[1]) - getal(lijst(r.liedjes[x])[1])); for (const x of k.slice(30)) delete r.liedjes[x]; } return r; } },
      // de feestdagen (2026-11-13): wat je met Sinterklaas, de kerst en oud en nieuw kreeg. Per seizoen per dag het hoogste cijfer (je schoen,
      // een cadeautje uit je schoen, uitgepakt, een deurtje van de kerstkalender: een cijfer gaat alleen omhoog), en de dingen die je kreeg
      // samen. Elk ding heeft een vaste naam (een dag, een deurtje of een verzamelstuk): met twee apparaten krijg je niets dubbel, en raak je niets kwijt.
      // de Rommelschuiver (2026-11-15): munten, kaartjes, de spaarpot, de verzameling, de kasten en de verbeteringen hangen samen (alles koop je
      // met munten of kaartjes), dus één hele versie wint: die met de meeste voortgang (de maat: munten ingegooid). Nooit samengevoegd; de andere
      // versie gaat naar de tijdmachine. Hoe de munten in de kast liggen, staat alleen op het apparaat (rommelschuiver-machine, niet in SLEUTELS).
      'rommelschuiver-v1': { geheel: true },
      'rommelhoekje-feest-v1': { velden: { v: max, d: elk(cijfers), st: samenLijst } },
      'rommelhoekje-eitjes': { velden: elk(samenLijst) },
      'rommelhoekje-speler': { heel: true },
      'gereedschap-v2': { heel: true },
      'rommelhoekje-thema': { tekst: true },
      'rommelblok-taal': { tekst: true },
    };
    const leesJ = t => { if (typeof t !== 'string') return undefined; try { return JSON.parse(t); } catch (e) { return undefined; } };
    // Twee versies samenvoegen. bT, sT en iT zijn de opslag als tekst (bT mag null zijn: geen basis bekend).
    // Geeft { data, wie }: wie is 'in' (de binnenkomende versie blijft), 'server' (wat de server had blijft) of 'samen' (iets nieuws).
    function voeg(sleutel, bT, sT, iT) {
      if (sT === iT || typeof sT !== 'string') return { data: iT, wie: 'in' };
      if (typeof iT !== 'string') return { data: sT, wie: 'server' };
      const spec = SPEL[sleutel] || { geheel: true }, c = { basis: typeof bT === 'string' };
      const uit = r => { const t = typeof r === 'string' ? r : JSON.stringify(r); if (t === iT || zelfde(r, leesJ(iT))) return { data: iT, wie: 'in' }; if (t === sT || zelfde(r, leesJ(sT))) return { data: sT, wie: 'server' }; return { data: t, wie: 'samen' }; };
      if (spec.tekst) return uit(keuze(bT === null ? undefined : bT, sT, iT, c));
      const b = leesJ(bT), s = leesJ(sT), i = leesJ(iT);
      if (spec.heel) return s === undefined || i === undefined ? { data: iT, wie: 'in' } : uit(keuze(b, s, i, c));
      // kapotte opslag: dan wint de leesbare, en anders wat het laatst binnenkwam
      if (!isObj(s) || !isObj(i)) return isObj(s) ? { data: sT, wie: 'server' } : { data: iT, wie: 'in' };
      const geheel = () => {
        const w = vergelijk(maatVan(sleutel, i), maatVan(sleutel, s)) >= 0 ? i : s;
        if (!spec.keuze) return uit(w);
        const r = Object.assign({}, w); for (const k of spec.keuze) { const v = keuze(isObj(b) ? b[k] : undefined, s[k], i[k], c); if (v === undefined) delete r[k]; else r[k] = v; }
        return uit(r);
      };
      if (spec.geheel) return geheel();
      let r; try { r = velden(spec.velden || {}, b, s, i, c); if (spec.na) r = spec.na(r, isObj(b) ? b : null, s, i, c); } catch (e) { r = null; }
      return r === null || r === undefined ? geheel() : uit(r);
    }
    const soort = sleutel => { const s = SPEL[sleutel]; return !s || s.geheel ? 'geheel' : s.tekst || s.heel ? 'keuze' : 'samen'; };
    return { voeg, soort, maat: (sleutel, t) => maatVan(sleutel, typeof t === 'string' ? leesJ(t) : t), vergelijk, MAAT, SPEL };
  })();
  // ==== REGELS eind
  // ================================================================ KOPPELEN: dezelfde voortgang op al je apparaten
  // Een koppelcode (een paar woorden en een getal) verbindt je apparaten. De server bewaart je voortgang alleen bij een versleutelde vorm van die code.
  // De volgorde bepaalt de server (zijn eigen klok), niet de klok van een apparaat. Per spel onthoudt dit apparaat in staat[sleutel] de laatste
  // versie waarover het het met de server eens was: h (de vingerafdruk, hash) en t (het versienummer van de server). Wat hier daarna verandert,
  // gaat mee met die vingerafdruk (basisH). Heeft een ander apparaat de server intussen veranderd, dan is het een botsing, en beslist de server:
  // per spel de meeste voortgang, en waar het eerlijk kan samengevoegd. De andere versie bewaart de server (Ruben kan hem terugzetten).
  const KKEY = 'rommelhoekje-koppel';
  // hulp van Ruben (terugzetten, herstellen of een cadeautje): wat dit apparaat al kreeg, en wat het nog aan de server moet melden
  const HKEY = 'rommelhoekje-hulp';
  const leesH = () => { try { const h = JSON.parse(localStorage.getItem(HKEY) || 'null'); if (h && Array.isArray(h.gehad)) return { gehad: h.gehad, ontvangen: h.ontvangen || [], gezien: h.gezien || [] }; } catch (e) {} return { gehad: [], ontvangen: [], gezien: [] }; };
  const schrijfH = H => { try { H.gehad = H.gehad.slice(-60); localStorage.setItem(HKEY, JSON.stringify(H)); } catch (e) {} };
  // een cadeautje of een kleine verandering: een getal erbij, of een waarde zetten (bijvoorbeeld je naam)
  function wijzig(oud, ops) {
    let s = null; try { s = JSON.parse(oud || 'null'); } catch (e) {} if (!s || typeof s !== 'object') s = {};
    for (const o of ops) {
      const delen = String(o.pad || '').split('.'); if (!delen[0] || delen.some(d => d === '__proto__' || d === 'constructor' || d === 'prototype')) continue;
      let p = s; for (const d of delen.slice(0, -1)) { if (!p[d] || typeof p[d] !== 'object') p[d] = {}; p = p[d]; }
      const laatst = delen[delen.length - 1];
      if ('erbij' in o) p[laatst] = (typeof p[laatst] === 'number' && isFinite(p[laatst]) ? p[laatst] : 0) + Number(o.erbij || 0); else p[laatst] = o.zet;
    }
    return JSON.stringify(s);
  }
  // ---------- betrouwbaarheid: verzoeken met een tijdslimiet, zodat een trage server niets laat hangen
  const metTijd = (u, opties, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 12000); return fetch(u, Object.assign({}, opties || {}, { signal: c.signal })).finally(() => clearTimeout(t)); };
  const SLEUTELS = ['vlaaienbakker-v1', 'rommelwoord-stats-v1', 'rommelwoord-dag-v1', 'rommelpoker-record', 'rommelpoker-spel-v2', 'rommelbeesten-v1', 'rommelhotel-v1', 'rommelland-v1', 'rommelblok-v2', 'rommelblok-v3', 'rommelblok-taal', 'vouwvlieger-v1', 'rommelritme-v1', 'rommelkroon-v1', 'rommelarend-v1', 'rommelrob-v1', 'rommelbel-v1', 'rommelsteek-v1', 'productiefiets-v1', 'steiger-v1', 'rommelwheels-v1', 'mengelmoes-v1', 'opgevoel-v1', 'rommelrecht-v1', 'rubendeduiker-v1', 'huisopstelten-v1', 'reclame-v1', 'rommelgroepjes-v1', 'rommelcasino-v1', 'rommelwoord-extra-v1', 'cryptisch-v1', 'letterval-v1', 'klinkermijnen-v1', 'helpdesk-v1', 'coulissenkoor-v1', 'rommelschuiver-v1', 'rommelquiz-v1', 'rommelglas-v1', 'terugindetijd-v1', 'rommelhoekje-thema', 'vlaaienbakker-week-v1', 'rommelhoekje-speler', 'rommelhoekje-eitjes', 'gereedschap-v2', 'rommelhoekje-feest-v1'];
  const MAX = 380000;
  const leesK = () => { try { return JSON.parse(localStorage.getItem(KKEY) || 'null'); } catch (e) { return null; } };
  const schrijfK = K => { try { if (K) localStorage.setItem(KKEY, JSON.stringify(K)); else localStorage.removeItem(KKEY); } catch (e) {} };
  const hash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + ':' + t.length; };
  const pagina = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
  const EIGEN = { rob: 'rommelrob', steigerstress: 'steiger' };   // pagina's die anders heten dan hun opslag
  const vanDezePagina = k => pagina && pagina !== 'index' && k.startsWith(EIGEN[pagina] || pagina);
  let bezigK = false, eersteK = true;
  const APPARAAT = (() => { try { let a = localStorage.getItem('rommel-apparaat'); if (!a) { a = Array.from(crypto.getRandomValues(new Uint8Array(12)), x => x.toString(16).padStart(2, '0')).join(''); localStorage.setItem('rommel-apparaat', a); } return a; } catch (e) { return ''; } })();
  // het oude koppelen (v2): voor een scoreserver die het nieuwe nog niet kent
  async function koppelSync2(stil, opties, K0, url) {
    {
      // de eerste keer met deze versie van de site (overgang): alles meesturen, zodat de server per spel kan kijken of het klopt
      const staat0 = K0.staat || {}, overgang = K0.v !== 2, dag = new Date().toDateString(), groot = Object.assign({}, K0.groot || {});
      const items = {}, bekend = {}, bekendH = {}, verstuurd = {}, teGroot = {};
      for (const k of SLEUTELS) {
        let v = null; try { v = localStorage.getItem(k); } catch (e) {}
        const st = staat0[k];
        if (st) { bekend[k] = st.t || 0; if (st.h) bekendH[k] = st.h; }
        if (v === null || (st && st.h === hash(v) && !overgang)) continue;
        // te groot om te versturen: blijft op dit apparaat, en Ruben ziet het (hooguit één keer per dag per spel)
        if (v.length > MAX) { if (groot[k] !== dag) { teGroot[k] = v.length; groot[k] = dag; } continue; }
        items[k] = { t: Date.now(), data: v, basis: st ? st.t || 0 : 0, basisH: st && st.h ? st.h : '' };
        if (K0.hulpUit && K0.hulpUit[k]) items[k].hulp = K0.hulpUit[k];
        verstuurd[k] = v;
      }
      const H0 = leesH();
      const r = await metTijd(url + '/sync', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ v: 2, code: K0.code, items, bekend, bekendH, apparaat: APPARAAT, hulpKan: 1, ontvangen: H0.ontvangen, gezien: H0.gezien, teGroot, koppelen: opties.koppelen ? 1 : 0 }) });
      const j = await r.json(); if (!j.ok) return null;
      // opnieuw lezen: een ander tabblad kan intussen ook iets hebben bijgewerkt
      const K = leesK(); if (!K || K.code !== K0.code) return null;
      K.staat = K.staat || {}; K.groot = groot;
      const H = leesH(); H.ontvangen = H.ontvangen.filter(n => !H0.ontvangen.includes(n)); H.gezien = H.gezien.filter(n => !H0.gezien.includes(n));
      const lees = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
      const naamOpnieuw = () => { try { speler = netjesSpeler(JSON.parse(localStorage.getItem(SKEY) || 'null')); } catch (e) {} document.dispatchEvent(new CustomEvent('scorebord-naam')); };
      // wat de server van dit apparaat aannam: dat is nu de gezamenlijke versie
      for (const [k, t] of Object.entries(j.gezet || {})) if (k in verstuurd && !(j.vervangen && j.vervangen[k])) { K.staat[k] = { h: hash(verstuurd[k]), t }; if (K.hulpUit && items[k].hulp) delete K.hulpUit[k]; }
      if (K.hulpUit && !Object.keys(K.hulpUit).length) delete K.hulpUit;
      for (const [k, t] of Object.entries(j.gelijk || {})) if (K.staat[k] && K.staat[k].h === bekendH[k]) K.staat[k].t = t;
      const herstel = {}, herstelStaat = {}; let nieuwHier = false, geweigerdHier = '', vervangenHier = false, samenHier = false, hulpHier = false;
      for (const [k, it] of Object.entries(j.items || {})) {
        if (!SLEUTELS.includes(k) || !it || typeof it.data !== 'string') continue;
        const hier = lees(k), st = K.staat[k], weg = j.geweigerd && j.geweigerd[k], verv = j.vervangen && j.vervangen[k];
        if (hier === it.data) { K.staat[k] = { h: hash(it.data), t: it.t }; continue; }
        // Mag de versie van de server hier neergezet worden? Alleen als hier intussen niet verder gespeeld is.
        // Anders lost de server het de volgende keer op (een botsing: de meeste voortgang wint, de andere versie blijft bewaard).
        let mag;
        if (k in verstuurd) mag = !!(weg || verv) && hier === verstuurd[k];
        else if (hier === null) mag = !st || it.t > (st.t || 0);
        else mag = !!st && st.h === hash(hier);
        if (!mag) continue;
        const nieuw = { h: hash(it.data), t: it.t };
        if (vanDezePagina(k)) { herstel[k] = it.data; herstelStaat[k] = nieuw; nieuwHier = true; if (weg) geweigerdHier = weg; else if (verv === 'samen') samenHier = true; else if (verv) vervangenHier = true; }
        else { try { localStorage.setItem(k, it.data); } catch (e) {} K.staat[k] = nieuw; if (k === SKEY) naamOpnieuw(); }
      }
      // hulp van Ruben: neerzetten, en altijd laten zien wat hij deed (zie toonHulp); er verandert nooit iets zonder bericht
      const berichten = [];
      for (const h of Array.isArray(j.hulp) ? j.hulp : []) {
        if (!h || !h.nr || !/^[a-z0-9-]{3,40}$/.test(h.sleutel || '') || !['zet', 'wijzig', 'wis'].includes(h.soort)) continue;
        if (H.gehad.includes(h.nr)) { if (!H.ontvangen.includes(h.nr)) H.ontvangen.push(h.nr); continue; }
        let nieuw = null, ops = null; const oud = h.sleutel in herstel ? herstel[h.sleutel] : lees(h.sleutel);
        try { if (h.soort === 'zet') nieuw = String(h.data); else if (h.soort === 'wijzig') { ops = JSON.parse(h.data); nieuw = wijzig(oud, ops); } } catch (e) { continue; }
        if (vanDezePagina(h.sleutel)) { herstel[h.sleutel] = nieuw; delete herstelStaat[h.sleutel]; nieuwHier = true; hulpHier = true; }
        else { try { if (nieuw === null) localStorage.removeItem(h.sleutel); else localStorage.setItem(h.sleutel, nieuw); } catch (e) {} }
        if (h.sleutel === SKEY) naamOpnieuw();
        if (nieuw === null) delete K.staat[h.sleutel]; else { K.staat[h.sleutel] = { h: 'hulp:' + h.nr, t: 0 }; (K.hulpUit = K.hulpUit || {})[h.sleutel] = h.nr; }
        H.gehad.push(h.nr); H.ontvangen.push(h.nr);
        berichten.push({ nr: h.nr, cadeau: !!(ops && ops.length && ops.every(o => 'erbij' in o && o.erbij > 0)), titel: String(h.titel || '').slice(0, 60), bericht: String(h.bericht || '').slice(0, 300) });
      }
      schrijfH(H);
      K.laatst = Date.now(); if (overgang) K.v = 2; schrijfK(K);
      if (berichten.length && !hulpHier) { toonHulp(berichten); setTimeout(() => koppelSync(true), 1500); }
      // nieuwe voortgang voor het spel dat nu open is: neerzetten bij het herladen (bovenaan dit blok, vóór het spel zijn opslag leest)
      if (nieuwHier) {
        const bewaar = soort => { try { sessionStorage.setItem('koppel-herstel', JSON.stringify(herstel)); sessionStorage.setItem('koppel-herstel-v', JSON.stringify({ code: K.code, staat: herstelStaat })); if (soort) sessionStorage.setItem(soort[0], soort[1]); } catch (e) {} location.reload(); };
        if (hulpHier) { bewaar(['koppel-hulp', JSON.stringify(berichten)]); return j; }
        if (geweigerdHier) { bewaar(['koppel-geweigerd', geweigerdHier]); return j; }
        // een botsing waarbij het andere apparaat verder was: meteen die voortgang ophalen, anders speel je door op een versie die het niet wordt
        if (vervangenHier) { bewaar(['koppel-vervangen', '1']); return j; }
        if ((eersteK && !stil) || opties.herlaad) { bewaar(samenHier ? ['koppel-samen', '1'] : null); return j; }
        // later tijdens het spelen alleen een knop (anders gaan twee apparaten om de beurt herladen); de knop haalt eerst het nieuwste op
        const haal = async () => { const x = await koppelSync(true, { herlaad: true }); if (!x && bezigK) setTimeout(haal, 1500); };
        toonKoppelMelding(samenHier ? 'Wat je op je andere apparaat deed, is erbij gezet.' : 'Op een ander apparaat is verder gespeeld.', 'Haal die voortgang op', haal);
      }
      return j;
    }
  }
  // ================================================================ KOPPELEN 2.0 (v3): alleen wat er veranderde, ingepakt, met generaties
  // Kent de server het nieuwe koppelen (/status zegt koppel: 3), dan gaat het zo; anders zoals hierboven (v2).
  // Per spel bewaart dit apparaat in IndexedDB (rommelhoekje, basis) de laatste versie waarover het het met de server eens was. Daarvan
  // gaat alleen het verschil mee. Bij een botsing vraagt de server om de hele opslag en die basis, en voegen de REGELS samen.
  // Opnieuw beginnen (Scorebord.opnieuw) of een opslag weghalen is een nieuwe versie (een nieuwe generatie): een ander apparaat met de
  // oude stand kan die dan niet meer terugzetten. De spellen zelf lezen en schrijven gewoon localStorage, net als altijd.
  // BV: het versienummer van dit blok (verhoog het bij een nieuwe versie van het koppelen, net als BLOK_NU in de scoreserver)
  const GROOT = 300000, MAX3 = 5e6, KV = 'rommelhoekje-koppel-v', BV = 19;
  const IDB = (() => {
    let db = null;
    const open = () => db || (db = new Promise(ok => { try { const r = indexedDB.open('rommelhoekje', 1); r.onupgradeneeded = () => { for (const n of ['basis', 'uit']) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n); }; r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch (e) { ok(null); } }));
    const doe = async (modus, f, tabel) => { const d = await open(); if (!d) return null; return new Promise(ok => { try { const t = d.transaction(tabel || 'basis', modus), uit = f(t.objectStore(tabel || 'basis')); t.oncomplete = () => ok(uit ? uit.result : true); t.onerror = t.onabort = () => ok(null); } catch (e) { ok(null); } }); };
    return {
      async alle() { const d = await open(); const m = new Map(); if (!d) return m; await new Promise(ok => { try { const t = d.transaction('basis', 'readonly'), s = t.objectStore('basis'), k = s.getAllKeys(), v = s.getAll(); t.oncomplete = () => { k.result.forEach((x, i) => m.set(x, v.result[i])); ok(); }; t.onerror = t.onabort = () => ok(); } catch (e) { ok(); } }); return m; },
      zet: (k, v) => doe('readwrite', s => s.put(v, k)),
      weg: k => doe('readwrite', s => s.delete(k)),
      leeg: () => Promise.all([doe('readwrite', s => s.clear()), doe('readwrite', s => s.clear(), 'uit')]),
      // de wachtrij voor de service worker: wat zonder internet niet verstuurd kon worden (zie wachtrij)
      uitZet: (k, v) => doe('readwrite', s => s.put(v, k), 'uit'),
      uitWeg: k => doe('readwrite', s => s.delete(k), 'uit'),
    };
  })();
  let basisGeheugen = new Map(), basisGeladen = false;   // een kopie in het geheugen (één keer per pagina uit IndexedDB gelezen), ook voor het laatste verschil bij het sluiten
  const zetBasis = (k, v) => { basisGeheugen.set(k, v); return IDB.zet(k, v); };
  // inpakken en uitpakken (deflate-raw); kan de browser dat niet, dan gaat het gewoon onverpakt
  const kanInpakken = (() => { try { new CompressionStream('deflate-raw'); return true; } catch (e) { return false; } })();
  const inpak = async t => new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  const uitpak = async b => new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  const naarB64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  const vanB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  // het verschil tussen twee teksten: [plek, hoeveel tekens eruit, wat erin]
  const verschil = (a, b) => { const m = Math.min(a.length, b.length); let p = 0; while (p < m && a.charCodeAt(p) === b.charCodeAt(p)) p++; let e = 0; while (e < m - p && a.charCodeAt(a.length - 1 - e) === b.charCodeAt(b.length - 1 - e)) e++; return [p, a.length - p - e, b.slice(p, b.length - e)]; };
  // kent de server het nieuwe koppelen? (een uur onthouden; gaat er iets mis, dan meteen opnieuw kijken)
  async function serverV3(inst) {
    try { const c = JSON.parse(localStorage.getItem(KV) || 'null'); if (c && Date.now() - c.t < 3600e3 && c.u === adres(inst) && 'qr' in c) return c.v === 3; } catch (e) {}
    let v = 2, tm = 0, qr = 0, pk = ''; try { const r = await metTijd(adres(inst) + '/status', { cache: 'no-store' }, 8000); const j = await r.json(); if (j && j.koppel >= 3) v = 3; if (j && j.tijdmachine) tm = 1; if (j && j.qr) qr = 1; if (j && typeof j.passkey === 'string') pk = j.passkey; } catch (e) { return false; }
    try { localStorage.setItem(KV, JSON.stringify({ v, tm, qr, pk, t: Date.now(), u: adres(inst) })); } catch (e) {}
    return v === 3;
  }
  const vergeetV3 = () => { try { localStorage.removeItem(KV); } catch (e) {} };
  // opnieuw beginnen in een spel: roep dit aan vlak vóór het spel zijn nieuwe, lege stand bewaart (of zijn opslag weghaalt).
  // We onthouden hoe de opslag er op dat moment uitzag: schrijft het spel daarna niets nieuws (bijvoorbeeld in een test), dan telt het niet.
  const nuH = k => { try { const v = localStorage.getItem(k); return v === null ? '' : hash(v); } catch (e) { return ''; } };
  function opnieuw(sleutel) { const K = leesK(); if (!K || !K.code || !SLEUTELS.includes(sleutel)) return; (K.opnieuw = K.opnieuw || {})[sleutel] = nuH(sleutel); schrijfK(K); }
  const isOpnieuw = (K, k, v) => !!(K.opnieuw && k in K.opnieuw && K.opnieuw[k] !== (v === null ? '' : hash(v)));
  // per spel: wat er naar de server gaat (of null als er niets veranderde)
  async function item3(k, v, st, b, K, groot, dag) {
    const nieuw = isOpnieuw(K, k, v);
    if (v === null) return st && st.h && st.h !== 'weg' && !String(st.h).startsWith('hulp:') ? { t: st.t || 0, h: st.h, weg: 1, nieuw: nieuw ? 1 : undefined } : null;
    const hv = hash(v);
    if (st && st.h === hv && !nieuw) return null;
    if (v.length > MAX3) { if (groot[k] !== dag) { groot[k] = dag; return { teGroot: v.length }; } return null; }
    const it = { t: st ? st.t || 0 : 0, h: st && st.h ? st.h : '', nh: hv };
    if (nieuw) it.nieuw = 1;
    if (K.hulpUit && K.hulpUit[k]) it.hulp = K.hulpUit[k];
    if (v.length > GROOT && kanInpakken) { const z = naarB64(await inpak(v)); if (z.length > 2.6e6) { if (groot[k] !== dag) { groot[k] = dag; return { teGroot: v.length }; } return null; } it.z = z; return it; }
    if (b && typeof b.data === 'string' && st && b.h === st.h && !nieuw) { const d = verschil(b.data, v); if (d[2].length < v.length * 0.7) { it.d = d; return it; } }
    it.data = v; return it;
  }
  async function koppelSync3(stil, opties, K0, url) {
    const staat0 = K0.staat || {}, dag = new Date().toDateString(), groot = Object.assign({}, K0.groot || {});
    if (!basisGeladen) { basisGeheugen = await IDB.alle(); basisGeladen = true; }
    const basis = basisGeheugen;
    const items = {}, kent = {}, kentH = {}, verstuurd = {}, teGroot = {};
    for (const k of SLEUTELS) {
      let v = null; try { v = localStorage.getItem(k); } catch (e) {}
      const st = staat0[k];
      if (st) { kent[k] = st.t || 0; if (st.h) kentH[k] = st.h; }
      const it = await item3(k, v, st, basis.get(k), K0, groot, dag);
      if (!it) continue;
      if (it.teGroot) { teGroot[k] = it.teGroot; continue; }
      items[k] = it; verstuurd[k] = v;
    }
    const H0 = leesH();
    const stuurOp = async lijf => {
      const tekst = JSON.stringify(lijf), z = kanInpakken && tekst.length > 600;
      const r = await metTijd(url + '/sync' + (z ? '?z=1' : ''), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: z ? new Blob([await inpak(tekst)]) : tekst }, 20000);
      const j = await r.json().catch(() => null);
      // een oude scoreserver (die geen v: 3 terugzegt): opnieuw kijken welke versie hij is; even te druk of in onderhoud: gewoon later nog eens
      if (r.ok && j && j.ok && j.v !== 3) vergeetV3();
      return r.ok && j && j.ok && j.v === 3 ? j : null;
    };
    const lijf = { v: 3, code: K0.code, items, kent, kentH, apparaat: APPARAAT, hulpKan: 1, ontvangen: H0.ontvangen, gezien: H0.gezien, teGroot, koppelen: opties.koppelen ? 1 : 0, live: LIVE.kan ? 1 : 0, bel: LIVE.open(K0.code) ? 0 : 1, bv: BV };
    let j = await stuurOp(lijf); if (!j) return null;
    // de server wil van een paar spellen de hele opslag en de basis (een botsing, of een verschil dat niet meer klopte): meteen nog eens
    if (Array.isArray(j.stuur) && j.stuur.length) {
      const nog = {};
      for (const k of j.stuur) { if (!items[k]) continue; const v = verstuurd[k], b = basis.get(k), it = Object.assign({}, items[k]); delete it.d; if (typeof v === 'string' && !it.z) it.data = v; if (b && typeof b.data === 'string' && staat0[k] && b.h === staat0[k].h) it.basis = b.data; nog[k] = it; }
      const j2 = Object.keys(nog).length ? await stuurOp(Object.assign({}, lijf, { items: nog, ontvangen: [], gezien: [], teGroot: {} })) : null;
      if (j2) { for (const s of ['gezet', 'vervangen', 'geweigerd', 'gelijk']) j[s] = Object.assign({}, j[s] || {}, j2[s] || {}); j.items = Object.assign({}, j.items || {}, j2.items || {}); j.hulp = j2.hulp || j.hulp; }
      for (const k of j.stuur) if (!(j.gezet && j.gezet[k]) && !(j.vervangen && j.vervangen[k])) { delete verstuurd[k]; }
    }
    // opnieuw lezen: een ander tabblad kan intussen ook iets hebben bijgewerkt
    const K = leesK(); if (!K || K.code !== K0.code) return null;
    K.staat = K.staat || {}; K.groot = groot;
    const H = leesH(); H.ontvangen = H.ontvangen.filter(n => !H0.ontvangen.includes(n)); H.gezien = H.gezien.filter(n => !H0.gezien.includes(n));
    const lees = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const naamOpnieuw = () => { try { speler = netjesSpeler(JSON.parse(localStorage.getItem(SKEY) || 'null')); } catch (e) {} document.dispatchEvent(new CustomEvent('scorebord-naam')); };
    const wacht = [];
    // wat de server van dit apparaat aannam: dat is nu de gezamenlijke versie
    for (const [k, g] of Object.entries(j.gezet || {})) if (k in verstuurd && !(j.vervangen && j.vervangen[k]) && g && g.h) {
      K.staat[k] = { t: g.t, h: g.h }; wacht.push(zetBasis(k, { t: g.t, h: g.h, data: verstuurd[k] }));
      if (K.opnieuw && items[k] && items[k].nieuw) delete K.opnieuw[k];
      if (K.hulpUit && items[k] && items[k].hulp) delete K.hulpUit[k];
    }
    if (K.hulpUit && !Object.keys(K.hulpUit).length) delete K.hulpUit;
    // een opnieuw-beginnen waarna het spel niets nieuws schreef, telt niet
    if (K.opnieuw) for (const k of Object.keys(K.opnieuw)) if (!(items[k] && items[k].nieuw) && K.opnieuw[k] === nuH(k)) delete K.opnieuw[k];
    if (K.opnieuw && !Object.keys(K.opnieuw).length) delete K.opnieuw;
    for (const [k, t] of Object.entries(j.gelijk || {})) if (K.staat[k] && K.staat[k].h === kentH[k]) K.staat[k].t = t;
    const elders = await openElders(), liveNu = [], geschreven = [];
    const herstel = {}, herstelStaat = {}; let nieuwHier = false, geweigerdHier = '', vervangenHier = false, samenHier = false, opnieuwHier = false, hulpHier = false;
    // voor wie het nieuwe antwoord leest (zoals Rommelland): items met de opslag als tekst
    const terug = Object.assign({}, j, { items: {} });
    for (const [k, it] of Object.entries(j.items || {})) {
      if (!SLEUTELS.includes(k) || !it) continue;
      let data; if (it.weg) data = null; else if (typeof it.z === 'string') { try { data = await uitpak(vanB64(it.z)); } catch (e) { continue; } } else if (typeof it.data === 'string') data = it.data; else continue;
      if (data !== null) terug.items[k] = { t: it.t, data };
      const hier = lees(k), st = K.staat[k], weg = j.geweigerd && j.geweigerd[k], verv = j.vervangen && j.vervangen[k], nieuw = { t: it.t, h: it.h || (data === null ? 'weg' : hash(data)) };
      if (hier === data) { K.staat[k] = nieuw; wacht.push(zetBasis(k, { t: it.t, h: nieuw.h, data })); continue; }
      // Mag de versie van de server hier neergezet worden? Alleen als hier intussen niet verder gespeeld is.
      let mag;
      if (k in verstuurd) mag = !!(weg || verv) && hier === verstuurd[k];
      else if (hier === null) mag = !st || st.h === 'weg' || it.t > (st.t || 0);
      else mag = !!st && st.h === hash(hier);
      if (!mag) continue;
      // staat dit spel in een ander tabblad open, dan zet dat tabblad het zelf neer (anders bewaart het spel daar straks zijn oude stand)
      if (!vanDezePagina(k) && elders(k)) continue;
      // een spel dat live kan bijwerken (Scorebord.live): meteen in het open spel, zonder te herladen (behalve als er om herladen
      // gevraagd is, zoals na terugzetten met de tijdmachine)
      if (vanDezePagina(k) && liveHaak[k] && !weg && verv !== 'opnieuw' && !opties.herlaad) {
        let ok = false; try { ok = liveHaak[k](leesJSON(data), data) !== false; } catch (e) { ok = false; }
        if (ok) { wacht.push(zetBasis(k, { t: it.t, h: nieuw.h, data })); try { if (data === null) localStorage.removeItem(k); else localStorage.setItem(k, data); } catch (e) {} K.staat[k] = nieuw; liveNu.push(verv === 'samen'); continue; }
      }
      wacht.push(zetBasis(k, { t: it.t, h: nieuw.h, data }));
      if (vanDezePagina(k)) { herstel[k] = data; herstelStaat[k] = nieuw; nieuwHier = true; if (weg) geweigerdHier = weg; else if (verv === 'samen') samenHier = true; else if (verv === 'opnieuw') opnieuwHier = true; else if (verv) vervangenHier = true; }
      else { try { if (data === null) localStorage.removeItem(k); else localStorage.setItem(k, data); } catch (e) {} K.staat[k] = nieuw; geschreven.push(k); if (k === SKEY) naamOpnieuw(); }
    }
    // hulp van Ruben: neerzetten, en altijd laten zien wat hij deed (zie toonHulp); er verandert nooit iets zonder bericht
    const berichten = [];
    for (const h of Array.isArray(j.hulp) ? j.hulp : []) {
      if (!h || !h.nr || !/^[a-z0-9-]{3,40}$/.test(h.sleutel || '') || !['zet', 'wijzig', 'wis'].includes(h.soort)) continue;
      if (H.gehad.includes(h.nr)) { if (!H.ontvangen.includes(h.nr)) H.ontvangen.push(h.nr); continue; }
      if (!vanDezePagina(h.sleutel) && elders(h.sleutel)) continue;   // dat tabblad zet het zelf neer
      let nieuw = null, ops = null; const oud = h.sleutel in herstel ? herstel[h.sleutel] : lees(h.sleutel);
      try { if (h.soort === 'zet') nieuw = String(h.data); else if (h.soort === 'wijzig') { ops = JSON.parse(h.data); nieuw = wijzig(oud, ops); } } catch (e) { continue; }
      if (vanDezePagina(h.sleutel)) { herstel[h.sleutel] = nieuw; delete herstelStaat[h.sleutel]; nieuwHier = true; hulpHier = true; }
      else { try { if (nieuw === null) localStorage.removeItem(h.sleutel); else localStorage.setItem(h.sleutel, nieuw); } catch (e) {} geschreven.push(h.sleutel); }
      if (h.sleutel === SKEY) naamOpnieuw();
      if (nieuw === null) delete K.staat[h.sleutel]; else { K.staat[h.sleutel] = { h: 'hulp:' + h.nr, t: 0 }; (K.hulpUit = K.hulpUit || {})[h.sleutel] = h.nr; }
      H.gehad.push(h.nr); H.ontvangen.push(h.nr);
      berichten.push({ nr: h.nr, cadeau: !!(ops && ops.length && ops.every(o => 'erbij' in o && o.erbij > 0)), titel: String(h.titel || '').slice(0, 60), bericht: String(h.bericht || '').slice(0, 300) });
    }
    schrijfH(H);
    K.laatst = Date.now(); K.v = 3; schrijfK(K);
    await Promise.all(wacht);
    if (berichten.length && !hulpHier) { toonHulp(berichten); setTimeout(() => koppelSync(true), 1500); }
    // voor de homepage (Puzzels van vandaag): er staat iets nieuws in de opslag
    if (geschreven.length) try { dispatchEvent(new CustomEvent('rommelhoekje-bijgewerkt', { detail: { sleutels: geschreven } })); } catch (e) {}
    if (liveNu.length && !nieuwHier) toonKoppelMelding(liveNu.some(x => x) ? 'Wat je op je andere apparaat deed, is erbij gezet.' : 'Bijgewerkt met je andere apparaat.');
    // nieuwe voortgang voor het spel dat nu open is: neerzetten bij het herladen (bovenaan dit blok, vóór het spel zijn opslag leest)
    if (nieuwHier) {
      const bewaar = soort => { try { sessionStorage.setItem('koppel-herstel', JSON.stringify(herstel)); sessionStorage.setItem('koppel-herstel-v', JSON.stringify({ code: K.code, staat: herstelStaat })); if (soort) sessionStorage.setItem(soort[0], soort[1]); } catch (e) {} location.reload(); };
      if (hulpHier) { bewaar(['koppel-hulp', JSON.stringify(berichten)]); return terug; }
      if (geweigerdHier) { bewaar(['koppel-geweigerd', geweigerdHier]); return terug; }
      if (opnieuwHier) { bewaar(['koppel-opnieuw', '1']); return terug; }
      if (vervangenHier) { bewaar(['koppel-vervangen', '1']); return terug; }
      if ((eersteK && !stil) || opties.herlaad) { bewaar(samenHier ? ['koppel-samen', '1'] : null); return terug; }
      const haal = async () => { const x = await koppelSync(true, { herlaad: true }); if (!x && bezigK) setTimeout(haal, 1500); };
      toonKoppelMelding(samenHier ? 'Wat je op je andere apparaat deed, is erbij gezet.' : 'Op een ander apparaat is verder gespeeld.', 'Haal die voortgang op', haal);
    }
    return terug;
  }
  // bij het sluiten van een pagina: als allerlaatste (na de opslag van het spel) nog snel versturen wat veranderd is (alleen het verschil)
  function sluitSync3(K, url) {
    const items = sluitItems(K, 60000); if (!items) return;
    try { fetch(url + '/sync', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ v: 3, code: K.code, items, kent: {}, apparaat: APPARAAT, alleenSturen: 1, live: 1, bv: BV }), keepalive: true }); } catch (e) {}
  }
  // zonder internet: wat er veranderde, in de wachtrij voor de service worker (die stuurt het zodra er weer verbinding is, ook als de
  // pagina dicht is; Chrome en Android). Zet deze pagina later zelf gelijk, dan haalt ze de wachtrij weer weg.
  function wachtrij(K, url) {
    const items = sluitItems(K, 1.5e6); if (!items) return;
    IDB.uitZet('sync', { url: url + '/sync', body: JSON.stringify({ v: 3, code: K.code, items, kent: {}, apparaat: APPARAAT, alleenSturen: 1, live: 1, bv: BV }), t: Date.now() })
      .then(() => { if (navigator.serviceWorker && navigator.serviceWorker.ready) return navigator.serviceWorker.ready.then(r => r.sync && r.sync.register('rommelhoekje-sync')); }).catch(() => {});
  }
  function sluitItems(K, max) {
    let hs = {}; try { hs = JSON.parse(sessionStorage.getItem('koppel-herstel') || '{}') || {}; } catch (e) {}
    const items = {}; let grootte = 0;
    for (const k of SLEUTELS) {
      if (k in hs) continue; let v = null; try { v = localStorage.getItem(k); } catch (e) {}
      const st = (K.staat || {})[k], nieuw = isOpnieuw(K, k, v); if (v === null || (st && st.h === hash(v) && !nieuw)) continue;
      const it = { t: st ? st.t || 0 : 0, h: st && st.h ? st.h : '', nh: hash(v) }, b = basisGeheugen.get(k);
      if (nieuw) it.nieuw = 1; if (K.hulpUit && K.hulpUit[k]) it.hulp = K.hulpUit[k];
      if (b && typeof b.data === 'string' && st && b.h === st.h && !it.nieuw) it.d = verschil(b.data, v); else it.data = v;
      const n = it.d ? it.d[2].length + 40 : v.length; if (grootte + n > max) continue; grootte += n; items[k] = it;
    }
    return Object.keys(items).length ? items : null;
  }
  const offline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
  // gelijkzetten: het nieuwe koppelen als de server het kent, anders het oude
  async function koppelSync(stil, opties) {
    opties = opties || {};
    const K0 = leesK(); if (!K0 || !K0.code || bezigK) return null;
    const inst = await klaar, url = adres(inst); if (!url) return null;
    bezigK = true; laatsteSync = Date.now();
    try {
      if (await serverV3(inst)) { const j = await koppelSync3(stil, opties, K0, url); if (j) { IDB.uitWeg('sync'); LIVE.na(j); } if (j || (await serverV3(inst))) return j; }
      return await koppelSync2(stil, opties, K0, url);
    } catch (e) { return null; } finally { bezigK = false; eersteK = false; }
  }
  // ================================================================ LIVE (koppelen 2.0, fase 4): de deurbel
  // Met een kaartje uit het antwoord op /sync opent deze pagina een WebSocket naar de deurbel van haar account (de worker rommellive).
  // Zette dit apparaat iets op de server, dan belt het aan; belt een ander apparaat aan, dan zet deze pagina meteen gelijk. Valt de
  // verbinding weg, dan opnieuw, steeds wat later (tot 2 minuten). Zonder deurbel (een oude scoreserver) werkt alles zoals eerst.
  // Staat een spel met geld, muntjes of kaarten (geheel in de REGELS) ook op een ander apparaat open, dan vraagt de pagina die er als
  // laatste bij kwam waar je verder wilt spelen, net als bij twee tabbladen.
  const leesJSON = t => { if (typeof t !== 'string') return null; try { return JSON.parse(t); } catch (e) { return null; } };
  const liveHaak = {};
  // welke spellen in een ander tabblad (van deze site) open staan: elk spel houdt een slot vast (Web Locks)
  const SLOT = 'rommelhoekje-pagina:', spelPagina = !!pagina && pagina !== 'index' && SLEUTELS.some(k => vanDezePagina(k));
  async function openElders() {
    let namen = [];
    try { if (navigator.locks && navigator.locks.query) { const q = await navigator.locks.query(); namen = (q.held || []).map(l => l.name).filter(n => n && n.startsWith(SLOT)).map(n => n.slice(SLOT.length)); } } catch (e) {}
    const anders = namen.filter(p => p && p !== pagina);
    return k => anders.some(p => k.startsWith(EIGEN[p] || p));
  }
  const LIVE = (() => {
    const kan = typeof WebSocket !== 'undefined' && !!APPARAAT;
    const TAB = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, '') || 'tab0';
    const PAG = SLEUTELS.some(k => vanDezePagina(k) && k !== 'rommelblok-v2' && (REGELS.soort(k) === 'geheel' || !!(REGELS.SPEL[k] || {}).geld)) ? (pagina + (location.hash === '#wedstrijd' ? '-wedstrijd' : '')).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 48) : null;
    let ws = null, wsCode = '', kaartCode = '', isOpen = false, kaart = null, kaartT = 0, wacht = 1000, poging = null, pingKlok = null, pongT = 0, opAf = null, stop = false, dicht = false;
    const zend = m => { try { if (ws && isOpen) ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch (e) {} };
    const rust = ms => new Promise(ok => setTimeout(ok, ms));
    // na elk gelijkzetten: een nieuw kaartje bewaren, en aanbellen als dit apparaat iets op de server zette
    const sluit = () => { if (!ws) return; const s = ws; ws = null; isOpen = false; clearTimeout(pingKlok); try { s.close(1000); } catch (e) {} };
    function na(j) {
      if (!kan || !j) return;
      // een andere koppelcode (een code ingevuld, of een nieuw account): de deurbel van het nieuwe account
      const code = (leesK() || {}).code || '';
      if (ws && wsCode !== code) sluit();
      const s = {}; for (const [k, g] of Object.entries(j.gezet || {})) if (g && typeof g.t === 'number') s[k] = g.t;
      for (const k of Object.keys(j.vervangen || {})) if (j.items && j.items[k] && typeof j.items[k].t === 'number') s[k] = j.items[k].t;   // samengevoegd: ook nieuw
      if (Object.keys(s).length) zend({ t: 'nieuw', s });
      if (j.live && typeof j.live.k === 'string' && /^(wss:\/\/[a-z0-9.-]+|ws:\/\/(localhost|127\.0\.0\.1))(:\d+)?\/live$/.test(j.live.url || '')) { kaart = j.live; kaartT = Date.now(); kaartCode = code; if (!ws && !stop && !dicht) { clearTimeout(poging); poging = null; verbind(); } }
    }
    async function verbind() {
      poging = null;
      if (!kan || ws || stop || dicht) return;
      // een kaartje is twee minuten geldig: anders eerst gelijkzetten (dan missen we ook niets van wat er intussen gebeurde)
      if (!kaart || Date.now() - kaartT > 100000) { kaart = null; const j = await koppelSync(true); if (!j) opnieuw(); return; }
      const k = kaart; kaart = null; wsCode = kaartCode;
      let s; try { s = new WebSocket(k.url + '?k=' + encodeURIComponent(k.k) + '&tab=' + TAB); } catch (e) { opnieuw(); return; }
      ws = s; let sinds = 0;
      s.onopen = () => { if (ws !== s) return; isOpen = true; sinds = Date.now(); pongT = sinds; if (PAG) zend({ t: 'open', p: PAG }); klop(); };
      s.onmessage = e => { if (ws !== s) return; if (e.data === 'q') { pongT = Date.now(); return; } const m = leesJSON(e.data); if (m && typeof m === 'object') ontvang(m); };
      s.onclose = e => {
        if (ws !== s) return; ws = null; isOpen = false; clearTimeout(pingKlok);
        if (opAf) { const f = opAf; opAf = null; f(); }
        if (sinds && Date.now() - sinds > 30000) wacht = 1000;
        if (e.code !== 4000) opnieuw();   // 4000: er staan te veel pagina's van dit account open; dan pas weer bij terugkomen
      };
      s.onerror = () => {};
    }
    function opnieuw() { if (stop || dicht || ws || poging) return; const ms = Math.round(wacht * (0.7 + Math.random() * 0.6)); wacht = Math.min(120000, wacht * 2); poging = setTimeout(verbind, ms); }
    // elke 50 seconden even kloppen (de deurbel antwoordt zonder wakker te worden); kwam er te lang niets terug, dan opnieuw verbinden
    function klop() { clearTimeout(pingKlok); pingKlok = setTimeout(() => { if (!isOpen) return; if (Date.now() - pongT > 110000) { try { ws.close(); } catch (e) {} return; } zend('p'); klop(); }, 50000); }
    function nuMeteen() { if (stop || dicht || ws) return; clearTimeout(poging); poging = null; wacht = 1000; verbind(); }
    // een seintje van een ander apparaat
    function ontvang(m) {
      if (m.t === 'nieuw') {
        const s = m.s && typeof m.s === 'object' ? m.s : {}, sinds = Date.now();
        if (s['koppel~gelukt']) try { dispatchEvent(new CustomEvent('rommelhoekje-gekoppeld')); } catch (e) {}
        const bekend = () => { const st = (leesK() || {}).staat || {}; return Object.keys(s).length > 0 && Object.entries(s).every(([k, t]) => !SLEUTELS.includes(k) || (st[k] && (st[k].t || 0) >= t)); };
        if (!m.alles && bekend()) return;   // al bekend (een ander tabblad van dit apparaat zette al gelijk)
        const haal = async () => {
          if (!m.alles ? bekend() : !spelPagina && ((leesK() || {}).laatst || 0) > sinds) return;
          for (let i = 0; i < 30 && bezigK; i++) await rust(300);
          await koppelSync(true);
        };
        // de tabbladen van dit apparaat één voor één (dan zet er maar één gelijk, en komt hulp maar één keer aan)
        setTimeout(() => { try { if (navigator.locks && navigator.locks.request) { navigator.locks.request('rommelhoekje-live-sync', haal).catch(() => {}); return; } } catch (e) {} haal(); }, 60 + Math.random() * 300);
      }
      else if (m.t === 'ook' && PAG && m.p === PAG) vraag();
      else if (m.t === 'geef' && PAG && m.p === PAG) geefAf();
      else if (m.t === 'af' && opAf) { const f = opAf; opAf = null; f(); }
    }
    // ---- hetzelfde spel open op twee apparaten: waar wil je verder spelen?
    let vraagOpen = false;
    function vraag() {
      if (vraagOpen || stop || !document.body) return; vraagOpen = true;
      // een echt venster (showModal): dat komt boven alles, ook boven een venster dat het spel zelf al open had (zoals de dagbonus)
      if (!document.getElementById('kp-ook-stijl')) { const st = document.createElement('style'); st.id = 'kp-ook-stijl'; st.textContent = 'dialog.kp-ook{border:0;border-radius:14px;padding:1.2rem 1.3rem;margin:auto;max-width:min(26rem,94vw);background:#FBF6E9;color:#231A26;box-shadow:0 10px 40px rgba(0,0,0,.4);font-family:system-ui,sans-serif}dialog.kp-ook::backdrop{background:rgba(10,14,30,.75)}'; document.head.appendChild(st); }
      const w = document.createElement('dialog'); w.className = 'kp-ook'; w.setAttribute('role', 'alertdialog'); w.setAttribute('aria-labelledby', 'kp-ook-kop');
      w.addEventListener('cancel', e => e.preventDefault());
      w.innerHTML = '<h2 id="kp-ook-kop" style="margin:0 0 .4rem">Dit spel staat ook open op een ander apparaat</h2><p data-tekst style="margin:0 0 .9rem;line-height:1.45">Als je op twee apparaten tegelijk speelt, telt straks maar één van de twee. De andere bewaren we wel 30 dagen in de tijdmachine. Waar wil je verder spelen?</p><p data-knoppen style="display:flex;gap:.5rem;flex-wrap:wrap;margin:0"><button type="button" data-hier style="font:inherit;font-weight:800;border:0;border-radius:8px;padding:.6rem .9rem;background:#C8323C;color:#fff;cursor:pointer">Hier verder spelen</button><button type="button" data-daar style="font:inherit;font-weight:800;border:0;border-radius:8px;padding:.6rem .9rem;background:#E3D9CA;color:#231A26;cursor:pointer">Op het andere apparaat</button></p>';
      document.body.appendChild(w); try { w.showModal(); } catch (e) { w.setAttribute('open', ''); } try { w.querySelector('[data-hier]').focus(); } catch (e) {}
      w.querySelector('[data-hier]').onclick = async () => {
        w.querySelector('[data-knoppen]').remove(); w.querySelector('[data-tekst]').textContent = 'Even je voortgang van je andere apparaat ophalen…';
        const af = new Promise(ok => { opAf = ok; setTimeout(ok, 6000); });
        zend({ t: 'neem', p: PAG }); await af; opAf = null;
        for (let i = 0; i < 30 && bezigK; i++) await rust(300);
        await koppelSync(true, { herlaad: true });   // staat daar iets nieuwers, dan herlaadt de pagina daarmee
        w.remove(); vraagOpen = false;
      };
      w.querySelector('[data-daar]').onclick = () => { stop = true; try { sessionStorage.setItem('ander-apparaat', '1'); } catch (e) {} location.replace('./'); };
    }
    // een ander apparaat speelt hier verder: eerst versturen wat dit apparaat nog heeft, dan stoppen (naar de homepage, met uitleg)
    async function geefAf() {
      if (stop) return; stop = true;
      for (let i = 0; i < 20 && bezigK; i++) await rust(300);
      try { await koppelSync(true); } catch (e) {}
      zend({ t: 'af', p: PAG });
      try { sessionStorage.setItem('ander-apparaat', '1'); } catch (e) {}
      location.replace('./');
    }
    if (kan) {
      addEventListener('online', nuMeteen);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) nuMeteen(); });
      // bij weggaan dicht (dan kan de browser de pagina bewaren voor de terugknop), en bij terugkomen weer open
      addEventListener('pagehide', () => { dicht = true; clearTimeout(poging); poging = null; if (ws) { const s = ws; ws = null; isOpen = false; clearTimeout(pingKlok); try { s.close(1000); } catch (e) {} } });
      addEventListener('pageshow', e => { if (e.persisted) { dicht = false; nuMeteen(); } });
    }
    // open: is de deurbel open (eventueel: voor dit account)
    return { kan, na, open: code => isOpen && (!code || code === wsCode), uit: () => { stop = true; clearTimeout(poging); poging = null; sluit(); }, PAG };
  })();
  // een spel dat wat er op een ander apparaat gebeurde meteen kan laten zien (zonder te herladen): Scorebord.live(sleutel, f).
  // f(nieuweStand, tekst) zet de nieuwe stand in het spel (de opslag zelf zet het blok daarna neer); geeft f false, dan kan het nu niet
  // (bijvoorbeeld midden in een puzzel), en gaat het zoals altijd. Alleen voor spellen die kunnen samenvoegen (niet geheel in de REGELS).
  function live(sleutel, f) { if (typeof f === 'function' && SLEUTELS.includes(sleutel) && vanDezePagina(sleutel) && REGELS.soort(sleutel) !== 'geheel') liveHaak[sleutel] = f; }
  // dit spel staat open (voor de andere tabbladen, zie openElders)
  if (spelPagina) try { if (navigator.locks && navigator.locks.request) { let los = null; const pak = () => navigator.locks.request(SLOT + pagina, { mode: 'shared' }, () => new Promise(ok => { los = ok; })).catch(() => {}); pak(); addEventListener('pagehide', () => { if (los) { los(); los = null; } }); addEventListener('pageshow', e => { if (e.persisted && !los) pak(); }); } } catch (e) {}
  const WOORD1 = ['rode', 'gele', 'blauwe', 'groene', 'paarse', 'gouden', 'zilveren', 'vrolijke', 'snelle', 'slimme', 'dappere', 'stille', 'grote', 'kleine', 'gekke', 'warme'];
  const WOORD2 = ['vlaai', 'raket', 'zolder', 'kraan', 'lamp', 'vos', 'uil', 'beer', 'trommel', 'vlieger', 'ster', 'koepel', 'piano', 'wolk', 'kikker', 'draak', 'tram', 'molen', 'sok', 'hoed', 'fiets', 'toren', 'boot', 'pinguin'];
  function maakCode() { const a = new Uint32Array(5); crypto.getRandomValues(a); return [WOORD1[a[0] % WOORD1.length], WOORD2[a[1] % WOORD2.length], WOORD2[a[2] % WOORD2.length], WOORD2[a[3] % WOORD2.length], 1000 + a[4] % 9000].join('-'); }
  const schoon = c => (c || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  async function maakKoppeling() { const K = { code: maakCode(), staat: {}, v: 2 }; schrijfK(K); await koppelSync(true); return K.code; }
  const vrij = async () => { for (let i = 0; i < 40 && bezigK; i++) await new Promise(r => setTimeout(r, 250)); };
  // je voortgang (en je Rommelbeesten-verzameling) van de server halen; daarna bewaart dit apparaat niets meer op de server, tot je zelf weer een koppelcode maakt
  async function verwijderAccount() {
    const K = leesK(); if (!K || !K.code) return '';
    const inst = await klaar, u = adres(inst); if (!u) return 'Er is geen verbinding met de server.';
    let rb = ''; try { const s = JSON.parse(localStorage.getItem('rommelbeesten-speler') || 'null'); if (s && s.geheim) rb = String(s.geheim); } catch (e) {}
    try { const r = await metTijd(u + '/account/weg', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ code: K.code, rb }) }); const j = await r.json().catch(() => ({})); if (r.status === 404) return 'Dit kan nog niet: de server krijgt binnenkort een nieuwe versie. Stuur Ruben anders een berichtje via de ideeënbox (kies Mijn gegevens).'; if (!r.ok) return j.fout || 'Dat lukte niet. Probeer het later opnieuw.'; } catch (e) { return 'Dat lukte niet. Controleer je internet en probeer het opnieuw.'; }
    if (API.doetMee()) await API.stopEnVerwijder();
    schrijfK({ uit: true, sinds: Date.now() }); IDB.leeg(); LIVE.uit();
    return '';
  }
  // het bericht als Ruben je hielp: je ziet altijd wat hij deed
  function toonHulp(lijst) {
    if (!lijst || !lijst.length) return;
    if (!document.body) { addEventListener('DOMContentLoaded', () => toonHulp(lijst)); return; }
    stijl();
    const d = document.createElement('dialog'); d.className = 'kp-dlg'; d.setAttribute('aria-labelledby', 'kp-hulp-kop');
    const cadeau = lijst.every(b => b.cadeau), binnen = document.createElement('div'); binnen.className = 'kp-in';
    const kop = document.createElement('h2'); kop.id = 'kp-hulp-kop'; kop.textContent = cadeau ? '🎁 Een cadeautje van Ruben' : '🛠️ Ruben heeft je geholpen'; binnen.appendChild(kop);
    for (const b of lijst) {
      if (b.titel) { const s = document.createElement('p'); s.className = 'kp-klein'; s.style.margin = '.6rem 0 0'; s.style.fontWeight = '800'; s.textContent = b.titel; binnen.appendChild(s); }
      const p = document.createElement('p'); p.className = 'kp-bericht'; p.style.fontSize = '1.05rem'; p.textContent = '“' + b.bericht + '”'; binnen.appendChild(p);
    }
    const klein = document.createElement('p'); klein.className = 'kp-klein'; klein.innerHTML = 'Ruben ziet alleen dat je dit bericht hebt gezien. Meer over je gegevens lees je in de <a href="privacy.html">privacyverklaring</a>.'; binnen.appendChild(klein);
    const rij = document.createElement('div'); rij.className = 'kp-rij'; const knop = document.createElement('button'); knop.type = 'button'; knop.className = 'kp-knop kp-hoofd'; knop.textContent = cadeau ? 'Dank je wel!' : 'Fijn, dank je!'; rij.appendChild(knop); binnen.appendChild(rij); d.appendChild(binnen);
    let klaarGezien = false;
    const gezien = () => { if (klaarGezien) return; klaarGezien = true; const H = leesH(); for (const b of lijst) if (!H.gezien.includes(b.nr)) H.gezien.push(b.nr); schrijfH(H); setTimeout(() => koppelSync(true), 400); };
    knop.onclick = () => { gezien(); if (d.open) d.close(); d.remove(); };
    d.addEventListener('close', () => { gezien(); d.remove(); });
    document.body.appendChild(d);
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    knop.focus();
  }
  async function gebruikCode(code, zeker) {
    code = schoon(code); if (code.length < 12) return 'Die code is te kort.';
    const inst = await klaar, u = adres(inst), mis = 'Koppelen lukte niet. Controleer je internet en probeer het opnieuw.'; if (!u) return mis;
    // eerst kijken of er iets bij deze code staat (zonder iets te versturen)
    if (zeker !== true) try { const r = await metTijd(u + '/sync', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ v: 2, code, alleenAantal: 1 }) }); const j = await r.json(); if (!j.ok) return mis; if (!j.aantal) return 'Bij deze code staat nog niets. Klopt hij wel? Maak hem anders op je andere apparaat.'; } catch (e) { return mis; }
    // dan koppelen: wat op allebei staat, beslist de server per spel (de meeste voortgang wint, de andere versie blijft bewaard); wat alleen hier staat, gaat mee
    await vrij(); const oud = leesK(); schrijfK({ code, staat: {}, v: 2 });
    const j = await koppelSync(true, { koppelen: true, herlaad: true });
    if (!j) { schrijfK(oud); return mis; }
    return '';
  }
  // ---------- een QR-code maken (eigen code, zonder bibliotheek): bytes, foutcorrectie M (15%), versie 1 tot 10 (tot 213 tekens).
  // Volgens de norm ISO/IEC 18004: Reed-Solomon over GF(256), de acht maskers en de strafpunten, en een SVG om te tekenen.
  const QR = (() => {
    const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26], BLOK = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];   // per versie, bij foutcorrectie M
    const keer = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
    const ruw = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
    const data = v => Math.floor(ruw(v) / 8) - ECC[v] * BLOK[v];
    function rs(dat, n) {
      const d = new Array(n).fill(0); d[n - 1] = 1; let w = 1;
      for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { d[j] = keer(d[j], w); if (j + 1 < n) d[j] ^= d[j + 1]; } w = keer(w, 2); }
      const r = new Array(n).fill(0);
      for (const b of dat) { const f = b ^ r.shift(); r.push(0); for (let i = 0; i < n; i++) r[i] ^= keer(d[i], f); }
      return r;
    }
    function maak(tekst) {
      const by = Array.from(new TextEncoder().encode(tekst)); let v = 1;
      while (v <= 10 && 4 + (v < 10 ? 8 : 16) + by.length * 8 > data(v) * 8) v++;
      if (v > 10) return null;
      // de bits: soort (bytes), lengte, de tekst, een einde, en opvullen
      const bits = []; const zet = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); };
      zet(4, 4); zet(by.length, v < 10 ? 8 : 16); for (const b of by) zet(b, 8);
      const cap = data(v) * 8; zet(0, Math.min(4, cap - bits.length)); zet(0, (8 - bits.length % 8) % 8);
      for (let p = 0xec; bits.length < cap; p ^= 0xec ^ 0x11) zet(p, 8);
      const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2));
      // in blokken, met foutcorrectie, en door elkaar
      const nb = BLOK[v], ne = ECC[v], tot = Math.floor(ruw(v) / 8), kort = nb - tot % nb, kl = Math.floor(tot / nb), blokken = [];
      for (let i = 0, k = 0; i < nb; i++) { const d = cw.slice(k, k + kl - ne + (i < kort ? 0 : 1)); k += d.length; const e = rs(d, ne); if (i < kort) d.push(0); blokken.push(d.concat(e)); }
      const alles = []; for (let i = 0; i < blokken[0].length; i++) blokken.forEach((b, j) => { if (i !== kl - ne || j >= kort) alles.push(b[i]); });
      // het raster: eerst de vaste patronen
      const N = 17 + 4 * v, m = [], vast = [];
      for (let i = 0; i < N; i++) { m.push(new Array(N).fill(false)); vast.push(new Array(N).fill(false)); }
      const vak = (x, y, d) => { m[y][x] = d; vast[y][x] = true; };
      for (let i = 0; i < N; i++) { vak(6, i, i % 2 === 0); vak(i, 6, i % 2 === 0); }
      for (const [cx, cy] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy, a = Math.max(Math.abs(dx), Math.abs(dy)); if (x >= 0 && x < N && y >= 0 && y < N) vak(x, y, a !== 2 && a !== 4); }
      if (v >= 2) {
        const na = Math.floor(v / 7) + 2, stap = Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2, pos = [6];
        for (let p = N - 7; pos.length < na; p -= stap) pos.splice(1, 0, p);
        pos.forEach((x, i) => pos.forEach((y, j) => { if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) vak(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
      }
      const formaat = mask => {
        const d = (0 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
        const b = ((d << 10) | r) ^ 0x5412, bit = i => ((b >>> i) & 1) === 1;
        for (let i = 0; i <= 5; i++) vak(8, i, bit(i));
        vak(8, 7, bit(6)); vak(8, 8, bit(7)); vak(7, 8, bit(8));
        for (let i = 9; i < 15; i++) vak(14 - i, 8, bit(i));
        for (let i = 0; i < 8; i++) vak(N - 1 - i, 8, bit(i));
        for (let i = 8; i < 15; i++) vak(8, N - 15 + i, bit(i));
        vak(8, N - 8, true);
      };
      formaat(0);
      if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const d = ((b >>> i) & 1) === 1, a = N - 11 + i % 3, c = Math.floor(i / 3); vak(a, c, d); vak(c, a, d); } }
      // de gegevens, in de zigzag van rechtsonder
      let i = 0;
      for (let r = N - 1; r >= 1; r -= 2) {
        if (r === 6) r = 5;
        for (let s = 0; s < N; s++) for (let j = 0; j < 2; j++) { const x = r - j, y = ((r + 1) & 2) === 0 ? N - 1 - s : s; if (!vast[y][x] && i < alles.length * 8) { m[y][x] = ((alles[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; } }
      }
      // het masker met de minste strafpunten
      const MASK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0, (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0];
      const pas = k => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!vast[y][x] && MASK[k](x, y)) m[y][x] = !m[y][x]; };
      const straf = () => {
        let p = 0, donker = 0;
        const lijn = rij => { let s = 0; for (let a = 0, n = 1; a < N; a++) { if (a + 1 < N && rij[a + 1] === rij[a]) n++; else { if (n >= 5) s += n - 2; n = 1; } } const t = rij.map(x => (x ? 1 : 0)).join(''); for (let a = t.indexOf('1011101'); a >= 0; a = t.indexOf('1011101', a + 1)) if (t.slice(Math.max(0, a - 4), a) === '0000'.slice(0, Math.min(4, a)) || t.slice(a + 7, a + 11) === '0000'.slice(0, Math.min(4, N - a - 7))) s += 40; return s; };
        for (let y = 0; y < N; y++) { p += lijn(m[y]); p += lijn(m.map(r => r[y])); }
        for (let y = 0; y < N - 1; y++) for (let x = 0; x < N - 1; x++) if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
        for (const r of m) for (const x of r) if (x) donker++;
        return p + Math.floor(Math.abs(donker * 20 - N * N * 10) / (N * N)) * 10;
      };
      let best = 0, laagst = Infinity;
      for (let k = 0; k < 8; k++) { pas(k); formaat(k); const s = straf(); if (s < laagst) { laagst = s; best = k; } pas(k); }
      pas(best); formaat(best);
      return m;
    }
    // als SVG (donker op licht, met de rustige rand van 4 vakjes eromheen)
    function svg(tekst, label) {
      const m = maak(tekst); if (!m) return '';
      const N = m.length, W = N + 8; let d = '';
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (m[y][x]) { let n = 1; while (x + n < N && m[y][x + n]) n++; d += 'M' + (x + 4) + ' ' + (y + 4) + 'h' + n + 'v1h-' + n + 'z'; x += n - 1; }
      return `<svg class="kp-qr" viewBox="0 0 ${W} ${W}" role="img" aria-label="${label || 'QR-code'}" shape-rendering="crispEdges"><rect width="${W}" height="${W}" fill="#fff"/><path d="${d}" fill="#231A26"/></svg>`;
    }
    return { maak, svg };
  })();
  // ---------- koppelen met een QR-code, en je account bewaren met een passkey (fase 5)
  // Een QR-code: het apparaat met een account vraagt de server om een koppelbewijs (8 tekens, 5 minuten, één keer) en toont het als
  // QR-code naar de homepage (#koppel=...). Het andere apparaat vraagt eerst of je wilt koppelen, en krijgt dan van de server de
  // koppelcode. Het eerste apparaat hoort dat via de deurbel ('koppel~gelukt'), of kijkt zelf elke paar seconden.
  // Een passkey (Face ID, Touch ID of de pincode van je apparaat): de server bewaart de koppelcode versleuteld bij de passkey, en geeft
  // hem terug als de passkey een goede handtekening zet. De passkey heet 'Rommelhoekje-account' en staat los van die van de werkplaats.
  const kpStatus = () => { try { return JSON.parse(localStorage.getItem(KV) || 'null') || {}; } catch (e) { return {}; } };
  const qrKan = () => !!kpStatus().qr;
  const pkKan = () => { const rp = kpStatus().pk; try { return !!rp && !!window.PublicKeyCredential && !!(navigator.credentials && navigator.credentials.create) && (location.hostname === rp || location.hostname.endsWith('.' + rp)); } catch (e) { return false; } };
  const BEWIJS_TEKENS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', GEKOPPELD = 'Gekoppeld! Je speelt hier nu verder met dezelfde voortgang als op je andere apparaat.';
  const schoonBewijs = b => String(b || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const isBewijs = b => b.length === 8 && [...b].every(c => BEWIJS_TEKENS.includes(c));
  const b64u = b => naarB64(new Uint8Array(b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const vanB64u = s => vanB64(String(s).replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - String(s).length % 4) % 4));
  async function kpPost(pad, lijf) {
    const inst = await klaar, u = adres(inst); if (!u) throw new Error('Er is geen verbinding met de server.');
    let r; try { r = await metTijd(u + pad, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(lijf || {}) }); } catch (e) { throw new Error('Dat lukte niet. Controleer je internet.'); }
    const j = await r.json().catch(() => null);
    if (!j || !j.ok) { const f = new Error(j && j.fout && !/^Niet gevonden$/.test(j.fout) ? j.fout : 'Dat lukte niet. Probeer het zo nog eens.'); f.j = j || {}; throw f; }
    return j;
  }
  // de 8 tekens onder een QR-code (of uit het adres): de server geeft de koppelcode, en dan koppelen zoals met een gewone code
  async function koppelMetBewijs(B) {
    let j; try { j = await kpPost('/koppel/gebruik', { bewijs: B }); } catch (e) { return e.message; }
    const K = leesK(); if (K && K.code === j.code) return '';
    return gebruikCode(j.code, true);
  }
  // op het nieuwe apparaat: een QR-code gescand (de homepage met #koppel=...). Nooit vanzelf koppelen: eerst vragen.
  let bewijsWacht = false;
  function koppelVraag(B) {
    maakDlg(); qrSessie = null; dlg.dataset.scherm = 'vraag';
    const K = leesK();
    dlg.innerHTML = `<div class="kp-in"><h2>Dit apparaat koppelen?</h2><p>Je hebt de QR-code van je andere apparaat gescand. Koppel je dit apparaat, dan speel je hier verder met dezelfde voortgang als daar.</p>${K && K.code ? '<p class="kp-klein">Wat al op dit apparaat staat, gaat mee. Speelde je een spel op allebei, dan wint de meeste voortgang; de andere versie blijft bewaard.</p>' : ''}<p class="kp-klein">Koppel alleen als je de QR-code zelf hebt gemaakt, op je eigen apparaat. Speel je op dit apparaat in de app op je beginscherm? Open die dan, en vul daar de 8 tekens onder de QR-code in.</p><p class="kp-fout" id="kp-fout" role="status"></p><div class="kp-rij"><button class="kp-knop kp-hoofd" id="kp-ja" type="button">Ja, koppel</button><button class="kp-knop" id="kp-nee" type="button">Nee</button></div></div>`;
    const q = id => dlg.querySelector('#' + id);
    const klaarMet = () => { if (!bewijsWacht) return; bewijsWacht = false; const K2 = leesK(); if (!K2 || (!K2.code && !K2.uit)) maakKoppeling().catch(() => {}); };
    q('kp-nee').onclick = () => dlg.close();
    q('kp-ja').onclick = async () => { q('kp-ja').disabled = true; q('kp-fout').textContent = 'Even bezig...'; const f = await koppelMetBewijs(B); if (f) { q('kp-ja').disabled = false; q('kp-fout').textContent = f; return; } bewijsWacht = false; openKoppel(GEKOPPELD); };
    dlg.addEventListener('close', klaarMet, { once: true });
    if (!dlg.open) dlg.showModal(); q('kp-ja').focus();
  }
  // op het apparaat met een account: de QR-code tonen, aftellen, en kijken of hij gebruikt is
  let qrSessie = null;
  async function koppelQR() {
    const mijn = qrSessie = {}, K = leesK(); if (!K || !K.code) return openKoppel();
    dlg.dataset.scherm = 'qr';
    let af = false;
    const zet = html => { if (qrSessie !== mijn) return; dlg.innerHTML = '<div class="kp-in"><h2>📱 Koppel een ander apparaat</h2>' + html + '</div>'; const t = dlg.querySelector('#kp-terug'); if (t) t.onclick = () => { stop(); openKoppel(); }; const n = dlg.querySelector('#kp-nieuw'); if (n) n.onclick = () => { stop(); koppelQR(); }; const f = dlg.querySelector('.kp-knop.kp-hoofd') || t; if (f) f.focus(); };
    const terug = '<button class="kp-knop" type="button" id="kp-terug">Terug</button>';
    const seintje = () => kijk();
    const stop = () => { if (qrSessie === mijn) qrSessie = null; removeEventListener('rommelhoekje-gekoppeld', seintje); };
    dlg.addEventListener('close', stop, { once: true }); addEventListener('rommelhoekje-gekoppeld', seintje);
    zet('<p class="kp-klein" role="status">Even een code maken...</p>');
    let j; try { await vrij(); j = await kpPost('/koppel/bewijs', { code: K.code }); } catch (e) { zet(`<p class="kp-fout" role="alert">${tmEsc(e.message)}</p><div class="kp-rij">${terug}</div>`); return; }
    const B = j.bewijs, eind = Date.now() + (j.geldig || 300) * 1000, url = new URL('./', location.href).href + '#koppel=' + B;
    zet(`<p>Scan deze QR-code met de camera van je andere apparaat:</p>${QR.svg(url, 'QR-code om een ander apparaat te koppelen')}<p class="kp-klein kp-midden">Lukt scannen niet? Open dan dit venster op je andere apparaat, kies <b>Al een account op een ander apparaat?</b> en vul deze 8 tekens in:</p><div class="kp-code kp-bewijs">${B.slice(0, 4)}-${B.slice(4)}</div><p class="kp-klein kp-midden" id="kp-klok"></p><div class="kp-rij">${terug}</div>`);
    const verlopen = () => { if (af) return; af = true; zet(`<p>Deze code is verlopen. Een code werkt 5 minuten, en één keer.</p><div class="kp-rij"><button class="kp-knop kp-hoofd" type="button" id="kp-nieuw">Maak een nieuwe code</button>${terug}</div>`); };
    async function kijk() {
      if (qrSessie !== mijn || af) return; let s; try { s = await kpPost('/koppel/stand', { code: K.code, bewijs: B }); } catch (e) { return; }
      if (qrSessie !== mijn || af) return;
      if (s.stand === 'gebruikt') { af = true; zet(`<p class="kp-goed" role="status">✅ Gekoppeld! Je andere apparaat speelt nu verder met dezelfde voortgang als hier.</p><div class="kp-rij"><button class="kp-knop kp-hoofd" type="button" id="kp-terug">Fijn!</button></div>`); setTimeout(() => koppelSync(true), 4000); }
      else if (s.stand !== 'wacht') verlopen();
    }
    const tik = () => { if (qrSessie !== mijn || af) return; const over = Math.max(0, Math.ceil((eind - Date.now()) / 1000)), el = dlg.querySelector('#kp-klok'); if (el) el.textContent = 'Nog ' + Math.floor(over / 60) + ':' + String(over % 60).padStart(2, '0') + ' geldig · één keer te gebruiken'; if (over <= 0) { kijk().then(verlopen); return; } setTimeout(tik, 1000); };
    const peil = () => { if (qrSessie !== mijn || af) return; kijk(); setTimeout(peil, LIVE.open() ? 15000 : 3000); };
    tik(); setTimeout(peil, 3000);
  }
  // ---------- de passkey
  const apparaatNaam = () => { const u = navigator.userAgent || ''; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android' : /Macintosh|Mac OS X/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : /CrOS/.test(u) ? 'Chromebook' : /Linux/.test(u) ? 'Linux' : 'apparaat'; };
  // de vraag van de server alvast ophalen, zodat de passkey meteen na de tik kan beginnen (Safari wil dat)
  let pkKlaar = {};
  const pkVooraf = (soort, code) => { pkKlaar[soort] = { t: Date.now(), p: kpPost(soort === 'terug' ? '/passkey/vraag' : '/passkey/begin', soort === 'terug' ? {} : { code }).catch(e => e) }; };
  const pkNeem = async (soort, code) => { const v = pkKlaar[soort]; delete pkKlaar[soort]; const j = v && Date.now() - v.t < 240000 ? await v.p : null; if (j && !(j instanceof Error)) return j; return kpPost(soort === 'terug' ? '/passkey/vraag' : '/passkey/begin', soort === 'terug' ? {} : { code }); };
  const pkFout = e => new Error(e && e.name === 'InvalidStateError' ? 'Op dit apparaat is je account al bewaard met een passkey.' : e && e.name === 'NotAllowedError' ? 'Dat is gestopt, of het duurde te lang. Probeer het nog eens.' : 'Dat lukte niet op dit apparaat.');
  async function pkBewaar() {
    const K = leesK(); if (!K || !K.code) throw new Error('Dit apparaat is niet gekoppeld.');
    const v = await pkNeem('maak', K.code);
    let c; try { c = await navigator.credentials.create({ publicKey: { challenge: vanB64u(v.challenge), rp: v.rp, user: { id: vanB64u(v.user.id), name: v.user.name, displayName: v.user.displayName }, pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { residentKey: 'required', requireResidentKey: true, userVerification: 'required' }, attestation: 'none', timeout: 120000, excludeCredentials: (v.uitsluiten || []).map(id => ({ type: 'public-key', id: vanB64u(id) })) } }); } catch (e) { throw pkFout(e); }
    if (!c) throw pkFout();
    await kpPost('/passkey/klaar', { code: K.code, challenge: v.challenge, id: b64u(c.rawId), clientDataJSON: b64u(c.response.clientDataJSON), attestationObject: b64u(c.response.attestationObject), naam: apparaatNaam() });
  }
  async function pkTerug() {
    const v = await pkNeem('terug');
    let c; try { c = await navigator.credentials.get({ publicKey: { challenge: vanB64u(v.challenge), rpId: v.rpId, userVerification: 'required', timeout: 120000 } }); } catch (e) { pkVooraf('terug'); throw e && e.name === 'NotAllowedError' ? new Error('Er is geen passkey gekozen. Je passkey staat op het apparaat (of bij het wachtwoordprogramma) waar je hem maakte. Gebruik anders je koppelcode, of de QR-code van je andere apparaat.') : pkFout(e); }
    if (!c) throw pkFout();
    let j; try { j = await kpPost('/passkey/terug', { challenge: v.challenge, id: b64u(c.rawId), clientDataJSON: b64u(c.response.clientDataJSON), authenticatorData: b64u(c.response.authenticatorData), signature: b64u(c.response.signature), userHandle: c.response.userHandle ? b64u(c.response.userHandle) : null }); }
    catch (e) { pkVooraf('terug'); if (e.j && e.j.onbekend) try { const p = PublicKeyCredential.signalUnknownCredential({ rpId: v.rpId, credentialId: b64u(c.rawId) }); if (p && p.catch) p.catch(() => {}); } catch (x) {} throw e; }
    const K = leesK(); if (K && K.code === j.code) return true;
    const f = await gebruikCode(j.code, true); if (f) throw new Error(f);
    return false;
  }
  // in het venster 'Je account': is het account bewaard met een passkey, en de knoppen om er een te maken of ze weg te halen
  async function pkToon(plek, fout) {
    const K = leesK(); if (!K || !K.code) return;
    let lijst; try { lijst = (await kpPost('/passkey/lijst', { code: K.code })).lijst || []; } catch (e) { plek.remove(); return; }
    if (!plek.isConnected) return;
    const namen = [...new Set(lijst.map(p => p.naam || 'apparaat'))].map(tmEsc).join(', ');
    plek.innerHTML = lijst.length ? `<p class="kp-klein" style="margin:0">🔑 Je account is bewaard met ${lijst.length === 1 ? 'een passkey' : lijst.length + ' passkeys'} (${namen}). Daarmee haal je het terug op een nieuw apparaat, of als je browser leeg is gemaakt. <button class="kp-link" id="kp-pk-maak" type="button">Nog een passkey</button> · <button class="kp-link" id="kp-pk-weg" type="button">Weghalen</button></p>`
      : `<p class="kp-klein" style="margin:0 0 .4rem"><b>Je account bewaren zonder code?</b> Met een passkey haal je het terug met Face ID, Touch ID of de pincode van je apparaat, ook als je browser leeg is gemaakt. Geen e-mailadres, geen wachtwoord.</p><button class="kp-knop" id="kp-pk-maak" type="button">🔑 Bewaar met een passkey</button>`;
    if (lijst.length < 10) pkVooraf('maak', K.code);
    const m = plek.querySelector('#kp-pk-maak'), w = plek.querySelector('#kp-pk-weg');
    if (m) m.onclick = async () => { m.disabled = true; fout.textContent = 'Volg de stappen op je apparaat...'; try { await pkBewaar(); fout.textContent = ''; openKoppel('Je account is bewaard met een passkey. Op een nieuw apparaat kies je Koppel je apparaten, en dan Haal je account terug.'); } catch (e) { m.disabled = false; fout.textContent = e.message; } };
    if (w) w.onclick = async () => {
      if (!confirm('Je passkeys voor het Rommelhoekje-account weghalen?\n\nDan kun je je account niet meer terughalen met Face ID, Touch ID of je pincode. Je koppelcode en je voortgang blijven gewoon werken.')) return;
      fout.textContent = 'Even bezig...';
      try { const j = await kpPost('/passkey/weg', { code: K.code }); for (const id of j.weg || []) try { const p = PublicKeyCredential.signalUnknownCredential({ rpId: kpStatus().pk, credentialId: id }); if (p && p.catch) p.catch(() => {}); } catch (x) {} openKoppel('De passkeys zijn weggehaald. Staat er nog een in je wachtwoorden? Die kun je daar ook weghalen.'); } catch (e) { fout.textContent = e.message; }
    };
  }
  // ---------- het venster
  let dlg = null;
  function stijl() { if (document.getElementById('kp-stijl')) return; const st = document.createElement('style'); st.id = 'kp-stijl'; st.textContent = `
    .kp-dlg { border: 0; border-radius: 14px; padding: 0; max-width: min(30rem, 94vw); background: #F2DDA0; color: #231A26; box-shadow: 0 0 0 4px #231A26, 0 10px 0 4px rgba(0,0,0,.35); font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
    .kp-dlg::backdrop { background: rgba(10,14,30,.6); } .kp-in { padding: 1.1rem 1.3rem 1.2rem; } .kp-in h2 { margin: 0 0 .4rem; } .kp-in p { margin: .4rem 0; line-height: 1.45; }
    .kp-code { font-size: 1.4rem; font-weight: 800; letter-spacing: .02em; background: #FBF6E9; border-radius: 8px; padding: .6rem .8rem; text-align: center; margin: .6rem 0; user-select: all; }
    .kp-rij { display: flex; gap: .45rem; flex-wrap: wrap; margin-top: .6rem; } .kp-rij input { flex: 1 1 12rem; font: inherit; padding: .55rem .7rem; border-radius: 6px; border: 2px solid #C9A24E; background: #FBF6E9; }
    .kp-knop { font: inherit; font-weight: 800; border: 0; border-radius: 6px; padding: .55rem .9rem; cursor: pointer; background: #FBF6E9; color: #231A26; box-shadow: 0 2px 0 rgba(0,0,0,.3); } .kp-knop.kp-hoofd { background: #C8323C; color: #fff; }
    .kp-klein { font-size: .82rem; color: #5E5643; } .kp-klein a, .kp-link { color: #9E2430; font: inherit; font-weight: 700; } .kp-link { background: none; border: 0; padding: 0; cursor: pointer; text-decoration: underline; } .kp-fout { color: #C8323C; font-weight: 700; min-height: 1.2em; }
    .kp-lijst { list-style: none; margin: .6rem 0; padding: .15rem; max-height: min(50vh, 22rem); overflow: auto; display: grid; gap: .4rem; } .kp-dag { font-weight: 800; font-size: .82rem; margin-top: .3rem; }
    .kp-keus { width: 100%; text-align: left; font: inherit; border: 2px solid #231A26; border-radius: 8px; padding: .5rem .7rem; cursor: pointer; background: #FBF6E9; color: #231A26; display: grid; gap: .1rem; } .kp-keus span { font-size: .85rem; color: #5E5643; } .kp-keus:hover { background: #fff; }
    .kp-label { font-style: normal; font-size: .72rem; font-weight: 800; background: #C8323C; color: #fff; border-radius: 999px; padding: .05rem .45rem; margin-left: .25rem; white-space: nowrap; } .kp-dlg :focus-visible { outline: 3px solid #C8323C; outline-offset: 2px; }
    .kp-melding { position: fixed; left: 50%; bottom: 1rem; transform: translateX(-50%); z-index: 9999; background: #FBF6E9; color: #231A26; font: 700 .92rem 'Bricolage Grotesque', system-ui, sans-serif; padding: .6rem .9rem; border-radius: 10px; box-shadow: 0 0 0 3px #231A26, 0 6px 0 3px rgba(0,0,0,.3); display: flex; gap: .6rem; align-items: center; flex-wrap: wrap; justify-content: center; max-width: 92vw; }
    .kp-qr { display: block; width: min(15rem, 70vw); height: auto; margin: .5rem auto .3rem; border-radius: 10px; box-shadow: 0 0 0 3px #231A26; background: #fff; } .kp-bewijs { font-size: 1.7rem; letter-spacing: .14em; font-variant-numeric: tabular-nums; padding: .35rem .6rem; }
    .kp-goed { background: #DCEBCB; border-radius: 8px; padding: .5rem .7rem; font-weight: 700; } .kp-pk { margin: .8rem 0 .2rem; padding-top: .7rem; border-top: 2px dashed #C9A24E; } .kp-midden { text-align: center; }
    .kp-naam { background: #FBF6E9; border-radius: 8px; padding: .5rem .7rem; margin: .5rem 0 .7rem; } .kp-naam p { margin: 0; }
    .kp-knopje { position: fixed; right: .9rem; bottom: .9rem; z-index: 50; font: 800 .88rem 'Bricolage Grotesque', system-ui, sans-serif; border: 0; border-radius: 999px; padding: .55rem .9rem; cursor: pointer; background: #FBF6E9; color: #231A26; box-shadow: 0 0 0 3px #231A26, 0 4px 0 3px rgba(0,0,0,.3); }`; document.head.appendChild(st); }
  function toonKoppelMelding(tekst, knop, doe) { stijl(); const m = document.createElement('div'); m.className = 'kp-melding'; m.setAttribute('role', 'status'); m.innerHTML = `<span>${tekst}</span>${knop ? `<button class="kp-knop kp-hoofd" type="button">${knop}</button>` : ''}`; if (knop) m.querySelector('button').onclick = () => { m.remove(); doe(); }; document.body.appendChild(m); setTimeout(() => m.remove(), knop ? 20000 : 4000); }
  function maakDlg() { stijl(); if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'kp-dlg'; document.body.appendChild(dlg); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); } }
  function openKoppel(melding) {
    maakDlg(); qrSessie = null; if (typeof melding !== 'string') melding = '';
    const K = leesK();
    // weet dit apparaat nog niet wat de server kan (QR-code, passkey)? Dan even vragen, en het venster opnieuw tekenen
    if (!('qr' in kpStatus())) klaar.then(inst => serverV3(inst)).then(() => { if (dlg.open && dlg.dataset.scherm === 'account' && 'qr' in kpStatus()) openKoppel(melding); }).catch(() => {});
    const geleden = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'net' : m < 60 ? m + ' minuten geleden' : Math.round(m / 60) + ' uur geleden'; };
    dlg.dataset.scherm = 'account';
    const mn = API.mijnNaam(), naamBlok = `<div class="kp-naam">${mn ? `<p>👤 Je naam: <b>${tmEsc(mn.naam)}</b> <span class="kp-klein">· ${mn.bord ? 'op het scorebord' : 'alleen bewaard, niet op het scorebord'}</span> <button class="kp-link" id="kp-naam" type="button">Verander</button></p>` : `<p><b>👋 Je hebt nog geen naam.</b> <span class="kp-klein">Kies er een, dan weet Ruben wie je bent als je hulp vraagt. Op het scorebord hoeft niet.</span></p><div class="kp-rij" style="margin-top:.3rem"><button class="kp-knop kp-hoofd" id="kp-naam" type="button">Kies een naam</button></div>`}</div>`;
    dlg.innerHTML = K && K.code ? `<div class="kp-in"><h2>Je account</h2>${melding ? `<p class="kp-goed" role="status">${tmEsc(melding)}</p>` : ''}${naamBlok}<p>Je voortgang staat veilig op de server. Met deze code haal je hem op een ander apparaat op, of terug als je browser leeg is gemaakt. Bewaar hem goed:</p><div class="kp-code">${K.code}</div><p class="kp-klein">Vul deze code in op een ander apparaat om ook daar verder te spelen. ${K.laatst ? 'Laatst gelijkgezet: ' + geleden(K.laatst) + '.' : ''}</p>${qrKan() ? '<div class="kp-rij"><button class="kp-knop kp-hoofd" id="kp-qr" type="button">📱 Koppel een ander apparaat</button></div>' : ''}${pkKan() ? '<div class="kp-pk" id="kp-pk"></div>' : ''}${qrKan() ? `<details class="kp-pk" id="kp-ander"><summary class="kp-klein" style="cursor:pointer"><b>Al een account op een ander apparaat?</b></summary><p class="kp-klein">Vul hier de koppelcode in, of de 8 tekens onder de QR-code op je andere apparaat. Dan gebruikt dit apparaat voortaan dat account; wat hier al staat, gaat mee.</p><div class="kp-rij"><input id="kp-invoer" placeholder="bijvoorbeeld rode-vlaai-raket-123" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Koppelcode of de 8 tekens onder de QR-code"><button class="kp-knop" id="kp-koppel" type="button">Koppelen</button></div>${pkKan() ? '<div class="kp-rij"><button class="kp-knop" id="kp-pk-terug" type="button">🔑 Haal je account terug met een passkey</button></div>' : ''}</details>` : ''}<p class="kp-fout" id="kp-fout"></p><div class="kp-rij"><button class="kp-knop${qrKan() ? '' : ' kp-hoofd'}" id="kp-nu" type="button">Nu gelijkzetten</button>${tmKan() ? '<button class="kp-knop" id="kp-tijd" type="button">⏪ Tijdmachine</button>' : ''}<button class="kp-knop" id="kp-los" type="button">Ontkoppelen</button><button class="kp-knop" id="kp-dicht" type="button">Sluiten</button></div><p class="kp-klein" style="margin-top:1rem">Wil je niet dat je voortgang op de server staat? <button class="kp-link" id="kp-weg" type="button">Verwijder mijn gegevens van de server</button>. Lees ook de <a href="privacy.html">privacyverklaring</a>.</p></div>`
      : `<div class="kp-in"><h2>Koppel je apparaten</h2>${melding ? `<p class="kp-goed" role="status">${tmEsc(melding)}</p>` : ''}${naamBlok}${K && K.uit ? '<p><b>Je voortgang staat nu alleen op dit apparaat.</b> Er gaat niets naar de server, tot je zelf een koppelcode maakt.</p>' : ''}<p>Speel je op een computer én op een telefoon of tablet? Koppel ze, dan gaat je voortgang in alle spellen mee: je vlaaien, je Rommelbeesten, het hotel, je records en meer.</p><div class="kp-rij"><button class="kp-knop kp-hoofd" id="kp-maak" type="button">Maak een koppelcode</button></div><p style="margin-top:1rem"><b>${qrKan() ? 'Al een account op een ander apparaat?' : 'Heb je al een code?'}</b> Vul hier je koppelcode in${qrKan() ? ', of de code van 8 tekens onder de QR-code op je andere apparaat' : ''}:</p><div class="kp-rij"><input id="kp-invoer" placeholder="bijvoorbeeld rode-vlaai-raket-123" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Koppelcode"><button class="kp-knop" id="kp-koppel" type="button">Koppelen</button></div>${qrKan() ? '<p class="kp-klein">Heeft je andere apparaat al een account? Kies daar <b>📱 Koppel een ander apparaat</b>, en scan de QR-code met de camera van dit apparaat.</p>' : ''}${pkKan() ? '<p style="margin-top:1rem"><b>Je account bewaard met een passkey?</b> Haal het terug met Face ID, Touch ID of je pincode:</p><div class="kp-rij"><button class="kp-knop" id="kp-pk-terug" type="button">🔑 Haal je account terug</button></div>' : ''}<p class="kp-fout" id="kp-fout"></p><p class="kp-klein">Je voortgang wordt zonder naam bewaard, alleen bij een versleutelde vorm van je code. Iedereen met je code kan je voortgang overnemen, dus deel hem alleen met je eigen apparaten.</p><div class="kp-rij"><button class="kp-knop" id="kp-dicht" type="button">Sluiten</button></div></div>`;
    const q = id => dlg.querySelector('#' + id); dlg.onclick = null;
    q('kp-dicht').onclick = () => dlg.close();
    if (q('kp-naam')) q('kp-naam').onclick = () => naamScherm();
    if (q('kp-tijd')) q('kp-tijd').onclick = () => tijdmachine('');
    if (q('kp-maak')) q('kp-maak').onclick = async () => { q('kp-maak').disabled = true; q('kp-fout').textContent = 'Even bezig...'; await maakKoppeling(); openKoppel(); };
    // een koppelcode, of de 8 tekens onder een QR-code
    if (q('kp-koppel')) { const ga = async () => { q('kp-fout').textContent = 'Even bezig...'; const w = q('kp-invoer').value, B = schoonBewijs(w); const f = B.length === 8 && schoon(w).replace(/-/g, '').length === 8 ? await koppelMetBewijs(B) : await gebruikCode(w); if (f) q('kp-fout').textContent = f; else openKoppel(GEKOPPELD); }; q('kp-koppel').onclick = ga; q('kp-invoer').onkeydown = e => { if (e.key === 'Enter') ga(); }; }
    if (q('kp-qr')) q('kp-qr').onclick = () => koppelQR();
    if (q('kp-pk')) pkToon(q('kp-pk'), q('kp-fout'));
    if (q('kp-ander')) q('kp-ander').ontoggle = () => { if (q('kp-ander').open) { if (q('kp-pk-terug')) pkVooraf('terug'); q('kp-invoer').focus(); } };
    if (q('kp-pk-terug')) { if (!q('kp-ander')) pkVooraf('terug'); q('kp-pk-terug').onclick = async () => { const b = q('kp-pk-terug'); b.disabled = true; q('kp-fout').textContent = 'Kies je passkey...'; try { const al = await pkTerug(); openKoppel(al ? 'Dit apparaat gebruikt dit account al.' : 'Je account is terug! Je voortgang wordt nu opgehaald.'); } catch (e) { b.disabled = false; q('kp-fout').textContent = e.message; } }; }
    if (q('kp-nu')) q('kp-nu').onclick = async () => { q('kp-fout').textContent = 'Even bezig...'; const j = await koppelSync(true); q('kp-fout').textContent = j ? 'Alles is gelijkgezet.' : 'Dat lukte niet. Controleer je internet.'; };
    if (q('kp-weg')) q('kp-weg').onclick = async () => { if (!confirm('Je gegevens van de server halen?\n\nDan wissen we op de server: je voortgang van alle spellen, je Rommelbeesten-verzameling, je passkeys en, als je meedoet, je naam en scores op het scorebord. Op dit apparaat blijft je voortgang gewoon staan, maar je andere apparaten krijgen hem niet meer.\n\nDit apparaat bewaart daarna niets meer op de server, tot je zelf weer een koppelcode maakt.')) return; q('kp-fout').textContent = 'Even bezig...'; const f = await verwijderAccount(); if (f) { q('kp-fout').textContent = f; return; } openKoppel(); toonKoppelMelding('Je gegevens zijn van de server gehaald.'); };
    if (q('kp-los')) q('kp-los').onclick = () => { if (!confirm('Ontkoppelen? Je voortgang blijft op dit apparaat staan, maar gaat niet meer mee naar je andere apparaten.')) return; schrijfK(null); IDB.leeg(); openKoppel(); };
    if (!dlg.open) dlg.showModal();
  }
  // je naam kiezen of veranderen, in het venster (ook Scorebord.naamKiezen())
  function naamScherm() {
    maakDlg(); qrSessie = null; dlg.onclick = null; dlg.dataset.scherm = 'naam';
    dlg.innerHTML = '<div class="kp-in"><h2>Je naam</h2><p class="kp-klein">Met een naam weet Ruben wie je bent als je hulp vraagt. Op het scorebord zetten mag, maar hoeft niet.</p><div id="kp-nm"></div><div class="kp-rij"><button class="kp-knop" id="kp-terug" type="button">Terug</button></div></div>';
    const f = API.naamForm(dlg.querySelector('#kp-nm'), { klaar: u => openKoppel(!u ? 'Je naam is weggehaald.' : u.bord ? 'Je naam staat op het scorebord: ' + u.naam + '.' : 'Je naam is bewaard: ' + u.naam + '. Hij staat niet op het scorebord.') });
    dlg.querySelector('#kp-terug').onclick = () => openKoppel();
    if (!dlg.open) dlg.showModal();
    if (f) f.querySelector('input').focus();
  }
  API.naamKiezen = naamScherm;
  // ---------- de tijdmachine: eerdere versies van je spellen (30 dagen) bekijken en terugzetten, op al je apparaten tegelijk
  const TM_SOORT = { botsing: 'van je andere apparaat', samen: 'van vóór het samenvoegen', opnieuw: 'van vóór opnieuw beginnen', weg: 'van vóór weghalen', hulp: 'van vóór hulp van Ruben', terug: 'van vóór terugzetten', dag: 'reservekopie' };
  const tmKan = () => { try { const c = JSON.parse(localStorage.getItem(KV) || 'null'); return !!(c && c.tm); } catch (e) { return false; } };
  const tmEsc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tmDag = t => { const d = new Date(t), n = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5); return n === 0 ? 'Vandaag' : n === 1 ? 'Gisteren' : d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }); };
  const tmUur = t => new Date(t).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
  async function tmVraag(pad, lijf) {
    const K = leesK(), inst = await klaar, url = adres(inst); if (!K || !K.code || !url) throw new Error('Dit apparaat is niet gekoppeld.');
    let r; try { r = await metTijd(url + pad, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ code: K.code }, lijf)) }); } catch (e) { throw new Error('Dat lukte niet. Controleer je internet.'); }
    const j = await r.json().catch(() => null);
    if (j && j.fout === 'Niet gevonden') throw new Error('De tijdmachine is er nog niet. Probeer het later nog eens.');
    if (!j || !j.ok) throw new Error((j && j.fout) || 'Dat lukte niet. Probeer het zo nog eens.');
    return j;
  }
  // gelijkzetten, ook als het blok net al bezig was
  async function tmSync(opties) { for (let i = 0; i < 20 && bezigK; i++) await new Promise(ok => setTimeout(ok, 400)); return koppelSync(true, opties); }
  async function tijdmachine(sleutel, spel) {
    const zet = html => { dlg.dataset.scherm = 'tijd'; dlg.innerHTML = '<div class="kp-in">' + html + '</div>'; const f = dlg.querySelector('.kp-keus, .kp-knop'); if (f) f.focus(); };
    const knoppen = (terug, extra) => `<div class="kp-rij">${extra || ''}<button class="kp-knop" type="button" data-tm-terug="${tmEsc(terug)}">Terug</button></div>`;
    const fout = (tekst, terug) => zet(`<h2>⏪ Tijdmachine</h2><p class="kp-fout" role="alert">${tmEsc(tekst)}</p>${knoppen(terug)}`);
    dlg.onclick = e => { const t = e.target.closest('[data-tm-terug]'); if (t) { if (t.dataset.tmTerug === 'account') { dlg.onclick = null; openKoppel(); } else tijdmachine(t.dataset.tmTerug === 'spellen' ? '' : t.dataset.tmTerug, spel); } };
    zet('<h2>⏪ Tijdmachine</h2><p class="kp-klein" role="status">Even kijken wat er bewaard is...</p>');
    if (!sleutel) {
      let j; try { await tmSync(); j = await tmVraag('/tijdmachine', {}); } catch (e) { return fout(e.message, 'account'); }
      const lijst = j.spellen || [];
      zet(`<h2>⏪ Tijdmachine</h2><p>Ging er iets mis? Van de laatste ${j.dagen || 30} dagen staan hier eerdere versies van je spellen. Kies een spel.</p>${lijst.length ? '<ul class="kp-lijst">' + lijst.map(s => `<li><button class="kp-keus" type="button" data-sleutel="${tmEsc(s.sleutel)}"><b>${tmEsc(s.naam)}</b><span>${s.n} ${s.n === 1 ? 'moment' : 'momenten'} · ${s.weg ? 'nu weggehaald' : 'laatst ' + tmDag(s.laatst).toLowerCase() + ' ' + tmUur(s.laatst)}</span></button></li>`).join('') + '</ul>' : '<p class="kp-klein">Er is nog niets bewaard. Speel eerst een tijdje: elke keer dat je spel verandert, onthoudt de tijdmachine hoe het daarvoor was.</p>'}${knoppen('account')}`);
      dlg.querySelectorAll('[data-sleutel]').forEach(b => { b.onclick = () => tijdmachine(b.dataset.sleutel, lijst.find(s => s.sleutel === b.dataset.sleutel)); });
      return;
    }
    let j; try { j = await tmVraag('/tijdmachine', { sleutel }); } catch (e) { return fout(e.message, 'spellen'); }
    const uitleg = j.precies ? 'Je gaat precies terug naar dat moment. Wat er nu staat, blijft in de tijdmachine, dus je kunt het ook weer terugzetten.' : 'Je krijgt terug wat je toen had. Wat je daarna haalde, blijft gewoon staan.';
    let dag = '', rijen = '';
    for (const m of j.momenten || []) { const d = tmDag(m.t); if (d !== dag) { dag = d; rijen += `<li class="kp-dag">${tmEsc(d.charAt(0).toUpperCase() + d.slice(1))}</li>`; } rijen += `<li><button class="kp-keus" type="button" data-moment="${tmEsc(m.id)}"><b>${tmUur(m.t)}${TM_SOORT[m.soort] ? ` <i class="kp-label">${TM_SOORT[m.soort]}</i>` : ''}</b><span>${tmEsc(m.wat || 'een eerdere versie')}</span></button></li>`; }
    zet(`<h2>⏪ ${tmEsc(j.naam)}</h2><p class="kp-klein"><b>Nu:</b> ${tmEsc(j.nu ? j.nu.wat || 'je huidige spel' : 'nog niets')}</p><p class="kp-klein">${uitleg}</p>${rijen ? '<ul class="kp-lijst">' + rijen + '</ul>' : '<p>Van dit spel is (nog) geen eerdere versie bewaard.</p>'}${knoppen('spellen')}`);
    dlg.querySelectorAll('[data-moment]').forEach(b => { b.onclick = () => {
      const m = j.momenten.find(x => x.id === b.dataset.moment);
      zet(`<h2>Terugzetten?</h2><p>${tmEsc(j.naam)} gaat terug naar <b>${tmEsc(tmDag(m.t).toLowerCase())} om ${tmUur(m.t)}</b>${m.wat ? ': ' + tmEsc(m.wat) : ''}.</p><p class="kp-klein">${uitleg} Je andere apparaten krijgen het ook.</p><p class="kp-fout" id="kp-fout" role="status"></p><div class="kp-rij"><button class="kp-knop kp-hoofd" type="button" id="kp-ja">Zet terug</button><button class="kp-knop" type="button" data-tm-terug="${tmEsc(sleutel)}">Annuleren</button></div>`);
      dlg.querySelector('#kp-ja').onclick = async () => {
        const q = id => dlg.querySelector('#' + id); q('kp-ja').disabled = true; q('kp-fout').textContent = 'Even bezig...';
        // eerst wat hier nog niet op de server stond (dat komt dan ook in de tijdmachine), dan terugzetten, dan het nieuwe moment ophalen
        let r; try { await tmSync(); r = await tmVraag('/tijdmachine/terug', { sleutel, moment: m.id }); } catch (e) { q('kp-fout').textContent = e.message; q('kp-ja').disabled = false; return; }
        const klaarTekst = r.al ? 'Alles van dat moment staat er al.' : '⏪ ' + j.naam + ' is teruggezet. Je andere apparaten krijgen het ook.';
        // het spel van deze pagina: herladen, zodat het spel de teruggezette stand leest (zie bovenaan dit blok)
        let weg = false; const hier = vanDezePagina(sleutel) && !r.al; addEventListener('pagehide', () => { weg = true; }, { once: true });
        if (hier) try { sessionStorage.setItem('koppel-terug', klaarTekst); } catch (e) {}
        await tmSync({ herlaad: hier });
        await new Promise(ok => setTimeout(ok, 1500)); if (weg) return;
        try { sessionStorage.removeItem('koppel-terug'); } catch (e) {}
        zet(`<h2>⏪ Tijdmachine</h2><p>${tmEsc(klaarTekst)}</p>${knoppen('spellen', '<button class="kp-knop kp-hoofd" type="button" id="kp-dicht2">Sluiten</button>')}`);
        dlg.querySelector('#kp-dicht2').onclick = () => dlg.close();
      };
    }; });
  }
  API.koppel = openKoppel; API.koppelSync = koppelSync; API.gebruikCode = gebruikCode; API.opnieuw = opnieuw; API.live = live; API.deurbel = () => LIVE.open();
  // ---------- betrouwbaarheid: hetzelfde spel maar in één tabblad tegelijk, anders overschrijven ze elkaars voortgang
  (function tabbladBewaker() {
    if (!('BroadcastChannel' in window)) return;
    const pagina = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
    const naam = pagina + (location.hash === '#wedstrijd' ? '-wedstrijd' : '');
    if (!SLEUTELS.some(k => k.startsWith(pagina.replace(/^rommel/, 'rommel')) || (pagina === 'vlaaienbakker' && k.startsWith('vlaaienbakker')))) return;
    const ik = Math.random().toString(36).slice(2), kanaal = new BroadcastChannel('rommelhoekje-tabbladen');
    const stopHier = () => { try { sessionStorage.setItem('ander-tabblad', '1'); } catch (e) {} location.replace('./'); };
    kanaal.onmessage = e => { const d = e.data || {}; if (d.pagina !== naam || d.van === ik) return;
      if (d.soort === 'hallo') kanaal.postMessage({ soort: 'ik-ben-hier', pagina: naam, van: ik });
      if (d.soort === 'ik-ben-hier' && !vraagOpen) vraag();
      if (d.soort === 'neem-over' && d.naar !== ik) stopHier(); };
    let vraagOpen = false;
    function vraag() { vraagOpen = true; const w = document.createElement('div'); w.setAttribute('role', 'alertdialog'); w.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(10,14,30,.75);display:grid;place-items:center;padding:1rem;font-family:system-ui,sans-serif';
      w.innerHTML = '<div style="background:#FBF6E9;color:#231A26;border-radius:14px;padding:1.2rem 1.3rem;max-width:26rem;box-shadow:0 10px 40px rgba(0,0,0,.4)"><h2 style="margin:0 0 .4rem">Dit spel staat al open</h2><p style="margin:0 0 .9rem;line-height:1.45">Je speelt dit spel al in een ander tabblad. Als je in twee tabbladen tegelijk speelt, overschrijven ze elkaars voortgang. Waar wil je verder spelen?</p><p style="display:flex;gap:.5rem;flex-wrap:wrap;margin:0"><button type="button" data-hier style="font:inherit;font-weight:800;border:0;border-radius:8px;padding:.6rem .9rem;background:#C8323C;color:#fff;cursor:pointer">Hier verder spelen</button><button type="button" data-daar style="font:inherit;font-weight:800;border:0;border-radius:8px;padding:.6rem .9rem;background:#E3D9CA;color:#231A26;cursor:pointer">In het andere tabblad</button></p></div>';
      document.body.appendChild(w);
      w.querySelector('[data-hier]').onclick = () => { kanaal.postMessage({ soort: 'neem-over', pagina: naam, van: ik, naar: ik }); w.remove(); vraagOpen = false; };
      w.querySelector('[data-daar]').onclick = stopHier; }
    kanaal.postMessage({ soort: 'hallo', pagina: naam, van: ik });
  })();
  try { if (sessionStorage.getItem('ander-apparaat')) { sessionStorage.removeItem('ander-apparaat'); addEventListener('load', () => setTimeout(() => toonKoppelMelding('Je speelt nu verder op je andere apparaat. Hier is het spel gestopt, zodat je voortgang niet wordt overschreven.', 'Oké', () => {}), 500)); } } catch (e) {}
  try { if (sessionStorage.getItem('ander-tabblad')) { sessionStorage.removeItem('ander-tabblad'); addEventListener('load', () => setTimeout(() => alert('Je speelt dit spel nu verder in een ander tabblad. Hier is het gestopt, zodat je voortgang niet wordt overschreven.'), 300)); } } catch (e) {}
  // ---------- betrouwbaarheid: een reservekopie van elke opslag; is een opslag kapot, dan komt de laatste goede terug
  (function reserve() {
    const RES = '~reserve';
    for (const k of SLEUTELS) { try { const v = localStorage.getItem(k); if (v === null) continue; try { JSON.parse(v); } catch (e) { const r = localStorage.getItem(k + RES); if (r) { localStorage.setItem(k, r); console.warn('Opslag hersteld uit de reservekopie:', k); } } } catch (e) {} }
    const maak = () => { let totaal = 0; try { for (let i = 0; i < localStorage.length; i++) totaal += (localStorage.getItem(localStorage.key(i)) || '').length; } catch (e) { return; } if (totaal > 3e6) return; for (const k of SLEUTELS) { try { const v = localStorage.getItem(k); if (!v || v.length > 250000) continue; JSON.parse(v); if (localStorage.getItem(k + RES) !== v) localStorage.setItem(k + RES, v); } catch (e) {} } };
    setTimeout(maak, 20000); setInterval(maak, 180000); addEventListener('pagehide', maak);
  })();
  // ---------- betrouwbaarheid: fouten in de browser gaan (anoniem, hooguit drie per bezoek) naar de server, zodat Ruben ze ziet
  (function foutmelder() {
    let n = 0; const gezien = new Set();
    const meld = (bericht, regel) => { bericht = String(bericht || '').slice(0, 200); if (!bericht || n >= 3 || gezien.has(bericht) || /ResizeObserver|Script error\.?$/.test(bericht)) return; gezien.add(bericht); n++; klaar.then(inst => { const u = adres(inst); if (!u) return; fetch(u + '/fout', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, keepalive: true, body: JSON.stringify({ pagina: location.pathname.split('/').pop() || 'index.html', bericht, regel }) }).catch(() => {}); }).catch(() => {}); };
    addEventListener('error', e => { if (e && e.message) meld(e.message, (e.lineno || '') + ':' + (e.colno || '')); });
    addEventListener('unhandledrejection', e => { const r = e && e.reason; if (r && r.name === 'AbortError') return; meld('Onafgehandeld: ' + ((r && r.message) || r), ''); });
  })();
  // offline: de service worker van de hele site (rommelhoekje-sw.js) en het manifest, zodat de site ook te installeren is
  try {
    if (typeof navigator !== 'undefined' && navigator.serviceWorker && (location.protocol === 'https:' || location.hostname === 'localhost') && !/\/werkplaats[^/]*$/.test(location.pathname)) {
      addEventListener('load', () => { navigator.serviceWorker.register('rommelhoekje-sw.js', { scope: './', updateViaCache: 'none' }).catch(() => {}); });
      const link = (rel, href) => { if (document.head && !document.querySelector('link[rel="' + rel + '"]')) { const l = document.createElement('link'); l.rel = rel; l.href = href; document.head.appendChild(l); } };
      link('manifest', 'rommelhoekje.webmanifest'); link('apple-touch-icon', 'rommelhoekje-icoon-180.png');
    }
  } catch (e) {}
  // iedereen heeft een account: zonder koppelcode maakt dit apparaat er zelf een, en bewaart de server de voortgang
  try { const m = /^#koppel=([A-Za-z0-9-]{8,9})$/.exec(location.hash), B = m ? schoonBewijs(m[1]) : ''; if (m) { history.replaceState(null, '', location.pathname + location.search); if (isBewijs(B)) { bewijsWacht = true; const toon = () => koppelVraag(B); if (document.readyState === 'loading') addEventListener('DOMContentLoaded', toon); else toon(); } } } catch (e) {}
  setTimeout(() => { const K = leesK(); if (!bewijsWacht && (!K || (!K.code && !K.uit))) maakKoppeling().catch(() => {}); }, 2500);
  // werd een opslag geweigerd (valsspelen)? Dan even uitleggen waarom de stand terug is gezet
  // teruggezet met de tijdmachine (op deze pagina): die melding gaat voor
  try { const t = sessionStorage.getItem('koppel-terug'); if (t) { for (const x of ['koppel-terug', 'koppel-opnieuw', 'koppel-samen', 'koppel-vervangen']) sessionStorage.removeItem(x); addEventListener('load', () => setTimeout(() => toonKoppelMelding(tmEsc(t)), 900)); } } catch (e) {}
  try { if (sessionStorage.getItem('koppel-vervangen')) { sessionStorage.removeItem('koppel-vervangen'); addEventListener('load', () => setTimeout(() => toonKoppelMelding('Je voortgang van je andere apparaat is opgehaald: daar was je verder.'), 900)); } } catch (e) {}
  try { if (sessionStorage.getItem('koppel-opnieuw')) { sessionStorage.removeItem('koppel-opnieuw'); addEventListener('load', () => setTimeout(() => toonKoppelMelding('Op een ander apparaat ben je hier opnieuw begonnen. Je vorige voortgang is bewaard.'), 900)); } } catch (e) {}
  try { if (sessionStorage.getItem('koppel-samen')) { sessionStorage.removeItem('koppel-samen'); addEventListener('load', () => setTimeout(() => toonKoppelMelding('Wat je op je andere apparaat deed, is erbij gezet.'), 900)); } } catch (e) {}
  try { const w = sessionStorage.getItem('koppel-geweigerd'); if (w) { sessionStorage.removeItem('koppel-geweigerd'); addEventListener('load', () => setTimeout(() => alert('Je voortgang ging sneller dan de server kon controleren (' + w + '), dus hij is teruggezet naar de laatste goedgekeurde stand.\n\nSpeel je hetzelfde spel in twee tabbladen of op twee apparaten tegelijk? Gebruik er dan één tegelijk, dan gebeurt dit niet meer. Klopt er iets niet, laat het Ruben weten via de ideeënbox.'), 400)); } } catch (e) {}
  // op de homepage en het scorebord een knopje
  if (['index', '', 'scorebord'].includes(pagina)) addEventListener('DOMContentLoaded', () => { stijl(); const b = document.createElement('button'); b.className = 'kp-knopje'; b.type = 'button'; b.textContent = (leesK() || {}).code ? 'Apparaten gekoppeld' : 'Koppel je apparaten'; b.onclick = () => { openKoppel(); }; document.body.appendChild(b); });
  try { const hb = sessionStorage.getItem('koppel-hulp'); if (hb) { sessionStorage.removeItem('koppel-hulp'); const lijst = JSON.parse(hb); addEventListener('load', () => setTimeout(() => { toonHulp(lijst); setTimeout(() => koppelSync(true), 1500); }, 500)); } } catch (e) {}
  try { if (sessionStorage.getItem('koppel-melding')) { sessionStorage.removeItem('koppel-melding'); addEventListener('DOMContentLoaded', () => toonKoppelMelding('Je voortgang van je andere apparaat is opgehaald.')); } } catch (e) {}
  klaar.then(() => setTimeout(() => koppelSync(false), 600));
  // kort na een verandering in een spel gelijkzetten (hooguit eens per 30 seconden), en anders elke minuut even kijken
  let laatsteSync = 0, gepland = null;
  const plan = ms => { if (gepland) return; gepland = setTimeout(() => { gepland = null; if (offline()) return naarWachtrij(); const nog = 30000 - (Date.now() - laatsteSync); if (nog > 0) return plan(nog); koppelSync(true); }, ms); };
  const isV3 = () => { try { const c = JSON.parse(localStorage.getItem(KV) || 'null'); return !!(c && c.v === 3); } catch (e) { return false; } };
  const naarWachtrij = () => { const K = leesK(); if (K && K.code && isV3()) klaar.then(inst => { const url = adres(inst); if (url) wachtrij(K, url); }); };
  addEventListener('online', () => setTimeout(() => koppelSync(true), 1200));
  try {
    const zet = Storage.prototype.setItem, haalWeg = Storage.prototype.removeItem, opslag = localStorage;
    Storage.prototype.setItem = function (k, v) { const r = zet.call(this, k, v); if (this === opslag && SLEUTELS.includes(k)) plan(5000); return r; };
    Storage.prototype.removeItem = function (k) { const r = haalWeg.call(this, k); if (this === opslag && SLEUTELS.includes(k)) plan(5000); return r; };
  } catch (e) {}
  setInterval(() => { if (!document.hidden && Date.now() - laatsteSync > (LIVE.open() ? 295000 : 55000)) koppelSync(true); }, 60000);
  // eerst het spel laten opslaan, dan pas meesturen
  document.addEventListener('visibilitychange', () => { if (document.hidden) setTimeout(() => koppelSync(true), 400); });
  // bij het sluiten: als allerlaatste (na de opslag van het spel) nog snel versturen wat veranderd is
  addEventListener('load', () => addEventListener('pagehide', () => {
    const K = leesK(); if (!K || !K.code) return;
    // het nieuwe koppelen: alleen het verschil
    if (isV3()) { klaar.then(inst => { const url = adres(inst); if (url) (offline() ? wachtrij : sluitSync3)(K, url); }); return; }
    if (K.v !== 2) return;
    // wat bij het herladen nog wordt neergezet, sturen we niet (dat is de versie die het niet wordt)
    let hs = {}; try { hs = JSON.parse(sessionStorage.getItem('koppel-herstel') || '{}') || {}; } catch (e) {}
    klaar.then(inst => { const url = (inst.scoreUrl || '').replace(/\/+$/, ''); if (!url) return; const items = {}; let grootte = 0;
      for (const k of SLEUTELS) { if (k in hs) continue; let v = null; try { v = localStorage.getItem(k); } catch (e) {} if (v === null) continue; const st = (K.staat || {})[k]; if (st && st.h === hash(v)) continue; if (grootte + v.length > 60000) continue; grootte += v.length; items[k] = { t: Date.now(), data: v, basis: st ? st.t || 0 : 0, basisH: st && st.h ? st.h : '' }; if (K.hulpUit && K.hulpUit[k]) items[k].hulp = K.hulpUit[k]; }
      if (!Object.keys(items).length) return;
      try { fetch(url + '/sync', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ v: 2, code: K.code, items, bekend: {}, apparaat: APPARAAT, alleenSturen: 1 }), keepalive: true }); } catch (e) {}
    });
  }));
  API.synchroniseer = synchroniseer;
  window.Scorebord = API;
  // bij elk bezoek, en als je even naar een ander tabblad gaat
  klaar.then(() => setTimeout(synchroniseer, 1500));
  document.addEventListener('visibilitychange', () => { if (document.hidden) synchroniseer(); });
})();

})();
;(function () {
(function () {
  // Elk stuk gereedschap hangt aan een haakje op punt (px, py) van zijn eigen tekening.
  const D = '#23252B';
  const TANDEN = 'M44 50' + 'l4 5l4-5'.repeat(15);
  const GEREEDSCHAP = {
    hamer: { w: 70, h: 152, px: 35, py: 6, svg: `<circle cx="35" cy="6" r="5" fill="none" stroke="#3A2A1E" stroke-width="2.5"/><path d="M35 11v4" stroke="#3A2A1E" stroke-width="2.5"/><rect x="29" y="14" width="12" height="108" rx="5" fill="#B5793F" stroke="#7A4E2D" stroke-width="1.5"/><rect x="29" y="18" width="12" height="34" rx="4" fill="#2E2E33"/><path d="M31 24h8M31 30h8M31 36h8M31 42h8" stroke="#55555C" stroke-width="1.5"/><rect x="6" y="118" width="58" height="24" rx="3" fill="#8C939E" stroke="#5F6470" stroke-width="1.5"/><rect x="56" y="115" width="10" height="30" rx="2" fill="#6F7785" stroke="#4A4F59" stroke-width="1.5"/><path d="M6 121l-5-5M6 139l-5 5" stroke="#5F6470" stroke-width="4" stroke-linecap="round"/>` },
    schroevendraaier: { w: 34, h: 150, px: 17, py: 7, svg: `<rect x="7" y="0" width="20" height="56" rx="8" fill="#C8323C" stroke="#9E2430" stroke-width="1.5"/><circle cx="17" cy="7" r="3.4" fill="${D}"/><path d="M12 17v32M17 17v32M22 17v32" stroke="#9E2430" stroke-width="2" stroke-linecap="round"/><rect x="11" y="55" width="12" height="9" rx="2" fill="#C9CED6" stroke="#8C939E"/><rect x="15" y="64" width="4" height="76" fill="#A9AFB8"/><path d="M14.5 140h5l-1.5 9h-2z" fill="#8C939E"/>` },
    zaag: { w: 170, h: 70, px: 23, py: 24, svg: `<path d="M44 14L166 24V50H44z" fill="#C9CED6" stroke="#8C939E" stroke-width="1.5"/><path d="${TANDEN}" fill="none" stroke="#8C939E" stroke-width="1.5" stroke-linejoin="round"/><path d="M60 22l90 7" stroke="#E6EAEF" stroke-width="2"/><path d="M4 8h42v54H4q-4 0-4-4V12q0-4 4-4z" fill="#B5793F" stroke="#7A4E2D" stroke-width="1.5"/><rect x="12" y="20" width="22" height="28" rx="7" fill="${D}"/><circle cx="40" cy="18" r="2" fill="#8C939E"/><circle cx="40" cy="52" r="2" fill="#8C939E"/>` },
    tang: { w: 60, h: 150, px: 30, py: 26, svg: `<path d="M15 4q-5 42 13 86" stroke="#2F7A6E" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M45 4q5 42-13 86" stroke="#C8323C" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M24 92l2 48 4 6 4-6 2-48z" fill="#A9AFB8" stroke="#6F7785" stroke-width="1.5" stroke-linejoin="round"/><path d="M30 100v40" stroke="#6F7785" stroke-width="1.2"/><circle cx="30" cy="92" r="7" fill="#8C939E" stroke="#5F6470" stroke-width="1.5"/><circle cx="30" cy="92" r="2.4" fill="#5F6470"/>` },
    steeksleutel: { w: 44, h: 168, px: 22, py: 9, svg: `<circle cx="22" cy="20" r="17" fill="#A9AFB8" stroke="#6F7785" stroke-width="1.5"/><rect x="15" y="0" width="14" height="20" rx="2" fill="${D}"/><rect x="16" y="32" width="12" height="108" rx="4" fill="#A9AFB8" stroke="#6F7785" stroke-width="1.5"/><path d="M19 46v80" stroke="#C9CED6" stroke-width="2" stroke-linecap="round"/><circle cx="22" cy="150" r="15" fill="#A9AFB8" stroke="#6F7785" stroke-width="1.5"/><circle cx="22" cy="150" r="7" fill="${D}"/>` },
    duimstok: { w: 40, h: 166, px: 20, py: 10, svg: `<rect x="10" y="4" width="24" height="158" rx="2" fill="#E0AE1E" stroke="#B8901A" stroke-width="1.5"/><rect x="6" y="2" width="24" height="158" rx="2" fill="#F2C230" stroke="#B8901A" stroke-width="1.5"/><circle cx="20" cy="10" r="3" fill="${D}"/><path d="M6 24h7M6 34h5M6 44h7M6 54h5M6 64h7M6 74h5M6 84h7M6 94h5M6 104h7M6 114h5M6 124h7M6 134h5M6 144h7" stroke="#3A3D46" stroke-width="1.4"/><circle cx="18" cy="152" r="2.4" fill="#B8862F"/>` },
    schaar: { w: 62, h: 132, px: 20, py: 11, svg: `<path d="M26 28L37 124l5-2L31 28z" fill="#C9CED6" stroke="#8C939E" stroke-width="1.5" stroke-linejoin="round"/><path d="M36 28L25 124l-5-2L31 28z" fill="#DDE1E6" stroke="#8C939E" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="18" r="10" fill="none" stroke="#2F4C8F" stroke-width="6"/><circle cx="42" cy="18" r="10" fill="none" stroke="#2F4C8F" stroke-width="6"/><circle cx="31" cy="48" r="3.2" fill="#6F7785"/>` },
    plakband: { w: 72, h: 72, px: 36, py: 24, svg: `<circle cx="36" cy="36" r="31" fill="#D9BE78" stroke="#B8862F" stroke-width="1.5"/><circle cx="36" cy="36" r="25" fill="none" stroke="#C9A85E" stroke-width="1"/><circle cx="36" cy="36" r="17" fill="#B5793F" stroke="#7A4E2D" stroke-width="1.5"/><circle cx="36" cy="36" r="13" fill="${D}"/><path d="M66 40l3 18-12 2z" fill="#E4CC8E" stroke="#B8862F" stroke-width="1.2"/>` },
    kwast: { w: 40, h: 150, px: 20, py: 9, svg: `<rect x="13" y="0" width="14" height="82" rx="7" fill="#B5793F" stroke="#7A4E2D" stroke-width="1.5"/><circle cx="20" cy="9" r="3.4" fill="${D}"/><rect x="8" y="78" width="24" height="20" rx="2" fill="#C9CED6" stroke="#8C939E" stroke-width="1.5"/><path d="M8 84h24M8 90h24" stroke="#A9AFB8"/><path d="M8 98h24l2 42q-14 7-28 0z" fill="#3A3D46"/><path d="M6 132q14 8 28 0l0 8q-14 7-28 0z" fill="#C8323C"/>` },
    waterpas: { w: 190, h: 40, px: 95, py: 11, svg: `<rect x="2" y="4" width="186" height="30" rx="4" fill="#E9B949" stroke="#B8862F" stroke-width="1.5"/><rect x="2" y="4" width="14" height="30" rx="3" fill="#3A3D46"/><rect x="174" y="4" width="14" height="30" rx="3" fill="#3A3D46"/><circle cx="95" cy="11" r="3.4" fill="${D}"/><rect x="118" y="12" width="40" height="14" rx="7" fill="#CDEFE0" stroke="#5E7F8C" stroke-width="1.5"/><path d="M131 12v14M145 12v14" stroke="#5E7F8C" stroke-width="1"/><circle class="bel" cx="138" cy="19" r="4.5" fill="#fff" stroke="#9FD3C7"/><rect x="40" y="14" width="34" height="10" rx="5" fill="#CDEFE0" stroke="#5E7F8C" stroke-width="1.2"/>` },
    boor: { w: 132, h: 110, px: 50, py: 8, svg: `<circle cx="50" cy="8" r="5" fill="none" stroke="#3A2A1E" stroke-width="2.5"/><path d="M50 13v2" stroke="#3A2A1E" stroke-width="2.5"/><rect x="18" y="14" width="80" height="34" rx="11" fill="#2E8B62" stroke="#1E5E42" stroke-width="1.5"/><rect x="20" y="16" width="30" height="30" rx="9" fill="#23252B"/><path d="M26 24h18M26 30h18M26 36h18" stroke="#45495A" stroke-width="1.6"/><rect x="96" y="20" width="14" height="22" rx="3" fill="#3A3D46" stroke="#23252B" stroke-width="1.5"/><path d="M99 22v18M103 22v18" stroke="#5F6470"/><rect x="110" y="27" width="20" height="8" rx="2" fill="#A9AFB8" stroke="#6F7785"/><path d="M112 31h16" stroke="#6F7785" stroke-dasharray="2 2"/><path d="M44 46h24l-5 46H48z" fill="#23252B" stroke="#1F2333" stroke-width="1.5" stroke-linejoin="round"/><rect x="62" y="50" width="8" height="13" rx="2" fill="#E9B949"/><rect x="30" y="90" width="52" height="18" rx="4" fill="#2E8B62" stroke="#1E5E42" stroke-width="1.5"/><rect x="36" y="95" width="12" height="4" rx="1" fill="#CDEFE0"/><rect x="51" y="95" width="5" height="4" rx="1" fill="#CDEFE0"/>` },
    verfroller: { w: 84, h: 130, px: 40, py: 7, svg: `<rect x="33" y="0" width="14" height="70" rx="7" fill="#C8323C" stroke="#9E2430" stroke-width="1.5"/><circle cx="40" cy="7" r="3.4" fill="${D}"/><path d="M36 18v44M44 18v44" stroke="#9E2430" stroke-width="1.5"/><path d="M40 70v8q0 6 6 6h22q6 0 6 6v12" fill="none" stroke="#A9AFB8" stroke-width="4" stroke-linecap="round"/><rect x="6" y="100" width="72" height="27" rx="11" fill="#FBF6E9" stroke="#C9B58A" stroke-width="1.5"/><path d="M12 107q30 4 60 0M12 114q30 4 60 0M12 121q30 4 60 0" stroke="#E9DFC4" stroke-width="1.5" fill="none"/><path d="M8 118q14 8 26-1q10 6 18 1" stroke="#2F4C8F" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>` },
    klem: { w: 70, h: 148, px: 14, py: 7, svg: `<rect x="9" y="0" width="10" height="146" rx="2" fill="#A9AFB8" stroke="#6F7785" stroke-width="1.5"/><circle cx="14" cy="7" r="3" fill="${D}"/><path d="M12 30v112" stroke="#C9CED6" stroke-width="1.5"/><path d="M14 16h44v14H14z" fill="#3A3D46" stroke="#23252B" stroke-width="1.5" stroke-linejoin="round"/><rect x="47" y="30" width="12" height="6" rx="1" fill="#C8323C"/><path d="M14 96h44v14H14z" fill="#3A3D46" stroke="#23252B" stroke-width="1.5" stroke-linejoin="round"/><rect x="49" y="58" width="8" height="38" fill="#C9CED6" stroke="#8C939E"/><path d="M49 64h8M49 70h8M49 76h8M49 82h8M49 88h8" stroke="#8C939E"/><rect x="46" y="52" width="14" height="6" rx="1" fill="#C8323C"/><rect x="44" y="110" width="18" height="34" rx="7" fill="#C8323C" stroke="#9E2430" stroke-width="1.5"/>` },
    beitel: { w: 30, h: 150, px: 15, py: 8, svg: `<rect x="7" y="0" width="16" height="64" rx="7" fill="#B5793F" stroke="#7A4E2D" stroke-width="1.5"/><circle cx="15" cy="8" r="3.4" fill="${D}"/><path d="M11 20v36M19 20v36" stroke="#9A6438" stroke-width="1.2"/><rect x="6" y="58" width="18" height="8" rx="2" fill="#C9A85E" stroke="#8C6A2A"/><path d="M11 66h8v66l3 14H8l3-14z" fill="#A9AFB8" stroke="#6F7785" stroke-width="1.5" stroke-linejoin="round"/><path d="M13 72v58" stroke="#DDE1E6" stroke-width="1.5"/>` },
    rolmaat: { w: 84, h: 80, px: 38, py: 8, svg: `<rect x="30" y="2" width="16" height="16" rx="2" fill="#3A3D46"/><circle cx="38" cy="8" r="3" fill="${D}"/><rect x="4" y="14" width="68" height="62" rx="14" fill="#E9B949" stroke="#B8862F" stroke-width="1.5"/><circle cx="38" cy="45" r="18" fill="#23252B"/><circle cx="38" cy="45" r="11" fill="#3A3D46"/><circle cx="38" cy="45" r="3" fill="#E9B949"/><rect x="64" y="61" width="16" height="10" rx="1" fill="#F2DDA0" stroke="#B8862F"/><path d="M67 61v10M71 61v4M75 61v10" stroke="#3A3D46"/><rect x="78" y="58" width="4" height="16" fill="#8C939E"/><rect x="10" y="20" width="22" height="8" rx="3" fill="#F6D27A" opacity=".7"/>` },
    ijzerzaag: { w: 170, h: 66, px: 92, py: 8, svg: `<circle cx="92" cy="8" r="5" fill="none" stroke="#3A2A1E" stroke-width="2.5"/><path d="M92 13v3" stroke="#3A2A1E" stroke-width="2.5"/><path d="M34 46V18h124v28" fill="none" stroke="#2F4C8F" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><rect x="34" y="42" width="124" height="6" fill="#C9CED6" stroke="#8C939E"/><path d="M36 48l3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4" fill="none" stroke="#8C939E" stroke-width="1.2"/><circle cx="158" cy="45" r="3" fill="#E9B949" stroke="#8C6A2A"/><path d="M8 32h28v28H16q-8 0-8-8z" fill="#C8323C" stroke="#9E2430" stroke-width="1.5" stroke-linejoin="round"/><rect x="14" y="40" width="14" height="12" rx="5" fill="${D}"/>` },
  };

  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = +(document.body.dataset.gat || 30), OFF = G / 2;
  const PAGINA = document.body.dataset.pagina || location.pathname;
  const KEY = 'gereedschap-v2';
  // dingen waar gereedschap nooit overheen mag hangen
  const HINDER = '.teaser-houder, .teaser, .nieuwtje, .doos, .sticker, .coulissen, .cl-prop, .cl-kaartje, .coulissen h2, h1, h2, h3, .briefje, .haak-rij .label, footer > *, .kop a, .paneel, .status, .plank, .tafel .som, .tafel .handnaam, .veld .kaart, .werkbank, .knoppen, .bericht, .klein, .uitleg, .bord, .legenda, .toetsen, .teller, .buffs .buff, .vlaai-knop, .melding:not([hidden]), .welkom, .dag, #uitslag > *, .opslaan-balk, main a, main button, .wrap > p';
  let opgeslagen = {};
  try { opgeslagen = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { opgeslagen = {}; }
  const bewaar = () => { try { localStorage.setItem(KEY, JSON.stringify(opgeslagen)); } catch (e) {} };

  const laag = document.createElement('div');
  laag.className = 'muurlaag'; laag.setAttribute('aria-hidden', 'true');
  laag.style.cssText = 'position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:3;';
  document.body.prepend(laag);
  const stijl = document.createElement('style');
  stijl.textContent = '.gs-sleept, .gs-sleept * { -webkit-user-select: none !important; user-select: none !important; cursor: grabbing !important; }';
  document.head.appendChild(stijl);

  const stukken = [];
  const actief = new Set();
  let laatste = 0, loopt = false;
  const snap = v => Math.round((v - OFF) / G) * G + OFF;
  const GRAAD = 180 / Math.PI;
  const breedte = () => document.documentElement.clientWidth;
  // sinds versie 0.6 is het gereedschap overal verborgen (.muurlaag staat uit): dan meet en bouwt dit script niets meer (scheelt rekenwerk)
  const verborgen = () => getComputedStyle(laag).display === 'none';
  const hoogte = () => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);

  function hindernissen() {
    const sx = window.scrollX, sy = window.scrollY, uit = [];
    document.querySelectorAll(HINDER).forEach(el => {
      if (laag.contains(el)) return;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      uit.push({ l: r.left + sx, t: r.top + sy, r: r.right + sx, b: r.bottom + sy });
    });
    return uit;
  }
  function kader(T, px, py) { return { l: px - T.px, t: py - T.py, r: px - T.px + T.w, b: py - T.py + T.h }; }
  function botst(k, lijst, marge) { return lijst.some(h => k.l < h.r + marge && k.r > h.l - marge && k.t < h.b + marge && k.b > h.t - marge); }
  function past(T, px, py, lijst, zelf) {
    const k = kader(T, px, py);
    if (k.l < 2 || k.r > breedte() - 2 || k.t < 2) return false;
    if (botst(k, lijst, 8)) return false;
    return !stukken.some(s => s !== zelf && botst(k, [kader(s.T, s.px, s.py)], 4));
  }
  // zoek het dichtstbijzijnde vrije gaatje rond (x, y)
  function vrijGaatje(T, x, y, zelf, lijst) {
    x = snap(x); y = snap(y);
    if (past(T, x, y, lijst, zelf)) return [x, y];
    for (let ring = 1; ring <= 14; ring++) {
      let beste = null, bd = Infinity;
      for (let dx = -ring; dx <= ring; dx++) for (let dy = -ring; dy <= ring; dy++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== ring) continue;
        const cx = x + dx * G, cy = y + dy * G, d = dx * dx + dy * dy;
        if (d < bd && past(T, cx, cy, lijst, zelf)) { beste = [cx, cy]; bd = d; }
      }
      if (beste) return beste;
    }
    return null;
  }

  function bouw() {
    if (verborgen()) { laag.innerHTML = ''; stukken.length = 0; actief.clear(); return; }
    laag.innerHTML = ''; stukken.length = 0; actief.clear();
    laag.style.height = hoogte() + 'px';
    const lijst = hindernissen(), W = breedte(), midden = W / 2;
    const bewaard = opgeslagen[PAGINA] || {};
    const orde = z => (z.classList.contains('verspreid') ? 2 : z.classList.contains('zijkant') ? 1 : 0);
    const zones = Array.from(document.querySelectorAll('.rek[data-gereedschap]')).sort((p, q) => orde(p) - orde(q));
    zones.forEach(zone => {
      const r = zone.getBoundingClientRect();
      if (r.width < 40 || r.height < 40) return;
      const bx = r.left + window.scrollX, by = r.top + window.scrollY;
      const ids = (zone.dataset.gereedschap || '').split(',').map(s => s.trim()).filter(id => GEREEDSCHAP[id]);
      if (zone.classList.contains('verspreid')) {
        // los over de hele pagina: zoek per stuk een vrij plekje, zo ver mogelijk van de rest
        for (const id of ids) {
          if (stukken.some(s => s.id === id)) continue;
          const T = GEREEDSCHAP[id], b = bewaard[id];
          let plek = null;
          if (b) { const px = snap(midden + b[0]), py = snap(b[1]); if (past(T, px, py, lijst, null)) plek = [px, py]; }
          if (!plek) {
            let zaad = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7) || 7, beste = -1;
            const rnd = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
            for (let k = 0; k < 140; k++) {
              const px = snap(bx + 16 + rnd() * Math.max(0, r.width - 32 - T.w) + T.px), py = snap(by + 16 + rnd() * Math.max(0, r.height - 32 - T.h) + T.py);
              if (!past(T, px, py, lijst, null)) continue;
              const afstand = stukken.length ? Math.min(...stukken.map(s => Math.hypot(s.px - px, (s.py - py) * 1.3))) : 1e6;
              if (afstand > beste) { beste = afstand; plek = [px, py]; }
            }
            if (!plek || beste < 90) continue;
          }
          maakStuk(id, T, plek[0], plek[1]);
        }
        return;
      }
      let x = 12, y = 14, rij = 0;
      for (const id of ids) {
        if (stukken.some(s => s.id === id)) continue;
        const T = GEREEDSCHAP[id];
        let plek = null;
        const b = bewaard[id];
        if (b) { const px = snap(midden + b[0]), py = snap(b[1]); if (past(T, px, py, lijst, null)) plek = [px, py]; }
        if (!plek) {
          if (x + T.w > r.width - 8) { x = 12; y += rij + 34; rij = 0; }
          if (y + T.h > r.height) continue;
          const px = snap(bx + x + T.px), py = snap(by + y + T.py);
          x += T.w + 26; rij = Math.max(rij, T.h);
          plek = past(T, px, py, lijst, null) ? [px, py] : vrijGaatje(T, px, py, null, lijst);
          if (!plek) continue;
        }
        maakStuk(id, T, plek[0], plek[1]);
      }
    });
    if (!begroet && !reduce && stukken.length && window.name !== 'voorbeeld') { begroet = true; stukken.forEach((s, i) => setTimeout(() => duw(s, (i % 2 ? 1 : -1) * (14 + Math.random() * 14)), 300 + i * 110)); }
  }
  let begroet = false;

  function maakStuk(id, T, px, py) {
    const haak = document.createElement('span'); haak.className = 'gs-haak';
    const el = document.createElement('div'); el.className = 'gs gs-' + id;
    el.style.width = T.w + 'px'; el.style.height = T.h + 'px';
    el.style.transformOrigin = T.px + 'px ' + T.py + 'px';
    el.innerHTML = `<svg viewBox="0 0 ${T.w} ${T.h}" width="${T.w}" height="${T.h}" aria-hidden="true" focusable="false">${T.svg}</svg>`;
    laag.appendChild(el); laag.appendChild(haak);
    const s = { id, T, el, haak, px, py, a: 0, v: 0, sleep: false, bel: el.querySelector('.bel'), vorig: [px, py] };
    zet(s); stukken.push(s);

    el.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || s.sleep || reduce) return;
      const nu = performance.now();
      if (nu - (s.laatsteDuw || 0) < 150 || Math.abs(s.v) > 300) return;
      s.laatsteDuw = nu;
      const mx = e.movementX || (e.clientX - pivotScherm(s).x) / 4;
      duw(s, (mx > 0 ? -1 : 1) * (14 + Math.min(1, Math.abs(mx) / 25) * 30));
    });
    el.addEventListener('mousedown', e => e.preventDefault());
    el.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const p = pivotScherm(s);
      s.start = { x: e.clientX, y: e.clientY, dx: e.clientX - p.x, dy: e.clientY - p.y, t: e.pointerType };
      s.bewogen = false;
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') { el.setPointerCapture(e.pointerId); e.preventDefault(); }
    });
    el.addEventListener('pointermove', e => {
      if (!s.start || s.start.t === 'touch') return;
      if (!s.bewogen && Math.hypot(e.clientX - s.start.x, e.clientY - s.start.y) < 5) return;
      if (!s.bewogen) { s.bewogen = true; s.sleep = true; s.vorig = [s.px, s.py]; el.classList.add('sleept'); haak.style.opacity = '0'; document.documentElement.classList.add('gs-sleept'); const sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges(); }
      const W = breedte(), H = hoogte();
      const nx = Math.min(W - (T.w - T.px), Math.max(T.px, e.clientX + window.scrollX - s.start.dx));
      const ny = Math.min(H - (T.h - T.py), Math.max(T.py, e.clientY + window.scrollY - s.start.dy));
      if (!reduce) s.v += (nx - s.px) * 7 * Math.cos(s.a / GRAAD) - (ny - s.py) * 7 * Math.sin(s.a / GRAAD);
      s.px = nx; s.py = ny; zet(s); start(s);
    });
    const los = e => {
      if (!s.start) return;
      if (!s.bewogen) {
        s.laatsteDuw = performance.now();
        // zwaait hij al, dan geeft een klik extra vaart in dezelfde richting, zoals een schommel aanduwen
        const richting = Math.abs(s.v) > 30 ? Math.sign(s.v) : (e.clientX > pivotScherm(s).x ? 1 : -1);
        duw(s, richting * (Math.abs(s.v) > 30 ? 320 : 160));
      } else {
        const lijst = hindernissen();
        const plek = vrijGaatje(T, s.px, s.py, s, lijst) || s.vorig;
        s.px = plek[0]; s.py = plek[1];
        s.sleep = false; el.classList.remove('sleept'); haak.style.opacity = ''; document.documentElement.classList.remove('gs-sleept');
        zet(s); start(s);
        opgeslagen[PAGINA] = opgeslagen[PAGINA] || {};
        opgeslagen[PAGINA][id] = [Math.round(s.px - breedte() / 2), Math.round(s.py)];
        bewaar();
      }
      s.start = null;
    };
    el.addEventListener('pointerup', los);
    el.addEventListener('pointercancel', () => { s.start = null; document.documentElement.classList.remove('gs-sleept'); if (s.sleep) { s.sleep = false; el.classList.remove('sleept'); haak.style.opacity = ''; s.px = s.vorig[0]; s.py = s.vorig[1]; zet(s); } });
  }

  function pivotScherm(s) { return { x: s.px - window.scrollX, y: s.py - window.scrollY }; }
  function zet(s) {
    s.el.style.left = (s.px - s.T.px) + 'px';
    s.el.style.top = (s.py - s.T.py) + 'px';
    s.el.style.transform = 'rotate(' + s.a.toFixed(2) + 'deg)';
    s.haak.style.left = s.px + 'px'; s.haak.style.top = s.py + 'px';
    if (s.bel) s.bel.setAttribute('cx', (138 - Math.max(-13, Math.min(13, s.a * 1.6))).toFixed(1));
  }
  function duw(s, v) { if (reduce) return; s.v = Math.max(-2400, Math.min(2400, s.v + v)); start(s); }
  function start(s) { actief.add(s); if (!loopt) { loopt = true; laatste = performance.now(); requestAnimationFrame(tik); } }
  function tik(t) {
    const dt = Math.min(0.04, (t - laatste) / 1000); laatste = t;
    for (const s of actief) {
      if (!reduce) {
        // slinger: zwaartekracht trekt naar beneden, demping laat hem rustig uitzwaaien
        const stappen = 4, h = dt / stappen;
        for (let i = 0; i < stappen; i++) { s.v += (-38 * GRAAD * Math.sin(s.a / GRAAD) - 1.3 * s.v) * h; s.a += s.v * h; }
        s.a = ((s.a + 180) % 360 + 360) % 360 - 180;   // na een rondje over de kop weer netjes tussen -180 en 180
      }
      zet(s);
      if (!s.sleep && Math.abs(s.a) < 0.05 && Math.abs(s.v) < 0.08) { s.a = 0; s.v = 0; zet(s); actief.delete(s); }
    }
    if (actief.size) requestAnimationFrame(tik); else loopt = false;
  }
  // als de pagina verandert (bijvoorbeeld een nieuw paneel), schuift gereedschap opzij
  function ruimOp() {
    if (verborgen()) return;
    laag.style.height = hoogte() + 'px';
    const lijst = hindernissen();
    for (const s of stukken) {
      if (s.sleep) continue;
      if (!botst(kader(s.T, s.px, s.py), lijst, 4)) continue;
      const plek = vrijGaatje(s.T, s.px, s.py, s, lijst);
      if (plek) { s.px = plek[0]; s.py = plek[1]; zet(s); duw(s, 40); }
      else { s.el.style.display = 'none'; s.haak.style.display = 'none'; }
    }
  }
  setInterval(ruimOp, 1500);

  let wachtR = null, oudeB = window.innerWidth;   // innerWidth: dit vraagt geen nieuwe opmaak van de pagina bij het laden
  window.addEventListener('resize', () => { if (window.innerWidth === oudeB) return; oudeB = window.innerWidth; clearTimeout(wachtR); wachtR = setTimeout(bouw, 200); });
  window.gereedschapBouw = () => bouw();
  window.gereedschapTerug = () => { delete opgeslagen[PAGINA]; bewaar(); bouw(); stukken.forEach(s => duw(s, (Math.random() - .5) * 60)); };
  bouw();
  window.addEventListener('load', bouw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(bouw);
})();

})();
;(function () {
(function () {
  // Veerkrachtige hover-animaties. Elke keer dat je muis een element raakt, krijgt het
  // meteen een zetje. Een veer brengt het daarna altijd rustig terug naar zijn plek.
  // Er wordt nooit een animatie opnieuw gestart, dus het blijft vloeiend, ook als je
  // snel heen en weer gaat of op het randje blijft hangen.
  const SOORTEN = [
    // [selector, soort]
    ['.stempel', 'stempel'],
    ['.label', 'zwaai'],
    ['.briefje', 'zwaai'],
    ['.tape', 'wiebel'],
    ['.sticker', 'wiebel'],
    ['.cl-kaartje', 'zwaai'],
    ['h2 > span', 'wiebel'],
    ['.versie', 'wiebel'],
    ['.legenda li', 'hop'],
    ['.dag b', 'hop'],
  ];
  // veren per soort: k = stijfheid, d = demping, max = grootste uitslag
  const VEER = {
    wiebel: { a: { k: 90, d: 7, max: 4, duw: 70 }, y: { k: 160, d: 13, max: 5, duw: 90 } },
    zwaai: { a: { k: 26, d: 2.4, max: 5, duw: 34 } },
    hop: { a: { k: 120, d: 9, max: 5, duw: 60 }, y: { k: 170, d: 12, max: 6, duw: 120 } },
    stempel: { a: { k: 130, d: 9, max: 9, duw: 120 }, s: { k: 220, d: 14, max: 0.16, duw: 3 } },
    icoon: { a: { k: 110, d: 8, max: 7, duw: 80 }, y: { k: 150, d: 11, max: 7, duw: 130 } },
  };
  const KIES = SOORTEN.map(s => s[0]).join(', ');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const staat = new WeakMap();
  const actief = new Set();
  let loopt = false, laatste = 0;

  function soortVan(el) { for (const [sel, s] of SOORTEN) if (el.matches(sel)) return s; return null; }
  function st(el, soort) {
    let s = staat.get(el);
    if (!s) { s = { el, soort, a: 0, va: 0, y: 0, vy: 0, s: 0, vs: 0, rust: 0 }; staat.set(el, s); }
    return s;
  }
  function zet(s) {
    if (Math.abs(s.a) < 0.01 && Math.abs(s.y) < 0.01 && Math.abs(s.s) < 0.0005) { s.el.style.transform = ''; return; }
    // var(--kantel,): de sticker op de homepage kantelt mee met de muis (stickerKijkt in home_v6); bij de rest is dat leeg
    s.el.style.transform = `var(--kantel,) translateY(${s.y.toFixed(2)}px) rotate(calc(var(--r, 0deg) + ${s.a.toFixed(3)}deg)) scale(${(1 + s.s).toFixed(4)})`;
  }
  function duw(el, soort, richting, kracht) {
    const s = st(el, soort), V = VEER[soort];
    kracht = kracht == null ? 1 : kracht;
    if (V.a) s.va += richting * V.a.duw * kracht;
    if (V.y) s.vy -= V.y.duw * kracht;
    if (V.s) s.vs += V.s.duw * kracht;
    actief.add(s);
    if (!loopt) { loopt = true; laatste = performance.now(); requestAnimationFrame(tik); }
  }
  const klem = (v, m) => Math.max(-m, Math.min(m, v));
  function stap(x, v, V, dt) { v += (-V.k * x - V.d * v) * dt; x += v * dt; if (Math.abs(x) > V.max) { x = klem(x, V.max); v *= 0.5; } return [x, v]; }
  function tik(t) {
    const dt = Math.min(0.033, (t - laatste) / 1000); laatste = t;
    for (const s of actief) {
      const V = VEER[s.soort];
      if (V.a) [s.a, s.va] = stap(s.a, s.va, V.a, dt);
      if (V.y) [s.y, s.vy] = stap(s.y, s.vy, V.y, dt);
      if (V.s) [s.s, s.vs] = stap(s.s, s.vs, V.s, dt);
      zet(s);
      if (Math.abs(s.a) + Math.abs(s.va) / 20 < 0.02 && Math.abs(s.y) + Math.abs(s.vy) / 20 < 0.02 && Math.abs(s.s) + Math.abs(s.vs) / 20 < 0.0008) {
        s.a = s.va = s.y = s.vy = s.s = s.vs = 0; zet(s); actief.delete(s);
      }
    }
    if (actief.size) requestAnimationFrame(tik); else loopt = false;
  }

  document.addEventListener('pointerover', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest(KIES);
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    const soort = soortVan(el); if (!soort) return;
    const s = st(el, soort), nu = performance.now();
    if (nu - s.rust < 120) return;   // tegen haperen op het randje
    s.rust = nu;
    const mx = e.movementX || 0;
    const kracht = 0.55 + Math.min(1, Math.abs(mx) / 30) * 0.65;   // snel langs = iets meer zwaai
    duw(el, soort, mx >= 0 ? -1 : 1, kracht);
    if (soort === 'zwaai') { const ic = el.querySelector('.label-icoon svg'); if (ic) duw(ic, 'icoon', mx >= 0 ? 1 : -1, kracht); }
  });

  // binnenkomst: labels zwaaien even als de pagina opent
  if (window.name !== 'voorbeeld') document.querySelectorAll('.label').forEach((l, i) => setTimeout(() => { if (l.offsetParent !== null) duw(l, 'zwaai', i % 2 ? 1 : -1, 1.6); }, 250 + i * 160));   // alleen labels die je ziet (op de homepage zijn ze sinds 0.6 tegels)
})();

})();
;(function () {
(function () {
  // HEBBEDINGEN: de sticker rechtsboven en het theater Uit de coulissen (de rekwisieten van Rubens rollen) op de homepage.
  // Dit script bouwt alles zelf op, zodat de werkplaats het kan bijwerken zonder je labels aan te raken.
  if (document.querySelector('.coulissen')) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = '#1E3263';

  // ---------- geluid (alleen na een klik)
  let audio = null;
  function toon(f, start, duur, type, vol, naar) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + (start || 0);
      o.type = type || 'square'; o.frequency.setValueAtTime(f, t);
      if (naar) o.frequency.exponentialRampToValueAtTime(naar, t + duur);
      v.gain.setValueAtTime(vol || 0.04, t); v.gain.exponentialRampToValueAtTime(0.0001, t + duur);
      o.connect(v); v.connect(audio.destination); o.start(t); o.stop(t + duur + 0.03);
    } catch (e) {}
  }

  // ---------- stijl
  const stijl = document.createElement('style');
  stijl.id = 'hebbedingen-stijl';
  stijl.textContent = `
  .held { position: relative; }
  .sticker { position: absolute; z-index: 4; left: 0; top: 0; width: 120px; visibility: hidden; height: auto; --r: 5deg; transform: rotate(var(--r)); cursor: pointer; -webkit-user-select: none; user-select: none; -webkit-user-drag: none; }
  .sticker-ballon { position: absolute; z-index: 5; transform: translateX(-50%); background: var(--papier, #FBF6E9); color: var(--inkt, #1F2333); font-weight: 700; padding: .4rem .7rem; border-radius: 10px; box-shadow: 0 3px 0 rgba(0,0,0,.28); font-size: .95rem; pointer-events: none; white-space: nowrap; }
  .sticker-ballon::after { content: ""; position: absolute; left: 50%; top: -6px; width: 12px; height: 12px; background: inherit; transform: translateX(-50%) rotate(45deg); }
  /* minder ruimte tussen het briefje en de kaarten */
  .held { margin-bottom: .6rem; }
  .rek-held { min-height: 11rem; }
  .haak-rij { padding-top: 2rem; gap: 3.2rem 1.8rem; }
  /* kaarten: elk een eigen kleur, een gekleurde kop met het icoon en een echte speelknop */
  .haak-rij .label { --kk: #C8323C; --kd: #8E1F28; }
  .haak-rij .label:not(.leeg) { filter: drop-shadow(0 6px 0 rgba(0,0,0,.28)); }
  .haak-rij .label:nth-child(6n+2) { --kk: #2F8BD6; --kd: #1E5E9A; }
  .haak-rij .label:nth-child(6n+3) { --kk: #E9A23B; --kd: #A86A1A; }
  .haak-rij .label:nth-child(6n+4) { --kk: #2E8B62; --kd: #1E5E42; }
  .haak-rij .label:nth-child(6n+5) { --kk: #7A4E9A; --kd: #523268; }
  .haak-rij .label:nth-child(6n+6) { --kk: #E8577A; --kd: #A8304E; }
  .haak-rij .label:not(.leeg) .label-kaart { display: flow-root; padding: 2.4rem 1.3rem 1.3rem; background: linear-gradient(var(--kk) 0, var(--kk) 6.6rem, var(--manila) 6.6rem); transition: transform .18s ease; }
  .haak-rij .label:not(.leeg) .label-kaart::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 6.6rem; background: repeating-linear-gradient(135deg, rgba(255,255,255,.13) 0 12px, transparent 12px 24px), radial-gradient(circle at 20% 110%, rgba(0,0,0,.18), transparent 60%); pointer-events: none; }
  .haak-rij .label:not(.leeg) .label-icoon { position: relative; z-index: 1; width: 5.2rem; height: 5.2rem; margin: 0 auto -.6rem; padding: .55rem; background: #FBF6E9; border-radius: 50%; box-shadow: 0 0 0 4px var(--kd), 0 5px 0 4px rgba(0,0,0,.25); }
  .haak-rij .label:not(.leeg) .soort { position: relative; z-index: 1; margin-top: 1.6rem; text-transform: uppercase; letter-spacing: .08em; font-size: .78rem; font-weight: 800; color: var(--kd); }
  .haak-rij .label:not(.leeg) .naam { color: var(--inkt); font-size: 1.85rem; }
  .haak-rij .label:not(.leeg) .doe { display: inline-flex; align-items: center; gap: .45rem; text-decoration: none; background: var(--kk); color: #fff; padding: .45rem .95rem; border-radius: 999px; box-shadow: 0 3px 0 var(--kd); font-weight: 800; }
  .haak-rij .label:not(.leeg) .doe::after { content: ""; width: 0; height: 0; border-left: .5rem solid #fff; border-top: .32rem solid transparent; border-bottom: .32rem solid transparent; }
  .haak-rij .label:not(.leeg) .label-kaart:hover .doe, .haak-rij .label:not(.leeg) .label-kaart:focus-visible .doe { background: var(--kd); }
  .haak-rij .label:not(.leeg) .label-kaart:hover .label-icoon { animation: kaartIcoon .5s ease; }
  @keyframes kaartIcoon { 30% { transform: rotate(-8deg) scale(1.08); } 60% { transform: rotate(6deg) scale(1.04); } }
  .haak-rij .label:not(.leeg) .label-kaart:focus-visible { outline: 3px solid var(--munt, #E9B949); outline-offset: -6px; }
  .haak-rij .label .stempel { background: #FBF6E9; }
  @media (prefers-reduced-motion: reduce) { .haak-rij .label:not(.leeg) .label-kaart:hover .label-icoon { animation: none; } }
  .rek.verspreid { position: absolute; left: 0; top: 0; width: 100%; pointer-events: none; z-index: 0; }
  @media (max-width: 640px) { .sticker-ballon { font-size: .82rem; } }
  `;
  document.head.appendChild(stijl);

  // ---------- de sticker
  const held = document.querySelector('.held') || document.body;
  if (!document.querySelector('.sticker')) {
    const img = document.createElement('img');
    img.className = 'sticker'; img.src = 'ruben-sticker.webp'; img.alt = 'Ruben'; img.width = 380; img.height = 511; img.draggable = false;
    img.addEventListener('error', () => img.remove());
    held.prepend(img);
    // de sticker plakt net op het eind van de onderste tape van het logo
    const plaats = () => {
      const tapes = [...document.querySelectorAll('.held h1 .tape')];
      const hr = held.getBoundingClientRect(), vw = document.documentElement.clientWidth;
      if (!tapes.length) { img.style.left = (hr.width - 130) + 'px'; img.style.visibility = 'visible'; return; }
      let rechts = 0, boven = Infinity;
      tapes.forEach(t => { const r = t.getBoundingClientRect(); rechts = Math.max(rechts, r.right); boven = Math.min(boven, r.top); });
      const fs = parseFloat(getComputedStyle(tapes[tapes.length - 1]).fontSize) || 40;
      // zo groot als past: liefst ruim twee keer de letterhoogte, nooit over de letters en nooit buiten beeld
      const ruimte = vw - 8 - (rechts - fs * 0.1);
      const w = Math.round(Math.max(52, Math.min(180, fs * 2.05, ruimte / 1.12)));
      let links = rechts - hr.left - fs * 0.1;
      if (hr.left + links + w * 1.12 > vw - 4) links = vw - 4 - w * 1.12 - hr.left;
      img.style.width = w + 'px'; img.style.left = Math.round(links) + 'px'; img.style.top = Math.round(boven - hr.top - fs * 0.3) + 'px';
      img.style.visibility = 'visible';
    };
    plaats();
    window.addEventListener('resize', plaats);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { plaats(); if (window.gereedschapBouw) window.gereedschapBouw(); });
    img.addEventListener('load', plaats);
    const ZINNEN = ['Hoi! Ik ben Ruben.', 'Welkom in mijn rommelhoekje!', 'Niet zo hard prikken, ik plak er net.', 'Speel je een potje mee?'];
    let z = 0, ballon = null;
    img.addEventListener('click', () => {
      if (!reduce && img.animate) img.animate([{ transform: 'rotate(var(--r)) scale(1)' }, { transform: 'rotate(-3deg) scale(1.08)' }, { transform: 'rotate(var(--r)) scale(1)' }], { duration: 500, easing: 'cubic-bezier(.3,1.6,.5,1)' });
      if (ballon) ballon.remove();
      ballon = document.createElement('div'); ballon.className = 'sticker-ballon'; ballon.textContent = ZINNEN[z++ % ZINNEN.length];
      ballon.style.left = (img.offsetLeft + img.offsetWidth / 2) + 'px'; ballon.style.top = (img.offsetTop + img.offsetHeight + 8) + 'px';
      held.appendChild(ballon);
      const b = ballon; setTimeout(() => { if (b === ballon) { b.remove(); ballon = null; } }, 2600);
      toon(660, 0, 0.1, 'triangle', 0.04); toon(880, 0.08, 0.14, 'triangle', 0.04);
    });
  }

  // ==== COULISSEN begin: een klein theater met de rekwisieten van Rubens rollen (staat onderaan de homepage).
  // Het doek gaat open als het theater in beeld komt, de spot volgt wat je aanwijst, en een tik is een kort optreden.
  // Wie alle rollen liet optreden, krijgt een slotapplaus (een verborgen grapje: nergens noemen op de site).
  // Animaties alleen met transform en opacity; geluid pas na een aanraking; bij minder beweging geen doek en geen spot.
  (function () {
    'use strict';
    if (document.querySelector('.coulissen')) return;

    // ---------- de rollen. Een nieuwe rol: een regel hieronder, een tekening in SVG (met hetzelfde id) en een nummertje in DOEN
    // (zonder nummertje doet hij een hupje met glinsters) en eventueel iets kleins in RUST. Zie CLAUDE.md, "Uit de coulissen".
    //   id      de naam van de tekening (SVG) en het nummertje (DOEN, RUST)
    //   wat     het rekwisiet, op de gaffertape;  naam: de naam van de rol;  rol: wat voor rol (mag leeg);  show: de voorstelling
    //   kleur   de kleur van het kaartje;  b: hoe breed de tekening is op een computer (px)
    //   zinnen  wat hij zegt bij een optreden (om de beurt). Eigen zinnen, geen teksten uit de voorstellingen.
    const PROPS = [
      { id: 'staf', wat: 'Staf', naam: 'Juan Martinez', rol: 'Fiesta de los Muertos', show: 'Toverland Halloween Nights', kleur: '#C2561A', b: 56,
        zinnen: ['¡Olé! Mijn botten dansen vanzelf.', 'Ik ben niet mager, ik ben gewoon bot.', 'Muziek! Ik heb geen oren, maar ik voel het.'] },
      { id: 'kroon', wat: 'Kroon', naam: 'Caspian Darius', rol: 'De God van Chaos', show: 'Graywood en de Geheime Goden van Ostarus en Gifgroeve', kleur: '#23704F', b: 94,
        zinnen: ['Orde? Nooit van gehoord.', 'Ik heb je sokken door elkaar gegooid. Graag gedaan.', 'Chaos is gewoon creatief opruimen.'] },
      { id: 'klembord', wat: 'Klembord', naam: 'Dokter de Groot', rol: 'Kliniek Rozenveld', show: 'Graywood en de Geheime Goden van Ostarus', kleur: '#2F6FB5', b: 76,
        zinnen: ['Zeg eens aaa.', 'Even uw pols voelen. Hij doet het nog.', 'Ik schrijf u twee koekjes voor.'] },
      { id: 'sigaar', wat: 'Sigaar', naam: 'Winston Darius', rol: '', show: 'Graywood en de Geheime Goden van Ostarus', kleur: '#6B4A2A', b: 90,
        zinnen: ['Ah. Rookringen van stand.', 'Een Darius haast zich nooit.', 'Zet het maar op mijn rekening.'] },
      { id: 'stok', wat: 'Stok', naam: 'Erik Jacobs', rol: '', show: 'De Bokkenrijders', kleur: '#5C3A21', b: 38,
        zinnen: ['Tik, tik. Wie klopt daar zo laat?', 'Mijn bok staat buiten te wachten.', 'Ik ga nooit zonder stok de deur uit. Of zonder bok.'] },
      { id: 'kaarten', wat: 'Kaarten', naam: 'Roeter', rol: '', show: 'Wonderland', kleur: '#C8323C', b: 84,
        zinnen: ['Ruiten troef!', 'Wie schudt, die blijft.', 'Ik ben geen kaart. Ik ben een kaartje met karakter.'] },
      { id: 'hoed', wat: 'Hoed', naam: 'Hans Herzschlag', rol: 'Schlagerzanger', show: 'Voor feesten en partijen', kleur: '#B83C70', b: 88,
        zinnen: ['Eins, zwei, drei... iedereen meezingen!', 'Mijn hart klopt in driekwartsmaat.', 'Nog één refreintje. Of tien.'] },
      { id: 'bril', wat: 'Bril', naam: 'Callum', rol: '', show: 'Moonside', kleur: '#231A26', b: 86,
        zinnen: ['Ik zie alles. Vooral de bar.', 'Maanbril op, feestje aan.', 'Moonside gaat pas open als de maan op is.'] },
      { id: 'jas', wat: 'Jas', naam: 'Dorian Verstronden', rol: 'De zonde van luiheid', show: 'De Zonden van Groenhorst', kleur: '#8E1F28', b: 86,
        zinnen: ['Vijf minuutjes nog...', 'Luiheid is een talent. Ik oefen alleen nooit.', 'Doe het licht maar uit, ik speel liggend.'] },
    ];

    // ---------- de tekeningen (eigen tekeningen van gewone voorwerpen). De onderkant van elke tekening staat op de tafel.
    // Groepjes met een klasse (cl-...) bewegen in de nummertjes hieronder; ids beginnen met cl- en de afkorting van het rekwisiet.
    const GLIM = '<path class="cl-glim" d="M0-7L1.5-1.5 7 0 1.5 1.5 0 7-1.5 1.5-7 0-1.5-1.5Z" fill="#fff" opacity="0"/>';
    const glimOp = (x, y) => `<g transform="translate(${x} ${y})">${GLIM}</g>`;
    const ruit = (x, y, s) => `M${x} ${y - s}L${x + s * 0.75} ${y}L${x} ${y + s}L${x - s * 0.75} ${y}Z`;
    const bloem = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#D9661A"/><circle r="${r - 0.6}" fill="none" stroke="#F6A12E" stroke-width="2.2" stroke-dasharray="2.1 1.5"/><circle r="${(r * 0.6).toFixed(1)}" fill="#F6B73C"/><circle r="${(r * 0.28).toFixed(1)}" fill="#A8460C"/></g>`;
    const krul = (x, rechts) => { const s = rechts ? -1 : 1; return `M${x} 97` + `q${-5 * s} 4.5 0 9.5q${5 * s} 4.5 0 9.5`.repeat(2); };
    const kaart = (cls, hoek, waarde, pips) => `<g transform="rotate(${hoek} 65 116)"><g class="${cls}">
        <g class="cl-voor"><rect x="43" y="50" width="44" height="64" rx="5" fill="url(#cl-ka-pap)" stroke="#8C939E" stroke-width="1.2"/>
          <text x="47" y="61" font-family="system-ui, sans-serif" font-weight="800" font-size="10" fill="#C8323C">${waarde}</text><path d="${ruit(49.6, 66.5, 2.6)}" fill="#C8323C"/>
          <g transform="rotate(180 65 82)"><text x="47" y="61" font-family="system-ui, sans-serif" font-weight="800" font-size="10" fill="#C8323C">${waarde}</text><path d="${ruit(49.6, 66.5, 2.6)}" fill="#C8323C"/></g>
          <g fill="#C8323C">${pips.map(([x, y, s]) => `<path d="${ruit(x, y, s || 4.2)}"/>`).join('')}</g></g>
        <g class="cl-rug" opacity="0"><rect x="43" y="50" width="44" height="64" rx="5" fill="#FBF6E9" stroke="#8C939E" stroke-width="1.2"/><rect x="46" y="53" width="38" height="58" rx="3" fill="url(#cl-ka-ruit)"/><path d="${ruit(65, 82, 9)}" fill="#FBF6E9" stroke="#8E1F28"/></g></g></g>`;

    const SVG = {
      // Juan Martinez: een versierde schedel op een staf, met linten en goudsbloemen
      staf: `<svg viewBox="0 0 90 260" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="cl-st-bot" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FFFEF8"/><stop offset=".55" stop-color="#F0E4C8"/><stop offset="1" stop-color="#C4AE84"/></radialGradient>
          <linearGradient id="cl-st-hout" x1="0" x2="1"><stop offset="0" stop-color="#2A1A0E"/><stop offset=".4" stop-color="#7A4E2D"/><stop offset=".65" stop-color="#5C3A21"/><stop offset="1" stop-color="#22140A"/></linearGradient>
          <linearGradient id="cl-st-goud" x1="0" x2="1"><stop offset="0" stop-color="#8A6420"/><stop offset=".4" stop-color="#F2D58A"/><stop offset=".7" stop-color="#C99A2E"/><stop offset="1" stop-color="#6B4A12"/></linearGradient>
          <radialGradient id="cl-st-gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE29A"/><stop offset=".45" stop-color="#FF8A2A" stop-opacity=".75"/><stop offset="1" stop-color="#FF6A00" stop-opacity="0"/></radialGradient>
        </defs>
        <path d="M21 251q24-9 48 0v4q-24 8-48 0z" fill="url(#cl-st-hout)" stroke="#1E120A" stroke-width="1.4"/><ellipse cx="45" cy="251" rx="24" ry="4.2" fill="#8E6038"/>
        <rect x="38.5" y="236" width="13" height="16" rx="2.5" fill="url(#cl-st-goud)" stroke="#6B4A12"/>
        <rect x="41" y="68" width="8" height="176" rx="3" fill="url(#cl-st-hout)" stroke="#1E120A" stroke-width="1.2"/>
        <g stroke="#1E120A" stroke-width="1" opacity=".5">${[86, 98, 110, 134, 146, 158, 170, 196, 208, 220].map(y => `<path d="M41 ${y}l8-5"/>`).join('')}</g>
        <path d="M43 74v164" stroke="#C08A5C" stroke-width=".9" opacity=".6"/>
        <rect x="39.5" y="122" width="11" height="6" rx="2" fill="url(#cl-st-goud)" stroke="#6B4A12" stroke-width=".8"/><rect x="39.5" y="184" width="11" height="6" rx="2" fill="url(#cl-st-goud)" stroke="#6B4A12" stroke-width=".8"/>
        <g class="cl-linten" fill="none" stroke-linecap="round">
          <path d="M43 79C31 96 41 110 30 126" stroke="#2FB7A8" stroke-width="2.8"/><path d="M47 79C59 96 49 110 60 128" stroke="#8E52C4" stroke-width="2.8"/>
          <path d="M42 78C34 92 44 104 35 118S33 134 29 146" stroke="#E8577A" stroke-width="3.6"/><path d="M48 78C56 92 46 104 55 118S57 132 61 142" stroke="#F08A24" stroke-width="3.6"/>
        </g>
        <g fill="#3E8A3A" stroke="#1E4A1C" stroke-width=".8"><path d="M30 76q-8 2-10 8q8 0 12-5z"/><path d="M60 76q8 2 10 8q-8 0-12-5z"/></g>
        ${bloem(33, 72, 6.4)}${bloem(57, 72, 6.4)}${bloem(41, 76, 6)}${bloem(49, 76, 6)}
        <g class="cl-schedel">
          <path d="M45 6C30 6 21 17 21 31C21 40 24 46 28 50L30 57H60L62 50C66 46 69 40 69 31C69 17 60 6 45 6Z" fill="url(#cl-st-bot)" stroke="#6E5A3A" stroke-width="1.5"/>
          <path d="M22.5 33c2 9 6 15 11.5 18M67.5 33c-2 9-6 15-11.5 18" fill="none" stroke="#BFA97E" stroke-width="1.3"/>
          <g fill="none" stroke="#E8577A" stroke-width="2.4" stroke-dasharray="3 2"><circle cx="35.5" cy="31" r="9.6"/><circle cx="54.5" cy="31" r="9.6"/></g>
          <ellipse cx="35.5" cy="31" rx="6.8" ry="7.2" fill="#2A1D14"/><ellipse cx="54.5" cy="31" rx="6.8" ry="7.2" fill="#2A1D14"/>
          <g class="cl-oog" opacity="0"><circle cx="35.5" cy="31" r="13" fill="url(#cl-st-gl)"/><circle cx="54.5" cy="31" r="13" fill="url(#cl-st-gl)"/><circle cx="35.5" cy="31" r="3" fill="#FFF3C4"/><circle cx="54.5" cy="31" r="3" fill="#FFF3C4"/></g>
          <circle cx="33.4" cy="28.4" r="1.4" fill="#fff" opacity=".7"/><circle cx="52.4" cy="28.4" r="1.4" fill="#fff" opacity=".7"/>
          <path d="M45 47.5c-3.2-2.2-5-4-5-6.4 0-1.6 1.2-2.6 2.6-2.6 1 0 1.9.6 2.4 1.4.5-.8 1.4-1.4 2.4-1.4 1.4 0 2.6 1 2.6 2.6 0 2.4-1.8 4.2-5 6.4z" fill="#2A1D14"/>
          <g fill="#2FB7A8">${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${(45 + 4.3 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(15.5 + 4.3 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="2.3"/>`).join('')}</g><circle cx="45" cy="15.5" r="2.1" fill="#F6B73C"/>
          <g fill="#E8577A"><circle cx="29" cy="20" r="1.3"/><circle cx="61" cy="20" r="1.3"/><circle cx="29" cy="45" r="1.2"/><circle cx="61" cy="45" r="1.2"/></g><g fill="#2FB7A8"><circle cx="26" cy="41" r="1.4"/><circle cx="64" cy="41" r="1.4"/></g>
          <path d="M32 50.5h26v5.5H32z" fill="#FBF6E9" stroke="#8C7350" stroke-width="1"/><path d="M30.5 53.2h29M34 51v4.6M38 51v4.6M42 51v4.6M46 51v4.6M50 51v4.6M54 51v4.6" stroke="#2A1D14" stroke-width=".9"/>
          <g class="cl-kaak"><path d="M31 56h28v5q0 5-5 5H36q-5 0-5-5z" fill="url(#cl-st-bot)" stroke="#6E5A3A" stroke-width="1.4"/><path d="M34 56.5v4M38 56.5v5M42 56.5v5M46 56.5v5M50 56.5v5M54 56.5v4" stroke="#8C7350" stroke-width=".9"/></g>
          <path d="M28 24Q31 13 41 10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
          ${glimOp(61, 12)}
        </g>
      </svg>`,

      // Caspian Darius: een gouden kroon met scheve punten en smaragden, op een fluwelen kussen
      kroon: `<svg viewBox="0 0 160 150" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-kr-g" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFF4C2"/><stop offset=".3" stop-color="#F2C94C"/><stop offset=".64" stop-color="#C9962A"/><stop offset="1" stop-color="#7A5214"/></linearGradient>
          <linearGradient id="cl-kr-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A5214"/><stop offset=".16" stop-color="#E2AE3A"/><stop offset=".32" stop-color="#FFF0B0"/><stop offset=".48" stop-color="#E9B949"/><stop offset=".78" stop-color="#A9771E"/><stop offset="1" stop-color="#5C3D0C"/></linearGradient>
          <linearGradient id="cl-kr-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E2A08"/><stop offset="1" stop-color="#8A6420"/></linearGradient>
          <radialGradient id="cl-kr-kus" cx=".42" cy=".28" r=".8"><stop offset="0" stop-color="#3FA275"/><stop offset=".55" stop-color="#1F5E43"/><stop offset="1" stop-color="#0D2E20"/></radialGradient>
          <linearGradient id="cl-kr-sm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C8FADF"/><stop offset=".4" stop-color="#2FBF7A"/><stop offset="1" stop-color="#0B4F2F"/></linearGradient>
          <radialGradient id="cl-kr-gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8CFFC0" stop-opacity=".75"/><stop offset="1" stop-color="#2FBF7A" stop-opacity="0"/></radialGradient>
        </defs>
        <ellipse class="cl-gloed" cx="80" cy="66" rx="80" ry="64" fill="url(#cl-kr-gl)" opacity="0"/>
        <path d="M8 126C8 112 30 106 80 106S152 112 152 126 130 146 80 146 8 140 8 126Z" fill="url(#cl-kr-kus)" stroke="#06170F" stroke-width="2"/>
        <path d="M14 123C22 114 46 111 80 111S138 114 146 123" fill="none" stroke="#E9B949" stroke-width="2"/>
        <path d="M11 129C16 140 46 144 80 144S144 140 149 129" fill="none" stroke="#C99A2E" stroke-width="1.6" stroke-dasharray="2 2.6"/>
        <ellipse cx="60" cy="117" rx="30" ry="5" fill="#fff" opacity=".1"/>
        <g fill="#06170F" opacity=".5"><circle cx="38" cy="129" r="1.7"/><circle cx="80" cy="133" r="1.7"/><circle cx="122" cy="129" r="1.7"/></g>
        <g stroke="#7A5214" stroke-width="1"><circle cx="12" cy="130" r="3.6" fill="#E9B949"/><path d="M9 132h6l2.4 13H6.6z" fill="#D9A93C"/><path d="M9 136l-.8 8M12 136v9M15 136l.8 8" fill="none"/><circle cx="148" cy="130" r="3.6" fill="#E9B949"/><path d="M145 132h6l2.4 13h-10.8z" fill="#D9A93C"/><path d="M145 136l-.8 8M148 136v9M151 136l.8 8" fill="none"/></g>
        <ellipse cx="80" cy="118" rx="50" ry="7.5" fill="#031009" opacity=".5"/>
        <g class="cl-kroon-heel">
          <g fill="#9C7224" stroke="#3E2A08" stroke-width="1.2" stroke-linejoin="round"><path d="M40 91L46 70L51 90Z"/><path d="M54 89L59 56L64 88.5Z"/><path d="M68 88.3L73 47L78 88Z"/><path d="M82 88L87 50L92 88.3Z"/><path d="M96 88.5L102 58L106 89Z"/><path d="M110 90L114 72L120 91Z"/></g>
          <ellipse cx="80" cy="96" rx="46" ry="8" fill="url(#cl-kr-in)" stroke="#3E2A08" stroke-width="1.2"/>
          <path d="M34 96A46 8 0 0 0 126 96L126 112A46 8 0 0 1 34 112Z" fill="url(#cl-kr-band)" stroke="#4A320C" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M35 99.5A46 8 0 0 0 125 99.5M35 109A46 8 0 0 0 125 109" fill="none" stroke="#7A5214" stroke-width="1"/>
          <g fill="url(#cl-kr-g)" stroke="#5C3D0C" stroke-width="1.4" stroke-linejoin="round"><path d="M31 98L35 60L45 100.8Z"/><path d="M45 101.5L50 42L59 103Z"/><path d="M59 103.2L65 30L73 103.9Z"/><path d="M72 104L80 15L88 104Z"/><path d="M87 103.9L95 33L101 103.2Z"/><path d="M101 103C104 74 110 58 121 50C113 70 113 86 115 102Z"/><path d="M115 100.6L127 63L129 98Z"/></g>
          <g fill="none" stroke="#FFF6CF" stroke-width="1.2" stroke-linecap="round" opacity=".75"><path d="M34 96l3-30"/><path d="M48 99l3-50"/><path d="M62 100l3-62"/><path d="M75 100l4-78"/><path d="M90 100l4-58"/><path d="M104 99c2-20 6-34 13-44"/></g>
          <g stroke="#5C3D0C" stroke-width="1.2" fill="url(#cl-kr-g)"><circle cx="35" cy="57.5" r="3.4"/><circle cx="50" cy="39.5" r="3.4"/><circle cx="65" cy="27" r="3.4"/><circle cx="95" cy="30" r="3.4"/><circle cx="122" cy="47.5" r="3.4"/><circle cx="127.4" cy="60" r="3.4"/></g>
          <g fill="#fff" opacity=".85"><circle cx="34" cy="56.4" r="1"/><circle cx="49" cy="38.4" r="1"/><circle cx="64" cy="26" r="1"/><circle cx="94" cy="29" r="1"/><circle cx="121" cy="46.4" r="1"/><circle cx="126.4" cy="59" r="1"/></g>
          <path d="M80 4L86.5 12.5L80 22L73.5 12.5Z" fill="url(#cl-kr-sm)" stroke="#073A22" stroke-width="1.3" stroke-linejoin="round"/><path d="M73.5 12.5H86.5M80 4V22" stroke="#fff" stroke-width=".8" opacity=".45"/>
          <path d="M80 99L87.5 106.5L80 115L72.5 106.5Z" fill="url(#cl-kr-sm)" stroke="#073A22" stroke-width="1.3" stroke-linejoin="round"/><path d="M72.5 106.5H87.5M80 99V115" stroke="#fff" stroke-width=".8" opacity=".4"/><path d="M76 103.5l4-3" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
          <g stroke="#7A5214" stroke-width="1.1"><ellipse cx="56" cy="106.6" rx="4.4" ry="5.2" fill="url(#cl-kr-sm)"/><ellipse cx="104" cy="106.6" rx="4.4" ry="5.2" fill="url(#cl-kr-sm)"/><circle cx="41" cy="104.4" r="2.8" fill="#C8323C"/><circle cx="119" cy="104.4" r="2.8" fill="#C8323C"/></g>
          <g fill="#fff" opacity=".8"><circle cx="54.6" cy="104.6" r="1.1"/><circle cx="102.6" cy="104.6" r="1.1"/><circle cx="40.2" cy="103.4" r=".9"/><circle cx="118.2" cy="103.4" r=".9"/></g>
          <path d="M37 101.5A46 8 0 0 0 58 106.8" fill="none" stroke="#FFFBE6" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
          ${glimOp(73, 101)}${glimOp(84, 10)}
        </g>
      </svg>`,

      // Dokter de Groot: een klembord van Kliniek Rozenveld, met een pen, een stempel en een stethoscoop
      klembord: `<svg viewBox="0 0 124 162" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-kl-bord" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9A266"/><stop offset=".5" stop-color="#B07A44"/><stop offset="1" stop-color="#7A4E26"/></linearGradient>
          <linearGradient id="cl-kl-pap" x1="0" y1="28" x2="0" y2="146" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEE7D8"/></linearGradient>
          <linearGradient id="cl-kl-klem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F7FA"/><stop offset=".5" stop-color="#B9C2CC"/><stop offset="1" stop-color="#6E7884"/></linearGradient>
          <radialGradient id="cl-kl-zi" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#C9D0D8"/><stop offset="1" stop-color="#5F6A75"/></radialGradient>
          <clipPath id="cl-kl-clip"><rect x="22" y="29" width="68" height="114" rx="2"/></clipPath>
        </defs>
        <path d="M84 152l17-28 4 2-13 30z" fill="#7A4E26" stroke="#3E2410" stroke-width="1.2"/>
        <rect x="14" y="16" width="84" height="140" rx="7" fill="url(#cl-kl-bord)" stroke="#4A2C12" stroke-width="2.4"/>
        <path d="M19 22h74" stroke="#F0C894" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
        <rect x="23" y="30" width="70" height="116" rx="2" fill="#3E2410" opacity=".22"/>
        <rect x="21" y="28" width="70" height="116" rx="2" fill="url(#cl-kl-pap)" stroke="#CFC6B2" stroke-width="1"/>
        <path d="M29 40h8M33 36v8" stroke="#C8323C" stroke-width="3" stroke-linecap="round"/>
        <text x="41" y="39.6" font-family="system-ui, sans-serif" font-weight="800" font-size="6.4" fill="#2F6FB5">KLINIEK</text><text x="41" y="46.2" font-family="system-ui, sans-serif" font-weight="800" font-size="6.4" fill="#2F6FB5">ROZENVELD</text>
        <path d="M27 50.5h58" stroke="#2F6FB5" stroke-width="1"/>
        <g stroke="#A9B8C8" stroke-width="1.6" stroke-linecap="round"><path d="M28 58h54M28 65h54M28 72h34M37 80.5h30M37 88.5h24M37 96.5h28"/></g>
        <g fill="#fff" stroke="#5F6A75" stroke-width="1"><rect x="28" y="78" width="5" height="5" rx=".6"/><rect x="28" y="86" width="5" height="5" rx=".6"/><rect x="28" y="94" width="5" height="5" rx=".6"/></g>
        <path d="M28.6 80l2 2.4 4-5.2M28.6 96l2 2.4 4-5.2" stroke="#23704F" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <g clip-path="url(#cl-kl-clip)">
          <path d="M30 110c5-6 7 5 12 0s7 5 12 0 7 5 12 0 6 4 10-2M30 120c4-4 6 4 10 0s6 4 10 0 5 3 9-1" fill="none" stroke="#23305E" stroke-width="1.6" stroke-linecap="round"/>
          <rect class="cl-dek" x="26" y="102" width="62" height="24" fill="url(#cl-kl-pap)"/>
        </g>
        <g class="cl-stempel" opacity="0"><g transform="rotate(-12 64 90)"><rect x="43" y="81" width="44" height="17" rx="3" fill="#fff" fill-opacity=".35" stroke="#C8323C" stroke-width="2.2"/><text x="65" y="93.4" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="9" fill="#C8323C">GEZOND!</text></g></g>
        <g transform="rotate(-6 60 136)"><rect x="38" y="128" width="46" height="17" rx="3" fill="#fff" stroke="#5F6A75" stroke-width="1.4"/><rect x="38" y="128" width="46" height="5" rx="2" fill="#2F6FB5"/><text x="61" y="142.4" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="7.4" fill="#231A26">Dr. de Groot</text></g>
        <rect x="38" y="8" width="36" height="16" rx="4" fill="url(#cl-kl-klem)" stroke="#4E5864" stroke-width="2"/><rect x="44" y="20" width="24" height="9" rx="2" fill="url(#cl-kl-klem)" stroke="#4E5864" stroke-width="1.6"/><circle cx="56" cy="15" r="3" fill="#4E5864"/><path d="M42 11h28" stroke="#fff" stroke-width="1.2" opacity=".8"/>
        <g class="cl-pen"><g transform="rotate(14 88 70)"><rect x="85" y="40" width="7" height="60" rx="3.5" fill="#231A26"/><rect x="86.2" y="43" width="1.8" height="52" rx=".9" fill="#7A7290"/><path d="M85 100l3.5 9 3.5-9z" fill="#D4DAE0" stroke="#5F6A75" stroke-width=".8"/><rect x="83" y="44" width="3" height="22" rx="1.5" fill="url(#cl-kl-klem)" stroke="#4E5864" stroke-width=".6"/></g></g>
        <g fill="none" stroke-linecap="round"><path d="M10 157c-5-12 5-22 16-18 8 3 8 13 18 13 8 0 12-5 16-3" stroke="#2E3A48" stroke-width="3.6"/><path d="M10 157c-5-12 5-22 16-18" stroke="#6C7E94" stroke-width="1.2" opacity=".8"/><path d="M10 157l-4 3M10 157l5 2.4" stroke="#9AA4B0" stroke-width="2.2"/></g>
        <circle cx="64" cy="149" r="7" fill="url(#cl-kl-zi)" stroke="#4E5864" stroke-width="1.6"/><circle cx="64" cy="149" r="3.8" fill="none" stroke="#8C96A2"/>
        ${glimOp(66, 12)}
      </svg>`,

      // Winston Darius: een sigaar met een bandje, in een kristallen asbak
      sigaar: `<svg viewBox="0 0 150 128" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-si-sig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B07A44"/><stop offset=".35" stop-color="#7E4C24"/><stop offset=".72" stop-color="#5A3418"/><stop offset="1" stop-color="#3A200C"/></linearGradient>
          <linearGradient id="cl-si-goud" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".5" stop-color="#E9B949"/><stop offset="1" stop-color="#8A6420"/></linearGradient>
          <radialGradient id="cl-si-gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE08A"/><stop offset=".45" stop-color="#FF7A2A" stop-opacity=".8"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></radialGradient>
          <linearGradient id="cl-si-glas" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8FA6B8"/><stop offset=".3" stop-color="#E8F2F8"/><stop offset=".55" stop-color="#B4C8D6"/><stop offset="1" stop-color="#7E96A8"/></linearGradient>
        </defs>
        <g class="cl-rook" opacity=".6" fill="none" stroke-linecap="round"><path d="M128 80c-6-8 5-12-1-20s4-12-2-20 3-10-1-16" stroke="#C9CFD6" stroke-width="3"/><path d="M124 78c-4-6 3-9-1-14" stroke="#DDE2E8" stroke-width="2.2"/></g>
        <g fill="none" stroke="#EEF2F5" stroke-width="2.4"><ellipse class="cl-ring" cx="128" cy="74" rx="6" ry="3.4" opacity="0"/><ellipse class="cl-ring" cx="128" cy="74" rx="6" ry="3.4" opacity="0"/><ellipse class="cl-ring" cx="128" cy="74" rx="6" ry="3.4" opacity="0"/></g>
        <ellipse cx="75" cy="121" rx="56" ry="6.5" fill="#000" opacity=".28"/>
        <path d="M21 102L25 116Q75 128 125 116L129 102Z" fill="url(#cl-si-glas)" fill-opacity=".75" stroke="#4E6476" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M35 107l2 11M50 109l1 12M65 110v12M85 110v12M100 109l-1 12M115 107l-2 11" stroke="#fff" stroke-width="1" opacity=".55"/>
        <ellipse cx="75" cy="102" rx="54" ry="12" fill="#DCE8F0" fill-opacity=".8" stroke="#4E6476" stroke-width="1.4"/>
        <ellipse cx="75" cy="102.5" rx="42" ry="8" fill="#5E6E7C" fill-opacity=".7"/>
        <path d="M52 104q6-3 12 0t10 1M84 101q4-2 8 0" fill="none" stroke="#B4B4B0" stroke-width="2" stroke-linecap="round" opacity=".8"/>
        <path d="M29 99q-3-4 0-7M121 99q3-4 0-7" fill="none" stroke="#4E6476" stroke-width="1.6"/>
        <path d="M32 96Q52 90 75 90" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
        <g class="cl-sig"><g transform="rotate(-8 75 93)">
          <rect x="14" y="86" width="112" height="14" rx="7" fill="url(#cl-si-sig)" stroke="#2A1608" stroke-width="1.6"/>
          <path d="M24 88c6 4 12 6 18 10M46 87c6 4 12 7 18 11M68 87c6 4 12 7 18 11M90 87c6 4 12 7 18 11" stroke="#4A2A12" stroke-width="1" opacity=".55" fill="none"/>
          <path d="M20 89h94" stroke="#D9A26A" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
          <rect x="30" y="85.5" width="16" height="15" fill="#B8232F" stroke="#4A0A12" stroke-width="1.2"/><rect x="33" y="88" width="10" height="10" rx="1.5" fill="url(#cl-si-goud)"/><text x="38" y="95.6" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="6.4" fill="#4A0A12">D</text>
          <path d="M114 86.5h8q6 0 6 6.5t-6 6.5h-8z" fill="#ABABA6" stroke="#5E5E5A" stroke-width="1"/><g fill="#7A7A76"><circle cx="117" cy="90" r=".9"/><circle cx="121" cy="95" r=".9"/><circle cx="118" cy="97" r=".8"/></g>
          <path d="M123 87.5q6 .8 6 5.5t-6 5.5" fill="none" stroke="#FF7A2A" stroke-width="2.4" stroke-linecap="round"/>
          <circle class="cl-gloed" cx="127.5" cy="93" r="7" fill="url(#cl-si-gl)" opacity=".55"/>
        </g></g>
        ${glimOp(48, 95)}
      </svg>`,

      // Erik Jacobs: een wandelstok van ebbenhout met een gouden handvat, gekruld als een bokkenhoorn
      stok: `<svg viewBox="0 0 64 254" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-so-ebben" x1="0" x2="1"><stop offset="0" stop-color="#0E0D12"/><stop offset=".35" stop-color="#3E3A4A"/><stop offset=".55" stop-color="#1C1A22"/><stop offset="1" stop-color="#08070A"/></linearGradient>
          <linearGradient id="cl-so-goud" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".35" stop-color="#E9B949"/><stop offset=".75" stop-color="#A8771E"/><stop offset="1" stop-color="#6B4A12"/></linearGradient>
          <linearGradient id="cl-so-hout" x1="0" x2="1"><stop offset="0" stop-color="#2A1A0E"/><stop offset=".4" stop-color="#7A4E2D"/><stop offset="1" stop-color="#2A1A0E"/></linearGradient>
        </defs>
        <path d="M10 245q22-8 44 0v4q-22 7-44 0z" fill="url(#cl-so-hout)" stroke="#1E120A" stroke-width="1.3"/><ellipse cx="32" cy="245" rx="22" ry="3.8" fill="#8E6038"/>
        <g class="cl-stok">
          <rect x="28.5" y="50" width="7" height="192" rx="3" fill="url(#cl-so-ebben)" stroke="#000" stroke-width="1"/>
          <path d="M30.6 58v178" stroke="#8A85A0" stroke-width="1" opacity=".7"/>
          <path d="M32 50V34C32 17 47 9 54 19C59 27 51 35 43 31C37 28 40 20 45 21" fill="none" stroke="#5C3D0C" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M32 50V34C32 17 47 9 54 19C59 27 51 35 43 31C37 28 40 20 45 21" fill="none" stroke="url(#cl-so-goud)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M32 50V34C32 17 47 9 54 19C59 27 51 35 43 31C37 28 40 20 45 21" fill="none" stroke="#8A6420" stroke-width="8" stroke-dasharray="1.2 3.4" opacity=".55"/>
          <path d="M30 46V34C30 21 40 13 48 14" fill="none" stroke="#FFF6CF" stroke-width="2" stroke-linecap="round" opacity=".8"/>
          <rect x="27.5" y="47" width="9" height="10" rx="2" fill="url(#cl-so-goud)" stroke="#6B4A12" stroke-width="1"/><path d="M27.5 50.5h9M27.5 53.5h9" stroke="#8A6420" stroke-width=".7"/>
          ${glimOp(51, 15)}
        </g>
        <path d="M25 232h14l-2 14h-10z" fill="url(#cl-so-goud)" stroke="#6B4A12" stroke-width="1"/><ellipse cx="32" cy="232" rx="7" ry="2" fill="#6B4A12"/>
      </svg>`,

      // Roeter: drie ruitenkaarten in een houten standaard, met rode pailletten
      kaarten: `<svg viewBox="0 0 130 136" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-ka-pap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#ECE4D2"/></linearGradient>
          <linearGradient id="cl-ka-rug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C8323C"/><stop offset="1" stop-color="#7E1E26"/></linearGradient>
          <pattern id="cl-ka-ruit" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#A82633"/><rect width="3.5" height="3.5" fill="#E0505C" opacity=".45"/></pattern>
          <linearGradient id="cl-ka-hout" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6438"/><stop offset="1" stop-color="#5C3A21"/></linearGradient>
          <radialGradient id="cl-ka-pl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFD0D6"/><stop offset=".5" stop-color="#E0505C"/><stop offset="1" stop-color="#8E1F28"/></radialGradient>
        </defs>
        ${kaart('cl-k1', -18, '7', [[56, 64], [74, 64], [65, 73], [56, 82], [74, 82], [56, 101], [74, 101]])}
        ${kaart('cl-k2', 0, '9', [[56, 62], [74, 62], [56, 75], [74, 75], [65, 82], [56, 89], [74, 89], [56, 102], [74, 102]])}
        ${kaart('cl-k3', 18, 'A', [[65, 82, 12]])}
        <path d="M30 112h70l-3-5H33z" fill="#C48D55" stroke="#3A2414" stroke-width="1.2" stroke-linejoin="round"/><path d="M45 109.6h40" stroke="#3A2414" stroke-width="2"/>
        <path d="M30 112h70l-4 17H34z" fill="url(#cl-ka-hout)" stroke="#3A2414" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M33 114.5h64" stroke="#C48D55" stroke-width="1" opacity=".6"/>
        <path d="${ruit(65, 121, 6.6)}" fill="#C8323C" stroke="#6A0E1A" stroke-width="1"/>
        <g fill="url(#cl-ka-pl)" stroke="#6A0E1A" stroke-width=".6"><circle cx="20" cy="129" r="3.4"/><circle cx="26" cy="132" r="3.2"/><circle cx="16" cy="133" r="3"/><circle cx="108" cy="130" r="3.4"/><circle cx="114" cy="133" r="3"/></g>
        <g class="cl-pail" fill="#fff"><circle cx="19" cy="128" r="1"/><circle cx="25" cy="131" r="1"/><circle cx="107" cy="129" r="1"/><circle cx="64" cy="118.4" r="1.2"/></g>
        ${glimOp(80, 56)}
      </svg>`,

      // Hans Herzschlag: een Tiroler hoedje met krullen, een veertje en een hartje, op een hoedenstandaard
      hoed: `<svg viewBox="0 0 140 156" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-ho-vilt" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#B6C8D6"/><stop offset=".45" stop-color="#8CA2B6"/><stop offset="1" stop-color="#566A7C"/></linearGradient>
          <linearGradient id="cl-ho-rand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9EB2C4"/><stop offset="1" stop-color="#5E7284"/></linearGradient>
          <linearGradient id="cl-ho-band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E9A6E"/><stop offset="1" stop-color="#1E5E42"/></linearGradient>
          <linearGradient id="cl-ho-hout" x1="0" x2="1"><stop offset="0" stop-color="#4A2C14"/><stop offset=".4" stop-color="#B7804A"/><stop offset="1" stop-color="#4A2C14"/></linearGradient>
          <radialGradient id="cl-ho-hart" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF9AA6"/><stop offset=".5" stop-color="#D8323E"/><stop offset="1" stop-color="#7A0E1A"/></radialGradient>
        </defs>
        <path d="M44 148q26-8 52 0v4q-26 7-52 0z" fill="url(#cl-ho-hout)" stroke="#1E120A" stroke-width="1.3"/><ellipse cx="70" cy="148" rx="26" ry="4" fill="#9A6A40"/>
        <rect x="66" y="100" width="8" height="50" rx="3" fill="url(#cl-ho-hout)" stroke="#1E120A" stroke-width="1"/>
        <g class="cl-hoed-top">
          <g class="cl-krul-l" fill="none" stroke-linecap="round"><g stroke="#1F1A17" stroke-width="5">${[36, 43, 50].map(x => `<path d="${krul(x)}"/>`).join('')}</g><g stroke="#6A5A52" stroke-width="1.2" opacity=".8">${[36, 43, 50].map(x => `<path d="${krul(x - 1.4)}"/>`).join('')}</g></g>
          <g class="cl-krul-r" fill="none" stroke-linecap="round"><g stroke="#1F1A17" stroke-width="5">${[90, 97, 104].map(x => `<path d="${krul(x, 1)}"/>`).join('')}</g><g stroke="#6A5A52" stroke-width="1.2" opacity=".8">${[90, 97, 104].map(x => `<path d="${krul(x - 1.4, 1)}"/>`).join('')}</g></g>
          <path d="M46 89C44 66 50 44 60 34C66 28 74 28 80 34C90 44 96 66 94 89Z" fill="url(#cl-ho-vilt)" stroke="#3E5062" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M60 34Q70 41 80 34M64 41Q70 50 76 41" fill="none" stroke="#4E6274" stroke-width="1.6"/><path d="M52 52Q55 46 59 41" fill="none" stroke="#D4E2EC" stroke-width="2" stroke-linecap="round" opacity=".8"/>
          <path d="M45 74Q70 82 95 74L95 84Q70 92 45 84Z" fill="url(#cl-ho-band)" stroke="#123A28" stroke-width="1.4"/>
          <path d="M46 79Q70 86.5 94 79" fill="none" stroke="#E9B949" stroke-width="2" stroke-dasharray="3 2"/>
          <g class="cl-veer"><g fill="none" stroke-linecap="round"><path d="M90 78q2-18 10-30" stroke="#6E5A48" stroke-width="2.2"/><path d="M90 78q5-15 15-23" stroke="#8C7660" stroke-width="2"/><path d="M90 78q0-17 3-31" stroke="#5C4A3A" stroke-width="2"/><path d="M90 78q7-12 18-16" stroke="#A89078" stroke-width="1.8"/></g><path d="M92 79q12-14 20-28" stroke="#4A2E1A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M112 51q-7 7-4 15q8-6 4-15z" fill="#2E8B62" stroke="#1E5E42" stroke-width=".8"/></g>
          <g class="cl-hart"><path d="M58 87c-4-3-6-5-6-7.6a3 3 0 0 1 6-1.2 3 3 0 0 1 6 1.2c0 2.6-2 4.6-6 7.6z" fill="url(#cl-ho-hart)" stroke="#6A0E1A" stroke-width="1"/><circle cx="55.5" cy="79.5" r="1" fill="#fff" opacity=".85"/></g>
          <path d="M14 97C28 86 112 86 126 97C128 102 121 106 114 104C96 100 44 100 26 104C19 106 12 102 14 97Z" fill="url(#cl-ho-rand)" stroke="#3E5062" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M24 95Q70 86 116 95" fill="none" stroke="#D4E2EC" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
          ${glimOp(54, 78)}
        </g>
      </svg>`,

      // Callum: een ronde gouden bril op een open brillenkoker, zwart en goud, met een maantje
      bril: `<svg viewBox="0 0 132 102" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-br-goud" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".4" stop-color="#E9B949"/><stop offset="1" stop-color="#8A6420"/></linearGradient>
          <linearGradient id="cl-br-etui" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3542"/><stop offset=".5" stop-color="#1C1A22"/><stop offset="1" stop-color="#0A090D"/></linearGradient>
          <linearGradient id="cl-br-voer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B8862E"/><stop offset=".45" stop-color="#F2D58A"/><stop offset="1" stop-color="#A8771E"/></linearGradient>
          <radialGradient id="cl-br-glas" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#F4FAFF" stop-opacity=".5"/><stop offset="1" stop-color="#8FB6D2" stop-opacity=".22"/></radialGradient>
          <clipPath id="cl-br-l1"><circle cx="44" cy="56" r="16"/></clipPath><clipPath id="cl-br-l2"><circle cx="88" cy="56" r="16"/></clipPath>
        </defs>
        <ellipse cx="66" cy="98" rx="54" ry="4" fill="#000" opacity=".3"/>
        <path d="M18 72Q18 50 34 48H98Q114 50 114 72Z" fill="url(#cl-br-etui)" stroke="#000" stroke-width="1.5"/>
        <path d="M24 70Q25 55 36 53H96Q107 55 108 70Z" fill="url(#cl-br-voer)" opacity=".92"/>
        <g class="cl-bril">
          <path d="M27 54H105" stroke="url(#cl-br-goud)" stroke-width="2.2"/><circle cx="27" cy="54" r="1.8" fill="#8A6420"/><circle cx="105" cy="54" r="1.8" fill="#8A6420"/>
          <circle cx="44" cy="56" r="16" fill="url(#cl-br-glas)"/><circle cx="88" cy="56" r="16" fill="url(#cl-br-glas)"/>
          <g class="cl-maan" opacity="0"><path d="M48 48a7 7 0 1 0 0 13 5.4 5.4 0 1 1 0-13z" fill="#F2D58A"/><path d="M92 48a7 7 0 1 0 0 13 5.4 5.4 0 1 1 0-13z" fill="#F2D58A"/><g fill="#FFF3C4"><circle cx="38" cy="50" r="1.2"/><circle cx="52" cy="63" r=".9"/><circle cx="82" cy="50" r="1.2"/><circle cx="96" cy="63" r=".9"/></g></g>
          <g clip-path="url(#cl-br-l1)"><g transform="rotate(25 44 56)"><rect class="cl-glans" x="14" y="28" width="8" height="58" fill="#fff" opacity=".85"/></g></g>
          <g clip-path="url(#cl-br-l2)"><g transform="rotate(25 88 56)"><rect class="cl-glans" x="58" y="28" width="8" height="58" fill="#fff" opacity=".85"/></g></g>
          <path d="M34 46q6-6 14-4M78 46q6-6 14-4" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".75"/>
          <circle cx="44" cy="56" r="16" fill="none" stroke="#6B4A12" stroke-width="4.6"/><circle cx="88" cy="56" r="16" fill="none" stroke="#6B4A12" stroke-width="4.6"/>
          <circle cx="44" cy="56" r="16" fill="none" stroke="url(#cl-br-goud)" stroke-width="3"/><circle cx="88" cy="56" r="16" fill="none" stroke="url(#cl-br-goud)" stroke-width="3"/>
          <path d="M60 52q6-7 12 0" stroke="#6B4A12" stroke-width="4" fill="none"/><path d="M60 52q6-7 12 0" stroke="url(#cl-br-goud)" stroke-width="2.4" fill="none"/>
          ${glimOp(98, 44)}
        </g>
        <path d="M14 72H118V88Q118 98 108 98H24Q14 98 14 88Z" fill="url(#cl-br-etui)" stroke="#000" stroke-width="1.6"/>
        <path d="M16 72H116L114 76H18Z" fill="url(#cl-br-voer)"/>
        <path d="M18 81H114" stroke="#C99A2E" stroke-width="1"/>
        <path d="M70 83a6 6 0 1 0 0 11 4.6 4.6 0 1 1 0-11z" fill="url(#cl-br-goud)"/><path d="M75 84.5l.9 2 2.1.2-1.6 1.4.5 2.1-1.9-1.1-1.9 1.1.5-2.1-1.6-1.4 2.1-.2z" fill="#F2D58A"/>
        <path d="M22 75q20-2 40-1" stroke="#fff" stroke-width="1.2" opacity=".35" fill="none"/>
      </svg>`,

      // Dorian Verstronden: een zwarte geklede jas met een rode sjerp, aan een kleerhanger op een kapstok
      jas: `<svg viewBox="0 0 140 236" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="cl-ja-hout" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5A361A"/><stop offset=".35" stop-color="#B7804A"/><stop offset=".6" stop-color="#8A5A32"/><stop offset="1" stop-color="#4A2C14"/></linearGradient>
          <linearGradient id="cl-ja-wol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#101016"/><stop offset=".2" stop-color="#2A2A36"/><stop offset=".4" stop-color="#3C3C4C"/><stop offset=".58" stop-color="#2C2C38"/><stop offset=".86" stop-color="#16161D"/><stop offset="1" stop-color="#0C0C11"/></linearGradient>
          <linearGradient id="cl-ja-mouw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0E0E13"/><stop offset=".45" stop-color="#2C2C37"/><stop offset="1" stop-color="#111117"/></linearGradient>
          <linearGradient id="cl-ja-sat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1A1A22"/><stop offset=".46" stop-color="#4C4C5E"/><stop offset=".56" stop-color="#5E5E72"/><stop offset="1" stop-color="#18181F"/></linearGradient>
          <linearGradient id="cl-ja-sj" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6A0E1A"/><stop offset=".3" stop-color="#B82A36"/><stop offset=".5" stop-color="#E35A66"/><stop offset=".7" stop-color="#B82A36"/><stop offset="1" stop-color="#6A0E1A"/></linearGradient>
          <radialGradient id="cl-ja-zi" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#D9DEE5"/><stop offset="1" stop-color="#6E7680"/></radialGradient>
          <linearGradient id="cl-ja-hemd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DDD6C8"/></linearGradient>
        </defs>
        <path d="M42 229q28-10 56 0v3q-28 8-56 0z" fill="url(#cl-ja-hout)" stroke="#2E1A0C" stroke-width="1.5"/>
        <rect x="67" y="12" width="6" height="217" rx="3" fill="url(#cl-ja-hout)" stroke="#2E1A0C" stroke-width="1.2"/>
        <path d="M69 18v208" stroke="#E8BC86" stroke-width="1" opacity=".55"/>
        <circle cx="70" cy="11" r="5.6" fill="url(#cl-ja-hout)" stroke="#2E1A0C" stroke-width="1.2"/><circle cx="68.4" cy="9.4" r="1.6" fill="#F2D2A6" opacity=".8"/>
        <path d="M73 24h9" stroke="#B8862E" stroke-width="3.4" stroke-linecap="round"/><circle cx="83" cy="24" r="2.7" fill="#E9C46A" stroke="#8A6420"/>
        <path d="M70 48V34C70 25 76 20 81 21C85 22 86 26 84 28" fill="none" stroke="#8F969E" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M28 55Q70 39 112 55L111 60Q70 46 29 60Z" fill="url(#cl-ja-hout)" stroke="#2E1A0C" stroke-width="1.4"/>
        <g class="cl-jas-lijf">
          <g class="cl-mouw-l"><path d="M38 59C24 63 19 79 18 93L14 165C14 171 18 173 24 173H34L40 97Z" fill="url(#cl-ja-mouw)" stroke="#060609" stroke-width="2" stroke-linejoin="round"/><path d="M14.4 158H36.4L35.6 173H15Z" fill="#0A0A0E"/><path d="M15.2 173H34.6L34 177H16Z" fill="#E8E2D6" stroke="#8C826C" stroke-width=".8"/><path d="M23 101l-4 54" stroke="#40404E" stroke-width="1.4" opacity=".7"/></g>
          <g class="cl-mouw-r"><path d="M102 59C116 63 121 79 122 93L126 165C126 171 122 173 116 173H106L100 97Z" fill="url(#cl-ja-mouw)" stroke="#060609" stroke-width="2" stroke-linejoin="round"/><path d="M125.6 158H103.6L104.4 173H125Z" fill="#0A0A0E"/><path d="M124.8 173H105.4L106 177H124Z" fill="#E8E2D6" stroke="#8C826C" stroke-width=".8"/><path d="M117 101l4 54" stroke="#40404E" stroke-width="1.4" opacity=".55"/></g>
          <path d="M36 57C50 51 60 49 70 49S90 51 104 57L110 197C110 205 104 209 98 210L82 213L70 199L58 213L42 210C36 209 30 205 30 197Z" fill="url(#cl-ja-wol)" stroke="#060609" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M36 57C31 92 30 160 30 197C30 205 36 209 42 210L45 140Z" fill="#000" opacity=".28"/><path d="M104 57C109 92 110 160 110 197C110 205 104 209 98 210L95 140Z" fill="#000" opacity=".32"/>
          <path d="M74 104V200" stroke="#060609" stroke-width="1.6"/><path d="M75.5 106V198" stroke="#4A4A5A" stroke-width=".8" opacity=".6"/>
          <path d="M33 133Q70 139 107 133" fill="none" stroke="#08080C" stroke-width="1.4" opacity=".8"/>
          <path d="M37 151h22l-1 6H38Z" fill="#1E1E27" stroke="#060609" stroke-width="1"/>
          <g stroke="#3E434B" stroke-width="1" fill="url(#cl-ja-zi)"><circle cx="61" cy="116" r="3.7"/><circle cx="61" cy="134" r="3.7"/><circle cx="61" cy="152" r="3.7"/><circle cx="61" cy="170" r="3.7"/><circle cx="85" cy="116" r="3.7"/><circle cx="85" cy="134" r="3.7"/><circle cx="85" cy="170" r="3.7"/></g>
          <path d="M60 51L70 97L80 51C76 55 73 56 70 56S64 55 60 51Z" fill="url(#cl-ja-hemd)" stroke="#8C826C" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M60 51L65.5 61L70 55ZM80 51L74.5 61L70 55Z" fill="#FFFFFF" stroke="#8C826C" stroke-width="1"/>
          <g class="cl-das"><g transform="rotate(-17 70 57)"><path d="M66.4 56h7.2l-1 7.4h-5.2Z" fill="#6E1A26" stroke="#2A0A10" stroke-width="1.1"/><path d="M67.2 63.4L64.4 90L69.4 98L74 90L72.8 63.4Z" fill="#982C3A" stroke="#2A0A10" stroke-width="1.1" stroke-linejoin="round"/><path d="M69.4 65.5v27" stroke="#D06A78" stroke-width=".9" opacity=".75"/><path d="M65.6 74l7-2.4M65.2 82l7.6-2.4" stroke="#6E1A26" stroke-width=".8" opacity=".7"/></g></g>
          <path d="M58 50C44 55 40 67 40 81L56 107L66 89L62 61Z" fill="url(#cl-ja-sat)" stroke="#060609" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M82 50C96 55 100 67 100 81L84 107L74 89L78 61Z" fill="url(#cl-ja-sat)" stroke="#060609" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M40 81l8-4.6M100 81l-8-4.6" stroke="#060609" stroke-width="1.4"/>
          <path d="M45 71Q50 62 58 56" fill="none" stroke="#9A9AB2" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>
          <path d="M38 65L50 59L109 157L102 171Z" fill="url(#cl-ja-sj)" stroke="#4A0A12" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M40.5 67L103.5 167M48.5 61L107.5 159" stroke="#E9B949" stroke-width="1" opacity=".8"/>
          <path d="M100 169L96 197L101.6 193L104.4 199L108 171Z" fill="#9E2430" stroke="#4A0A12" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M96.4 197.5l.8 4.4M99.2 195.6l.8 4.4M101.8 193.6l.8 4.4M104.6 199.6l.8 4" stroke="#E9B949" stroke-width="1.2" stroke-linecap="round"/>
          <circle cx="104" cy="164" r="7.2" fill="#B82A36" stroke="#4A0A12" stroke-width="1.4"/><circle cx="104" cy="164" r="4.2" fill="none" stroke="#E35A66" stroke-width="1" stroke-dasharray="2 1.6"/><circle cx="104" cy="164" r="2.6" fill="#E9B949"/>
          <g transform="translate(88 96)"><path d="M0-14v28M-9-5h18" stroke="#E6EBF1" stroke-width="4.4" stroke-linecap="round"/><path d="M0-14v28M-9-5h18" stroke="#8C939E" stroke-width="1.3" stroke-linecap="round"/><g stroke="#E6EBF1" stroke-width="1"><circle cy="-14" r="2.6" fill="#3EC6A8"/><circle cy="14" r="2.6" fill="#3EC6A8"/><circle cx="-9" cy="-5" r="2.6" fill="#3EC6A8"/><circle cx="9" cy="-5" r="2.6" fill="#3EC6A8"/></g><circle cy="-5" r="3.3" fill="#2E8B62" stroke="#E6EBF1" stroke-width="1.2"/>${glimOp(6, -13)}</g>
        </g>
      </svg>`,
    };

    // ---------- geluid (pas na een aanraking; volgt de geluidsknop van de rommeltjes, rommeltjes-v1.g)
    const geluidAan = () => { try { const r = JSON.parse(localStorage.getItem('rommeltjes-v1') || 'null'); return !r || r.g !== 0; } catch (e) { return true; } };
    let ac = null, hoofd = null, ruisBuf = null, mag = false;
    function audio() {
      if (!mag || !geluidAan()) return null;
      try {
        if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); hoofd = ac.createGain(); hoofd.gain.value = 0.9; hoofd.connect(ac.destination); }
        if (ac.state === 'suspended') ac.resume();
        return ac;
      } catch (e) { return null; }
    }
    function ruisBuffer() {
      if (ruisBuf) return ruisBuf;
      const n = Math.floor(ac.sampleRate * 1.5), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      return (ruisBuf = b);
    }
    // uit: de uitgang van het optreden (zo is een onderbroken optreden meteen stil)
    function toon(uit, f, t0, d, type, vol, naar) {
      const c = audio(); if (!c) return;
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + (t0 || 0);
      o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t); if (naar) o.frequency.exponentialRampToValueAtTime(naar, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.04, t + Math.min(0.02, d / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(uit || hoofd); o.start(t); o.stop(t + d + 0.05);
    }
    function ruis(uit, t0, d, vol, freq, q, naar, soort) {
      const c = audio(); if (!c) return;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + (t0 || 0);
      s.buffer = ruisBuffer(); f.type = soort || 'bandpass'; f.frequency.setValueAtTime(freq || 1200, t); if (naar) f.frequency.exponentialRampToValueAtTime(naar, t + d); f.Q.value = q || 1;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.04, t + Math.min(0.03, d / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      s.connect(f); f.connect(g); g.connect(uit || hoofd); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.05);
    }
    function meeh(uit, t0) {
      const c = audio(); if (!c) return;
      const t = c.currentTime + t0, o = c.createOscillator(), lfo = c.createOscillator(), diep = c.createGain(), f = c.createBiquadFilter(), g = c.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(430, t); o.frequency.linearRampToValueAtTime(350, t + 0.75);
      lfo.frequency.value = 23; diep.gain.value = 28; lfo.connect(diep); diep.connect(o.frequency);
      f.type = 'bandpass'; f.frequency.value = 1250; f.Q.value = 2.2;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.05); g.gain.setValueAtTime(0.07, t + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      o.connect(f); f.connect(g); g.connect(uit || hoofd); o.start(t); lfo.start(t); o.stop(t + 0.85); lfo.stop(t + 0.85);
    }
    function uitgang() { const c = audio(); if (!c) return null; const g = c.createGain(); g.connect(hoofd); return g; }
    const klak = u => { toon(u, 1900, 0, 0.03, 'square', 0.025); ruis(u, 0, 0.05, 0.05, 3200, 0.8); toon(u, 62, 0.02, 0.45, 'sine', 0.035); };
    function applaus(dur) {
      if (!audio()) return;
      ruis(null, 0.1, dur, 0.022, 1800, 0.5, 1400);
      const n = Math.round(dur * 26);
      for (let i = 0; i < n; i++) {
        const t = Math.pow(Math.random(), 0.8) * dur, sterk = Math.min(1, t / 0.6) * Math.min(1, (dur - t) / 1.2);
        ruis(null, 0.05 + t, 0.045 + Math.random() * 0.03, (0.02 + Math.random() * 0.06) * Math.max(0.15, sterk), 900 + Math.random() * 1800, 1.3);
      }
      toon(null, 1650, dur * 0.35, 0.18, 'sine', 0.012, 2300); toon(null, 2300, dur * 0.35 + 0.2, 0.3, 'sine', 0.012, 1500);
    }

    // ---------- de nummertjes. Elk optreden krijgt o (o.anim, o.na om te wachten, o.uit voor geluid, o.zeg voor het ballonnetje,
    // o.klaar als het onderbroken is) en k, de knop van het rekwisiet.
    const $k = (k, s) => k.querySelector(s);
    const DOEN = {
      // Juan Martinez: de ogen gloeien, de kaak klappert, de staf danst en er vliegen goudsbloemblaadjes
      staf: async (o, k) => {
        [523, 659, 784, 659, 880, 784, 1047].forEach((f, i) => { toon(o.uit, f, i * 0.16, 0.14, 'sawtooth', 0.014); toon(o.uit, f * 2, i * 0.16, 0.1, 'square', 0.005); });
        [392, 494, 587, 784].forEach(f => toon(o.uit, f, 1.15, 0.7, 'triangle', 0.025));
        for (let i = 0; i < 10; i++) ruis(o.uit, i * 0.13, 0.06, 0.035, 6500, 1.2, null, 'highpass');
        o.anim($k(k, '.cl-oog'), [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0.85, offset: 0.8 }, { opacity: 0 }], { duration: 2400 });
        o.anim($k(k, '.cl-kaak'), [0, 3, 0, 3, 0, 3, 0, 3, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 1150 });
        o.anim($k(k, '.cl-in'), [{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(4deg)' }, { transform: 'none' }], { duration: 1300, easing: 'ease-in-out' });
        o.anim($k(k, '.cl-linten'), [{ transform: 'none' }, { transform: 'rotate(9deg)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(5deg)' }, { transform: 'none' }], { duration: 1500, easing: 'ease-in-out' });
        o.vonken(k, 22, ['#F08A24', '#F6B73C', '#E8577A', '#FFD27A'], true);
        await o.na(650); if (o.klaar) return;
        o.zeg();
        await o.na(1900);
      },
      // Caspian Darius, de God van Chaos: de kroon zweeft op, tolt, gooit de boel door elkaar en landt scheef
      kroon: async (o, k) => {
        const heel = $k(k, '.cl-kroon-heel');
        [110, 116.5, 155.6].forEach(f => toon(o.uit, f, 0, 1.4, 'sawtooth', 0.014)); ruis(o.uit, 0.05, 1.2, 0.05, 300, 1.2, 3200);
        for (let i = 0; i < 7; i++) toon(o.uit, 1400 + Math.random() * 1600, 0.3 + i * 0.12, 0.18, 'sine', 0.016);
        o.anim($k(k, '.cl-gloed'), [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0.8, offset: 0.7 }, { opacity: 0 }], { duration: 2300 });
        o.anim(heel, [{ transform: 'none' }, { transform: 'translateY(-26px) rotate(-6deg)', offset: 0.22 }, { transform: 'translateY(-30px) rotate(8deg) scaleX(-1)', offset: 0.42 }, { transform: 'translateY(-28px) rotate(-4deg) scaleX(1)', offset: 0.6 }, { transform: 'translateY(2px) rotate(9deg)', offset: 0.78 }, { transform: 'translateY(0) rotate(9deg)', offset: 0.9 }, { transform: 'translateY(0) rotate(9deg)' }], { duration: 2000, easing: 'ease-in-out', fill: 'forwards' });
        o.vonken(k, 26, ['#7CFFB0', '#2FBF7A', '#D8FFE8', '#E9B949']);
        await o.na(700); if (o.klaar) return;
        o.chaos();
        await o.na(800); if (o.klaar) return;
        toon(o.uit, 140, 0, 0.18, 'triangle', 0.06, 70); ruis(o.uit, 0, 0.12, 0.05, 500, 1);
        o.zeg();
        await o.na(1300); if (o.klaar) return;
        toon(o.uit, 520, 0, 0.08, 'triangle', 0.03); toon(o.uit, 780, 0.07, 0.1, 'triangle', 0.03);
        o.anim(heel, [{ transform: 'translateY(0) rotate(9deg)' }, { transform: 'translateY(-8px) rotate(-3deg)', offset: 0.5 }, { transform: 'none' }], { duration: 500, easing: 'ease-out', fill: 'forwards' });
        await o.na(700);
      },
      // Dokter de Groot: de pen krabbelt een recept, er komt een stempel op, en de hartmonitor piept tevreden
      klembord: async (o, k) => {
        const pen = $k(k, '.cl-pen'), dek = $k(k, '.cl-dek'), st = $k(k, '.cl-stempel');
        for (let i = 0; i < 15; i++) ruis(o.uit, 0.15 + i * 0.07, 0.05, 0.022, 3500 + Math.random() * 2500, 2);
        o.anim(pen, [{ transform: 'none' }, { transform: 'translate(-49px,2px)', offset: 0.15 }, { transform: 'translate(-3px,0)', offset: 0.45 }, { transform: 'translate(-49px,12px)', offset: 0.55 }, { transform: 'translate(-12px,12px)', offset: 0.8 }, { transform: 'none' }], { duration: 1400, easing: 'ease-in-out' });
        o.anim(dek, [{ transform: 'none' }, { transform: 'none', offset: 0.15 }, { transform: 'translateX(64px)' }], { duration: 1150, fill: 'forwards' });
        await o.na(1400); if (o.klaar) return;
        toon(o.uit, 120, 0, 0.12, 'triangle', 0.07, 60); ruis(o.uit, 0, 0.08, 0.06, 700, 1);
        o.anim(st, [{ opacity: 0, transform: 'scale(1.8)' }, { opacity: 1, transform: 'scale(.94)', offset: 0.7 }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-in', fill: 'forwards' });
        [0.35, 0.55, 1.05, 1.25].forEach(t => toon(o.uit, 988, t, 0.09, 'sine', 0.03));
        o.zeg();
        await o.na(2000); if (o.klaar) return;
        o.anim(st, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
        o.anim(dek, [{ transform: 'translateX(64px)' }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out', fill: 'forwards' });
        await o.na(450);
      },
      // Winston Darius: de sigaar gloeit op en blaast drie rookringen
      sigaar: async (o, k) => {
        const rook = $k(k, '.cl-rook');
        ruis(o.uit, 0, 0.9, 0.04, 500, 0.8, 1200, 'lowpass');
        for (let i = 0; i < 10; i++) ruis(o.uit, 0.1 + Math.random() * 0.7, 0.02, 0.02, 4000, 3);
        o.anim($k(k, '.cl-gloed'), [{ opacity: 0.55, transform: 'none' }, { opacity: 1, transform: 'scale(1.7)', offset: 0.5 }, { opacity: 0.55, transform: 'none' }], { duration: 1300 });
        o.anim(rook, [{ opacity: 0.6 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
        await o.na(900); if (o.klaar) return;
        [...k.querySelectorAll('.cl-ring')].forEach((r, i) => {
          o.anim(r, [{ opacity: 0, transform: 'translate(0,0) scale(.6)' }, { opacity: 0.95, transform: 'translate(-2px,-10px) scale(1)', offset: 0.2 }, { opacity: 0, transform: `translate(${-6 - i * 4}px,-62px) scale(2.6)` }], { duration: 1800, delay: i * 380, easing: 'ease-out', fill: 'both' });
          ruis(o.uit, i * 0.38, 0.2, 0.03, 600, 1, 260, 'lowpass');
        });
        toon(o.uit, 150, 1.2, 0.6, 'sine', 0.025, 110);
        o.zeg();
        await o.na(2200); if (o.klaar) return;
        o.anim(rook, [{ opacity: 0 }, { opacity: 0.6 }], { duration: 600, fill: 'forwards' });
        await o.na(600);
      },
      // Erik Jacobs: de stok draait een rondje, tikt drie keer, en er vliegt een bok met een ruiter langs de maan
      stok: async (o, k) => {
        const stok = $k(k, '.cl-stok');
        ruis(o.uit, 0, 0.7, 0.04, 500, 1, 2400);
        o.anim(stok, [{ transform: 'none' }, { transform: 'translateY(-30px) rotate(-20deg)', offset: 0.25 }, { transform: 'translateY(-34px) rotate(340deg)', offset: 0.75 }, { transform: 'translateY(-30px) rotate(360deg)' }], { duration: 900, easing: 'ease-in-out', fill: 'forwards' });
        await o.na(900); if (o.klaar) return;
        o.anim(stok, [{ transform: 'translateY(-30px)' }, { transform: 'translateY(0)', offset: 0.2 }, { transform: 'translateY(-10px)', offset: 0.35 }, { transform: 'translateY(0)', offset: 0.5 }, { transform: 'translateY(-10px)', offset: 0.65 }, { transform: 'translateY(0)', offset: 0.8 }, { transform: 'none' }], { duration: 900, easing: 'ease-in', fill: 'forwards' });
        [0.18, 0.45, 0.72].forEach(t => { toon(o.uit, 230, t, 0.09, 'triangle', 0.06, 120); ruis(o.uit, t, 0.05, 0.05, 1800, 2); });
        await o.na(900); if (o.klaar) return;
        o.bok(); meeh(o.uit, 0.5);
        o.zeg();
        await o.na(2500);
      },
      // Roeter: de kaarten waaieren uit, draaien om en de aas springt op; de pailletten schitteren
      kaarten: async (o, k) => {
        for (let i = 0; i < 18; i++) ruis(o.uit, i * 0.035, 0.025, 0.03, 2500 + Math.random() * 2500, 2);
        const uit = [-12, 0, 12];
        ['.cl-k1', '.cl-k2', '.cl-k3'].forEach((s, i) => {
          const c = $k(k, s), d = { duration: 1500, delay: i * 90, easing: 'ease-in-out' };
          o.anim(c, [{ transform: 'none' }, { transform: `rotate(${uit[i]}deg) translateY(-6px)`, offset: 0.25 }, { transform: `rotate(${uit[i]}deg) translateY(-6px) scaleX(-1)`, offset: 0.55 }, { transform: `rotate(${uit[i]}deg) translateY(-6px) scaleX(1)`, offset: 0.8 }, { transform: 'none' }], d);
          o.anim($k(c, '.cl-rug'), [{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1, offset: 0.4 }, { opacity: 1, offset: 0.675 }, { opacity: 0, offset: 0.675 }, { opacity: 0 }], d);
          o.anim($k(c, '.cl-voor'), [{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0, offset: 0.4 }, { opacity: 0, offset: 0.675 }, { opacity: 1, offset: 0.675 }, { opacity: 1 }], d);
        });
        await o.na(1700); if (o.klaar) return;
        [523, 659, 784].forEach(f => toon(o.uit, f, 0, 0.25, 'triangle', 0.03)); [698, 880, 1047].forEach(f => toon(o.uit, f, 0.22, 0.5, 'triangle', 0.03));
        o.anim($k(k, '.cl-k3'), [{ transform: 'none' }, { transform: 'translateY(-26px) scale(1.12)', offset: 0.35 }, { transform: 'translateY(-26px) scale(1.12)', offset: 0.7 }, { transform: 'none' }], { duration: 1300, easing: 'ease-in-out' });
        o.anim($k(k, '.cl-pail'), [{ opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], { duration: 900 });
        o.vonken(k, 12, ['#FFD0D6', '#E0505C', '#FFFFFF']);
        o.zeg();
        await o.na(2200);
      },
      // Hans Herzschlag: een schlagerdeuntje; de hoed huppelt op de maat, de krullen veren en het hartje klopt
      hoed: async (o, k) => {
        const T = 0.21, n = 16, top = $k(k, '.cl-hoed-top');
        const bas = [131, 98, 131, 98, 147, 110, 131, 98], mel = [659, 784, 880, 784, 698, 659, 587, 523];
        bas.forEach((f, i) => { toon(o.uit, f, i * 2 * T, T * 0.9, 'triangle', 0.05); [330, 392].forEach(g => toon(o.uit, g, (i * 2 + 1) * T, T * 0.6, 'square', 0.008)); toon(o.uit, mel[i], i * 2 * T, T * 1.7, 'square', 0.012); toon(o.uit, mel[i], i * 2 * T, T * 1.7, 'triangle', 0.02); });
        const hup = [], krul = [], hart = [];
        for (let i = 0; i <= n; i++) {
          const op = i % 2 === 1, kant = i % 4 === 1 ? -6 : 6, off = i / n;
          hup.push({ transform: op ? `translateY(-12px) rotate(${kant}deg)` : 'none', offset: off });
          krul.push({ transform: op ? 'scaleY(.86)' : 'scaleY(1.08)', offset: off });
          hart.push({ transform: op ? 'none' : 'scale(1.3)', offset: off });
        }
        krul[n] = { transform: 'none', offset: 1 }; hart[n] = { transform: 'none', offset: 1 };
        const d = { duration: n * T * 1000, easing: 'linear' };
        o.anim(top, hup, d); o.anim($k(k, '.cl-krul-l'), krul, d); o.anim($k(k, '.cl-krul-r'), krul, d); o.anim($k(k, '.cl-hart'), hart, d);
        o.anim($k(k, '.cl-veer'), [{ transform: 'none' }, { transform: 'rotate(-14deg)' }, { transform: 'rotate(10deg)' }, { transform: 'rotate(-8deg)' }, { transform: 'none' }], { duration: n * T * 1000, easing: 'ease-in-out' });
        o.hartjes(k, 6);
        await o.na(700); if (o.klaar) return;
        o.zeg();
        await o.na(n * T * 1000 - 400);
      },
      // Callum: een clubdeuntje van Moonside; de bril danst mee, in de glazen komt de maan op
      bril: async (o, k) => {
        const B = 0.26, n = 12, bril = $k(k, '.cl-bril');
        for (let i = 0; i < n; i++) {
          toon(o.uit, 150, i * B, 0.2, 'sine', 0.08, 42);
          ruis(o.uit, i * B + B / 2, 0.04, 0.02, 8000, 1, null, 'highpass');
          toon(o.uit, [55, 55, 65.4, 49][i % 4], i * B, B * 0.9, 'sawtooth', 0.012);
        }
        [784, 988, 1175].forEach((f, i) => toon(o.uit, f, 0.5 + i * 0.12, 0.4, 'sine', 0.018));
        const dans = [];
        for (let i = 0; i <= n; i++) dans.push({ transform: i % 2 ? `translateY(-7px) rotate(${i % 4 === 1 ? -4 : 4}deg)` : 'none', offset: i / n });
        o.anim(bril, dans, { duration: n * B * 1000 });
        o.anim($k(k, '.cl-maan'), [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: n * B * 1000 });
        k.querySelectorAll('.cl-glans').forEach(g => o.anim(g, [{ transform: 'none' }, { transform: 'translateX(64px)', offset: 0.5 }, { transform: 'none' }], { duration: 1400, iterations: 2, easing: 'ease-in-out' }));
        o.vonken(k, 14, ['#F2D58A', '#FFF3C4', '#E9B949']);
        await o.na(600); if (o.klaar) return;
        o.zeg();
        await o.na(n * B * 1000 - 500);
      },
      // Dorian Verstronden, de zonde van luiheid: de jas gaapt, zakt in slaap en snurkt; zelfs de spot gaat half uit
      jas: async (o, k) => {
        const lijf = $k(k, '.cl-jas-lijf'), das = $k(k, '.cl-das');
        toon(o.uit, 330, 0, 1.1, 'sine', 0.03, 150); ruis(o.uit, 0, 1, 0.025, 700, 1.5, 300);
        o.anim($k(k, '.cl-mouw-l'), [{ transform: 'none' }, { transform: 'rotate(16deg)', offset: 0.45 }, { transform: 'rotate(16deg)', offset: 0.6 }, { transform: 'none' }], { duration: 1200, easing: 'ease-in-out' });
        o.anim($k(k, '.cl-mouw-r'), [{ transform: 'none' }, { transform: 'rotate(-16deg)', offset: 0.45 }, { transform: 'rotate(-16deg)', offset: 0.6 }, { transform: 'none' }], { duration: 1200, easing: 'ease-in-out' });
        await o.na(1150); if (o.klaar) return;
        o.anim(lijf, [{ transform: 'none' }, { transform: 'translateY(4px) rotate(5deg) scaleY(.955)' }], { duration: 900, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'forwards' });
        o.anim(das, [{ transform: 'none' }, { transform: 'rotate(14deg)' }], { duration: 900, easing: 'ease-in-out', fill: 'forwards' });
        o.zeg();
        for (let i = 0; i < 2; i++) { const t = 0.6 + i * 1.3; ruis(o.uit, t, 0.7, 0.05, 420, 2, 260); toon(o.uit, 88, t + 0.65, 0.5, 'sawtooth', 0.02, 70); toon(o.uit, 720, t + 0.95, 0.3, 'sine', 0.01, 520); }
        o.zzz(k, 4);
        await o.na(900); if (o.klaar) return;
        o.spotZwak();
        await o.na(2000); if (o.klaar) return;
        toon(o.uit, 300, 0, 0.06, 'square', 0.02); toon(o.uit, 450, 0.06, 0.08, 'square', 0.02);
        o.anim(lijf, [{ transform: 'translateY(4px) rotate(5deg) scaleY(.955)' }, { transform: 'translateY(-3px) rotate(-2deg) scaleY(1.02)', offset: 0.4 }, { transform: 'none' }], { duration: 600, easing: 'ease-out', fill: 'forwards' });
        o.anim(das, [{ transform: 'rotate(14deg)' }, { transform: 'none' }], { duration: 600, easing: 'ease-out', fill: 'forwards' });
        await o.na(600);
      },
    };
    // een rol zonder eigen nummertje: een hupje, wat glinsters en een belletje
    async function standaard(o, k) {
      [784, 988, 1175].forEach((f, i) => toon(o.uit, f, i * 0.09, 0.3, 'sine', 0.03));
      o.anim($k(k, '.cl-in'), [{ transform: 'none' }, { transform: 'translateY(-14px) rotate(-4deg)', offset: 0.3 }, { transform: 'none', offset: 0.55 }, { transform: 'translateY(-6px) rotate(3deg)', offset: 0.75 }, { transform: 'none' }], { duration: 900, easing: 'ease-out' });
      o.vonken(k, 12, ['#FFE7A0', '#FFFFFF', '#E9B949']); o.zeg();
      await o.na(1800);
    }

    // ---------- een klein beetje leven als je niets doet (om de paar seconden één rekwisiet, kort)
    const speel = (el, f, d) => (el && el.animate ? el.animate(f, d) : null);
    const glim = k => { const g = [...k.querySelectorAll('.cl-glim')]; speel(g[Math.floor(Math.random() * g.length)], [{ opacity: 0, transform: 'scale(.2) rotate(0)' }, { opacity: 1, transform: 'scale(1.15) rotate(30deg)', offset: 0.45 }, { opacity: 0, transform: 'scale(.2) rotate(60deg)' }], { duration: 900, easing: 'ease-out' }); };
    const wieg = (el, a) => speel(el, [{ transform: 'none' }, { transform: `rotate(${a}deg)`, offset: 0.35 }, { transform: `rotate(${-a / 2}deg)`, offset: 0.7 }, { transform: 'none' }], { duration: 1900, easing: 'ease-in-out' });
    const knipper = (el, hoog) => speel(el, [{ opacity: el && el.classList.contains('cl-pail') ? 1 : 0 }, { opacity: hoog }, { opacity: 0.1 }, { opacity: hoog * 0.8 }, { opacity: el && el.classList.contains('cl-pail') ? 1 : 0 }], { duration: 900 });
    const RUST = {
      staf: k => (Math.random() < 0.5 ? knipper($k(k, '.cl-oog'), 0.6) : wieg($k(k, '.cl-linten'), 6)),
      kroon: k => glim(k),
      klembord: k => (Math.random() < 0.5 ? glim(k) : wieg($k(k, '.cl-pen'), 5)),
      sigaar: k => speel($k(k, '.cl-rook'), [{ transform: 'none', opacity: 0.6 }, { transform: 'translateY(-12px)', opacity: 0, offset: 0.6 }, { transform: 'translateY(8px)', opacity: 0, offset: 0.62 }, { transform: 'none', opacity: 0.6 }], { duration: 2800, easing: 'ease-in-out' }),
      stok: k => glim(k),
      kaarten: k => (Math.random() < 0.5 ? wieg($k(k, '.cl-k3'), 4) : knipper($k(k, '.cl-pail'), 0.15)),
      hoed: k => (Math.random() < 0.5 ? wieg($k(k, '.cl-veer'), -8) : speel($k(k, '.cl-hart'), [{ transform: 'none' }, { transform: 'scale(1.3)' }, { transform: 'none' }, { transform: 'scale(1.2)' }, { transform: 'none' }], { duration: 700 })),
      bril: k => k.querySelectorAll('.cl-glans').forEach(g => speel(g, [{ transform: 'none' }, { transform: 'translateX(64px)' }], { duration: 750, easing: 'ease-in-out' })),
      jas: k => (Math.random() < 0.5 ? glim(k) : wieg($k(k, '.cl-das'), 7)),
    };

    // ---------- de stijl (alle klassen beginnen met cl-)
    const PELMET = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='46' viewBox='0 0 96 46'%3E%3Cdefs%3E%3ClinearGradient id='v' x1='0' x2='1'%3E%3Cstop offset='0' stop-color='%236A0E19'/%3E%3Cstop offset='.22' stop-color='%23B02838'/%3E%3Cstop offset='.5' stop-color='%23861828'/%3E%3Cstop offset='.78' stop-color='%23B02838'/%3E%3Cstop offset='1' stop-color='%236A0E19'/%3E%3C/linearGradient%3E%3ClinearGradient id='s' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23000' stop-opacity='.1'/%3E%3Cstop offset='.6' stop-color='%23000' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23000' stop-opacity='.35'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M0 0H96V22C80 40 16 40 0 22Z' fill='url(%23v)'/%3E%3Cpath d='M0 0H96V22C80 40 16 40 0 22Z' fill='url(%23s)'/%3E%3Cpath d='M0 22C16 40 80 40 96 22' fill='none' stroke='%23F2C94C' stroke-width='2.6'/%3E%3Cpath d='M1.5 25C17 43 79 43 94.5 25' fill='none' stroke='%23C99A2E' stroke-width='5' stroke-dasharray='1.1 2.1'/%3E%3Cpath d='M0 20v15M96 20v15' stroke='%23E9B949' stroke-width='3'/%3E%3Ccircle cx='0' cy='38' r='4' fill='%23E9B949'/%3E%3Ccircle cx='96' cy='38' r='4' fill='%23E9B949'/%3E%3C/svg%3E\")";
    const CSS = `
.coulissen { --cl-lijst: #6A1E27; --cl-lijst-d: #3A0D14; --cl-goud: #D9A93C; --cl-muur: #3B3247; --cl-muur-gloed: rgba(255,226,170,.34); --cl-lat: rgba(255,255,255,.05);
  --cl-lamp: #F1E2BE; --cl-lamp-gloed: rgba(255,200,110,0); --cl-spot: rgba(255,244,212,.26); --cl-plas: rgba(255,238,196,.62); --cl-donker: rgba(14,9,20,.6); --cl-vloer-gloed: rgba(255,200,120,.08);
  --cl-kaart: #F8EDCF; --cl-inkt: #231A26; --cl-zacht: #5A4A3C;
  --cl-kol: 88px; --cl-hoog: 170px; --cl-s: 1; --cl-zij: 22px; --cl-rand: 34px;
  margin: 3.2rem 0 .6rem; position: relative; z-index: 1; }
html[data-thema="donker"] .coulissen { --cl-muur: #19121F; --cl-muur-gloed: rgba(255,196,120,.15); --cl-lat: rgba(255,255,255,.035); --cl-lamp: #FFEBB4; --cl-lamp-gloed: rgba(255,186,90,.7);
  --cl-spot: rgba(255,232,180,.36); --cl-plas: rgba(255,232,180,.7); --cl-donker: rgba(6,3,10,.7); --cl-vloer-gloed: rgba(255,190,100,.24); }
.coulissen h2 { margin: 0 0 1rem; }
.cl-theater { position: relative; padding: 13px 11px 0; border-radius: 22px 22px 10px 10px; background: linear-gradient(var(--cl-lijst), var(--cl-lijst-d));
  box-shadow: inset 0 0 0 2.5px #1E070B, inset 0 0 0 5px var(--cl-goud), inset 0 0 0 7px #4A1018, 0 7px 0 rgba(35,26,38,.28); }
html[data-thema="donker"] .cl-theater { box-shadow: inset 0 0 0 2.5px #1E070B, inset 0 0 0 5px var(--cl-goud), inset 0 0 0 7px #4A1018, 0 8px 0 rgba(0,0,0,.5), 0 0 40px rgba(255,170,80,.08); }
.cl-lampjes { position: absolute; left: 26px; right: 26px; top: 1px; height: 12px; pointer-events: none;
  background: radial-gradient(circle, var(--cl-lamp) 0 2.6px, var(--cl-lamp-gloed) 3.4px, transparent 6px) 0 50% / 20px 12px repeat-x; }
.cl-toneel { position: relative; isolation: isolate; overflow: hidden; border-radius: 13px 13px 3px 3px; padding: 40px 0 24px; background: var(--cl-muur); }
.cl-achter { position: absolute; inset: 0; z-index: 0; pointer-events: none;
  background: radial-gradient(ellipse 55% 65% at 50% 0, var(--cl-muur-gloed), transparent 72%),
    repeating-linear-gradient(90deg, transparent 0 118px, rgba(0,0,0,.28) 118px 120px, var(--cl-lat) 120px 122px, transparent 122px 160px),
    repeating-linear-gradient(62deg, transparent 0 190px, var(--cl-lat) 190px 197px, transparent 197px 260px),
    linear-gradient(transparent 55%, rgba(0,0,0,.35)); }
.cl-schuif { overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; }
.cl-schuif::-webkit-scrollbar { display: none; }
.cl-tafel { position: relative; display: flex; margin: 0; padding: 0 var(--cl-rand) 14px; list-style: none; min-width: 100%; width: max-content; box-sizing: border-box;
  background: repeating-linear-gradient(90deg, rgba(255,255,255,.035) 0 3px, transparent 3px 16px, rgba(0,0,0,.25) 16px 19px, transparent 19px 26px) 0 calc(var(--cl-hoog) + 30px) / 100% 100% no-repeat,
    linear-gradient(#141217, #0B0A0D) 0 calc(var(--cl-hoog) + 30px) / 100% 100% no-repeat; }
.cl-tafel::before { content: ''; position: absolute; left: 0; right: 0; top: calc(var(--cl-hoog) - 14px); height: 34px; z-index: 1; pointer-events: none;
  background: linear-gradient(rgba(255,255,255,.07), transparent 2px), linear-gradient(#0E0D12, #23212B 85%, #2E2B37); }
.cl-tafel::after { content: ''; position: absolute; left: 0; right: 0; top: calc(var(--cl-hoog) + 20px); height: 10px; z-index: 1; pointer-events: none;
  background: linear-gradient(#B07A48, #7A4E2D 40%, #4E3018); box-shadow: 0 3px 4px rgba(0,0,0,.45); }
.cl-plek { position: relative; flex: 1 0 var(--cl-kol); width: var(--cl-kol); display: flex; flex-direction: column; align-items: center; scroll-snap-align: center; }
html[data-thema="donker"] .cl-plek::before { content: ''; position: absolute; left: 50%; top: calc(var(--cl-hoog) * .18); width: 128px; height: calc(var(--cl-hoog) * .95); margin-left: -64px; z-index: 0; pointer-events: none;
  background: radial-gradient(ellipse 50% 50% at 50% 62%, rgba(255,206,130,.17), transparent 72%); }
.cl-krijt { position: absolute; top: calc(var(--cl-hoog) - 9px); left: 50%; width: calc(var(--b) * var(--cl-s) * .78px); height: 13px; transform: translateX(-50%); z-index: 2; pointer-events: none;
  border: 1.5px dashed rgba(255,255,255,.3); border-radius: 50%; }
.cl-prop { position: relative; z-index: 3; display: flex; align-items: flex-end; justify-content: center; width: 100%; height: var(--cl-hoog); margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; border-radius: 10px; }
.cl-prop:focus { outline: none; }
.cl-prop:focus-visible { outline: 2.5px dashed #FFE7A0; outline-offset: -3px; }
.cl-in { display: block; width: calc(var(--b) * var(--cl-s) * 1px); max-width: 100%; margin-bottom: -2px; transform-origin: 50% 100%; }
.cl-in svg { display: block; width: 100%; height: auto; overflow: visible; filter: drop-shadow(0 4px 3px rgba(0,0,0,.45)); }
.cl-in svg g[class], .cl-in svg path[class], .cl-in svg rect[class], .cl-in svg circle[class], .cl-in svg ellipse[class] { transform-box: fill-box; transform-origin: 50% 50%; }
.cl-in svg .cl-kroon-heel, .cl-in svg .cl-hoed-top, .cl-in svg .cl-bril { transform-origin: 50% 100%; }
.cl-in svg .cl-jas-lijf, .cl-in svg .cl-das, .cl-in svg .cl-linten, .cl-in svg .cl-krul-l, .cl-in svg .cl-krul-r { transform-origin: 50% 0; }
.cl-in svg .cl-mouw-l { transform-origin: 85% 2%; } .cl-in svg .cl-mouw-r { transform-origin: 15% 2%; } .cl-in svg .cl-veer { transform-origin: 0 100%; }
.cl-in svg .cl-k1, .cl-in svg .cl-k2, .cl-in svg .cl-k3 { transform-box: view-box; transform-origin: 65px 116px; }
.cl-tape { position: absolute; z-index: 3; top: calc(var(--cl-hoog) + 1px); left: 50%; max-width: calc(100% - 10px); padding: 2px 7px 1px; transform: translateX(-50%) rotate(var(--tr, -2deg)); background: var(--tape-k, #EFE9DC);
  color: #17141B; font-weight: 800; font-size: 10px; line-height: 1.25; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-stretch: 80%;
  clip-path: polygon(0 8%, 4% 0, 9% 12%, 14% 2%, 100% 0, 97% 20%, 100% 42%, 96% 64%, 100% 86%, 95% 100%, 0 100%, 3% 74%, 0 50%, 4% 28%); box-shadow: 0 1px 0 rgba(0,0,0,.4); pointer-events: none; }
.cl-haak { position: relative; z-index: 3; width: 7px; height: 7px; margin-top: 52px; border-radius: 50%; background: #E9C46A; box-shadow: 0 1px 0 rgba(0,0,0,.6); pointer-events: none; }
.cl-kaartje { position: relative; z-index: 3; --r: var(--kr, -2deg); transform: rotate(var(--r)); transform-origin: 50% -12px; margin-top: 12px; width: calc(100% - 12px); max-width: 9.5rem;
  background: var(--cl-kaart); color: var(--cl-inkt); border-radius: 4px; text-align: center; line-height: 1.2; box-shadow: 0 3px 0 rgba(0,0,0,.4); font-size: 10.5px; overflow-wrap: anywhere; hyphens: auto; -webkit-hyphens: auto; }
.cl-kaartje::before { content: ''; position: absolute; left: 50%; top: -12px; width: 1.5px; height: 12px; background: #E8DFC6; transform: translateX(-50%); }
.cl-kaartje::after { content: ''; position: absolute; left: 50%; top: 4px; width: 5px; height: 5px; border-radius: 50%; background: #2B1E2E; transform: translateX(-50%); }
.cl-kk { display: block; margin: 0 0 6px; padding: 11px 4px 3px; border-radius: 4px 4px 0 0; background: var(--k); color: #FFF7E6; font-weight: 800; font-size: 7.5px; letter-spacing: .14em; text-transform: uppercase; }
.cl-kaartje b { display: block; padding: 0 4px; font-size: 12px; line-height: 1.12; letter-spacing: -.01em; font-stretch: 82%; font-variation-settings: 'wdth' 82; hyphens: manual; -webkit-hyphens: manual; overflow-wrap: normal; }
.cl-kr { display: block; padding: 3px 6px 0; color: var(--k); font-weight: 700; }
.cl-ks { display: block; margin: 6px 6px 0; padding-top: 5px; border-top: 1px dashed rgba(35,26,38,.3); font-style: italic; color: var(--cl-zacht); font-size: 10px; }
.cl-kstub { position: relative; display: block; margin-top: 7px; padding: 5px 4px 6px; border-top: 1.5px dotted rgba(35,26,38,.45); font-size: 7.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--cl-zacht); }
.cl-kstub::before, .cl-kstub::after { content: ''; position: absolute; top: -5px; width: 8px; height: 8px; border-radius: 50%; background: #0F0E12; }
.cl-kstub::before { left: -4px; } .cl-kstub::after { right: -4px; }
.cl-plas { position: absolute; left: 0; top: 0; z-index: 2; width: 150px; height: 34px; margin: -17px 0 0 -75px; border-radius: 50%; pointer-events: none; opacity: 0;
  background: radial-gradient(closest-side, var(--cl-plas), transparent); transition: transform .5s cubic-bezier(.3,.7,.3,1), opacity .35s ease; }
.cl-gloedje { position: absolute; left: 0; top: 0; z-index: 2; width: 170px; height: 220px; margin: -110px 0 0 -85px; border-radius: 50%; pointer-events: none; opacity: 0;
  background: radial-gradient(closest-side, rgba(255,236,190,.22), transparent); transition: transform .5s cubic-bezier(.3,.7,.3,1), opacity .35s ease; }
.cl-donker { position: absolute; left: -100%; top: -100%; width: 300%; height: 300%; z-index: 5; pointer-events: none; opacity: 0;
  background: radial-gradient(ellipse 80px 125px at 50% 50%, transparent 55%, var(--cl-donker) 100%); transition: opacity .25s ease; }
.cl-bundel { position: absolute; left: 50%; top: -24px; z-index: 6; width: 190px; height: 400px; margin-left: -95px; pointer-events: none; opacity: 0; transform-origin: 50% 0;
  background: linear-gradient(var(--cl-spot), rgba(255,240,200,.04) 92%, transparent); clip-path: polygon(43% 0, 57% 0, 100% 100%, 0 100%);
  transition: transform .5s cubic-bezier(.3,.7,.3,1), opacity .35s ease; }
.coulissen.cl-mik .cl-plas, .coulissen.cl-mik .cl-gloedje { opacity: .75; } .coulissen.cl-mik .cl-bundel { opacity: .55; }
.coulissen.cl-speelt .cl-plas, .coulissen.cl-speelt .cl-gloedje, .coulissen.cl-speelt .cl-bundel, .coulissen.cl-speelt .cl-donker { opacity: 1; }
.coulissen.cl-speelt .cl-plas, .coulissen.cl-speelt .cl-gloedje, .coulissen.cl-speelt .cl-bundel { transition-duration: .12s; }
.coulissen.cl-zwak .cl-bundel, .coulissen.cl-zwak .cl-plas { opacity: .35; transition-duration: 1.2s; }
.cl-zij { position: absolute; top: 0; bottom: 0; z-index: 8; width: var(--cl-zij); pointer-events: none;
  background: repeating-linear-gradient(90deg, #4E0B14 0 4px, #8E1F2C 4px 9px, #6A1220 9px 13px); }
.cl-zij.l { left: 0; box-shadow: inset -8px 0 10px rgba(0,0,0,.5); } .cl-zij.r { right: 0; box-shadow: inset 8px 0 10px rgba(0,0,0,.5); }
.cl-doek { position: absolute; top: 0; bottom: 0; z-index: 9; width: calc(50% + 1px); pointer-events: none;
  background: linear-gradient(rgba(0,0,0,.35), transparent 16%, transparent 78%, rgba(0,0,0,.45)),
    repeating-linear-gradient(90deg, #5E0D17 0, #9E1E2C 9px, #C9394A 15px, #A12131 21px, #5E0D17 30px);
  box-shadow: inset 0 -8px 0 #C99A2E, inset 0 -10px 0 #6B4A12; transition: transform 1.7s cubic-bezier(.55,.06,.25,1); }
.cl-doek.l { left: 0; transform-origin: 0 0; } .cl-doek.r { right: 0; transform-origin: 100% 0; }
.cl-doek.l::after, .cl-doek.r::after { content: ''; position: absolute; top: 0; bottom: 0; width: 14px; }
.cl-doek.l::after { right: 0; background: linear-gradient(90deg, transparent, rgba(0,0,0,.4)); } .cl-doek.r::after { left: 0; background: linear-gradient(90deg, rgba(0,0,0,.4), transparent); }
.coulissen.cl-dicht .cl-doek { pointer-events: auto; cursor: pointer; }
.coulissen.cl-open .cl-doek { transform: scaleX(var(--cl-open, .09)); }
.cl-schoof { position: absolute; left: 0; right: 0; top: 0; z-index: 10; height: 46px; pointer-events: none;
  background: linear-gradient(#3A0910, #6A0E19 60%) 0 0 / 100% 9px no-repeat, ${PELMET} 0 7px / 96px 46px repeat-x; filter: drop-shadow(0 4px 3px rgba(0,0,0,.35)); }
.cl-schoof::before { content: ''; position: absolute; left: 0; right: 0; top: 7px; height: 3px; background: linear-gradient(90deg, #8A6420, #F2C94C, #8A6420, #F2C94C, #8A6420); }
.cl-vloer { position: absolute; left: 0; right: 0; bottom: 0; z-index: 10; height: 24px; pointer-events: none;
  background: radial-gradient(ellipse 9px 6px at 50% 100%, var(--cl-lamp) 0 55%, transparent 60%) 0 100% / 64px 8px repeat-x,
    linear-gradient(#7A4E2D, #4E3018 60%, #2E1C0E); box-shadow: 0 -2px 0 rgba(255,220,170,.18); }
.cl-vloer::before { content: ''; position: absolute; left: 0; right: 0; bottom: 100%; height: 60px; background: linear-gradient(transparent, var(--cl-vloer-gloed)); }
.cl-bord { position: absolute; left: 50%; top: 30px; z-index: 7; width: 210px; margin-left: -105px; padding: 10px 12px 12px; text-align: center; pointer-events: none; transform: translateY(-260px); transform-origin: 50% -40px;
  background: linear-gradient(#3B2414, #22140B); border: 3px solid #D9A93C; border-radius: 8px; box-shadow: 0 6px 0 rgba(0,0,0,.4), inset 0 0 0 2px #22140B; color: #FFE7A0; }
.cl-bord::before, .cl-bord::after { content: ''; position: absolute; bottom: 100%; width: 2px; height: 120px; background: #C8BFA8; }
.cl-bord::before { left: 26px; } .cl-bord::after { right: 26px; }
.cl-bord b { display: block; font-size: 30px; line-height: 1; letter-spacing: .04em; text-shadow: 0 2px 0 #8A3A10, 0 0 12px rgba(255,190,90,.55); }
.cl-bord span { display: block; margin-top: 5px; font-size: 11px; font-weight: 700; color: #F4E6C4; }
.cl-bloem { position: absolute; left: 0; top: 0; z-index: 7; width: 26px; height: 26px; margin: -13px 0 0 -13px; pointer-events: none; }
.cl-vonk { position: absolute; left: 0; top: 0; z-index: 7; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; pointer-events: none; }
.cl-vonk.blad { width: 9px; height: 7px; border-radius: 70% 0 70% 0; }
.cl-maanbol { position: absolute; left: 0; top: 0; z-index: 1; width: 58px; height: 58px; margin: -29px 0 0 -29px; border-radius: 50%; pointer-events: none; opacity: 0;
  background: radial-gradient(circle at 40% 38%, #FFF8E0, #F2D58A 62%, #D9B25E); box-shadow: 0 0 34px 6px rgba(255,226,150,.45); }
.cl-bok { position: absolute; left: 0; top: 0; z-index: 2; width: 52px; height: 34px; margin: -17px 0 0 -26px; pointer-events: none; }
.cl-bok svg { display: block; width: 100%; height: 100%; }
.cl-ballon { position: absolute; left: 0; top: 0; z-index: 12; max-width: 13rem; padding: .4rem .7rem .45rem; border-radius: 12px; background: #FBF6E9; color: #231A26; font-weight: 800; font-size: .9rem; line-height: 1.25;
  box-shadow: 0 0 0 2.5px #231A26, 0 4px 0 2.5px rgba(0,0,0,.35); pointer-events: none; text-align: center; }
.cl-ballon::after { content: ''; position: absolute; left: var(--pijl, 50%); bottom: -7px; width: 12px; height: 12px; margin-left: -6px; background: #FBF6E9; box-shadow: 2.5px 2.5px 0 #231A26; transform: rotate(45deg); }
.cl-ballon.midden::after { display: none; }
.cl-zzz { position: absolute; left: 0; top: 0; z-index: 12; pointer-events: none; font-weight: 800; color: #DCE4F5; text-shadow: 0 2px 0 rgba(0,0,0,.45); }
.cl-zzz.hart { color: #E8384A; text-shadow: 0 2px 0 rgba(0,0,0,.35); }
html:not([data-thema="donker"]) .cl-zzz:not(.hart) { color: #8FA2C8; text-shadow: 0 2px 0 rgba(35,26,38,.25); }
.cl-onder { display: flex; align-items: center; justify-content: space-between; gap: .4rem 1rem; flex-wrap: wrap; margin-top: .75rem; }
.cl-tip { margin: 0; color: var(--tg-zacht, #5A4A3C); font-size: .9rem; font-weight: 600; }
.cl-pijlen { display: none; gap: .5rem; }
.coulissen.cl-schuift .cl-pijlen { display: flex; }
.cl-pijlen button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 2.5px solid var(--tg-knop-rand, #231A26); background: var(--tg-knop, #fff); color: var(--tg-knop-tekst, #231A26); cursor: pointer; font: inherit; }
.cl-pijlen button:disabled { opacity: .35; cursor: default; }
.cl-pijlen button:focus-visible { outline: 3px solid var(--tg-focus, #2F6FB5); outline-offset: 2px; }
.cl-pijlen svg { width: 18px; height: 18px; }
.cl-meld { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 640px) {
  .coulissen { --cl-kol: 132px; --cl-hoog: 204px; --cl-s: 1.22; --cl-zij: 16px; --cl-rand: 28px; margin-top: 2.6rem; }
  .cl-theater { padding: 11px 8px 0; border-radius: 18px 18px 8px 8px; }
  .cl-kaartje { font-size: 11.5px; } .cl-kaartje b { font-size: 13.5px; } .cl-ks { font-size: 11px; } .cl-kk, .cl-kstub { font-size: 8px; }
  .cl-tape { font-size: 11px; }
}
@media (prefers-reduced-motion: reduce) { .cl-doek, .cl-bundel, .cl-plas, .cl-gloedje, .cl-donker, .cl-bord { display: none; } }
.coulissen.cl-rustig .cl-doek, .coulissen.cl-rustig .cl-bundel, .coulissen.cl-rustig .cl-plas, .coulissen.cl-rustig .cl-gloedje, .coulissen.cl-rustig .cl-donker, .coulissen.cl-rustig .cl-bord { display: none; }
`;

    const veilig = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const TAPE = ['#EFE9DC', '#F6E27A', '#F7B9C8', '#BFE3F2', '#C9EFC4'];
    const PIJL = r => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${r ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}"/></svg>`;
    const ROOS = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 13l9 11" stroke="#2E7A3A" stroke-width="2.4" stroke-linecap="round"/><path d="M17 18q5-3 6 1q-4 2-6-1z" fill="#3E9A4A"/><circle cx="11" cy="11" r="7.5" fill="#C8323C" stroke="#7A1420" stroke-width="1.3"/><path d="M11 6q4 1 3 5t-5 3q-3-2-1-5" fill="none" stroke="#7A1420" stroke-width="1.3"/><path d="M7 8q-1 3 1 5" fill="none" stroke="#E86A74" stroke-width="1.1"/></svg>';
    const BOK = '<svg viewBox="0 0 52 34" aria-hidden="true"><g fill="#1B1422" stroke="#FFE7A0" stroke-width=".8" stroke-opacity=".55" stroke-linejoin="round"><path d="M21 9q-9 2-15 9q7-1 13-5z"/><ellipse cx="24" cy="20" rx="13" ry="6.5"/><path d="M34 17l7-6 6 1 1 4-4 3h-4l-3 4z"/><path d="M42 11q2-7 8-7q-4 2-5 8z"/><path d="M45 19l-1 6-2.4-4.6z"/><circle cx="22" cy="6" r="2.8"/><path d="M19.6 8.4l-1.6 7h7l-1.4-7z"/></g><g stroke="#1B1422" stroke-width="2.4" stroke-linecap="round"><path d="M15 24l-6 6M18 25l-3 7M30 24l5 6M33 23l3 7"/></g></svg>';

    // ---------- opbouwen. plaats(sec) zet het theater op de pagina; opties.minder: rustig, zonder doek en spot
    function bouw(plaats, opties) {
      opties = opties || {};
      const reduce = opties.minder != null ? opties.minder : !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (!document.getElementById('cl-stijl')) { const st = document.createElement('style'); st.id = 'cl-stijl'; st.textContent = CSS; document.head.appendChild(st); }
      const label = p => p.wat + ' van ' + p.naam + (p.rol ? ', ' + p.rol : '') + ', uit ' + p.show + '. Tik voor een kort optreden.';
      const kaartje = (p, i) => `<span class="cl-kaartje" aria-hidden="true" style="--kr:${[-2.5, 1.8, -1.2, 2.4, -1.8][i % 5]}deg"><span class="cl-kk">★ Toegang ★</span><b>${veilig(p.naam)}</b>${p.rol ? `<span class="cl-kr">${veilig(p.rol)}</span>` : ''}<span class="cl-ks">${veilig(p.show)}</span><span class="cl-kstub">Rij 1 · stoel ${i + 1}</span></span>`;
      const sec = document.createElement('section');
      sec.className = 'coulissen' + (reduce ? ' cl-rustig' : ' cl-dicht'); sec.setAttribute('aria-labelledby', 'cl-kop'); sec.lang = 'nl';
      sec.innerHTML = `<h2 id="cl-kop"><span>Uit de coulissen</span></h2>
        <div class="cl-theater">
          <div class="cl-lampjes" aria-hidden="true"></div>
          <div class="cl-toneel">
            <div class="cl-achter" aria-hidden="true"></div>
            <div class="cl-gloedje" aria-hidden="true"></div><div class="cl-plas" aria-hidden="true"></div>
            <div class="cl-schuif"><ul class="cl-tafel" aria-label="Rekwisieten van Rubens rollen">${PROPS.map((p, i) => `<li class="cl-plek" style="--b:${p.b};--k:${p.kleur}">
              <span class="cl-krijt" aria-hidden="true"></span>
              <button class="cl-prop" type="button" data-prop="${p.id}" aria-label="${veilig(label(p))}"><span class="cl-in">${SVG[p.id] || ''}</span></button>
              <span class="cl-tape" aria-hidden="true" style="--tape-k:${TAPE[i % TAPE.length]};--tr:${[-2, 1.5, -1, 2.5, -2.5][i % 5]}deg">${veilig(p.wat)}</span>
              <span class="cl-haak" aria-hidden="true"></span>${kaartje(p, i)}</li>`).join('')}</ul></div>
            <div class="cl-donker" aria-hidden="true"></div><div class="cl-bundel" aria-hidden="true"></div>
            <div class="cl-bord" aria-hidden="true"><b>Bravo!</b><span>Applaus voor alle rollen</span></div>
            <div class="cl-zij l" aria-hidden="true"></div><div class="cl-zij r" aria-hidden="true"></div>
            ${reduce ? '' : '<div class="cl-doek l" aria-hidden="true"></div><div class="cl-doek r" aria-hidden="true"></div>'}
            <div class="cl-schoof" aria-hidden="true"></div><div class="cl-vloer" aria-hidden="true"></div>
          </div>
        </div>
        <div class="cl-onder"><p class="cl-tip">Tik op een rekwisiet voor een kort optreden.</p>
          <div class="cl-pijlen"><button type="button" data-pijl="-1" aria-label="Vorige rekwisieten">${PIJL(0)}</button><button type="button" data-pijl="1" aria-label="Volgende rekwisieten">${PIJL(1)}</button></div></div>
        <div class="cl-meld" aria-live="polite"></div>`;
      plaats(sec);

      const $ = s => sec.querySelector(s), theater = $('.cl-theater'), toneel = $('.cl-toneel'), schuif = $('.cl-schuif'), tafel = $('.cl-tafel');
      const plas = $('.cl-plas'), gloedje = $('.cl-gloedje'), bundel = $('.cl-bundel'), donker = $('.cl-donker'), meld = $('.cl-meld');
      const knop = id => sec.querySelector(`.cl-prop[data-prop="${id}"]`);
      if (window.matchMedia && matchMedia('(pointer: coarse)').matches) $('.cl-tip').textContent = 'Tik op een rekwisiet voor een kort optreden. Veeg opzij voor alle rollen.';

      // ---- de spot: richt de bundel, de lichtplas en het gat in het donker op een rekwisiet (alleen transform en opacity)
      let doelId = null, volg = 0, speelt = null, huidig = null, slotBezig = false, open = reduce, inBeeld = false;
      function richt(id) {
        const b = knop(id); if (!b || reduce) return;
        const s = toneel.getBoundingClientRect(), q = b.querySelector('.cl-in').getBoundingClientRect();
        const x = q.left + q.width / 2 - s.left, voet = q.bottom - s.top - 4, midden = q.top + q.height * 0.45 - s.top;
        const dx = x - s.width / 2, dy = voet + 24, hoek = -Math.atan2(dx, dy) * 180 / Math.PI, lang = Math.hypot(dx, dy) + 20;
        bundel.style.transform = `rotate(${hoek.toFixed(2)}deg) scaleY(${(lang / 400).toFixed(3)})`;
        plas.style.transform = `translate(${x.toFixed(1)}px, ${voet.toFixed(1)}px)`;
        gloedje.style.transform = `translate(${x.toFixed(1)}px, ${midden.toFixed(1)}px)`;
        donker.style.transform = `translate(${(x - s.width / 2).toFixed(1)}px, ${(midden - s.height / 2).toFixed(1)}px)`;
        doelId = id;
      }
      function mik(id) { if (reduce || !open || slotBezig) return; richt(id); sec.classList.add('cl-mik'); }
      function mikWeg() { if (!speelt) { sec.classList.remove('cl-mik'); doelId = null; } }
      schuif.addEventListener('scroll', () => { if (doelId && !volg) volg = requestAnimationFrame(() => { volg = 0; if (doelId) richt(doelId); }); werkPijlen(); }, { passive: true });
      tafel.addEventListener('pointerover', e => { const l = e.target.closest('.cl-plek'); if (!l || e.pointerType === 'touch') return; mik(l.querySelector('.cl-prop').dataset.prop); });
      tafel.addEventListener('pointerleave', mikWeg);
      tafel.addEventListener('focusin', e => { const b = e.target.closest('.cl-prop'); if (!b) return; openDoek(); b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); setTimeout(() => mik(b.dataset.prop), reduce ? 0 : 280); });
      tafel.addEventListener('focusout', e => { if (!tafel.contains(e.relatedTarget)) mikWeg(); });
      tafel.addEventListener('keydown', e => {
        const knoppen = [...tafel.querySelectorAll('.cl-prop')], i = knoppen.indexOf(document.activeElement); if (i < 0) return;
        const j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? knoppen.length - 1 : -2;
        if (j === -2) return; e.preventDefault(); knoppen[Math.max(0, Math.min(knoppen.length - 1, j))].focus();
      });

      // ---- het doek: gaat open als het theater in beeld komt, en stil weer dicht als het helemaal uit beeld is
      function zetOpen() { const w = toneel.getBoundingClientRect().width / 2, bos = (parseFloat(getComputedStyle(sec).getPropertyValue('--cl-rand')) || 34) + 6; if (w) sec.style.setProperty('--cl-open', Math.min(0.4, bos / w).toFixed(3)); }
      function openDoek() {
        if (open || reduce) return; open = true; zetOpen(); sec.classList.remove('cl-dicht'); sec.classList.add('cl-open');
        ruis(null, 0, 1.5, 0.03, 380, 0.7, 1300, 'lowpass');
        planRust();
      }
      function sluitDoek(stil) {
        if (reduce) return; open = false; sec.classList.remove('cl-open'); sec.classList.add('cl-dicht'); mikWeg();
        if (stil) sec.querySelectorAll('.cl-doek').forEach(d => { d.style.transition = 'none'; void d.offsetWidth; d.style.transition = ''; });
      }
      sec.querySelectorAll('.cl-doek').forEach(d => d.addEventListener('click', () => { mag = true; openDoek(); }));
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(es => {
          for (const e of es) {
            inBeeld = e.isIntersecting;
            if (e.intersectionRatio >= 0.3 && !open && !slotBezig) setTimeout(() => { if (inBeeld) openDoek(); }, 250);
            if (!e.isIntersecting && open && !slotBezig && !speelt) sluitDoek(true);
            planRust();
          }
        }, { threshold: [0, 0.3] }).observe(theater);
      } else { inBeeld = true; openDoek(); }

      // ---- de pijltjes (alleen als de rij niet past)
      function werkPijlen() {
        sec.classList.toggle('cl-schuift', schuif.scrollWidth > schuif.clientWidth + 2);
        const kn = sec.querySelectorAll('.cl-pijlen button');
        kn[0].disabled = schuif.scrollLeft < 4; kn[1].disabled = schuif.scrollLeft > schuif.scrollWidth - schuif.clientWidth - 4;
      }
      sec.querySelector('.cl-pijlen').addEventListener('click', e => { const b = e.target.closest('[data-pijl]'); if (b) schuif.scrollBy({ left: +b.dataset.pijl * schuif.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' }); });
      addEventListener('resize', () => { zetOpen(); werkPijlen(); if (doelId) richt(doelId); });
      werkPijlen(); requestAnimationFrame(werkPijlen);

      // ---- een optreden
      const gespeeld = new Set(), beurt = {};
      function nieuwOptreden(id) {
        const o = { id, klaar: false, anims: [], timers: [], nodes: [], uit: uitgang() };
        o.anim = (el, f, opt) => { if (reduce || !el || !el.animate) return null; const a = el.animate(f, opt); o.anims.push(a); return a; };
        o.na = ms => new Promise(r => o.timers.push(setTimeout(r, reduce ? Math.min(ms, 400) : ms)));
        o.zeg = () => {
          const p = PROPS.find(x => x.id === id), z = p.zinnen[(beurt[id] = (beurt[id] == null ? 0 : beurt[id] + 1) % p.zinnen.length)];
          ballon(o, knop(id), z); meld.textContent = ''; setTimeout(() => { meld.textContent = p.naam + ': ' + z; }, 30);
        };
        o.spotZwak = () => { if (!reduce) sec.classList.add('cl-zwak'); };
        const vanaf = (k, waar) => { const s = waar.getBoundingClientRect(), q = k.querySelector('.cl-in').getBoundingClientRect(); return { x: q.left - s.left, y: q.top - s.top, w: q.width, h: q.height }; };
        o.vonken = (k, n, kl, blad) => {
          if (reduce) return; const r = vanaf(k, toneel);
          for (let i = 0; i < n; i++) {
            const v = document.createElement('span'); v.className = 'cl-vonk' + (blad ? ' blad' : ''); v.style.background = kl[i % kl.length]; if (!blad) v.style.boxShadow = '0 0 6px ' + kl[i % kl.length];
            toneel.appendChild(v); o.nodes.push(v);
            const x = r.x + r.w * (0.2 + Math.random() * 0.6), y = r.y + r.h * (blad ? 0.1 : 0.25 + Math.random() * 0.4), a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
            const f = blad ? [{ transform: `translate(${x}px,${y}px) rotate(0)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * d}px,${y - 30 - Math.random() * 40}px) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: 0.35 }, { transform: `translate(${x + Math.cos(a) * d * 1.4}px,${y + 90 + Math.random() * 60}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }]
              : [{ transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d - 30}px) scale(.2)`, opacity: 0 }];
            v.animate(f, { duration: (blad ? 1500 : 700) + Math.random() * 800, delay: Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).onfinish = () => v.remove();
          }
        };
        const zwevers = (k, n, tekst, klasse, grootte) => {
          if (reduce) return; const r = vanaf(k, theater);
          for (let i = 0; i < n; i++) {
            const z = document.createElement('span'); z.className = 'cl-zzz' + (klasse ? ' ' + klasse : ''); z.textContent = tekst; z.style.fontSize = (grootte + i * 4) + 'px';
            theater.appendChild(z); o.nodes.push(z);
            const x = r.x + r.w * (klasse ? 0.2 + Math.random() * 0.6 : 0.62), y = r.y + r.h * 0.2, s = klasse && i % 2 ? -1 : 1;
            z.animate([{ transform: `translate(${x}px,${y}px) rotate(-10deg)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `translate(${x + s * (26 + i * 10)}px,${y - 50 - i * 14}px) rotate(14deg)`, opacity: 0 }], { duration: 1900, delay: 300 + i * (klasse ? 380 : 620), easing: 'ease-out', fill: 'both' }).onfinish = () => z.remove();
          }
        };
        o.zzz = (k, n) => zwevers(k, n, 'Z', '', 13);
        o.hartjes = (k, n) => zwevers(k, n, '♥', 'hart', 12);
        o.chaos = () => { for (const p of PROPS) if (p.id !== id) o.anim(knop(p.id).querySelector('.cl-in'), [{ transform: 'none' }, { transform: 'rotate(-5deg) translateY(-3px)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-2deg) translateY(-1px)' }, { transform: 'none' }], { duration: 520, delay: Math.random() * 160 }); };
        o.bok = () => {
          if (reduce) return; const w = toneel.clientWidth, mx = w * 0.62, my = 66;
          const maan = document.createElement('span'); maan.className = 'cl-maanbol'; toneel.appendChild(maan); o.nodes.push(maan);
          maan.style.transform = `translate(${mx}px, ${my}px)`;
          o.anim(maan, [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 3000, fill: 'both' });
          const bok = document.createElement('span'); bok.className = 'cl-bok'; bok.innerHTML = BOK; toneel.appendChild(bok); o.nodes.push(bok);
          const f = []; for (let i = 0; i <= 8; i++) { const x = -40 + (w + 80) * i / 8; f.push({ transform: `translate(${x}px, ${my + 4 + Math.sin(i * 1.4) * 8 - 10 * Math.exp(-Math.pow((x - mx) / 90, 2))}px) rotate(${Math.cos(i * 1.4) * -6}deg)` }); }
          o.anim(bok, f, { duration: 2600, delay: 300, easing: 'linear', fill: 'both' });
        };
        return o;
      }
      function stopOptreden(o) {
        if (!o || o.klaar) return; o.klaar = true;
        o.anims.forEach(a => { try { a.cancel(); } catch (e) {} }); o.timers.forEach(clearTimeout); o.nodes.forEach(n => n.remove());
        if (o.ballon) o.ballon.remove();
        if (o.uit && ac) { const u = o.uit; try { u.gain.setTargetAtTime(0, ac.currentTime, 0.03); setTimeout(() => u.disconnect(), 300); } catch (e) {} }
      }
      function ballon(o, b, tekst) {
        if (o.ballon) o.ballon.remove();
        const el = document.createElement('div'); el.className = 'cl-ballon'; el.textContent = tekst; theater.appendChild(el); o.ballon = el;
        const t = theater.getBoundingClientRect(), q = b.querySelector('.cl-in').getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
        const mx = q.left - t.left + q.width / 2, x = Math.max(6, Math.min(t.width - w - 6, mx - w / 2)), y = Math.max(-h - 4, q.top - t.top - h - 12);
        el.style.setProperty('--pijl', Math.max(14, Math.min(w - 14, mx - x)) + 'px');
        el.style.transform = `translate(${x}px, ${y}px)`;
        if (!reduce) el.animate([{ opacity: 0, transform: `translate(${x}px, ${y + 8}px) scale(.85)` }, { opacity: 1, transform: `translate(${x}px, ${y}px)` }], { duration: 220, easing: 'cubic-bezier(.3,1.5,.5,1)' });
        setTimeout(() => { if (o.ballon !== el) return; o.ballon = null; if (reduce) el.remove(); else el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250 }).onfinish = () => el.remove(); }, 2700);
      }
      async function treedOp(id) {
        const p = PROPS.find(x => x.id === id); if (!p || slotBezig) return;
        mag = true; if (!open) openDoek();
        if (huidig) stopOptreden(huidig);
        const o = nieuwOptreden(id); huidig = o; speelt = id;
        sec.classList.remove('cl-zwak'); richt(id); sec.classList.add('cl-mik', 'cl-speelt'); klak(o.uit);
        gespeeld.add(id);
        try { await (DOEN[id] || standaard)(o, knop(id)); } catch (e) {}
        if (huidig !== o) return;
        stopOptreden(o); huidig = null; speelt = null;
        sec.classList.remove('cl-speelt', 'cl-zwak'); if (!knop(id).matches(':hover, :focus-visible')) mikWeg();
        if (PROPS.every(x => gespeeld.has(x.id))) slot();
      }
      sec.addEventListener('click', e => { const b = e.target.closest('.cl-prop'); if (b) treedOp(b.dataset.prop); });

      // ---- het slotapplaus: buigen, applaus, rozen uit de zaal, een bord dat zakt, en het doek gaat dicht (en weer open)
      async function slot() {
        slotBezig = true; gespeeld.clear();
        const wacht = ms => new Promise(r => setTimeout(r, ms));
        await wacht(500);
        meld.textContent = 'Bravo! Alle rollen hebben opgetreden. Applaus!';
        applaus(5.2);
        if (reduce) {
          const t = document.createElement('div'); t.className = 'cl-ballon midden'; t.textContent = 'Bravo! Applaus voor alle rollen.'; theater.appendChild(t);
          t.style.transform = `translate(${Math.max(6, theater.clientWidth / 2 - t.offsetWidth / 2)}px, 70px)`;
          await wacht(4200); t.remove(); slotBezig = false; return;
        }
        sec.classList.remove('cl-mik', 'cl-speelt');
        const ins = [...tafel.querySelectorAll('.cl-in')];
        const buig = (el, d) => el.animate([{ transform: 'none' }, { transform: 'translateY(3px) rotate(-9deg) scaleY(.93)', offset: 0.45 }, { transform: 'translateY(3px) rotate(-9deg) scaleY(.93)', offset: 0.6 }, { transform: 'none' }], { duration: 900, delay: d, easing: 'ease-in-out' });
        ins.forEach((el, i) => buig(el, 200 + i * 120));
        const s = toneel.getBoundingClientRect(), vilt = tafel.getBoundingClientRect().top - s.top + (parseFloat(getComputedStyle(sec).getPropertyValue('--cl-hoog')) || 170) + 2, bloemen = [];
        for (let i = 0; i < 16; i++) {
          const f = document.createElement('span'); f.className = 'cl-bloem'; f.innerHTML = ROOS; toneel.appendChild(f); bloemen.push(f);
          const x0 = s.width * (0.15 + Math.random() * 0.7), x1 = s.width * (0.08 + Math.random() * 0.84), top = 30 + Math.random() * 60, y1 = vilt + 2 + Math.random() * 10, r = (Math.random() - 0.5) * 720;
          f.animate([{ transform: `translate(${x0}px,${s.height + 30}px) rotate(0)` }, { transform: `translate(${(x0 + x1) / 2}px,${top}px) rotate(${r / 2}deg)`, easing: 'cubic-bezier(.3,0,.7,1)' }, { transform: `translate(${x1}px,${y1}px) rotate(${r}deg)` }],
            { duration: 1100 + Math.random() * 400, delay: 500 + i * 110, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'both' });
          setTimeout(() => toon(null, 900 + Math.random() * 400, 0, 0.06, 'triangle', 0.01, 300), 500 + i * 110);
        }
        const bord = $('.cl-bord');
        const bordAnim = bord.animate([{ transform: 'translateY(-260px) rotate(0)' }, { transform: 'translateY(12px) rotate(2deg)', offset: 0.55 }, { transform: 'translateY(-4px) rotate(-1.5deg)', offset: 0.75 }, { transform: 'translateY(0) rotate(.6deg)', offset: 0.9 }, { transform: 'translateY(0) rotate(0)' }], { duration: 1300, delay: 1300, easing: 'ease-out', fill: 'both' });
        await wacht(2700);
        ins.forEach(el => buig(el, 0));
        await wacht(1300);
        sec.classList.remove('cl-open'); sec.classList.add('cl-dicht'); open = false;
        ruis(null, 0, 1.6, 0.03, 1300, 0.7, 380, 'lowpass');
        await wacht(2200);
        bloemen.forEach(f => f.remove()); bordAnim.cancel();
        await wacht(900);
        slotBezig = false; if (inBeeld) openDoek();
      }

      // ---- een klein beetje leven als je niets doet (alleen als het theater in beeld is en het doek open)
      let rustKlok = 0;
      function planRust() {
        clearTimeout(rustKlok); if (reduce || !inBeeld || !open || document.hidden) return;
        rustKlok = setTimeout(() => {
          if (!speelt && !slotBezig && open) { const p = PROPS[Math.floor(Math.random() * PROPS.length)]; if (RUST[p.id]) RUST[p.id](knop(p.id)); }
          planRust();
        }, 3500 + Math.random() * 4500);
      }
      document.addEventListener('visibilitychange', planRust);

      const api = { sec, PROPS, speel: treedOp, slot, opnieuw() { if (reduce) return; sluitDoek(true); setTimeout(openDoek, 500); }, weg() { clearTimeout(rustKlok); if (huidig) stopOptreden(huidig); sec.remove(); } };
      window.__coulissen = api;   // testhaak
      return api;
    }

    if (window.__clProef) { window.__clProef(bouw); return; }   // de proefpagina bouwt hem zelf
    const plaatsIn = sec => { const rij = document.querySelector('.haak-rij'), main = document.querySelector('main'); if (rij) rij.after(sec); else if (main) main.appendChild(sec); else document.body.appendChild(sec); };
    // Sinds 11 december 2026 wordt het theater pas gebouwd als het bijna in beeld komt (1500 pixels ervoor): het staat onderaan de
    // homepage, en bouwen kostte op een trage telefoon ruim een halve seconde bij het laden. Tot dan houdt een lege plek (.cl-wacht)
    // ongeveer zijn ruimte vrij; die plek schuift home_v6 net als het theater onder de tegels.
    if (!('IntersectionObserver' in window)) { bouw(plaatsIn); return; }
    const wacht = document.createElement('section'); wacht.className = 'coulissen cl-wacht'; wacht.setAttribute('aria-hidden', 'true'); wacht.style.minHeight = '650px';
    plaatsIn(wacht);
    let gebouwd = false;
    const io = new IntersectionObserver(lijst => {
      if (gebouwd || !lijst.some(e => e.isIntersecting)) return;
      gebouwd = true; io.disconnect();
      bouw(sec => wacht.replaceWith(sec));
      const R = window.__rommeltjes; if (R && R.bouwWereld) { try { R.bouwWereld(); } catch (e) {} }
      // de voet kan iets zijn verschoven: wat zich naar de voet richt (zoals het muizengaatje uit de grapjes) zet zichzelf opnieuw neer bij resize
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    }, { rootMargin: '1500px 0px' });
    io.observe(wacht);
  })();
  // ==== COULISSEN eind

  // het gereedschap hangt verspreid over de hele pagina: een paar in het rek bij de titel, de rest los
  const heldRek = document.getElementById('rek-held');
  if (heldRek) heldRek.dataset.gereedschap = 'zaag,hamer,tang';
  const overal = document.createElement('div');
  overal.className = 'rek verspreid'; overal.id = 'rek-overal'; overal.setAttribute('aria-hidden', 'true');
  overal.dataset.gereedschap = 'waterpas,boor,verfroller,schroevendraaier,klem,plakband,rolmaat,beitel,ijzerzaag,steeksleutel,kwast,schaar,duimstok';
  document.body.appendChild(overal);
  const zetHoogte = () => { overal.style.height = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) + 'px'; };
  zetHoogte(); addEventListener('resize', zetHoogte);
  // het gereedschap opnieuw ophangen nu er een plank en sticker bij zijn
  if (window.gereedschapBouw) setTimeout(window.gereedschapBouw, 60);
})();

})();
;(function () {
(function () {
  // GRAPJES: verborgen grapjes op het rommelhoekje. Geen teller, geen hints: wie ze vindt, vindt ze.
  if (window.Grapjes) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const opHome = !!document.querySelector('.haak-rij');

  const stijl = document.createElement('style');
  stijl.textContent = `
    .gr-vallen { position: fixed; top: -40px; z-index: 9998; pointer-events: none; }
    .gr-groot { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 9998; pointer-events: none; font-family: "Bricolage Grotesque", system-ui, sans-serif; font-weight: 800; font-size: clamp(3rem, 14vw, 9rem); color: #F6CB2F; text-shadow: 0 6px 0 #C8323C, 0 12px 0 #2E8B62; }
    dialog.gr-boek { border: 0; border-radius: 12px; padding: 1.2rem 1.3rem; background: #F2DDA0; color: #1F2333; max-width: min(28rem, 94vw); font-family: "Bricolage Grotesque", system-ui, sans-serif; box-shadow: 0 6px 0 rgba(0,0,0,.35); }
    dialog.gr-boek::backdrop { background: rgba(10,14,30,.7); }
    .gr-boek h2 { margin: 0 0 .4rem; } .gr-boek ul { list-style: none; padding: 0; margin: .6rem 0; }
    .gr-boek li { display: flex; gap: .6rem; align-items: center; padding: .35rem 0; border-bottom: 1px solid #D9BE78; }
    .gr-boek li small { display: block; color: #5E5643; }
    .gr-boek button { font: inherit; font-weight: 700; border: 0; border-radius: 6px; padding: .5rem 1rem; background: #C8323C; color: #fff; cursor: pointer; }
    .gr-gat { position: absolute; width: 34px; height: 20px; border-radius: 17px 17px 0 0; background: #0E1630; box-shadow: inset 0 4px 0 #070B18; z-index: 2; cursor: pointer; }
    .gr-muis { position: absolute; left: 6px; bottom: 0; width: 22px; height: 14px; transform: translateY(14px); transition: transform .35s ease; }
    .gr-gat.uit .gr-muis { transform: translateY(2px); }
    .gr-gat { overflow: hidden; }
    .gr-uil { position: absolute; z-index: 3; width: 56px; cursor: pointer; }
    .gr-ballon { position: absolute; z-index: 4; background: #FBF6E9; color: #1F2333; font-family: "Bricolage Grotesque", system-ui, sans-serif; font-weight: 700; font-size: .9rem; padding: .3rem .6rem; border-radius: 8px; box-shadow: 0 2px 0 rgba(0,0,0,.3); white-space: nowrap; pointer-events: none; }
    .gr-vlaggen { position: fixed; left: 0; right: 0; top: 0; height: 34px; z-index: 50; pointer-events: none; }
    @keyframes gr-schud { 10%, 50%, 90% { transform: translate(-6px, 2px); } 30%, 70% { transform: translate(6px, -2px); } }
  `;
  document.head.appendChild(stijl);

  // ---------- geluidje
  let ac = null;
  function toon(f, t0, d, type, v) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (t0 || 0); o.type = type || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(v || 0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.05); } catch (e) {} }
  
  const boek = document.createElement('dialog'); boek.className = 'gr-boek';
  document.body.appendChild(boek);
  const vind = () => {};

  // ---------- vlaaienregen
  const VLAAI = '<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#C98A43" stroke="#7A4E2D" stroke-width="2"/><circle cx="20" cy="20" r="13" fill="#A8162B"/><path d="M8 20h24M20 8v24M11 11l18 18M29 11L11 29" stroke="#E0B07A" stroke-width="2"/><circle cx="20" cy="20" r="3" fill="#E0B07A"/></svg>';
  function regen(html, n) {
    for (let i = 0; i < (reduce ? 6 : n); i++) {
      const v = document.createElement('div'); v.className = 'gr-vallen'; v.innerHTML = html;
      v.style.left = (Math.random() * 96) + 'vw'; document.body.appendChild(v);
      const duur = 2200 + Math.random() * 1600, draai = (Math.random() - 0.5) * 720;
      if (v.animate) v.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: `translateY(${innerHeight + 80}px) rotate(${draai}deg)` }], { duration: duur, delay: Math.random() * 900, easing: 'ease-in', fill: 'both' }).onfinish = () => v.remove();
      else setTimeout(() => v.remove(), 3000);
    }
  }
  function confetti() {
    const kl = ['#C8323C', '#F6CB2F', '#2E8B62'];
    for (let i = 0; i < (reduce ? 10 : 90); i++) regen(`<span style="display:block;width:9px;height:14px;background:${kl[i % 3]};border-radius:2px"></span>`, 1);
  }
  function grootWoord(t) { const g = document.createElement('div'); g.className = 'gr-groot'; g.textContent = t; document.body.appendChild(g); if (g.animate) g.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: .35 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 2000 }).onfinish = () => g.remove(); else setTimeout(() => g.remove(), 1800); }

  // ---------- typen
  let getypt = '';
  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    if (e.key.length !== 1) return;
    getypt = (getypt + e.key.toLowerCase()).slice(-14);
    if (getypt.endsWith('vlaai')) { regen(VLAAI, 34); [523, 659, 784].forEach((f, i) => toon(f, i * 0.12, 0.25)); vind('vlaai'); getypt = ''; }
    else if (getypt.endsWith('alaaf')) { confetti(); grootWoord('Alaaf!'); [392, 523, 659, 784, 659, 784].forEach((f, i) => toon(f, i * 0.13, 0.22, 'square', 0.03)); vind('alaaf'); getypt = ''; }
    else if (getypt.endsWith('ejkeohlemmor')) {
      getypt = ''; vind('spiegel');
      document.documentElement.style.transition = 'transform .6s ease'; document.documentElement.style.transform = 'scaleX(-1)';
      setTimeout(() => { document.documentElement.style.transform = ''; setTimeout(() => { document.documentElement.style.transition = ''; }, 700); }, 3500);
    }
  });

  // ---------- klik-reeksen
  const tellers = {};
  function tel(id, nodig, venster) { const nu = Date.now(), t = (tellers[id] || []).filter(x => nu - x < venster); t.push(nu); tellers[id] = t; if (t.length >= nodig) { tellers[id] = []; return true; } return false; }
  document.addEventListener('click', e => {
    const st = e.target.closest && e.target.closest('.sticker');
    if (st && tel('sticker', 10, 8000)) {
      vind('sticker');
      if (!reduce && st.animate) st.animate([{ transform: 'rotate(var(--r)) scale(1)' }, { transform: 'rotate(360deg) scale(1.4)', offset: .5 }, { transform: 'rotate(720deg) scale(1)' }], { duration: 1200, easing: 'ease-in-out' });
      const b = document.createElement('div'); b.className = 'gr-ballon'; b.textContent = 'Oké, oké! Je mag me hebben.'; const r = st.getBoundingClientRect(); b.style.left = (r.left + scrollX - 40) + 'px'; b.style.top = (r.bottom + scrollY + 6) + 'px'; document.body.appendChild(b); setTimeout(() => b.remove(), 2800);
    }
    const ham = e.target.closest && e.target.closest('.rm-kast-tape'); // vroeger de hamer, toen de dobbelsteen, nu het bordje Rommelkast
    if (ham && tel('hamer', 6, 3500)) {
      vind('duim'); toon(110, 0, 0.3, 'square', 0.06); toon(90, 0.08, 0.3, 'square', 0.05);
      if (!reduce) document.body.style.animation = 'gr-schud .5s'; setTimeout(() => { document.body.style.animation = ''; }, 520);
      grootWoord('Au!');
      // alles in de kast springt even op
      try { if (window.__rommeltjes && window.__rommeltjes.springOp) window.__rommeltjes.springOp(); } catch (x) {}
    }
    const ver = e.target.closest && e.target.closest('.versie');
    if (ver && tel('versie', 5, 3000)) {
      vind('bouwplaats');
      boek.innerHTML = `<h2>De geheime bouwplaats</h2><p>Welkom achter de schermen van het rommelhoekje. Een paar eerlijke cijfers:</p><ul><li>Vlaaien gegeten tijdens het bouwen: 37</li><li>Kopjes koffie: veel te veel</li><li>Keren dat Harrie zijn sok kwijt was: 15</li><li>Rommeltjes die een zetje kregen: ${Math.floor(Date.now() / 86400000) % 900 + 120}</li><li>Rommelbeesten die op een theepot lijken: 2</li></ul><button type="button">Terug naar de voorkant</button>`;
      boek.querySelector('button').addEventListener('click', () => boek.close()); boek.showModal();
    }
  });

  // ---------- alleen op de homepage: het muisje, de nachtuil en de elfde van de elfde
  function homepage() {
    if (!opHome) return;
    const main = document.querySelector('main') || document.body;
    // muizengat onder aan de pagina
    const gat = document.createElement('div'); gat.className = 'gr-gat'; gat.setAttribute('aria-label', 'Een muizengaatje'); gat.setAttribute('role', 'button'); gat.tabIndex = 0;
    gat.innerHTML = '<svg class="gr-muis" viewBox="0 0 22 14" aria-hidden="true"><ellipse cx="11" cy="10" rx="9" ry="6" fill="#9AA0A6"/><circle cx="5" cy="5" r="3" fill="#C9CED6"/><circle cx="17" cy="5" r="3" fill="#C9CED6"/><circle cx="8" cy="9" r="1.2" fill="#1F2333"/><circle cx="14" cy="9" r="1.2" fill="#1F2333"/><circle cx="11" cy="12" r="1.3" fill="#E8577A"/></svg>';
    const zetGat = () => { const voet = document.querySelector('footer') || main; const r = voet.getBoundingClientRect(); gat.style.left = Math.max(10, r.right + scrollX - 70) + 'px'; gat.style.top = (r.top + scrollY - 20) + 'px'; };
    document.body.appendChild(gat); zetGat(); addEventListener('resize', zetGat); setTimeout(zetGat, 1500);
    let uit = false;
    const kijk = () => { uit = true; gat.classList.add('uit'); setTimeout(() => { uit = false; gat.classList.remove('uit'); }, 2600); setTimeout(kijk, 9000 + Math.random() * 12000); };
    setTimeout(kijk, 5000 + Math.random() * 6000);
    const pak = () => { if (!uit) return; vind('muis'); toon(2200, 0, 0.08, 'sine', 0.05); toon(2600, 0.08, 0.08, 'sine', 0.05); gat.classList.remove('uit'); uit = false; const b = document.createElement('div'); b.className = 'gr-ballon'; b.textContent = 'Piep!'; b.style.left = (parseFloat(gat.style.left) - 40) + 'px'; b.style.top = (parseFloat(gat.style.top) - 30) + 'px'; document.body.appendChild(b); setTimeout(() => b.remove(), 2000); };
    gat.addEventListener('click', pak); gat.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') pak(); });
    // nachtuil tussen middernacht en vijf uur
    const uur = new Date().getHours();
    if (uur < 5) {
      const uil = document.createElement('div'); uil.className = 'gr-uil'; uil.setAttribute('role', 'button'); uil.tabIndex = 0; uil.setAttribute('aria-label', 'Een uil');
      uil.innerHTML = '<svg viewBox="0 0 56 64" aria-hidden="true"><path d="M8 20l6-14 8 10h12l8-10 6 14v26q0 14-20 14T8 46z" fill="#8C6A44" stroke="#3A2414" stroke-width="2.5"/><ellipse cx="28" cy="46" rx="12" ry="11" fill="#E8D5A8"/><circle cx="19" cy="27" r="8" fill="#FBF6E9" stroke="#3A2414" stroke-width="2"/><circle cx="37" cy="27" r="8" fill="#FBF6E9" stroke="#3A2414" stroke-width="2"/><circle cx="20" cy="28" r="4" fill="#1F2333"/><circle cx="36" cy="28" r="4" fill="#1F2333"/><path d="M25 34l3 5 3-5z" fill="#E9B949"/><path d="M20 58v4M36 58v4" stroke="#E9B949" stroke-width="3"/></svg>';
      // een vrij plekje dat nooit iets bedekt: de homepage zet hem bovenop de rommelkast (window.__uilPlek, in de homepage-onderdelen);
      // is die er (nog) niet, dan na een paar seconden in de voet, naast het versienummer
      uil.hidden = true; document.body.appendChild(uil);
      if (window.__uilPlek) window.__uilPlek(uil); else window.__uilWacht = uil;
      setTimeout(() => { if (!uil.hidden) return; const v = document.querySelector('footer .versie') || document.querySelector('footer'); if (!v) return; const r = v.getBoundingClientRect(); uil.style.left = (r.left + scrollX - 64) + 'px'; uil.style.top = (r.top + scrollY + r.height - 64) + 'px'; uil.hidden = false; }, 4000);
      const oehoe = () => { vind('uil'); toon(392, 0, 0.35, 'sine', 0.06); toon(330, 0.4, 0.5, 'sine', 0.06); const b = document.createElement('div'); b.className = 'gr-ballon'; b.textContent = 'Oehoe! Jij bent ook laat op, hè?'; b.style.left = (parseFloat(uil.style.left) - 60) + 'px'; b.style.top = (parseFloat(uil.style.top) - 34) + 'px'; document.body.appendChild(b); setTimeout(() => b.remove(), 3000); };
      uil.addEventListener('click', oehoe); uil.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') oehoe(); });
    }
    // de elfde van de elfde: vlaggetjes in rood, geel en groen
    const d = new Date();
    if (d.getMonth() === 10 && d.getDate() === 11) {
      const v = document.createElement('div'); v.className = 'gr-vlaggen';
      let svg = '<svg width="100%" height="34" preserveAspectRatio="none" viewBox="0 0 1000 34" aria-hidden="true"><path d="M0 4Q500 22 1000 4" stroke="#F2DDA0" stroke-width="2" fill="none"/>';
      for (let i = 0; i < 40; i++) { const x = i * 25 + 5, y = 4 + Math.sin(Math.PI * x / 1000) * 14; svg += `<path d="M${x} ${y.toFixed(1)}l14 0l-7 16z" fill="${['#C8323C', '#F6CB2F', '#2E8B62'][i % 3]}"/>`; }
      v.innerHTML = svg + '</svg>'; document.body.appendChild(v);
      setTimeout(() => { grootWoord('Alaaf!'); vind('elfelf'); }, 1200);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', homepage); else homepage();

  // ---------- voor wie in de console kijkt
  try { console.log('%cHé, nieuwsgierig aagje!', 'font: 800 20px sans-serif; color: #C8323C'); console.log('%cHier valt niks te zien. Of toch wel?', 'font: 600 13px sans-serif; color: #2F4C8F'); } catch (e) {}
  window.Grapjes = true;
})();

})();

/* home_v6.js: de homepage als tegels (richting A), met licht en donker.
   Leest de categorieën, kaartjes en voortgang die home_v8 opbouwt, en tekent ze als tegels.
   Het logo, de sticker en de coulissen komen uit hun eigen onderdelen en blijven zoals ze zijn. */
(() => {
  'use strict';
  if (window.__v6) return;
  const $ = s => document.querySelector(s);
  const veilig = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const minder = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ================= licht en donker
  const THEMA = 'rommelhoekje-thema';
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : { matches: false };
  const keuze = () => { try { const k = localStorage.getItem(THEMA); return k === 'licht' || k === 'donker' ? k : 'auto'; } catch (e) { return 'auto'; } };

  // ================= de neondag (zie "De neondag" in CLAUDE.md): op de dagen in NEONDAGEN (Nederlandse tijd) is de homepage voor
  // iedereen een dagje neon, in een eigen ontwerp: een zonsondergang met palmen, een stad en een raster, in roze, oranje, paars en
  // turquoise. Per apparaat uit te zetten (localStorage rommelhoekje-neon = de dag dat je hem uitzette; bewust niet in SLEUTELS).
  // Vooraf bekijken: ?neon achter het adres. Het voorbeeld in de werkplaats volgt de dag van __feestVoorbeeld.
  // per dag: waarom het neon is (lang op een computer, kort op een telefoon)
  const NEONDAGEN = [
    { dag: '2026-11-19', lang: 'Vandaag komt GTA VI uit. Daarom is het rommelhoekje een dagje neon.', kort: 'Vandaag komt GTA VI uit' }
  ];
  const NEON = 'rommelhoekje-neon';
  const neonProef = /[?&]neon(=1|=aan)?(&|$)/.test(location.search);
  const NEON_CSS = `
/* de neondag: dezelfde opbouw als donker (data-thema="donker"), met eigen kleuren erover */
html[data-neon][data-thema] { --tg-bg: #12051F; --tg-stip: transparent; --tg-tekst: #FFF0FA; --tg-zacht: #EBCBF3; --tg-knop: #22093C; --tg-knop-tekst: #FFF0FA; --tg-knop-rand: #FF4FB0; --tg-actief: #2DE2E6; --tg-actief-tekst: #12051F; --tg-rand: #0B0316; --tg-schaduw: 0 0 0 2px rgba(255,79,176,.8), 0 0 20px rgba(255,79,176,.35); --tg-zweef: 0 0 0 2px #2DE2E6, 0 0 28px rgba(45,226,230,.55); --tg-brief: #FFF5FC; --tg-focus: #2DE2E6; color-scheme: dark; }
html[data-neon], html[data-neon] body.v6-body { background-color: #12051F !important; background-image: linear-gradient(rgba(255,79,176,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,79,176,.055) 1px, transparent 1px), linear-gradient(180deg, #12051F 0, #1C0835 30%, #24093F 65%, #12051F 100%) !important; background-size: 48px 48px, 48px 48px, 100% 100% !important; }
/* het logo: RUBEN'S als roze tape, ROMMELHOEKJE als neonbuis */
html[data-neon] .held .tape.rood { background: linear-gradient(100deg, #E0157A 0%, #E8305C 55%, #EC4A2E 100%); color: #FFF7FC; text-shadow: 0 2px 0 rgba(110,0,50,.5); box-shadow: 0 5px 0 rgba(0,0,0,.4), 0 0 32px rgba(255,46,136,.6); }
html[data-neon] .held .tape.zwart { background: #160627; color: #F2FEFF; text-shadow: 0 0 2px #FFFFFF, 0 0 10px #2DE2E6, 0 0 24px #2DE2E6, 0 0 44px rgba(45,226,230,.55); box-shadow: 0 5px 0 rgba(0,0,0,.45), 0 0 0 2px #2DE2E6, 0 0 28px rgba(45,226,230,.5), inset 0 0 18px rgba(45,226,230,.18); }
html[data-neon] .briefje { box-shadow: 0 4px 0 rgba(0,0,0,.4), 0 0 34px rgba(255,79,176,.4) !important; }
html[data-neon] .briefje::before { background: #2DE2E6; box-shadow: 0 0 10px #2DE2E6; }
html[data-neon] main h2 span { background: linear-gradient(95deg, #FF4FB0, #FFA24C); color: #1A0628; box-shadow: 0 3px 0 rgba(0,0,0,.4), 0 0 22px rgba(255,79,176,.5); }
/* de tegels: elk een eigen kleurverloop met een gloeiende rand */
html[data-neon] .tg-vlak { background: var(--nn-g) !important; border-color: #0B0316; box-shadow: 0 0 0 2px var(--nn-k), 0 0 24px -6px var(--nn-k); }
html[data-neon] .tg-vlak::before { background: rgba(255,255,255,.26); }
html[data-neon] .tg-tegel:hover .tg-vlak, html[data-neon] .tg-tegel:focus-visible .tg-vlak { box-shadow: 0 0 0 3px var(--nn-k), 0 0 34px 0 var(--nn-k); }
html[data-neon] .tg-tegel:nth-child(6n+1) { --nn-g: linear-gradient(140deg, #FF6AD5, #FFB86B); --nn-k: #FF6AD5; }
html[data-neon] .tg-tegel:nth-child(6n+2) { --nn-g: linear-gradient(140deg, #9B6BFF, #2DE2E6); --nn-k: #2DE2E6; }
html[data-neon] .tg-tegel:nth-child(6n+3) { --nn-g: linear-gradient(140deg, #FF5C8A, #FFD36E); --nn-k: #FF5C8A; }
html[data-neon] .tg-tegel:nth-child(6n+4) { --nn-g: linear-gradient(140deg, #C774E8, #FF9AD5); --nn-k: #C774E8; }
html[data-neon] .tg-tegel:nth-child(6n+5) { --nn-g: linear-gradient(140deg, #22C8FF, #B967FF); --nn-k: #22C8FF; }
html[data-neon] .tg-tegel:nth-child(6n+6) { --nn-g: linear-gradient(140deg, #FF8A3D, #FF3D9A); --nn-k: #FF8A3D; }
html[data-neon] .tg-nieuw { background: #2DE2E6; color: #12051F; box-shadow: 0 0 12px rgba(45,226,230,.7); }
html[data-neon] .tg-voortgang i { background: rgba(255,255,255,.14); }
html[data-neon] .tg-voortgang em { background: linear-gradient(90deg, #FF4FB0, #FF9F45); box-shadow: 0 0 8px rgba(255,79,176,.8); }
html[data-neon] .tg-weergave, html[data-neon] .tg-rommelknop, html[data-neon] .tg-filters button { box-shadow: 0 0 14px rgba(255,79,176,.3); }
html[data-neon] .tg-blad { box-shadow: 0 4px 0 rgba(0,0,0,.4), 0 0 22px rgba(255,79,176,.45); }
html[data-neon] .v6-body footer .versie { background: #2DE2E6; color: #12051F !important; box-shadow: 0 0 14px rgba(45,226,230,.55); }
/* ruimte voor het bordje bovenaan (de hele dag, ook als neon uit staat: dan verspringt er niets) */
html[data-neondag] main { padding-top: max(9vh, 5.3rem); }
#nn-bord { position: absolute; top: 12px; left: 1.5rem; z-index: 5; display: flex; align-items: center; gap: .7rem; max-width: calc(100% - 3rem); padding: 3px 3px 3px 16px; border-radius: 999px; background: var(--tg-knop); color: var(--tg-knop-tekst); border: 2.5px solid var(--tg-knop-rand); font-weight: 800; font-size: .9rem; line-height: 1.2; box-shadow: 0 3px 0 rgba(0,0,0,.2); }
#nn-bord[hidden] { display: none; }
#nn-bord .nn-kort { display: none; }
#nn-bord button { flex: none; min-height: 40px; padding: 0 16px; border-radius: 999px; border: 0; background: var(--tg-actief); color: var(--tg-actief-tekst); font: inherit; font-weight: 800; cursor: pointer; }
#nn-bord button:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 2px; }
html[data-neon] #nn-bord { background: rgba(18,5,31,.84); color: #FFE9F7; border-color: #FF4FB0; text-shadow: 0 0 8px rgba(255,79,176,.95); box-shadow: 0 0 0 1px rgba(255,79,176,.35), 0 0 20px rgba(255,79,176,.55), inset 0 0 14px rgba(255,79,176,.22); }
html[data-neon] #nn-bord button { background: #2DE2E6; color: #12051F; text-shadow: none; box-shadow: 0 0 14px rgba(45,226,230,.6); }
@media (max-width: 560px) {
  html[data-neondag] main { padding-top: max(7vh, 4.6rem); }
  #nn-bord { left: 1rem; top: 8px; max-width: calc(100% - 2rem); font-size: .82rem; padding-left: 12px; gap: .5rem; }
}
@media (max-width: 999px) { #nn-bord .nn-lang { display: none; } #nn-bord .nn-kort { display: inline; } }
#nn-bord .nn-e { margin-right: .35em; }
@media (max-width: 400px) { #nn-bord { font-size: .78rem; padding-left: 10px; gap: .4rem; } #nn-bord button { padding: 0 12px; } }
@media (max-width: 359px) { #nn-bord .nn-e { display: none; } }
/* de zonsondergang achter het logo */
#nn-lucht { position: absolute; left: 0; top: 0; width: 100%; height: var(--nn-h, 32rem); z-index: 0; pointer-events: none; overflow: hidden; }
#nn-lucht[hidden] { display: none; }
.nn-hemel { position: absolute; left: 0; right: 0; top: 0; height: var(--nn-hor, 18rem); overflow: hidden; background: linear-gradient(180deg, #0A021C 0%, #1B0638 26%, #3F0D5C 50%, #86196D 70%, #D9356F 86%, #FF7A55 96%, #FFB45C 100%); }
.nn-sterren { position: absolute; left: 0; right: 0; top: 0; height: 62%; opacity: .85; background-image: radial-gradient(circle at 23px 31px, #FFFFFF 0 1px, transparent 1.6px), radial-gradient(circle at 141px 12px, #FFD6F4 0 1.2px, transparent 1.8px), radial-gradient(circle at 201px 77px, #FFFFFF 0 .9px, transparent 1.5px), radial-gradient(circle at 87px 104px, #B8FBFF 0 1px, transparent 1.6px), radial-gradient(circle at 250px 140px, #FFFFFF 0 .8px, transparent 1.4px), radial-gradient(circle at 178px 152px, #FFE8B0 0 .9px, transparent 1.5px); background-size: 280px 170px; -webkit-mask-image: linear-gradient(180deg, #000 35%, transparent); mask-image: linear-gradient(180deg, #000 35%, transparent); }
.nn-gloed { position: absolute; left: calc(var(--nn-zx) - var(--nn-zd)); top: calc(var(--nn-hor) - var(--nn-zd) * 1.3); width: calc(var(--nn-zd) * 2); height: calc(var(--nn-zd) * 2); border-radius: 50%; background: radial-gradient(closest-side, rgba(255,160,120,.8), rgba(255,79,150,.32) 55%, rgba(255,79,150,0)); }
.nn-zon { position: absolute; left: calc(var(--nn-zx) - var(--nn-zd) / 2); top: calc(var(--nn-hor) - var(--nn-zd) * .8); width: var(--nn-zd); height: var(--nn-zd); border-radius: 50%; background: linear-gradient(180deg, #FFF27A 0%, #FFC857 28%, #FF8F52 52%, #FF4D86 76%, #E0219B 100%);
  -webkit-mask-image: linear-gradient(180deg, #000 0 48%, transparent 48% 51.5%, #000 51.5% 58%, transparent 58% 62.5%, #000 62.5% 68%, transparent 68% 73.5%, #000 73.5% 78%, transparent 78% 85%, #000 85%);
  mask-image: linear-gradient(180deg, #000 0 48%, transparent 48% 51.5%, #000 51.5% 58%, transparent 58% 62.5%, #000 62.5% 68%, transparent 68% 73.5%, #000 73.5% 78%, transparent 78% 85%, #000 85%); }
.nn-stad { position: absolute; left: 0; bottom: 0; width: 100%; height: var(--nn-sh, 46px); }
.nn-lijn { position: absolute; left: 0; right: 0; top: calc(var(--nn-hor) - 1px); height: 2px; background: #FFC4E8; box-shadow: 0 0 10px 2px rgba(255,79,176,.85), 0 0 28px 6px rgba(255,79,176,.35); }
.nn-vloer { position: absolute; left: 0; right: 0; top: var(--nn-hor); bottom: 0; background: linear-gradient(180deg, #3A0B55 0%, #210839 38%, rgba(18,5,31,0) 100%); }
.nn-vloer canvas { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
.nn-palm { position: absolute; top: calc(var(--nn-hor) - var(--nn-ph) + 6px); height: var(--nn-ph); width: calc(var(--nn-ph) * .84); }
.nn-palm.nn-l { left: calc(var(--nn-ph) * -.2); }
.nn-palm.nn-r { right: calc(var(--nn-ph) * -.2); transform: scaleX(-1); }
@media (prefers-reduced-motion: no-preference) {
  .nn-blad { animation: nn-wuif 6.5s ease-in-out infinite alternate; }
  .nn-blad2 { animation-duration: 5.2s; animation-delay: -2s; }
  .nn-palm.nn-r .nn-blad { animation-delay: -3.2s; }
  .nn-gloed { animation: nn-adem 5s ease-in-out infinite alternate; }
}
#nn-lucht.nn-stil * { animation-play-state: paused !important; }
@keyframes nn-wuif { from { transform: rotate(-2.4deg); } to { transform: rotate(2.2deg); } }
@keyframes nn-adem { from { opacity: .72; } to { opacity: 1; } }
`;
  let neonKeus = null; // als bewaren niet kan (een afgeschermd voorbeeld): de keuze van dit bezoek
  function dagNL() {
    try { const v = window.__feestVoorbeeld && /^\d{4}-\d\d-\d\d/.exec(window.__feestVoorbeeld.moment || ''); if (v) return v[0]; } catch (e) {}
    try { const p = {}; new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(x => { p[x.type] = x.value; }); if (p.year && p.month && p.day) return p.year + '-' + p.month + '-' + p.day; } catch (e) {}
    const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  const neonVan = () => { const d = dagNL(); return NEONDAGEN.find(n => n.dag === d) || (neonProef ? NEONDAGEN[NEONDAGEN.length - 1] : null); };
  const isNeondag = () => !!neonVan();
  function neonUit() {
    if (neonKeus !== null) return !neonKeus;
    try { return localStorage.getItem(NEON) === dagNL(); } catch (e) { return false; }
  }
  const neonAan = () => isNeondag() && !neonUit();
  function zetNeon(aan) {
    neonKeus = null;
    try { if (aan) localStorage.removeItem(NEON); else localStorage.setItem(NEON, dagNL()); if (localStorage.getItem(NEON) !== (aan ? null : dagNL())) neonKeus = aan; } catch (e) { neonKeus = aan; }
    pasThemaToe();
  }
  // een oude keuze (van een eerdere neondag) ruimen we op
  try { const u = localStorage.getItem(NEON); if (u && u !== dagNL()) localStorage.removeItem(NEON); } catch (e) {}

  function pasThemaToe() {
    const k = keuze(), dag = isNeondag(), nn = dag && !neonUit(), h = document.documentElement;
    const donker = nn || k === 'donker' || (k === 'auto' && mq.matches);
    if (dag) { neonStijl(); h.setAttribute('data-neondag', ''); } else h.removeAttribute('data-neondag');
    if (nn) h.setAttribute('data-neon', ''); else h.removeAttribute('data-neon');
    h.dataset.thema = donker ? 'donker' : 'licht';
    document.querySelectorAll('.tg-weergave button').forEach(b => b.setAttribute('aria-pressed', String(nn ? b.dataset.thema === 'neon' : b.dataset.thema === k)));
    try { neonWerkBij(dag, nn); } catch (e) { if (window.reportError) reportError(e); }
  }

  // de stijl van de neondag (alleen op een neondag in de pagina)
  function neonStijl() {
    if (document.getElementById('nn-stijl')) return;
    const st = document.createElement('style'); st.id = 'nn-stijl'; st.textContent = NEON_CSS; document.head.appendChild(st);
  }

  // de zonsondergang achter het logo, het bordje bovenaan en de knop Neon bij licht en donker
  let nnLucht = null, nnBord = null, nnStand = '', nnRaf = 0, nnLaatst = 0, nnZicht = true, nnStadB = 0, nnMaat = null;
  function neonWerkBij(dag, nn) {
    if (!window.__v6 || !document.body || !$('.held')) return;
    const knop = document.querySelector('.tg-weergave button[data-thema="neon"]'); if (knop) knop.hidden = !dag;
    const stand = (dag ? 'd' : '') + (nn ? 'n' : '');
    if (stand === nnStand) return; nnStand = stand;
    // het bordje: de hele dag, ook als neon uit staat (dan om hem weer aan te zetten)
    if (dag && !nnBord) {
      const main = $('main'); nnBord = document.createElement('div'); nnBord.id = 'nn-bord'; nnBord.setAttribute('role', 'group'); nnBord.setAttribute('aria-label', 'Neon');
      nnBord.innerHTML = '<span class="nn-tekst" aria-live="polite"></span><button type="button"></button>';
      nnBord.querySelector('button').addEventListener('click', () => zetNeon(!neonAan()));
      main.insertBefore(nnBord, main.firstChild);
    }
    if (nnBord) {
      nnBord.hidden = !dag;
      const n = neonVan() || {};
      nnBord.querySelector('.nn-tekst').innerHTML = nn ? '<span class="nn-e" aria-hidden="true">\u{1F334}</span><span class="nn-lang">' + veilig(n.lang || 'Vandaag een dagje neon') + '</span><span class="nn-kort">' + veilig(n.kort || 'Een dagje neon') + '</span>' : 'Neon staat uit';
      nnBord.querySelector('button').textContent = nn ? 'Zet uit' : 'Zet weer aan';
    }
    // de zonsondergang
    if (nn && !nnLucht) neonLuchtMaak();
    if (nnLucht) { nnLucht.hidden = !nn; if (nn) neonMeet(); }
    neonLoop();
  }

  function neonLuchtMaak() {
    const d = document.createElement('div'); d.id = 'nn-lucht'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<div class="nn-hemel"><div class="nn-sterren"></div><div class="nn-gloed"></div><div class="nn-zon"></div><svg class="nn-stad" xmlns="http://www.w3.org/2000/svg"></svg></div>' +
      '<div class="nn-vloer"><canvas></canvas></div><div class="nn-lijn"></div>' + neonPalm('nn-l') + neonPalm('nn-r');
    document.body.insertBefore(d, document.body.firstChild);
    nnLucht = d;
    let wacht = 0; const opnieuw = () => { cancelAnimationFrame(wacht); wacht = requestAnimationFrame(neonMeet); };
    addEventListener('resize', opnieuw); addEventListener('load', opnieuw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(opnieuw);
    setTimeout(opnieuw, 1500); // de sticker komt soms pas later op zijn plek
    if ('ResizeObserver' in window) new ResizeObserver(opnieuw).observe($('.held'));
    if ('IntersectionObserver' in window) new IntersectionObserver(l => { nnZicht = l[l.length - 1].isIntersecting; d.classList.toggle('nn-stil', !nnZicht); neonLoop(); }).observe(d);
    document.addEventListener('visibilitychange', neonLoop);
  }

  // waar de horizon, de zon en de palmen komen: de horizon net onder het logo, de zon tussen RUBEN'S en de sticker
  function neonMeet() {
    const L = nnLucht; if (!L || L.hidden) return;
    const held = $('.held'), zw = $('.held .tape.zwart') || $('.held h1'), rood = $('.held .tape.rood') || zw; if (!held || !zw) return;
    const vw = document.documentElement.clientWidth, sy = scrollY;
    const hor = Math.round(zw.getBoundingClientRect().bottom + sy + 8), hoog = Math.round(held.getBoundingClientRect().bottom + sy + 90);
    const zd = Math.round(Math.max(130, Math.min(330, hor * .95)));
    const stk = $('.sticker'), sr = stk && getComputedStyle(stk).visibility !== 'hidden' ? stk.getBoundingClientRect() : null;
    const rechts = sr && sr.width ? sr.left : vw - 10, links = rood.getBoundingClientRect().right;
    const zx = Math.round(Math.max(zd / 2 + 8, Math.min(vw - zd / 2 - 8, (links + rechts) / 2)));
    const ph = Math.round(Math.max(150, Math.min(330, hor * 1.08))), sh = Math.round(Math.max(28, Math.min(58, hor * .17)));
    nnMaat = { vw, hor, hoog, zd, zx };
    const s = L.style; s.setProperty('--nn-hor', hor + 'px'); s.setProperty('--nn-h', hoog + 'px'); s.setProperty('--nn-zd', zd + 'px'); s.setProperty('--nn-zx', zx + 'px'); s.setProperty('--nn-ph', ph + 'px'); s.setProperty('--nn-sh', sh + 'px');
    if (nnStadB !== vw + 'x' + sh) { nnStadB = vw + 'x' + sh; neonStad(L.querySelector('.nn-stad'), vw, sh); }
    neonRaster(performance.now());
  }

  // een stad aan de horizon: lage huizen, hotels met een getrapt dak en een paar torens, met hier en daar licht achter de ramen
  function neonStad(svg, w, h) {
    let z = 20261119; const r = () => (z = (z * 16807) % 2147483647) / 2147483647;
    const kleur = ['#FFD9A0', '#8CF7FF', '#FF9AD6'];
    let p = '', ramen = '', x = -6 - Math.floor(r() * 20);
    while (x < w + 6) {
      const bw = 14 + Math.floor(r() * 40), toren = r() < .14, bh = Math.round(h * (toren ? .8 + r() * .2 : .3 + r() * .45));
      const top = h - bh;
      if (toren) { p += `M${x} ${h}V${top}h${bw}V${h}Z`; const sx = x + bw / 2; p += `M${sx - 1} ${top}V${Math.max(1, top - h * .18)}h2V${top}Z`; }
      else if (r() < .3 && bw > 26) { const t2 = Math.round(bw * .28); p += `M${x} ${h}V${top}h${t2}v${-Math.round(h * .08)}h${bw - 2 * t2}v${Math.round(h * .08)}h${t2}V${h}Z`; }
      else p += `M${x} ${h}V${top}h${bw}V${h}Z`;
      for (let ry = top + 4; ry < h - 3; ry += 6) for (let rx = x + 3; rx < x + bw - 3; rx += 5) if (r() < .16) ramen += `<rect x="${rx}" y="${ry}" width="2" height="2.5" fill="${kleur[Math.floor(r() * 3)]}"/>`;
      x += bw + (r() < .25 ? Math.floor(r() * 10) : 0);
    }
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = `<path d="${p}" fill="#170430" stroke="#FF6FC0" stroke-opacity=".35" stroke-width="1"/>${ramen}`;
  }

  // een palm als silhouet (links, of gespiegeld rechts), met een kleinere palm erachter; de bladeren wuiven zacht
  function neonPalm(kant) {
    const C = [150, 76], f = n => n.toFixed(1);
    const blad = (a, len, zak, br) => {
      const r = a * Math.PI / 180, ex = C[0] + Math.cos(r) * len, ey = C[1] + Math.sin(r) * len + zak;
      const mx = C[0] + Math.cos(r) * len * .5, my = C[1] + Math.sin(r) * len * .5 - len * .2;
      const dx = ex - C[0], dy = ey - C[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * br, ny = dx / l * br;
      return `M${C[0]} ${C[1]}Q${f(mx + nx)} ${f(my + ny)} ${f(ex)} ${f(ey)}Q${f(mx - nx)} ${f(my - ny)} ${C[0]} ${C[1]}Z`;
    };
    const kruin = [[-176, 104, 58], [-152, 98, 30], [-124, 76, 12], [-98, 58, 4], [-70, 74, 10], [-40, 96, 28], [-10, 106, 56], [168, 70, 56], [12, 72, 60]];
    let b = ''; for (const [a, len, zak] of kruin) b += blad(a, len, zak, 10) + blad(a + 7, len * .86, zak + 8, 6);
    const stam = 'M110 320Q114 200 144 80L157 82Q128 200 130 320Z';
    const ringen = [300, 270, 240, 210, 180, 150, 122, 98].map(y => { const t = (320 - y) / 240, x = 120 + t * t * 30 + t * 4; return `M${f(x - 9 + t * 3)} ${y}q${f(9 - t * 3)} -3 ${f(18 - t * 6)} 1`; }).join('');
    const palm = (tr, kleur, rand, extra) => `<g transform="${tr}"><path d="${stam}" fill="${kleur}" stroke="${rand}" stroke-opacity=".45" stroke-width="1.4"/><path d="${ringen}" fill="none" stroke="${rand}" stroke-opacity=".22" stroke-width="1.2"/><g class="nn-blad${extra}" style="transform-origin:${C[0]}px ${C[1]}px"><path d="${b}" fill="${kleur}" stroke="${rand}" stroke-opacity=".45" stroke-width="1.2"/><circle cx="146" cy="84" r="6" fill="${kleur}"/><circle cx="156" cy="86" r="5.5" fill="${kleur}"/></g></g>`;
    return `<svg class="nn-palm ${kant}" viewBox="0 0 270 320" xmlns="http://www.w3.org/2000/svg">${palm('translate(10 122) scale(.6)', '#22073F', '#FF6FC0', ' nn-blad2')}${palm('', '#0D0219', '#FF6FC0', '')}</svg>`;
  }

  // het raster op de grond: lijnen naar de zon toe, en dwarslijnen die langzaam naar je toe komen (30 beelden per seconde,
  // alleen als het in beeld is en beweging mag; anders staat het stil)
  function neonRaster(t) {
    const c = nnLucht && nnLucht.querySelector('canvas'), m = nnMaat; if (!c || !m || nnLucht.hidden) return;
    const w = c.clientWidth, h = c.clientHeight; if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = Math.round(w * dpr), ch = Math.round(h * dpr);
    if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
    const g = c.getContext('2d'); if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const vx = m.zx, ver = Math.max(60, h * .78), fase = minder ? .35 : (t / 2200) % 1, s = .42;
    g.beginPath();
    for (let k = -3; k < 40; k++) { const q = 1 + (k + 1 - fase) * s; if (q < .05) continue; const y = ver / q; if (y > h + 2) continue; if (y < 1.5) break; g.moveTo(0, y); g.lineTo(w, y); }
    const sp = Math.max(56, Math.min(110, w / 13)), n = Math.ceil(Math.max(vx, w - vx) / (sp * h / ver)) + 1;
    for (let j = -n; j <= n; j++) { g.moveTo(vx, 0); g.lineTo(vx + j * sp * 1.6, ver * 1.6); }
    const grad = a => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, 'rgba(255,79,176,0)'); l.addColorStop(.12, `rgba(255,79,176,${a * .6})`); l.addColorStop(.38, `rgba(255,95,190,${a})`); l.addColorStop(.72, `rgba(255,79,176,${a * .45})`); l.addColorStop(1, 'rgba(255,79,176,0)'); return l; };
    g.lineWidth = 4; g.strokeStyle = grad(.22); g.stroke();
    g.lineWidth = 1.4; g.strokeStyle = grad(.95); g.stroke();
  }
  function neonLoop() {
    const mag = nnLucht && !nnLucht.hidden && nnZicht && !document.hidden && !minder;
    if (!mag) { cancelAnimationFrame(nnRaf); nnRaf = 0; return; }
    if (nnRaf) return;
    const stap = t => { nnRaf = requestAnimationFrame(stap); if (t - nnLaatst < 32) return; nnLaatst = t; neonRaster(t); };
    nnRaf = requestAnimationFrame(stap);
  }
  // de dag kan veranderen terwijl de pagina openstaat (middernacht), of in een ander tabblad aan of uit gaan
  const neonKijk = () => { if ((isNeondag() ? 'd' : '') + (neonAan() ? 'n' : '') !== nnStand) pasThemaToe(); };
  setInterval(neonKijk, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) neonKijk(); });
  addEventListener('pageshow', neonKijk);

  pasThemaToe();
  if (mq.addEventListener) mq.addEventListener('change', pasThemaToe); else if (mq.addListener) mq.addListener(pasThemaToe);
  addEventListener('storage', e => { if (e.key === THEMA || e.key === NEON) pasThemaToe(); });

  // ================= korte zinnen onder de tegels
  const ONDERSCHRIFT = { 'terugindetijd.html': 'Wat kwam eerst? Hang het aan je snoer', 'rommelglas.html': 'Verdeel het raam in gekleurd glas', 'proefwerk.html': 'De moeilijkste vragen van de klas', 'rommelgracht.html': 'Wandel langs een echte Amsterdamse gracht', 'coulissenkoor.html': 'Negen zangers uit de coulissen', 'rommelschuiver.html': 'Duw de muntjes over de rand', 'helpdesk.html': 'Een oplichter die altijd verliest', 'rommelcasino.html': 'Speelfiches, neon en een rekenuil', 'rommelgroepjes.html': 'Zestien woorden, vier groepjes', 'cryptisch.html': 'Eén zin, één woord, geen hints', 'letterval.html': 'Veeg woorden uit de letterkist', 'klinkermijnen.html': 'Vind de woorden, ontwijk de klinkers', 'reclame.html': 'Zes reclamespelletjes, maar dan echt', 'huisopstelten.html': 'Twee katten en een lijstje streken', 'rubendeduiker.html': 'Overdag duiken, \'s avonds koken', 'rommelhotel.html': 'Een pixelhotel om in rond te lopen', 'rommelblok.html': 'Bouw je eigen blokkenwereld', 'rommelland.html': 'Bouw je eigen 3D-pretpark', 'rommelarend.html': 'Vlieg als arend over vier wereldsteden', 'rommelbeesten.html': 'Pakjes, kaarten en gevechten', 'vlaaienbakker.html': 'Bak een Limburgs vlaaienrijk', 'rommelpoker.html': 'Poker op de rommelmarkt', 'vouwvlieger.html': 'Vouw, gooi en vlieg zo ver je kunt', 'rommelritme.html': 'Spring op de maat van de muziek', 'rob.html': 'Geef Rob een duimpje', 'productiefiets.html': 'Fiets over het Bata-terrein', 'rommelwheels.html': 'Slappe poppetjes, rare karretjes', 'steigerstress.html': 'Laad de steiger in voor Jan', 'rommelwoord.html': 'Raad het woord van de dag', 'rommelkroon.html': 'Eén kroon per rij, kolom en kleur', 'rommelbel.html': 'Schiet bellen van dezelfde kleur', 'rommelsteek.html': 'Rustig borduren, steek voor steek', 'scorebord.html': 'Wie staat er bovenaan?', 'ideeenbox.html': 'Stuur je idee in', 'mengelmoes.html': 'Combineer alles tot iets nieuws', 'opgevoel.html': 'Hoe goed is je gevoel?', 'rommelrecht.html': 'Rustig opruimen, alles op zijn plek' };
  const LOS = /\s+(een|de|het|en|van|met|door|over|op|in|aan|naar|je|om|te|voor|bij|uit|als|of|tot)$/i;
  const kort = s => { s = String(s || '').trim().replace(/\s+/g, ' '); if (s.length <= 40) return s.replace(/[.!]$/, ''); let z = s.split(/[.!?:;]/)[0].trim(); if (z.length > 40) { const k = z.indexOf(','); z = k >= 14 && k <= 40 ? z.slice(0, k) : z.slice(0, 41).replace(/\s+\S*$/, ''); } while (LOS.test(z)) z = z.replace(LOS, ''); return z; };
  // (sinds 9 december 2026) zes vaste groepen, elk met een eigen kleur en een vaste volgorde. Een nieuw spel komt achteraan in de groep
  // van zijn soort (die home_v8 al uitrekent, V8_GROEP). Het scorebord en de ideeënbox zijn geen spellen: die staan in de strook ROND.
  const GROEPEN = [
    { id: 'dag', naam: 'Elke dag nieuw', kort: 'Elke dag', zin: 'Elke nacht om 12 uur een nieuwe, voor iedereen dezelfde', kleur: '#FBE3A1', paginas: ['rommelwoord.html', 'cryptisch.html', 'letterval.html', 'klinkermijnen.html', 'rommelgroepjes.html', 'rommelkroon.html', 'opgevoel.html', 'proefwerk.html'] },
    { id: 'werelden', naam: 'Grote werelden', kort: 'Werelden', zin: 'Om in rond te lopen, voor als je even tijd hebt', kleur: '#D5E3F7', paginas: ['rommelhotel.html', 'rubendeduiker.html', 'rommelarend.html', 'rommelland.html', 'rommelblok.html'] },
    { id: 'puzzels', naam: 'Puzzels en denkwerk', kort: 'Puzzels', zin: 'Levels om op je gemak op te lossen', kleur: '#CDE7D8', paginas: ['terugindetijd.html', 'rommelglas.html', 'reclame.html', 'rommelbel.html', 'rommelpoker.html'] },
    { id: 'verzamelen', naam: 'Sparen en verzamelen', kort: 'Verzamelen', zin: 'Bakken, sparen en je verzameling aanvullen', kleur: '#F4DCC2', paginas: ['vlaaienbakker.html', 'rommelbeesten.html', 'mengelmoes.html', 'rommelschuiver.html', 'rommelcasino.html'] },
    { id: 'snel', naam: 'Snel een potje', kort: 'Snel een potje', zin: 'Even tussendoor, en meteen weer opnieuw', kleur: '#FFD3DF', paginas: ['vouwvlieger.html', 'rommelritme.html', 'rommelwheels.html', 'productiefiets.html', 'rob.html', 'huisopstelten.html', 'helpdesk.html'] },
    { id: 'rustig', naam: 'Even rustig', kort: 'Rustig', zin: 'Zonder klok en zonder haast', kleur: '#E9D7F2', paginas: ['coulissenkoor.html', 'rommelsteek.html', 'rommelrecht.html'] },
  ];
  const V8_GROEP = { werelden: 'werelden', verzamelen: 'verzamelen', snel: 'snel', puzzels: 'puzzels', rustig: 'rustig', meer: 'snel' };
  const ROND = { 'scorebord.html': '🏆', 'ideeenbox.html': '💡' };
  // de iconen even groot: de tekening vult ongeveer 52 van de 64 punten (eens per tegel, als de tekening te zien is)
  function maatIcoon(svg) {
    if (!svg || svg.getAttribute('data-maat') || !svg.getBBox) return;
    const vb = (svg.getAttribute('viewBox') || '0 0 64 64').split(/[\s,]+/).map(Number); if (vb.length !== 4 || vb.some(isNaN)) return;
    let bb = null; try { bb = svg.getBBox(); } catch (e) { return; } if (!bb || !(bb.width > 1) || !(bb.height > 1)) return;
    svg.setAttribute('data-maat', '1');
    const doel = Math.max(vb[2], vb[3]) * 52 / 64, s = Math.max(0.78, Math.min(1.4, doel / Math.max(bb.width, bb.height)));
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); while (svg.firstChild) g.appendChild(svg.firstChild); svg.appendChild(g);
    g.setAttribute('transform', `translate(${(vb[0] + vb[2] / 2 - (bb.x + bb.width / 2) * s).toFixed(2)} ${(vb[1] + vb[3] / 2 - (bb.y + bb.height / 2) * s).toFixed(2)}) scale(${s.toFixed(3)})`);
  }
  // banners.json (de advertenties en wanneer een spel erbij kwam): één keer ophalen, voor het stickertje Nieuw en het kaartje Nieuw
  let bannerBelofte = null;
  // banners.js gebruikt dezelfde belofte (window.__rbDataP), zodat banners.json maar één keer wordt opgehaald
  const bannerData = () => bannerBelofte || (bannerBelofte = window.__rbDataP = window.__rbData ? Promise.resolve(window.__rbData) : fetch('banners.json', { cache: 'no-cache' }).then(r => (r.ok ? r.json() : null)).catch(() => null));
  const dagVanIso = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? Math.floor(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5) : null; };
  const vandaagNr = () => { const fv = window.__feestVoorbeeld, nu = fv && fv.moment ? new Date(String(fv.moment).replace(' ', 'T')) : new Date(); return Math.floor((nu.getTime() - nu.getTimezoneOffset() * 60000) / 864e5); };
  const KLEUREN = ['#FFD9C7', '#CDE7D8', '#D5E3F7', '#FBE3A1', '#E9D7F2', '#FFD3DF', '#CFEDEE', '#F4DCC2', '#DDE8C4', '#F8CFC4', '#E2DDF7'];
  const VORMEN = ['tg-v1', 'tg-v2', 'tg-v3', 'tg-v4'];


  // ================= de stijl
  const CSS = `
:root { --tg-lijn-groep: rgba(35,26,38,.28); --tg-bg: #FBF6E9; --tg-stip: rgba(35,26,38,.06); --tg-tekst: #231A26; --tg-zacht: #5A4A3C; --tg-knop: #FFFFFF; --tg-knop-tekst: #231A26; --tg-knop-rand: #231A26; --tg-actief: #231A26; --tg-actief-tekst: #FBF6E9; --tg-rand: #231A26; --tg-schaduw: none; --tg-zweef: 0 12px 0 -4px rgba(35,26,38,.2); --tg-brief: #FFFFFF; --tg-focus: #2F6FB5; }
html[data-thema="donker"] { --tg-lijn-groep: rgba(246,242,234,.25); --tg-bg: #1C1A24; --tg-stip: rgba(255,255,255,.07); --tg-tekst: #F6F2EA; --tg-zacht: #CFC5B4; --tg-knop: #2B2733; --tg-knop-tekst: #F6F2EA; --tg-knop-rand: #F6F2EA; --tg-actief: #FFE76A; --tg-actief-tekst: #231A26; --tg-rand: #0E0C12; --tg-schaduw: 0 6px 0 rgba(0,0,0,.45); --tg-zweef: 0 14px 0 -4px rgba(0,0,0,.55); --tg-brief: #FBF6E9; --tg-focus: #FFE76A; color-scheme: dark; }
html, body.v6-body { background-color: var(--tg-bg) !important; background-image: radial-gradient(circle at 1px 1px, var(--tg-stip) 1.4px, transparent 0) !important; background-size: 24px 24px !important; }
body.v6-body { color: var(--tg-tekst); transition: background-color .3s ease; }
.v6-body .rek, .v6-body .gs, .v6-body .muurlaag, .v6-body .v8, .v6-body .terughangen { display: none !important; }
.v6-body .briefje { background: var(--tg-brief) !important; color: #1F2333; }
.v6-body footer { color: var(--tg-zacht) !important; }
.v6-body footer .versie { color: #F6F2EA !important; }
.v6-body footer a, .v6-body .v8-links a, .v6-body .v8-links button { color: var(--tg-tekst) !important; }
.v6-body .held { position: relative; }
.tg-balk { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; margin: 0 0 2rem; }
.tg-balk .tg-filters { margin: 0; flex: 1 1 auto; min-width: 0; }
.tg-weergave { flex: none; display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--tg-knop); border: 2.5px solid var(--tg-knop-rand); box-shadow: 0 3px 0 rgba(0,0,0,.2); }
.tg-weergave button { display: flex; align-items: center; gap: 7px; min-height: 44px; padding: 0 15px; border-radius: 999px; border: 0; background: transparent; color: var(--tg-knop-tekst); font: inherit; font-weight: 800; font-size: .88rem; cursor: pointer; }
.tg-weergave button[hidden] { display: none; } /* de knop Neon staat er alleen op een neondag (anders wint display: flex van hidden) */
.tg-weergave button[aria-pressed="true"] { background: var(--tg-actief); color: var(--tg-actief-tekst); }
.tg-weergave svg { width: 18px; height: 18px; flex: none; }
.tg-weergave button:focus-visible, .tg-filters button:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 2px; }
.tg { margin: 1.2rem 0 3.2rem; }
.tg-filters { display: flex; gap: .6rem; flex-wrap: wrap; margin: 0 0 2rem; }
.tg-filters button { font: inherit; font-weight: 800; font-size: .95rem; padding: .5rem 1rem; min-height: 44px; border-radius: 999px; border: 2.5px solid var(--tg-knop-rand); background: var(--tg-knop); color: var(--tg-knop-tekst); cursor: pointer; white-space: nowrap; }
.tg-filters button[aria-pressed="true"] { background: var(--tg-actief); color: var(--tg-actief-tekst); }
.tg h2 { margin: 0 0 1.4rem; }
.tg-raster { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 10.5rem), 1fr)); gap: 2.2rem 1.6rem; }
/* (sinds 9 december 2026) de spellen in zes groepen, met een streepjeslijn ertussen, en onderaan de strook Rond het rommelhoekje */
.tg-groep { margin: 0; padding: 2.2rem 0 0; border-top: 3px dashed var(--tg-lijn-groep); }
.tg-groep + .tg-groep { margin-top: 2.6rem; }
#tg-kop + .tg-groep { border-top: 0; padding-top: 0; }
.tg-groep[hidden] { display: none; }
.tg-groep-kop { display: flex; align-items: center; flex-wrap: wrap; gap: .45rem .9rem; margin: 0 0 1.3rem; }
.tg-groep-kop h3 { margin: 0; font-size: 1.12rem; font-weight: 800; line-height: 1.1; padding: .32rem .65rem .3rem; border-radius: 3px; background: var(--tg-actief); color: var(--tg-actief-tekst); transform: rotate(-1deg); }
.tg-groep-kop p { margin: 0; font-size: .9rem; color: var(--tg-zacht); }
.tg-rond { display: flex; flex-wrap: wrap; align-items: center; gap: .7rem 1rem; margin: 3rem 0 0; padding: 1rem 1.2rem; border: 3px solid var(--tg-knop-rand); border-radius: 1.1rem; background: var(--tg-knop); color: var(--tg-knop-tekst); }
.tg-rond > b { font-weight: 800; font-size: .95rem; }
.tg-rond-links { display: flex; flex-wrap: wrap; gap: .5rem; }
.tg-rond a, .tg-rond button { display: inline-flex; align-items: center; gap: .35rem; min-height: 40px; padding: 0 .9rem; border-radius: 999px; border: 2.5px solid var(--tg-knop-rand); background: transparent; color: var(--tg-knop-tekst); font: inherit; font-weight: 800; font-size: .88rem; text-decoration: none; cursor: pointer; white-space: nowrap; }
.tg-rond a:hover, .tg-rond button:hover { background: var(--tg-actief); color: var(--tg-actief-tekst); }
.tg-rond a:focus-visible, .tg-rond button:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 2px; }
.tg-tegel { display: flex; flex-direction: column; gap: .6rem; text-decoration: none; color: var(--tg-tekst); }
.tg-tegel[hidden] { display: none; }
.tg-vlak { position: relative; display: grid; place-items: center; aspect-ratio: 1 / 1; border-radius: 1.5rem; border: 3px solid var(--tg-rand); overflow: hidden; box-shadow: var(--tg-schaduw); transition: transform .18s ease, box-shadow .18s ease; }
.tg-vlak::before { content: ''; position: absolute; aspect-ratio: 1 / 1; background: rgba(255,255,255,.5); }
.tg-v1::before { right: -20%; top: -20%; width: 72%; border-radius: 50%; } .tg-v2::before { left: -16%; bottom: -24%; width: 80%; border-radius: 50%; }
.tg-v3::before { right: -26%; bottom: -26%; width: 76%; border-radius: 34%; transform: rotate(18deg); } .tg-v4::before { left: -22%; top: -22%; width: 66%; border-radius: 50%; }
.tg-vlak svg { position: relative; width: 58%; height: auto; }
/* oudere Safari (iPadOS 14 en ouder) kent aspect-ratio niet: dan houdt een leeg vlakje met padding de tegel en de rondjes vierkant */
@supports not (aspect-ratio: 1 / 1) {
  .tg-vlak::after { content: ''; padding-top: 100%; grid-area: 1 / 1; }
  .tg-vlak > svg { grid-area: 1 / 1; }
  .tg-v1::before { height: 72%; } .tg-v2::before { height: 80%; } .tg-v3::before { height: 76%; } .tg-v4::before { height: 66%; }
}
.tg-tegel:hover .tg-vlak, .tg-tegel:focus-visible .tg-vlak { transform: translateY(-6px) rotate(-1.5deg); box-shadow: var(--tg-zweef); }
.tg-tegel:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 6px; border-radius: 1.5rem; }
.tg-nieuw { position: absolute; top: 10px; right: 10px; background: #C8323C; color: #FFFFFF; font-weight: 800; font-size: .75rem; padding: 4px 9px; border-radius: 999px; transform: rotate(6deg); }
.tg-naam { font-weight: 800; font-size: 1.1rem; line-height: 1.15; }
.tg-zin { font-size: .875rem; line-height: 1.35; color: var(--tg-zacht); margin-top: -.25rem; }
.tg-voortgang { display: flex; flex-direction: column; gap: .25rem; font-size: .78rem; font-weight: 700; color: var(--tg-zacht); }
.tg-voortgang i { display: block; height: .35rem; border-radius: 999px; background: rgba(127,115,100,.25); overflow: hidden; } .tg-voortgang em { display: block; height: 100%; background: #C8323C; border-radius: 999px; }
.tg-dag { margin: .4rem 0 2.8rem; }
.tg-dag-kop { display: flex; align-items: center; flex-wrap: wrap; gap: .9rem 1.2rem; margin: 0 0 1.3rem; }
.tg-blad { position: relative; flex: none; width: 4.3rem; border: 3px solid var(--tg-rand); border-radius: .9rem; background: #FFFFFF; color: #231A26; text-align: center; box-shadow: 0 4px 0 rgba(35,26,38,.18); transform: rotate(-3deg); }
.tg-blad::before { content: ''; display: block; height: 1.1rem; background: #C8323C; border-bottom: 3px solid #231A26; border-radius: .6rem .6rem 0 0; }
.tg-blad i { position: absolute; top: .3rem; width: .5rem; height: .5rem; border-radius: 50%; background: #FBF6E9; border: 2px solid #231A26; } .tg-blad i:first-of-type { left: 22%; } .tg-blad i:last-of-type { right: 22%; }
.tg-blad b { display: block; font-size: 1.85rem; line-height: 1; margin-top: .3rem; }
.tg-blad span { display: block; font-size: .7rem; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; margin: .15rem 0 .4rem; }
.tg-blad .tg-blad-klaar { position: absolute; right: -.7rem; bottom: -.6rem; display: grid; place-items: center; width: 1.75rem; height: 1.75rem; margin: 0; border-radius: 50%; border: 2.5px solid #231A26; background: #23704F; color: #FFFFFF; font-size: .95rem; line-height: 1; letter-spacing: 0; transform: rotate(10deg); }
.tg-dag-tekst { flex: 1 1 15rem; min-width: 0; }
.tg-dag-tekst h2 { margin: 0 0 .45rem; }
.tg-dag-tekst p { margin: 0; color: var(--tg-zacht); font-size: .95rem; line-height: 1.4; }
.tg-dag-teller { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: .35rem; font-weight: 800; font-size: .92rem; }
.tg-stipjes { display: flex; gap: 5px; }
.tg-stipjes i { width: 1.5rem; height: .6rem; border-radius: 999px; border: 2px solid var(--tg-knop-rand); }
.tg-stipjes i.aan { background: #23704F; border-color: #23704F; }
html[data-thema="donker"] .tg-stipjes i.aan { background: #7FD3A8; border-color: #7FD3A8; }
.tg-dag-klok { font-weight: 700; font-size: .82rem; color: var(--tg-zacht); }
.tg-dag-rij { display: grid; grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); gap: 1rem; }
.tg-dag-rij.n5 { gap: .8rem; }
.tg-dk { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: .5rem; min-width: 0; padding: 1rem 1rem 1.05rem; border-radius: 1.3rem; border: 3px solid var(--tg-rand); background: var(--tg-knop); color: var(--tg-tekst); text-decoration: none; box-shadow: 0 5px 0 rgba(35,26,38,.15); }
html[data-thema="donker"] .tg-dk { box-shadow: var(--tg-schaduw); }
.tg-dk:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 3px; }
.tg-dk-ico { display: grid; place-items: center; width: 3.3rem; height: 3.3rem; border-radius: .95rem; border: 2.5px solid var(--tg-rand); }
.tg-dk-ico svg { width: 80%; height: auto; }
.tg-dk-naam { font-weight: 800; font-size: 1.05rem; line-height: 1.15; overflow-wrap: break-word; hyphens: manual; }
.tg-dk-wat { font-size: .85rem; line-height: 1.3; color: var(--tg-zacht); margin-top: -.3rem; }
.tg-dk-ws { display: grid; grid-template-columns: minmax(0, 1fr); gap: .05rem; font-size: .8rem; line-height: 1.3; color: var(--tg-zacht); width: 100%; margin-top: -.2rem; }
.tg-dk-ws span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tg-dk-ws b { display: inline-block; width: 1.3em; font-size: 1.05em; color: var(--tg-tekst); }
.tg-dk-ws .is-klaar { color: var(--tg-tekst); }
.tg-dk-pil { display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .75rem; border-radius: 999px; background: #C8323C; color: #FFFFFF; font-weight: 800; font-size: .82rem; line-height: 1.25; }
.tg-dk-pil b { flex: none; width: .5rem; height: .5rem; border-radius: 50%; background: #FFFFFF; }
.tg-dk.is-bezig .tg-dk-pil { background: #E9B949; color: #231A26; } .tg-dk.is-bezig .tg-dk-pil b { background: #231A26; }
.tg-dk.is-klaar .tg-dk-pil { background: #23704F; } .tg-dk.is-mis .tg-dk-pil { background: #6B5E52; }
.tg-dk-reeks { display: flex; align-items: center; gap: .3rem; margin-top: auto; padding-top: .15rem; font-size: .8rem; font-weight: 700; line-height: 1.25; color: var(--tg-zacht); }
.tg-dk-reeks svg { flex: none; width: 1.05rem; height: 1.05rem; }
.tg-dk-reeks.gevaar { color: #A3401A; } html[data-thema="donker"] .tg-dk-reeks.gevaar { color: #FFB070; }
.tg-dk-stempel { position: absolute; top: .85rem; right: .75rem; padding: .12rem .4rem; border: 2.5px solid currentColor; border-radius: .4rem; color: #23704F; font-weight: 800; font-size: .7rem; letter-spacing: .06em; text-transform: uppercase; transform: rotate(8deg); }
html[data-thema="donker"] .tg-dk-stempel { color: #7FD3A8; }
.tg-dk.is-mis .tg-dk-stempel { color: #6B5E52; } html[data-thema="donker"] .tg-dk.is-mis .tg-dk-stempel { color: #CFC5B4; }
@media (prefers-reduced-motion: no-preference) {
  .tg-dk { transition: box-shadow .18s ease; } .tg-dk-ico { transition: transform .25s cubic-bezier(.3,1.6,.5,1); }
  .tg-dk:hover { box-shadow: var(--tg-zweef); } .tg-dk:hover .tg-dk-ico, .tg-dk:focus-visible .tg-dk-ico { transform: rotate(-7deg) scale(1.07); }
  .tg-dk.is-open .tg-dk-pil b { animation: tg-puls 1.6s ease-in-out infinite; }
}
@keyframes tg-puls { 0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,.85); } 60% { box-shadow: 0 0 0 6px rgba(255,255,255,0); } }
@media (max-width: 900px) { .tg-dag-rij { grid-template-columns: repeat(2, minmax(0, 1fr)); } .tg-dag-rij.oneven > :first-child { grid-column: 1 / -1; } }
@media (max-width: 700px) {
  .tg-dag-kop { gap: .8rem 1rem; } .tg-dag-teller { flex: 1 1 100%; flex-direction: row; flex-wrap: wrap; align-items: center; gap: .3rem .6rem; } .tg-dag-tel, .tg-dag-klok { white-space: nowrap; } .tg-stipjes { order: -1; } .tg-dag-klok { margin-left: auto; }
  .tg-dag-rij { gap: .75rem; } .tg-dk { padding: .85rem .8rem .9rem; border-radius: 1.1rem; gap: .45rem; } .tg-dk-ico { width: 2.8rem; height: 2.8rem; }
  .tg-dk-naam { font-size: .98rem; } .tg-dk-stempel { top: .7rem; right: .55rem; font-size: .62rem; } .tg-dk-pil { padding: .28rem .6rem; font-size: .76rem; border-radius: .9rem; }
}
:root { --rm-potlood: rgba(52,48,60,.86); --rm-sch: rgba(35,26,38,.2); --rm-hout: #B9834F; --rm-hout-donker: #7A4E2D; }
html[data-thema="donker"] { --rm-potlood: rgba(240,234,222,.86); --rm-sch: rgba(255,240,200,.13); --rm-hout: #8E5E36; --rm-hout-donker: #4E321C; }
#rm-lijnen { position: absolute; left: 0; top: 0; pointer-events: none; z-index: 4; overflow: hidden; }
#rm-lijnen path { fill: none; stroke: var(--rm-potlood); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#rm-lijnen path.vervaag { opacity: 0; transition: opacity 6s linear 3s; }
#rm-laag { position: absolute; left: 0; top: 0; width: 0; height: 0; z-index: 5; overflow: hidden; overflow: clip; pointer-events: none; }
.tg-rommel { position: absolute; left: -33px; top: -33px; width: 66px; height: 66px; padding: 0; margin: 0; border: 0; background: none; color: inherit; pointer-events: none; touch-action: none; -webkit-tap-highlight-color: transparent; will-change: transform; border-radius: 50%; }
.tg-rommel:focus { outline: none; }
.tg-rommel:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 0; }
.tg-rommel > span { position: absolute; left: 0; top: 0; width: 66px; height: 66px; will-change: transform; pointer-events: none; }
.tg-rommel svg { position: absolute; left: 7px; top: 7px; width: 52px; height: 52px; overflow: visible; }
.rm-sch svg * { fill: var(--rm-sch); stroke: none; }
.rm-sch svg [fill="none"] { fill: none; stroke: var(--rm-sch); }
.rm-draai .hit { fill: transparent; stroke: none; pointer-events: all; cursor: grab; }
.rm-draai .hit.grof { pointer-events: none; }
@media (pointer: coarse) { .rm-draai .hit.fijn { pointer-events: none; } .rm-draai .hit.grof { pointer-events: all; } }
.tg-rommel.vast .hit { cursor: grabbing; }
.rm-draai .tek, .rm-glans svg { pointer-events: none; }
.rm-plank { position: absolute; left: 0; top: 0; box-sizing: border-box; height: 12px; background: var(--rm-hout); border: 2.5px solid var(--tg-rand); border-radius: 3px; box-shadow: 0 4px 0 var(--rm-hout-donker); pointer-events: none; }
.rm-plank::before, .rm-plank::after { content: ''; position: absolute; top: 9px; width: 8px; height: 14px; box-sizing: border-box; background: var(--rm-hout-donker); border: 2px solid var(--tg-rand); border-radius: 0 0 3px 3px; }
.rm-plank::before { left: 10px; } .rm-plank::after { right: 10px; }
.rm-plank i { position: absolute; top: -12.5px; width: 7px; height: 12px; box-sizing: border-box; background: var(--rm-hout); border: 2.5px solid var(--tg-rand); border-bottom: 0; border-radius: 3px 3px 0 0; }
.rm-plank i.l { left: -5px; } .rm-plank i.r { right: -5px; }
.rm-bel { position: absolute; left: 0; top: 0; z-index: 6; pointer-events: none; background: #23252B; color: #FBF6E9; font-weight: 800; font-size: .95rem; padding: 3px 10px 4px; border-radius: 999px; white-space: nowrap; }
/* de rommelkast met knipoogjes (hebbedingetjes uit series en films, eigen tekeningen) */
:root { --rm-sch-k: #231A26; --rm-sch-a: .2; --rm-kast-achter: #EAD5AA; --rm-kast-gaatje: rgba(122,78,45,.34); --rm-stof: #8A7E70; }
html[data-thema="donker"] { --rm-sch-k: #FFF0C8; --rm-sch-a: .13; --rm-kast-achter: #3A2E24; --rm-kast-gaatje: rgba(0,0,0,.4); --rm-stof: #CFC5B4; }
.rm-sch.rm-vol svg { opacity: var(--rm-sch-a); }
.rm-sch.rm-vol svg * { fill: var(--rm-sch-k); stroke: none; }
.rm-sch.rm-vol svg [fill="none"] { fill: none; stroke: var(--rm-sch-k); }
.rm-sch .rm-gloed { display: none; }
.rm-knipoog .rm-draai svg { transform-origin: 50% 88%; }
.rm-knipoog .rm-steen { transform-box: fill-box; transform-origin: 50% 50%; }
.rm-knipoog .rm-wip { transform-box: fill-box; transform-origin: 50% 100%; }
.rm-knipoog .rm-links, .rm-knipoog .rm-rechts { transform-origin: 32px 41px; }
.tg-rommel[data-rommel="vingerval"] .tek { transform-origin: 32px 44px; }
.tg-kast { margin: 0 0 2.6rem; padding-top: 24px; }
.rm-kast-tape { pointer-events: auto; cursor: pointer; -webkit-user-select: none; user-select: none; }
.rm-kast { position: relative; margin: 0 auto; box-sizing: border-box; pointer-events: none; }
.rm-kast.rm-zij { position: absolute; left: 0; top: 0; margin: 0; z-index: 2; }
.rm-kast > span { position: absolute; display: block; box-sizing: border-box; }
.rm-kast-kast { left: 0; right: 0; top: 12px; bottom: 8px; background: var(--rm-hout); border: 3px solid var(--tg-rand); border-radius: 4px; box-shadow: 5px 6px 0 var(--rm-sch); }
.rm-kast-achter { left: 13px; right: 13px; top: 20px; bottom: 18px; background: var(--rm-kast-achter) radial-gradient(circle, var(--rm-kast-gaatje) 1.6px, transparent 2.1px) 7px 7px / 14px 14px; box-shadow: inset 0 0 0 2px var(--tg-rand), inset 5px 7px 0 rgba(35,26,38,.13); }
.rm-kast-plank { left: 11px; right: 11px; height: 10px; background: var(--rm-hout); border: 2.5px solid var(--tg-rand); border-radius: 2px; box-shadow: 0 5px 0 rgba(35,26,38,.15); }
.rm-kast-kroon { left: -6px; right: -6px; top: 0; height: 14px; background: var(--rm-hout); border: 3px solid var(--tg-rand); border-radius: 4px 4px 2px 2px; box-shadow: inset 0 3px 0 rgba(255,255,255,.18), 0 3px 0 var(--rm-hout-donker); }
.rm-kast-voet { bottom: 0; width: 16px; height: 12px; background: var(--rm-hout-donker); border: 2.5px solid var(--tg-rand); border-top: 0; border-radius: 0 0 4px 4px; }
.rm-kast-voet.l { left: 10px; } .rm-kast-voet.r { right: 10px; }
.rm-kast-tape { left: 50%; top: -21px; transform: translateX(-50%) rotate(-3deg); background: #23252B; color: #F4F1EC; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; font-size: 12.5px; line-height: 1; padding: 5px 10px 4px; border-radius: 3px; white-space: nowrap; font-stretch: 75%; box-shadow: 0 2px 0 rgba(0,0,0,.18); }
/* de rij: op een smal scherm één lange plank in een schuifvenster (de rommeltjes zelf staan in #rm-laag en worden aan de randen afgeknipt) */
.tg-kast { position: relative; }
.tg-kast.met-uil { padding-top: 70px; }
.tg-kast.rij { padding-top: 30px; }
.tg-kast.rij.met-uil { padding-top: 74px; }
.rm-kast-rol { position: relative; overflow-x: auto; overflow-y: hidden; pointer-events: auto; scrollbar-width: none; overscroll-behavior-x: contain; touch-action: pan-x pan-y; padding: 0 0 9px; -webkit-overflow-scrolling: touch; }
.rm-kast-rol::-webkit-scrollbar { display: none; }
.tg-kast.rij .rm-kast { margin: 0; }
.tg-kast.rij .rm-kast > .rm-kast-tape { display: none; }
.rm-kast-tape.los { position: absolute; display: block; top: 7px; z-index: 1; }
.tg-kast.rij.met-uil .rm-kast-tape.los { top: 51px; }
.rm-kast-pijlen { display: flex; align-items: center; justify-content: flex-end; gap: .45rem; margin-top: .35rem; font-size: .8rem; font-weight: 700; color: var(--tg-zacht); }
.rm-kast-pijlen button { width: 34px; height: 34px; border-radius: 50%; border: 2.5px solid var(--tg-knop-rand); background: var(--tg-knop); color: var(--tg-knop-tekst); display: grid; place-items: center; padding: 0; cursor: pointer; }
.rm-kast-pijlen svg { width: 18px; height: 18px; }
.gr-uil.op-kast { z-index: 3; }
.rm-kaart { position: absolute; left: 0; top: 0; z-index: 7; max-width: 220px; box-sizing: border-box; padding: 8px 11px 9px; background: var(--tg-knop); color: var(--tg-tekst); border: 2.5px solid var(--tg-knop-rand); border-radius: 10px; box-shadow: 3px 4px 0 rgba(35,26,38,.18); pointer-events: none; opacity: 0; transition: opacity .15s ease; line-height: 1.25; text-align: left; }
.rm-kaart.zichtbaar { opacity: 1; }
.rm-kaart b { display: block; font-weight: 800; font-size: .95rem; }
.rm-kaart .rm-serie { display: inline-block; margin: 3px 0 4px; padding: 1px 7px 2px; border-radius: 999px; background: #23252B; color: #FBF6E9; font-size: .72rem; font-weight: 800; letter-spacing: .02em; }
html[data-thema="donker"] .rm-kaart .rm-serie { background: #FFE76A; color: #231A26; }
.rm-kaart .rm-zin { display: block; font-size: .85rem; }
.rm-flits { position: absolute; left: 0; top: 0; border-radius: 50%; pointer-events: none; z-index: 6; opacity: 0; }
.rm-bliksem { position: absolute; left: 0; top: 0; width: 40px; height: 80px; pointer-events: none; z-index: 6; opacity: 0; }
.rm-bliksem svg { display: block; width: 100%; height: 100%; fill: #FFE76A; stroke: #231A26; stroke-width: 2.5; stroke-linejoin: round; }
.rm-vuur { position: absolute; width: 150px; height: 4px; border-radius: 3px; background: linear-gradient(90deg, #FFF3A8, #F08A2C 45%, rgba(200,50,60,0)); pointer-events: none; z-index: 4; transform-origin: 0 50%; opacity: 0; }
.rm-vuur.links { background: linear-gradient(270deg, #FFF3A8, #F08A2C 45%, rgba(200,50,60,0)); transform-origin: 100% 50%; }
.rm-deeltje { position: absolute; left: 0; top: 0; width: 14px; height: 14px; pointer-events: none; z-index: 6; }
.rm-deeltje svg { display: block; width: 100%; height: 100%; }
.rm-stof i { display: block; width: 5px; height: 5px; border-radius: 50%; background: var(--rm-stof); }
@media (prefers-reduced-motion: reduce) { .rm-kaart { transition: none; } }
@media (max-width: 420px) { .tg-rommelknop .tg-rk-kantel { padding: 0; } .tg-rommelknop .tg-rk-kantel span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; } }
.rm-toast { position: fixed; left: 50%; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); transform: translate(-50%, 180%); background: #23252B; color: #FBF6E9; font-weight: 700; padding: 10px 18px; border-radius: 999px; z-index: 60; max-width: calc(100vw - 32px); box-sizing: border-box; text-align: center; transition: transform .25s ease; pointer-events: none; }
.rm-toast.zichtbaar { transform: translate(-50%, 0); }
html[data-thema="donker"] .rm-bel, html[data-thema="donker"] .rm-toast { background: #FBF6E9; color: #231A26; }
.rm-weg { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.rm-debug { position: fixed; left: 0; top: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 59; }
.rm-debuglabel { position: fixed; left: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); z-index: 59; pointer-events: none; font: 700 12px/1.3 ui-monospace, Menlo, monospace; background: rgba(35,26,38,.88); color: #FBF6E9; padding: 4px 8px; border-radius: 6px; }
.tg-rommelplek { display: flex; justify-content: center; margin: -1.6rem 0 2.6rem; }
.tg-rommelplek[hidden] { display: none; }
.tg-rommelknop { flex: none; display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--tg-knop); border: 2.5px solid var(--tg-knop-rand); box-shadow: 0 3px 0 rgba(0,0,0,.2); }
.tg-rommelknop button { display: flex; align-items: center; justify-content: center; gap: 7px; min-height: 44px; min-width: 44px; padding: 0 12px; border-radius: 999px; border: 0; background: transparent; color: var(--tg-knop-tekst); font: inherit; font-weight: 800; font-size: .88rem; cursor: pointer; }
.tg-rommelknop .tg-rk-geluid, .tg-rommelknop .tg-rk-terug { padding: 0; }
.tg-rommelknop .tg-rk-kantel[aria-pressed="true"] { background: var(--tg-actief); color: var(--tg-actief-tekst); }
.tg-rommelknop svg { width: 18px; height: 18px; flex: none; }
.tg-rk-geluid[aria-pressed="true"] .rk-stil, .tg-rk-geluid[aria-pressed="false"] .rk-golf { display: none; }
.tg-rommelknop button:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .rm-toast { transition: none; } #rm-lijnen path.vervaag { transition: opacity 3s linear 4s; } .tg-rommel.hup .rm-draai { animation: rm-tik .3s ease; } }
@keyframes rm-tik { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
@media (max-width: 700px) {
  .tg-balk { flex-direction: column; gap: .8rem; display: grid; grid-template-columns: minmax(0, 1fr) auto; } .tg-rommelknop { grid-row: 1; grid-column: 1; justify-self: start; } .tg-balk .tg-weergave { grid-row: 1; grid-column: 2; } .tg-balk .tg-filters { grid-row: 2; grid-column: 1 / -1; min-width: 0; } .tg-weergave { order: -1; align-self: flex-end; } .tg-weergave button { padding: 0 12px; } .tg-weergave .tg-woord { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .tg-filters { flex-wrap: nowrap; overflow-x: auto; padding-bottom: .3rem; scrollbar-width: none; } .tg-filters::-webkit-scrollbar { display: none; }
  .tg-raster { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.2rem .75rem; } .tg-vlak { border-radius: 1.1rem; } .tg-tegel { gap: .45rem; } .tg-naam { font-size: .9rem; overflow-wrap: anywhere; -webkit-hyphens: manual; hyphens: manual; } .tg-zin, .tg-vg-tekst { display: none; } .tg-nieuw { top: 6px; right: 6px; font-size: .68rem; padding: 3px 7px; }
  .tg-groep { padding-top: 1.8rem; } .tg-groep + .tg-groep { margin-top: 2rem; } .tg-groep-kop { margin-bottom: 1rem; } .tg-rond { padding: .9rem; }
}
@media (prefers-reduced-motion: reduce) { .tg-vlak, body.v6-body { transition: none; } .tg-tegel:hover .tg-vlak { transform: none; } }
/* nep-reclame voor de spellen (banners.js): een advertentie tussen Puzzels van vandaag en Alle spellen, en een hoge in de rechter kantlijn */
.tg-reclame { display: block; margin: 0 0 2.6rem; }
.tg-reclame-hoog, .tg-reclame-hoog.ra-plek { position: absolute; left: 0; top: 0; width: 160px; z-index: 2; }
@media (max-width: 640px) { .tg-reclame { margin-bottom: 2rem; } }
/* de feestdagen (feest.js en feest-home.js): het feestbord bovenaan, op de plek waar het casinobord stond (alleen in de feestperiodes) */
.tg-feest { margin: 0 0 2.6rem; }
.tg-feest[hidden] { display: none; }
@media (max-width: 640px) { .tg-feest { margin-bottom: 2rem; } }
/* nieuw in het rommelhoekje: een kaartje onder het briefje voor het nieuwste spel (maakNieuw) */
.tg-nieuwtje { margin: 0 0 2.6rem; }
.tg-nw-kaart { position: relative; }
.tg-nw-link { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 1.3rem 1.9rem; align-items: center; padding: 1.05rem 3.4rem 1.05rem 1.15rem; border-radius: 1.3rem; border: 3px solid var(--tg-rand); background: linear-gradient(90deg, var(--nw-kleur) 0, var(--nw-kleur) 7.3rem, var(--tg-knop) 7.3rem); color: var(--tg-tekst); text-decoration: none; box-shadow: 0 5px 0 rgba(35,26,38,.15); }
html[data-thema="donker"] .tg-nw-link { box-shadow: var(--tg-schaduw); }
.tg-nw-link:focus-visible, .tg-nw-weg:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 3px; }
.tg-nw-ico { position: relative; display: grid; place-items: center; width: 5.1rem; height: 5.1rem; border-radius: 1.2rem; border: 3px solid var(--tg-rand); background: var(--nw-kleur); }
.tg-nw-ico > svg { width: 80%; height: auto; }
.tg-nw-ster { position: absolute; top: -.8rem; right: -1.1rem; background: #C8323C; color: #FFFFFF; font-weight: 800; font-size: .78rem; line-height: 1.2; padding: 4px 9px; border-radius: 999px; border: 2px solid #231A26; transform: rotate(9deg); white-space: nowrap; }
.tg-nw-tekst { display: block; min-width: 0; }
.tg-nw-boven { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem .6rem; }
.tg-nw-tape { display: inline-block; font-size: .74rem; font-weight: 800; letter-spacing: .07em; text-transform: uppercase; background: #23252B; color: #F4F1EC; padding: .28rem .6rem .24rem; border-radius: 4px; transform: rotate(-1.5deg); }
html[data-thema="donker"] .tg-nw-tape { background: #FBF6E9; color: #231A26; }
.tg-nw-sinds { font-size: .84rem; font-weight: 700; color: var(--tg-zacht); }
.tg-nw-kort { display: none; }
.tg-nw-naam { display: block; font-size: 1.75rem; font-weight: 800; line-height: 1.1; margin: .4rem 0 .25rem; overflow-wrap: break-word; }
.tg-nw-zin { display: block; color: var(--tg-zacht); font-size: 1rem; line-height: 1.4; }
.tg-nw-knop { display: inline-flex; align-items: center; justify-content: center; gap: .45rem; padding: .7rem 1.2rem; border-radius: 999px; border: 2.5px solid #231A26; background: #C8323C; color: #FFFFFF; font-weight: 800; font-size: 1rem; white-space: nowrap; box-shadow: 0 3px 0 rgba(35,26,38,.25); }
.tg-nw-knop svg { width: 1.1em; height: 1.1em; flex: none; }
.tg-nw-link:hover .tg-nw-knop, .tg-nw-link:focus-visible .tg-nw-knop { background: #A8162B; }
.tg-nw-weg { position: absolute; top: .45rem; right: .45rem; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--tg-zacht); cursor: pointer; }
.tg-nw-weg svg { width: 18px; height: 18px; }
.tg-nw-weg:hover { color: var(--tg-tekst); }
@media (prefers-reduced-motion: no-preference) {
  .tg-nw-ster { animation: tg-nw-plak .55s cubic-bezier(.3, 1.6, .5, 1); }
  @keyframes tg-nw-plak { 0% { transform: rotate(9deg) scale(2.4); opacity: 0; } 100% { transform: rotate(9deg) scale(1); opacity: 1; } }
}
@media (max-width: 640px) {
  .tg-nieuwtje { margin-bottom: 2rem; }
  .tg-nw-link { grid-template-columns: auto minmax(0, 1fr); grid-template-areas: "ico naam" "ico sinds" "zin zin" "knop knop"; gap: .1rem .95rem; padding: 1rem 2.9rem 1rem 1rem; background: var(--tg-knop); }
  .tg-nw-tekst, .tg-nw-boven { display: contents; }
  .tg-nw-tape { display: none; }
  .tg-nw-kort { display: inline; }
  .tg-nw-ico { grid-area: ico; width: 3.8rem; height: 3.8rem; border-radius: 1rem; }
  .tg-nw-ster { font-size: .7rem; right: -.95rem; }
  .tg-nw-naam { grid-area: naam; align-self: end; margin: 0; font-size: 1.35rem; }
  .tg-nw-sinds { grid-area: sinds; align-self: start; }
  .tg-nw-zin { grid-area: zin; margin-top: .75rem; font-size: .93rem; }
  .tg-nw-knop { grid-area: knop; margin-top: .85rem; }
}
/* je naam kiezen: een welkomstkaart onder het briefje, voor wie nog geen naam heeft (maakNaamKaart, sinds 12 december 2026) */
.tg-naamkaart { margin: .6rem 0 2.6rem; }
.tg-nm-kaart { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 1rem 1.6rem; align-items: start; padding: 1.4rem 3.4rem 1.3rem 1.3rem; border-radius: 1.3rem; border: 3px solid var(--tg-rand); background: var(--tg-knop); color: var(--tg-tekst); box-shadow: var(--tg-kaartschaduw); }
.tg-nm-tape { position: absolute; top: -.9rem; left: 1.2rem; font-size: .76rem; font-weight: 800; letter-spacing: .07em; text-transform: uppercase; background: #C8323C; color: #FFFFFF; padding: .3rem .65rem .26rem; border-radius: 4px; transform: rotate(-1.5deg); box-shadow: 0 2px 0 rgba(35,26,38,.25); }
.tg-nm-ico { display: block; width: 6.4rem; margin-top: .4rem; transform: rotate(-4deg); }
.tg-nm-ico svg { display: block; width: 100%; height: auto; }
.tg-nm-tekst { min-width: 0; }
.tg-nm-tekst h2 { margin: .3rem 0 .3rem; font-size: 1.55rem; line-height: 1.15; }
.tg-nm-tekst h2:focus { outline: none; }
.tg-nm-tekst > p { margin: 0 0 .9rem; color: var(--tg-zacht); line-height: 1.45; max-width: 42rem; }
.tg-nm-tekst .sb-nm { max-width: 40rem; }
.tg-nm-tekst .sb-nm-tip { color: var(--tg-zacht); opacity: 1; }
.tg-nm-tekst > p.tg-nm-later { margin: .7rem 0 0; font-size: .86rem; }
.tg-nm-later button { font: inherit; font-weight: 700; background: none; border: 0; padding: 0; color: inherit; text-decoration: underline; cursor: pointer; }
.tg-nm-weg { position: absolute; top: .45rem; right: .45rem; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--tg-zacht); cursor: pointer; }
.tg-nm-weg svg { width: 18px; height: 18px; }
.tg-nm-weg:hover { color: var(--tg-tekst); }
.tg-nm-weg:focus-visible, .tg-nm-later button:focus-visible, .tg-nm-sluit:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 3px; }
.tg-nm-sluit { font: inherit; font-weight: 800; padding: .6rem 1.3rem; min-height: 44px; border-radius: 999px; border: 2.5px solid #231A26; background: #C8323C; color: #FFFFFF; cursor: pointer; }
.tg-nm-sluit:hover { background: #A8162B; }
html[data-thema="donker"] .tg-nm-tekst .sb-nm-fout { color: #FF9BA1; }
@media (prefers-reduced-motion: no-preference) {
  .tg-nm-klaar .tg-nm-ico { animation: tg-nm-hup .6s cubic-bezier(.3, 1.6, .5, 1); }
  @keyframes tg-nm-hup { 0% { transform: rotate(-4deg) scale(.6); } 100% { transform: rotate(-4deg) scale(1); } }
}
@media (max-width: 640px) {
  .tg-naamkaart { margin-bottom: 2rem; }
  .tg-nm-kaart { grid-template-columns: minmax(0, 1fr); padding: 1.4rem 1rem 1.1rem; }
  .tg-nm-ico { display: none; }
  .tg-nm-tekst h2 { font-size: 1.3rem; padding-right: 2rem; }
}
/* ===== de zonnige stijl (sinds 9 december 2026, uit de glasproef "opgepoetst"): een bewegende achtergrond, warm papier, glas en kaartjes ===== */
:root { --tg-knop: #FFF8EA; --tg-glas: rgba(255,255,255,.6); --tg-glas-rand: rgba(255,255,255,.75); --tg-glas-licht: rgba(255,255,255,.55); --tg-kaartschaduw: 0 6px 0 -2px rgba(70,38,14,.3); --tg-zachtschaduw: 0 2px 0 rgba(70,38,14,.22); --tx-korrel: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' seed='8' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45  0 0 0 0 .28  0 0 0 0 .12  0 0 0 .45 -.18'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E"); }
html[data-thema="donker"] { --tg-knop: #2F2530; --tg-glas: rgba(40,36,44,.62); --tg-glas-rand: rgba(255,255,255,.14); --tg-glas-licht: rgba(255,255,255,.07); --tg-kaartschaduw: 0 6px 0 rgba(0,0,0,.5); --tg-zachtschaduw: 0 2px 0 rgba(0,0,0,.45); }
html:not([data-neon]) { background: var(--tg-grond, var(--tg-bg)) !important; }
html:not([data-neon]) body.v6-body { background: transparent !important; }
.tg-achter { position: fixed; left: 0; top: 0; right: 0; bottom: 0; z-index: -2; pointer-events: none; background: var(--tg-verloop, var(--tg-bg)); }
.tg-achter canvas { position: absolute; left: 0; top: 0; display: block; width: 100%; height: 100%; }
html[data-thema="licht"] .tg-achter::after { content: ''; position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: var(--tx-korrel); }
/* in donker een heel fijne, lichte korrel: die strijkt de laatste trapjes in het verloop glad */
html[data-thema="donker"] .tg-achter::after { content: ''; position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' seed='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E"); opacity: .16; }
html[data-neon] .tg-achter, html[data-neon] .tg-kiezer, html[data-neon] .tg-paneel { display: none; }
/* glas: een wazige laag achter de knoppen, met een lichte rand */
.tg-filters, .tg-weergave, .tg-rommelknop, .tg-zoek, .tg-kiezer, .tg-paneel, .tg-zbalk, .rm-kast-pijlen { background-color: var(--tg-glas); -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5); border: 0; box-shadow: inset 0 0 0 1px var(--tg-glas-rand), inset 0 1px 0 var(--tg-glas-licht), 0 1px 3px rgba(0,0,0,.07), 0 8px 24px -12px rgba(60,30,10,.3); }
/* de balk boven de spellen: Alle spellen en licht of donker, daaronder de groepen (die doorlopen op een tweede regel) en het zoeken */
.tg-balk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 1rem; }
.tg-balk #tg-kop { margin: 0; }
html:not([data-neon]) #tg-kop > span { background: #23252B; color: #FFFFFF; }
#tg-kop i { font-style: normal; }
#tg-kop .tg-aantal { font-size: .8em; font-weight: 800; font-variant-numeric: tabular-nums; opacity: .7; margin-left: .3em; }
.tg-filters { display: flex; flex-wrap: wrap; gap: 3px; padding: 4px; border-radius: 22px; width: fit-content; max-width: 100%; margin: 0; overflow: visible; }
.tg-filters button { min-height: 38px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; color: var(--tg-tekst); font-weight: 700; font-size: .94rem; line-height: 1; transition: background-color .25s ease, box-shadow .25s ease; }
.tg-weergave { gap: 2px; padding: 3px; border-radius: 999px; }
.tg-weergave button { min-height: 32px; padding: 0 11px; gap: 5px; font-weight: 700; font-size: 13px; color: var(--tg-tekst); transition: background-color .25s ease, box-shadow .25s ease; }
.tg-weergave svg { width: 15px; height: 15px; }
.tg-filters button[aria-pressed="true"], .tg-weergave button[aria-pressed="true"] { background: rgba(255,255,255,.92); color: #2A211E; box-shadow: 0 1px 2px rgba(60,30,10,.18), 0 3px 10px rgba(60,30,10,.12); }
html[data-thema="donker"] .tg-filters button[aria-pressed="true"], html[data-thema="donker"] .tg-weergave button[aria-pressed="true"] { background: rgba(255,255,255,.2); color: var(--tg-tekst); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
.tg-filters button:not([aria-pressed="true"]):hover, .tg-weergave button:not([aria-pressed="true"]):hover { background: rgba(255,255,255,.35); }
html[data-thema="donker"] .tg-filters button:not([aria-pressed="true"]):hover, html[data-thema="donker"] .tg-weergave button:not([aria-pressed="true"]):hover { background: rgba(255,255,255,.08); }
@media (pointer: coarse) { .tg-filters button { min-height: 42px; } .tg-weergave button { min-height: 38px; } }
.tg-rommelknop { border: 0; }
.tg-zoek { display: flex; align-items: center; gap: 9px; width: min(420px, 100%); min-height: 44px; margin: .8rem 0 2.2rem; padding: 0 12px 0 15px; border-radius: 999px; color: var(--tg-tekst); cursor: text; }
.tg-zoek svg { width: 17px; height: 17px; flex: none; opacity: .7; }
.tg-zoek input { flex: 1 1 auto; width: 100%; min-width: 0; margin: 0; padding: 9px 0; border: 0; background: transparent; color: inherit; font: inherit; font-size: 16px; font-weight: 600; outline: none; -webkit-appearance: none; appearance: none; }
.tg-zoek input::placeholder { color: var(--tg-zacht); opacity: .9; font-weight: 500; }
.tg-zoek:focus-within { box-shadow: inset 0 0 0 1px var(--tg-glas-rand), 0 0 0 3px var(--tg-focus); }
.tg-zoek kbd { flex: none; font: inherit; font-size: 11px; font-weight: 700; border: 1px solid currentColor; border-bottom-width: 2px; border-radius: 5px; padding: 0 5px; opacity: .55; }
@media (pointer: coarse) { .tg-zoek kbd { display: none; } }
.tg-leeg { margin: 0 0 2rem; padding: 1.6rem; background: var(--tg-knop); color: var(--tg-zacht); border: 3px dashed var(--tg-zacht); border-radius: 18px; text-align: center; font-weight: 600; }
.tg-leeg[hidden] { display: none; }
/* de glazen balk bovenin: verschijnt als je naar beneden scrolt (of met ⌘K) */
.tg-zbalk { position: fixed; z-index: 30; top: 12px; left: 50%; width: min(1080px, calc(100% - 24px)); box-sizing: border-box; border-radius: 20px; padding: 8px 10px 8px 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; transform: translate(-50%, -140%); visibility: hidden; transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s linear .45s; }
.tg-zbalk.zicht { transform: translate(-50%, 0); visibility: visible; transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.tg-mini { display: flex; gap: 4px; align-items: center; text-decoration: none; font-weight: 800; font-stretch: 80%; font-size: 15px; letter-spacing: .04em; text-transform: uppercase; }
.tg-mini span { padding: 2px 8px; color: #FFFFFF; }
.tg-mini span:first-child { background: #C8323C; transform: rotate(-2deg); }
.tg-mini span:last-child { background: #23252B; transform: rotate(1deg); }
.tg-mini:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 3px; }
.tg-zbalk .tg-zoek { flex: 1 1 260px; min-width: 0; max-width: 420px; margin: 0 0 0 auto; min-height: 40px; background: var(--tg-glas-licht); -webkit-backdrop-filter: none; backdrop-filter: none; box-shadow: inset 0 0 0 1px var(--tg-glas-rand); }
.tg-zbalk .tg-zoek:focus-within { box-shadow: inset 0 0 0 1px var(--tg-glas-rand), 0 0 0 3px var(--tg-focus); }
/* naast het zoekveld een knop naar het scorebord (sinds 12 december 2026); op een telefoon alleen de beker */
.tg-zbord { flex: none; display: inline-flex; align-items: center; gap: 7px; min-height: 40px; padding: 0 15px 0 11px; border-radius: 999px; background: var(--tg-glas-licht); box-shadow: inset 0 0 0 1px var(--tg-glas-rand); color: var(--tg-tekst); font-weight: 800; font-size: 14px; text-decoration: none; white-space: nowrap; }
.tg-zbord svg { width: 22px; height: 22px; flex: none; }
.tg-zbord:hover { background: var(--tg-actief); color: var(--tg-actief-tekst); }
.tg-zbord:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 2px; }
/* de knop Achtergrond en het paneel met alle kleurverlopen */
.tg-kiezer { position: relative; flex: none; border-radius: 999px; padding: 3px; }
.tg-instel { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; margin-left: auto; }
.tg-kiezer-knop { display: flex; align-items: center; gap: 8px; min-height: 32px; padding: 0 13px 0 1px; border: 0; border-radius: 999px; background: transparent; color: var(--tg-tekst); font: inherit; font-size: 14px; white-space: nowrap; cursor: pointer; }
.tg-kiezer-knop b { font-weight: 800; }
.tg-kiezer-knop:focus-visible, .tg-paneel button:focus-visible { outline: 3px solid var(--tg-focus); outline-offset: 2px; }
.tg-kiezer-knop .tg-staal { width: 28px; height: 28px; }
.tg-staal { display: block; flex: none; border-radius: 50%; border: 2px solid var(--tg-rand); box-shadow: var(--tg-zachtschaduw); }
.tg-paneel { position: fixed; z-index: 26; right: 16px; top: 80px; width: min(500px, calc(100vw - 24px)); max-height: calc(100vh - 100px); max-height: calc(100dvh - 100px); overflow-y: auto; box-sizing: border-box; border-radius: 24px; padding: 14px 14px 12px; color: var(--tg-tekst); }
.tg-paneel[hidden] { display: none; }
.tg-paneel-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 10px; margin: 0 2px 12px; }
.tg-paneel-titel { margin: 0; font-size: 16px; font-weight: 800; line-height: 1.2; }
.tg-paneel-kop div { display: flex; gap: 6px; }
.tg-paneel-kop button { min-height: 34px; padding: 0 12px; border: 2px solid var(--tg-rand); border-radius: 999px; background: var(--tg-knop); color: var(--tg-tekst); font: inherit; font-weight: 700; font-size: 13px; white-space: nowrap; cursor: pointer; box-shadow: var(--tg-zachtschaduw); }
.tg-pkeuzes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px 12px; }
.tg-pkeus { display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 4px 2px 2px; border: 0; border-radius: 16px; background: transparent; color: var(--tg-tekst); font: inherit; font-size: 12.5px; font-weight: 700; line-height: 1.15; text-align: center; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.tg-pkeus:focus-visible { outline: 0; }
.tg-pkeus:focus-visible .tg-vb { box-shadow: 0 0 0 3px var(--tg-knop), 0 0 0 6px var(--tg-focus); }
.tg-vb-naam { display: block; max-width: 100%; box-sizing: border-box; padding: 2px 7px; border-radius: 10px; -webkit-hyphens: manual; hyphens: manual; }
.tg-pkeus[aria-pressed="true"] .tg-vb-naam { background: #23252B; color: #FFFFFF; font-weight: 800; }
html[data-thema="donker"] .tg-pkeus[aria-pressed="true"] .tg-vb-naam { background: #F6F2EA; color: #231A26; }
/* het voorbeeldje: een klein plaatje van de homepage op het kleurverloop (met korrel in licht), het logo, drie tegeltjes en een vinkje */
.tg-vb { position: relative; overflow: hidden; width: 100%; height: 4rem; border-radius: 15px; border: 2px solid var(--tg-rand); box-shadow: inset 0 1px 0 rgba(255,255,255,.65), 0 3px 0 -1px rgba(70,38,14,.28), 0 12px 18px -14px rgba(60,30,10,.55); transition: transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s; }
@supports (aspect-ratio: 1 / 1) { .tg-vb { height: auto; aspect-ratio: 4 / 3; } }
html[data-thema="licht"] .tg-vb::before { content: ''; position: absolute; left: 0; top: 0; right: 0; bottom: 0; background: var(--tx-korrel); background-size: 90px 90px; }
.tg-vb i { position: absolute; display: block; }
.tg-vb-logo { left: 10%; top: 12%; width: 50%; height: 31%; }
.tg-vb-logo b { position: absolute; display: block; height: 44%; border-radius: 2px; box-shadow: 0 1px 0 rgba(0,0,0,.22); }
.tg-vb-logo b:first-child { left: 0; top: 0; width: 58%; background: linear-gradient(#FBF6E9, #FBF6E9) 50% 50% / 68% 26% no-repeat, #C8323C; transform: rotate(-3deg); }
.tg-vb-logo b:last-child { left: 9%; bottom: 0; width: 91%; background: linear-gradient(#FBF6E9, #FBF6E9) 50% 50% / 74% 26% no-repeat, #23252B; transform: rotate(1.5deg); }
html[data-thema="donker"] .tg-vb-logo b:last-child { box-shadow: 0 0 0 1px rgba(255,255,255,.22), 0 1px 0 rgba(0,0,0,.3); }
.tg-vb .tg-vb-rij { left: 10%; right: 10%; bottom: 12%; height: 34%; display: flex; gap: 7%; }
.tg-vb-rij b { flex: 1 1 0; min-width: 0; box-sizing: border-box; border: 1.5px solid var(--tg-rand); border-radius: 4px; background: linear-gradient(150deg, var(--c1), var(--c2)) 50% 2px / calc(100% - 4px) 58% no-repeat, var(--tg-knop); box-shadow: 0 2px 0 -.5px rgba(70,38,14,.3); }
.tg-vb-rij b:nth-child(1) { --c1: #FFF1C2; --c2: #F6CF6A; } .tg-vb-rij b:nth-child(2) { --c1: #E6EFFC; --c2: #A9C8F0; } .tg-vb-rij b:nth-child(3) { --c1: #FFE6EC; --c2: #F7A3BA; }
html[data-thema="donker"] .tg-vb-rij b:nth-child(1) { --c1: #5A4614; --c2: #8C6A1C; } html[data-thema="donker"] .tg-vb-rij b:nth-child(2) { --c1: #22365A; --c2: #355A8E; } html[data-thema="donker"] .tg-vb-rij b:nth-child(3) { --c1: #5A2438; --c2: #8C3A58; }
.tg-vb .tg-vb-vink { right: 7%; top: 9%; width: 22px; height: 22px; box-sizing: border-box; display: grid; place-items: center; border-radius: 50%; background: #C8323C; border: 2px solid var(--tg-rand); box-shadow: 0 2px 0 rgba(0,0,0,.2); opacity: 0; transform: scale(.4); transition: opacity .2s, transform .3s cubic-bezier(.3,1.6,.5,1); }
.tg-vb-vink svg { display: block; width: 12px; height: 12px; }
.tg-pkeus[aria-pressed="true"] .tg-vb { box-shadow: 0 0 0 3px var(--tg-knop), 0 0 0 6px #C8323C, 0 12px 18px -12px rgba(60,30,10,.55); }
.tg-pkeus[aria-pressed="true"] .tg-vb-vink { opacity: 1; transform: none; }
@media (prefers-reduced-motion: no-preference) {
  .tg-pkeus:hover .tg-vb { transform: translateY(-3px) rotate(-1.2deg); box-shadow: inset 0 1px 0 rgba(255,255,255,.65), 0 5px 0 -1px rgba(70,38,14,.3), 0 16px 22px -12px rgba(60,30,10,.6); }
  .tg-pkeus[aria-pressed="true"]:hover .tg-vb { box-shadow: 0 0 0 3px var(--tg-knop), 0 0 0 6px #C8323C, 0 16px 22px -12px rgba(60,30,10,.6); }
  .tg-vb::after { content: ''; position: absolute; top: -30%; bottom: -30%; left: -50%; width: 38%; background: linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.6), rgba(255,255,255,0)); transform: translateX(0) skewX(-14deg); opacity: 0; pointer-events: none; }
  .tg-pkeus:hover .tg-vb::after { animation: tg-vb-glans .9s ease-out; }
}
@keyframes tg-vb-glans { 0% { opacity: 1; transform: translateX(0) skewX(-14deg); } 100% { opacity: 1; transform: translateX(480%) skewX(-14deg); } }
@media (prefers-reduced-motion: reduce) { .tg-vb, .tg-vb-vink { transition: none; } }
.tg-paneel-voet { margin: 10px 2px 0; font-size: 12.5px; line-height: 1.35; color: var(--tg-zacht); }
/* de tegels: kaartjes van warm papier met een kleurvlak, die meekantelen; het licht in het vlak volgt de muis */
.tg-raster { gap: 1.25rem 1.1rem; }
.tg-tegel { gap: 6px; background: var(--tg-knop); border: 3px solid var(--tg-rand); border-radius: 24px; padding: 9px 9px 12px; box-shadow: var(--tg-kaartschaduw); transform: perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.tg-tegel:focus-visible { outline-offset: 4px; border-radius: 24px; }
.tg-vlak { border-width: 2px; border-radius: 16px; margin-bottom: 4px; box-shadow: none; background: radial-gradient(240px circle at var(--mx, -999px) var(--my, -999px), rgba(255,255,255,.75), rgba(255,255,255,0) 60%), var(--vlak, #FBE3A1); }
.tg-vlak::before { background: rgba(255,255,255,.45); }
html[data-thema="donker"] .tg-vlak::before { background: rgba(255,255,255,.12); }
.tg-vlak svg { z-index: 1; transition: transform .45s cubic-bezier(.3,1.4,.5,1); }
.tg-tegel:hover .tg-vlak, .tg-tegel:focus-visible .tg-vlak { transform: none; box-shadow: none; }
.tg-tegel:hover .tg-vlak svg, .tg-tegel:focus-visible .tg-vlak svg { transform: translateY(-6px) rotate(-5deg) scale(1.05); }
.tg-nieuw { z-index: 2; border: 2px solid var(--tg-rand); }
.tg-naam, .tg-zin, .tg-voortgang { padding: 0 4px; }
.tg-tegel[data-cat="dag"] { --vlak: linear-gradient(150deg, #FFF1C2, #F6CF6A); } .tg-tegel[data-cat="werelden"] { --vlak: linear-gradient(150deg, #E6EFFC, #A9C8F0); }
.tg-tegel[data-cat="puzzels"] { --vlak: linear-gradient(150deg, #E2F3E9, #9ED4B4); } .tg-tegel[data-cat="verzamelen"] { --vlak: linear-gradient(150deg, #FBEBDC, #EDB98A); }
.tg-tegel[data-cat="snel"] { --vlak: linear-gradient(150deg, #FFE6EC, #F7A3BA); } .tg-tegel[data-cat="rustig"] { --vlak: linear-gradient(150deg, #F3E9F8, #CDAEE6); }
html[data-thema="donker"] .tg-tegel[data-cat="dag"] { --vlak: linear-gradient(150deg, #5A4614, #8C6A1C); } html[data-thema="donker"] .tg-tegel[data-cat="werelden"] { --vlak: linear-gradient(150deg, #22365A, #355A8E); }
html[data-thema="donker"] .tg-tegel[data-cat="puzzels"] { --vlak: linear-gradient(150deg, #1F4433, #2F6B4E); } html[data-thema="donker"] .tg-tegel[data-cat="verzamelen"] { --vlak: linear-gradient(150deg, #56361F, #86552E); }
html[data-thema="donker"] .tg-tegel[data-cat="snel"] { --vlak: linear-gradient(150deg, #5A2438, #8C3A58); } html[data-thema="donker"] .tg-tegel[data-cat="rustig"] { --vlak: linear-gradient(150deg, #3B2A55, #5B4486); }
/* de groepen: geen streepjeslijn meer, de naam als tape in de kleur van de groep en de zin op een papiertje */
.tg-groep { border-top: 0; padding-top: 0; }
.tg-groep + .tg-groep { margin-top: 2.6rem; }
.tg-groep-kop h3 { background: var(--tg-gk, #F6CF6A); color: #1F2333; transform: rotate(-1.5deg); box-shadow: 0 3px 0 rgba(40,18,6,.28); }
.tg-groep[data-groep="werelden"] { --tg-gk: #A9C8F0; } .tg-groep[data-groep="puzzels"] { --tg-gk: #9ED4B4; } .tg-groep[data-groep="verzamelen"] { --tg-gk: #EDB98A; } .tg-groep[data-groep="snel"] { --tg-gk: #F7A3BA; } .tg-groep[data-groep="rustig"] { --tg-gk: #CDAEE6; }
/* tekst die anders direct op de achtergrond zou staan, staat op een papiertje */
.tg-groep-kop p, .tg-dag-tekst p, .v6-body .cl-tip { display: inline-block; background: var(--tg-knop); color: var(--tg-zacht); padding: 3px 11px; border-radius: 8px; border: 2px solid var(--tg-rand); box-shadow: var(--tg-zachtschaduw); }
.tg-dag-tekst p { padding: 5px 12px; }
.tg-dag-teller { background: var(--tg-knop); border: 2px solid var(--tg-rand); border-radius: 14px; padding: 7px 12px; box-shadow: var(--tg-zachtschaduw); }
.tg-dk, .tg-rond, .tg-nw-link { box-shadow: var(--tg-kaartschaduw); }
.rm-kast-pijlen { width: fit-content; margin-left: auto; padding: 3px 3px 3px 12px; border-radius: 999px; }
.v6-body footer { width: calc(100% - 2rem); max-width: calc(var(--inhoud, 62rem) - 3rem); box-sizing: border-box; margin: 0 auto 2.4rem; padding: 1rem 1.3rem; background: var(--tg-knop); border: 3px solid var(--tg-rand); border-radius: 18px; box-shadow: var(--tg-kaartschaduw); }
/* de sticker kijkt mee (--kantel, zie stickerKijkt) */
.v6-body .sticker { transform: var(--kantel,) rotate(var(--r)); }
@media (prefers-reduced-motion: reduce) { .tg-zbalk, .tg-tegel, .tg-vlak svg, .tg-filters button, .tg-weergave button { transition: none; } .tg-tegel { transform: none; } .tg-tegel:hover .tg-vlak svg { transform: none; } }
@media (max-width: 700px) {
  .tg-balk { display: flex; } .tg-filters { flex-wrap: wrap; overflow: visible; padding-bottom: 4px; }
  .tg-tegel { border-width: 2px; border-radius: 16px; padding: 5px 5px 8px; gap: 4px; } .tg-vlak { border-radius: 11px; margin-bottom: 2px; }
  .tg-naam, .tg-voortgang { padding: 0 2px; }
  .tg-zbalk { padding: 6px 8px 6px 10px; gap: 8px; border-radius: 18px; flex-wrap: nowrap; } .tg-mini { font-size: 12px; gap: 3px; } .tg-mini span { padding: 2px 5px; }
  .tg-zbalk .tg-zoek { flex: 1 1 120px; min-height: 38px; padding: 0 10px 0 12px; }
  .tg-zbord { min-height: 38px; width: 38px; padding: 0; justify-content: center; } .tg-zbord span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .tg-kiezer-knop { gap: 7px; padding-right: 12px; font-size: 13px; } .tg-kiezer-knop .tg-staal { width: 26px; height: 26px; }
  .tg-instel { order: -1; width: 100%; justify-content: space-between; } .tg-instel .tg-weergave { order: 1; }
  .tg-paneel { left: 50%; right: auto; transform: translateX(-50%); }
  .tg-pkeuzes { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px 7px; }
  .tg-pkeus { font-size: 12px; gap: 6px; } .tg-vb-naam { padding: 2px 4px; } .tg-vb { border-radius: 12px; } .tg-vb .tg-vb-vink { width: 19px; height: 19px; } .tg-vb-vink svg { width: 10px; height: 10px; }
  .v6-body footer { width: calc(100% - 1.5rem); padding: .9rem 1rem; }
}
/* op een smalle telefoon staan de twee tapes van het logootje onder elkaar (zoals het echte logo), dan heeft het zoekveld ruimte */
@media (max-width: 520px) { .tg-mini { flex-direction: column; align-items: flex-start; gap: 2px; font-size: 11px; line-height: 1.15; } .tg-mini span { padding: 1px 5px; } }
`;

  // ================= de puzzels van vandaag: elke dag nieuw, met je reeks
  // Elk spel bewaart zijn dag op zijn eigen manier; hier staat per spel hoe je dat leest (zie ook VOORTGANG in home_v8).
  const lees = k => { try { const t = localStorage.getItem(k); return t ? JSON.parse(t) : null; } catch (e) { return null; } };
  const twee = n => String(n).padStart(2, '0');
  const isoVan = d => d.getFullYear() + '-' + twee(d.getMonth() + 1) + '-' + twee(d.getDate());
  const lokaal = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);   // dagnummer volgens de klok van het apparaat, zoals Raadwoord, Op Gevoel en Kroonjacht
  const nlDag = () => { try { const m = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); return Math.round(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5); } catch (e) { return lokaal(); } };   // Woordkwartet rekent in Nederlandse tijd
  const fouten = f => f + (f === 1 ? ' fout' : ' fouten');
  // de vier woordspellen samen (zie WS in de pagina's): ✓ gedaan, ◐ bezig, ○ open, en de woordreeks (elke dag minstens één gespeeld)
  const WOORD_START = 30;
  function woordspellen(d, s5, st) {
    const x = lees('rommelwoord-extra-v1') || {}, xd = x.d && typeof x.d === 'object' ? x.d : {}, u = [];
    const merk = v => { if (typeof v === 'string') for (let k = 0; k < v.length; k++) if (v[k] !== '.') u[k] = 1; };
    [4, 5, 6, 7, 8].forEach(n => merk(xd[n]));
    if (typeof xd[5] !== 'string') { const lw = +st.laatsteWinst, rk = +st.reeks || 0; if (rk > 0 && lw >= 0) for (let k = Math.max(0, lw - rk + 1); k <= lw; k++) u[k] = 1; }
    if (s5.klaar && s5.dag >= 0) u[s5.dag] = 1;
    const SP = [['Raadwoord', 'rommelwoord.html', null], ['Cryptisch', 'cryptisch.html', 'cryptisch-v1'], ['Letterval', 'letterval.html', 'letterval-v1'], ['Klinkermijnen', 'klinkermijnen.html', 'klinkermijnen-v1']];
    const stand = SP.map(sp => {
      if (!sp[2]) return s5.dag === d ? (s5.klaar ? 'klaar' : (s5.pogingen || []).length ? 'bezig' : 'open') : 'open';
      const v = lees(sp[2]) || {}; merk(v.d); return typeof v.d === 'string' && v.d[d] && v.d[d] !== '.' ? 'klaar' : v.bezig && v.bezig.dag === d ? 'bezig' : 'open';
    });
    let reeks = 0; for (let k = u[d] ? d : d - 1; k >= 0 && u[k]; k--) reeks++;
    const af = stand.filter(z => z === 'klaar').length, eerst = stand.indexOf('bezig') >= 0 ? stand.indexOf('bezig') : stand.indexOf('open');
    const TEKEN = { klaar: '✓', bezig: '◐', open: '○' }, ZEG = { klaar: 'gedaan', bezig: 'bezig', open: 'nog niet gespeeld' };
    const lijst = '<span class="tg-dk-ws">' + SP.map((sp, i) => '<span class="is-' + stand[i] + '"><b>' + TEKEN[stand[i]] + '</b>' + sp[0] + '</span>').join('') + '</span>';
    return { naam: 'Woordspellen', href: SP[eerst >= 0 ? eerst : 0][1], stand: af === 4 ? 'klaar' : af || stand.indexOf('bezig') >= 0 ? 'bezig' : 'open', wat: af + ' van 4 gedaan', uitslag: 'Alle vier gedaan', reeks, extra: lijst,
      zeg: SP.map((sp, i) => sp[0] + ' ' + ZEG[stand[i]]).join(', ') };
  }
  const DAGSPEL = {
    'rommelwoord.html': () => {
      const d = lokaal() - Date.UTC(2026, 9, 8) / 864e5, s = lees('rommelwoord-dag-v1') || {}, st = lees('rommelwoord-stats-v1') || {};
      if (d >= WOORD_START) return woordspellen(d, s, st);
      const hier = s.dag === d, n = hier && Array.isArray(s.pogingen) ? s.pogingen.length : 0, reeks = +st.laatsteWinst >= d - 1 ? +st.reeks || 0 : 0, wat = 'Woord ' + (d + 1);
      if (hier && s.klaar) return s.gewonnen ? { stand: 'klaar', wat, uitslag: 'Geraden in ' + n, reeks } : { stand: 'mis', wat, uitslag: 'Niet geraden', reeks: 0 };
      return { stand: n ? 'bezig' : 'open', wat: n ? 'Poging ' + (n + 1) + ' van 6' : wat, reeks };
    },
    'rommelgroepjes.html': () => {
      const n = nlDag() - Date.UTC(2026, 9, 29) / 864e5 + 1, s = lees('rommelgroepjes-v1') || {}, p = s.p && typeof s.p === 'object' ? s.p : {}, x = String(p[n] || ''), f = +x[1] || 0, wat = 'Puzzel ' + n;
      let reeks = 0; if (x[0] !== 'v') for (let d = x[0] === 'w' ? n : n - 1; d > 0 && String(p[d] || '')[0] === 'w'; d--) reeks++;
      if (x[0] === 'w') return { stand: 'klaar', wat, uitslag: f ? 'Opgelost, ' + fouten(f) : 'Opgelost zonder fouten', reeks };
      if (x[0] === 'v') return { stand: 'mis', wat, uitslag: 'Niet gelukt', reeks: 0 };
      return { stand: x[0] === 'b' ? 'bezig' : 'open', wat: x[0] === 'b' && f ? wat + ' · ' + fouten(f) : wat, reeks };
    },
    'opgevoel.html': () => {
      const s = lees('opgevoel-v1') || {}, nu = new Date(), k = isoVan(nu), g = new Date(nu); g.setDate(g.getDate() - 1);
      const r = s.reeks || {}, reeks = r.laatste === k || r.laatste === isoVan(g) ? +r.lengte || 0 : 0, v = s.dagen && s.dagen[k], b = s.bezig && s.bezig.dag === k && Array.isArray(s.bezig.s) ? s.bezig.s.length : 0;
      if (v) return { stand: 'klaar', wat: 'Vijf uitdagingen', uitslag: (+v.t || 0) + ' van 500 punten', reeks };
      return { stand: b ? 'bezig' : 'open', wat: b ? b + ' van 5 uitdagingen gedaan' : 'Vijf uitdagingen', reeks };
    },
    'rommelkroon.html': () => {
      const d = lokaal(), s = lees('rommelkroon-v1') || {}, dag = s.dag && typeof s.dag === 'object' ? s.dag : {}, m = [10, 7, 7, 8, 8, 9, 9][(d + 4) % 7], wat = 'Een ' + m + '×' + m + ' kroontjespuzzel';
      const op = x => Array.isArray(dag[x]) && !!dag[x][2]; let reeks = 0; for (let x = op(d) ? d : d - 1; op(x); x--) reeks++;
      if (Array.isArray(dag[d])) { const t = +dag[d][0] || 0; return { stand: 'klaar', wat, uitslag: 'Opgelost in ' + Math.floor(t / 60) + ':' + twee(Math.floor(t % 60)), reeks }; }
      return { stand: s.bezig && s.bezig['d' + d] ? 'bezig' : 'open', wat, reeks };
    },
    'proefwerk.html': () => {
      const d = nlDag(), s = lees('rommelquiz-v1') || {}, dd = s.d && typeof s.d === 'object' ? s.d : {}, u = dd[d], wat = 'Twaalf vragen en De Meestervraag';
      const telt = x => Array.isArray(x) && typeof x[2] === 'string' && /[ghf]/.test(x[2]) && !x[3];
      let reeks = 0; for (let k = telt(u) ? d : d - 1; telt(dd[k]); k--) reeks++;
      if (telt(u) && u[1] !== 'b') return { stand: 'klaar', wat, uitslag: u[1] === 'd' ? 'Cum laude!' : u[1] === 'a' ? 'Geslaagd!' : (+u[0] || 0).toLocaleString('nl-NL') + ' punten', reeks };
      return { stand: s.dbezig && s.dbezig.dag === d ? 'bezig' : 'open', wat: s.dbezig && s.dbezig.dag === d ? 'Ga verder waar je was' : wat, reeks };
    },
  };
  const VLAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.8 3.3 4.8 5.6 4.8 10.4a4.8 4.8 0 0 1-9.6 0c0-2.6 1.4-4 2.2-6 .9 1.3 1.6 2.6 1.6 4 1.3-1.6 1.6-4.4 1-8.4z" fill="#F08A24" stroke="#231A26" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 13.2c.6 1.2 2 2 2 3.6a2 2 0 0 1-4 0c0-1.2.9-1.8 2-3.6z" fill="#FFE76A"/></svg>';
  const dagen = n => n + (n === 1 ? ' dag' : ' dagen');
  function maakDag(tegels, blok) {
    const spellen = Object.keys(DAGSPEL).map(href => ({ href, i: tegels.findIndex(t => t.href === href) })).filter(x => x.i >= 0).map(x => Object.assign({ kleur: KLEUREN[x.i % KLEUREN.length] }, tegels[x.i]));
    if (!spellen.length) return;
    const sec = document.createElement('section'); sec.className = 'tg-dag'; sec.id = 'vandaag'; sec.setAttribute('aria-labelledby', 'tg-dag-kop');
    sec.innerHTML = `<div class="tg-dag-kop"><div class="tg-blad" aria-hidden="true"><i></i><i></i><b></b><span></span></div>
        <div class="tg-dag-tekst"><h2 id="tg-dag-kop"><span>Puzzels van vandaag</span></h2><p></p></div>
        <div class="tg-dag-teller"><span class="tg-dag-tel"></span><span class="tg-stipjes" aria-hidden="true"></span><span class="tg-dag-klok"></span></div></div>
      <div class="tg-dag-rij"></div>`;
    blok.before(sec);
    const rij = sec.querySelector('.tg-dag-rij'); let vorige = '', dagNu = -1;
    // zoveel kolommen als kaarten (op een telefoon twee; bij een oneven aantal de eerste, de woordspellen, over de hele breedte)
    rij.style.setProperty('--n', spellen.length); rij.classList.add('n' + spellen.length); if (spellen.length % 2) rij.classList.add('oneven');
    const kaart = (sp, s) => {
      const pil = s.stand === 'open' ? '<b></b>Speel nu' : s.stand === 'bezig' ? '<b></b>Ga verder' : veilig(s.uitslag);
      const gevaar = s.reeks > 0 && (s.stand === 'open' || s.stand === 'bezig');
      const reeks = s.stand === 'mis' ? 'Morgen een nieuwe kans' : s.reeks > 0 ? (gevaar ? 'Reeks van ' + dagen(s.reeks) + ': speel vandaag!' : dagen(s.reeks) + ' op rij') : 'Begin vandaag een reeks';
      const naam = s.naam || sp.naam, zeg = naam + ', ' + s.wat + ': ' + (s.zeg || (s.stand === 'open' ? 'nog niet gespeeld' : s.stand === 'bezig' ? 'je bent bezig' : s.uitslag)) + '. ' + reeks + '.';
      return `<a class="tg-dk is-${s.stand}" href="${veilig(s.href || sp.href)}" aria-label="${veilig(zeg)}">
        <span class="tg-dk-ico" style="background:${sp.kleur}" aria-hidden="true">${sp.icoon}</span>
        <span class="tg-dk-naam" aria-hidden="true">${veilig(naam).replace(/^Rommel(?=\S{5})/, 'Rommel\u00AD')}</span><span class="tg-dk-wat" aria-hidden="true">${veilig(s.wat)}</span>${s.extra || ''}
        <span class="tg-dk-pil" aria-hidden="true">${pil}</span>
        <span class="tg-dk-reeks${gevaar ? ' gevaar' : ''}" aria-hidden="true">${s.reeks > 0 ? VLAM : ''}${veilig(reeks)}</span>
        ${s.stand === 'klaar' || s.stand === 'mis' ? `<span class="tg-dk-stempel" aria-hidden="true">${s.stand === 'klaar' ? 'Gedaan' : 'Gespeeld'}</span>` : ''}
      </a>`;
    };
    const klok = () => {
      const nu = new Date(), m = new Date(nu); m.setHours(24, 0, 0, 0); const min = Math.floor((m - nu) / 60000), u = Math.floor(min / 60);
      sec.querySelector('.tg-dag-klok').textContent = 'Nieuwe puzzels over ' + (min < 1 ? 'een paar tellen' : u ? u + ' u ' + (min % 60) + ' min' : min + ' min');
    };
    function vernieuw() {
      const st = spellen.map(sp => { try { return DAGSPEL[sp.href](); } catch (e) { return { stand: 'open', wat: '', reeks: 0 }; } });
      const sleutel = JSON.stringify(st);
      if (sleutel !== vorige) {   // alleen opnieuw tekenen als er iets veranderde (anders raakt het toetsenbord zijn plek kwijt)
        vorige = sleutel; rij.innerHTML = spellen.map((sp, i) => kaart(sp, st[i])).join('');
        const gedaan = st.filter(s => s.stand === 'klaar' || s.stand === 'mis').length, alles = gedaan === st.length;
        sec.querySelector('.tg-dag-tel').textContent = gedaan + ' van ' + st.length + ' gedaan';
        sec.querySelector('.tg-stipjes').innerHTML = st.map((s, i) => `<i class="${i < gedaan ? 'aan' : ''}"></i>`).join('');
        sec.querySelector('.tg-dag-tekst p').textContent = alles ? 'Alles gedaan voor vandaag, goed bezig! Morgen om middernacht liggen er nieuwe puzzels klaar.' : 'Elke nacht om 12 uur liggen er nieuwe puzzels klaar, voor iedereen dezelfde. Speel ze elke dag en bouw je reeks op.';
        const blad = sec.querySelector('.tg-blad'), oud = blad.querySelector('.tg-blad-klaar'); if (oud) oud.remove();
        if (alles) { const k = document.createElement('span'); k.className = 'tg-blad-klaar'; k.textContent = '✓'; blad.appendChild(k); }
      }
      const d = lokaal(); if (d !== dagNu) { dagNu = d; const nu = new Date(); sec.querySelector('.tg-blad b').textContent = nu.getDate(); sec.querySelector('.tg-blad span').textContent = nu.toLocaleDateString('nl-NL', { month: 'short' }).replace('.', ''); }
      klok();
    }
    vernieuw();
    setInterval(vernieuw, 20000);
    addEventListener('pageshow', vernieuw); addEventListener('focus', vernieuw); addEventListener('storage', vernieuw); addEventListener('rommelhoekje-bijgewerkt', vernieuw);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) vernieuw(); });
  }

  // ================= de feestdagen: een lege plek bovenaan (waar het casinobord stond). feest-home.js (geladen door feest.js, via het
  // scorebord-blok) tekent daar het feestbord, alleen in de feestperiodes uit feestdagen.json. Buiten de feestdagen blijft de plek leeg.
  function maakFeestPlek(blok) {
    if ($('#feest')) return;
    const sec = document.createElement('section'); sec.className = 'tg-feest'; sec.id = 'feest'; sec.hidden = true; sec.setAttribute('aria-label', 'Feest');
    const vd = document.getElementById('vandaag'); (vd || blok).before(sec);
  }

  // ================= nep-reclame (banners.js, via Scorebord.banner in het scorebord-blok): rouleert vanzelf, en nieuwe spellen komen
  // de eerste 7 dagen vaker langs. Tussen Puzzels van vandaag en Alle spellen een balk (computer) of blok (telefoon), en op een
  // groot scherm een hoge advertentie (160 x 600) in de rechter kantlijn, naast Puzzels van vandaag.
  let reclameHoog = null, hoogGestart = false;
  function maakReclame(blok) {
    if (!window.Scorebord || !Scorebord.banner) return;
    const sec = document.createElement('section'); sec.className = 'tg-reclame'; sec.setAttribute('aria-label', 'Advertentie');
    blok.before(sec);
    Scorebord.banner(sec, {});
    reclameHoog = document.createElement('div'); reclameHoog.className = 'tg-reclame-hoog'; reclameHoog.hidden = true;
    document.body.appendChild(reclameHoog);
    plaatsHoog(); addEventListener('resize', plaatsHoog); addEventListener('load', plaatsHoog);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(plaatsHoog);
  }
  // de hoge advertentie staat in het midden van de rechter kantlijn, met de bovenkant gelijk aan Puzzels van vandaag (of de advertentiebalk)
  function plaatsHoog() {
    const h = reclameHoog, main = $('main'); if (!h || !main) return null;
    const m = main.getBoundingClientRect(), vw = document.documentElement.clientWidth, rand = m.right - 24, ruimte = vw - rand;
    const boven = $('#vandaag') || $('.tg-reclame');
    if (ruimte < 208 || !boven) { h.hidden = true; return null; }
    const top = boven.getBoundingClientRect().top + scrollY, left = rand + (ruimte - 160) / 2;
    h.hidden = false; h.style.transform = 'translate(' + Math.round(left) + 'px,' + Math.round(top) + 'px)';
    if (!hoogGestart) { hoogGestart = true; Scorebord.banner(h, { vorm: 'hoog' }); }
    return { l: left, t: top, r: left + 160, b: top + 618 };
  }

  // ================= nieuw in het rommelhoekje: een kaartje onder het briefje voor het nieuwste spel. Welk spel en sinds wanneer staat
  // in banners.json (sinds; de werkplaats zet dat bij een nieuw spel op vandaag). Het kaartje staat er hooguit NIEUW_DAGEN dagen, en is weg
  // zodra je het spel speelde (de voortgang op zijn tegel) of met het kruisje (per apparaat, rommelhoekje-nieuw-weg, bewust niet in
  // SLEUTELS; komt er een nieuwer spel, dan staat het kaartje er weer). Met ?nieuw achter het adres staat het er altijd (om te bekijken).
  const NIEUW_DAGEN = 14, NIEUW_WEG = 'rommelhoekje-nieuw-weg';
  const NW_PIJL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const NW_KRUIS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  function maakNieuw(tegels, voortgang) {
    const altijd = /[?&]nieuw(=|&|$)/.test(location.search);
    let weg = ''; try { weg = localStorage.getItem(NIEUW_WEG) || ''; } catch (e) {}
    const data = bannerData();
    data.then(D => {
      if (!D || !D.spellen || $('#nieuwtje')) return;
      const fv = window.__feestVoorbeeld, nu = fv && fv.moment ? new Date(String(fv.moment).replace(' ', 'T')) : new Date();
      const vandaag = Math.floor((nu.getTime() - nu.getTimezoneOffset() * 60000) / 864e5);
      const dagVan = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? Math.floor(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5) : null; };
      let beste = null;
      tegels.forEach((t, i) => {
        const s = D.spellen[t.href]; if (!s || s.aan === false) return;
        const d = dagVan(s.sinds); if (d == null || d > vandaag || (!altijd && vandaag - d >= NIEUW_DAGEN)) return;
        if (!beste || d > beste.d) beste = { t, i, s, d };
      });
      if (!beste) return;
      const t = beste.t, s = beste.s, oud = vandaag - beste.d, vg = voortgang[t.href];
      if (!altijd && (weg === t.href || (vg && vg.tekst))) return;
      const plek = $('#feest') || $('#vandaag') || $('#spellen'); if (!plek) return;
      const naam = t.naam, zin = s.zin || ONDERSCHRIFT[t.href] || kort(t.uitleg), knop = s.knop || 'Probeer het';
      const sinds = oud === 0 ? 'sinds vandaag' : oud === 1 ? 'sinds gisteren' : 'sinds ' + new Date(beste.d * 864e5).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', timeZone: 'UTC' });
      const sec = document.createElement('section'); sec.className = 'tg-nieuwtje'; sec.id = 'nieuwtje'; sec.setAttribute('aria-label', 'Nieuw in het rommelhoekje');
      sec.innerHTML = `<div class="tg-nw-kaart" style="--nw-kleur:${KLEUREN[beste.i % KLEUREN.length]}">
          <a class="tg-nw-link" href="${veilig(t.href)}" aria-label="${veilig('Nieuw in het rommelhoekje, ' + sinds + ': ' + naam + '. ' + zin + ' ' + knop)}">
            <span class="tg-nw-ico" aria-hidden="true">${t.icoon}<span class="tg-nw-ster">Nieuw!</span></span>
            <span class="tg-nw-tekst" aria-hidden="true"><span class="tg-nw-boven"><span class="tg-nw-tape">Nieuw in het rommelhoekje</span><span class="tg-nw-sinds"><span class="tg-nw-kort">Nieuw spel, </span>${veilig(sinds)}</span></span><span class="tg-nw-naam">${veilig(naam)}</span><span class="tg-nw-zin">${veilig(zin)}</span></span>
            <span class="tg-nw-knop" aria-hidden="true">${veilig(knop)}${NW_PIJL}</span>
          </a>
          <button type="button" class="tg-nw-weg" aria-label="${veilig('Verberg dit bericht over ' + naam)}">${NW_KRUIS}</button>
        </div>`;
      plek.before(sec);
      const opnieuw = () => setTimeout(() => { const R = window.__rommeltjes; if (R && R.bouwWereld) { R.bouwWereld(); R.teken(1); } plaatsHoog(); }, 60);
      opnieuw();
      sec.querySelector('.tg-nw-weg').addEventListener('click', e => {
        const toets = e.detail === 0;   // met het toetsenbord: de focus gaat daarna naar het volgende stuk van de pagina
        try { localStorage.setItem(NIEUW_WEG, t.href); } catch (er) {}
        const na = sec.nextElementSibling; sec.remove(); opnieuw();
        if (toets) { const k = (na && na.querySelector('a[href], button:not([disabled])')) || $('#vandaag a'); if (k) k.focus(); }
      });
    }).catch(() => {});
  }

  // ================= je naam kiezen (sinds 12 december 2026): een welkomstkaart onder het briefje voor wie nog geen naam heeft. Je kiest een
  // naam, en of die op het scorebord mag; anders wordt hij alleen bewaard, zodat Ruben hem in de werkplaats ziet (Scorebord.naamForm, in het
  // gedeelde scorebord-blok). De kaart staat er tot je een naam hebt of op het kruisje tikt (per apparaat, rommelhoekje-naam-weg, bewust niet
  // in SLEUTELS). Met ?naam achter het adres staat hij er altijd (om te bekijken).
  const NAAM_WEG = 'rommelhoekje-naam-weg';
  const NM_ICO = '<svg viewBox="0 0 120 92" aria-hidden="true"><rect x="7" y="10" width="108" height="78" rx="12" fill="#231A26" opacity=".2"/><rect x="2" y="4" width="108" height="78" rx="12" fill="#FFFFFF" stroke="#231A26" stroke-width="4"/><path d="M2 16A12 12 0 0 1 14 4H98A12 12 0 0 1 110 16V36H2Z" fill="#C8323C" stroke="#231A26" stroke-width="4" stroke-linejoin="round"/><path d="M2 68H110V70A12 12 0 0 1 98 82H14A12 12 0 0 1 2 70Z" fill="#C8323C" stroke="#231A26" stroke-width="4" stroke-linejoin="round"/><text x="56" y="23" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="16" letter-spacing="1.5" fill="#FFFFFF">HALLO</text><text x="56" y="32.5" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="700" font-size="8.5" fill="#FFE1E3">ik heet</text><path d="M17 57c5-9 9-11 12-4s6 6 10-2 8-8 12 0 7 5 12-1 9-4 14 2 6 3 9-2" fill="none" stroke="#2F6FB5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function maakNaamKaart() {
    const S = window.Scorebord; if (!S || !S.naamForm || !S.mijnNaam || $('#naamkaart')) return;
    const altijd = /[?&]naam(=|&|$)/.test(location.search);
    let weg = ''; try { weg = localStorage.getItem(NAAM_WEG) || ''; } catch (e) {}
    if (!altijd && (weg || S.mijnNaam())) return;
    const plek = $('#nieuwtje') || $('#feest') || $('#vandaag') || $('#spellen'); if (!plek) return;
    const sec = document.createElement('section'); sec.className = 'tg-naamkaart'; sec.id = 'naamkaart'; sec.setAttribute('aria-labelledby', 'tg-nm-kop');
    sec.innerHTML = `<div class="tg-nm-kaart"><span class="tg-nm-tape" aria-hidden="true">Welkom in het rommelhoekje!</span><span class="tg-nm-ico">${NM_ICO}</span>
        <div class="tg-nm-tekst"><h2 id="tg-nm-kop">Hoe mogen we je noemen?</h2><p>Kies een naam. Dan weet Ruben wie je bent als je hulp vraagt. En als je wilt, komt je naam met je scores op het scorebord.</p><div class="tg-nm-form"></div><p class="tg-nm-later">Veranderen kan altijd, bij <button type="button" class="tg-nm-koppel">Koppel je apparaten</button> onderaan de pagina.</p></div>
        <button type="button" class="tg-nm-weg" aria-label="Sluiten: ik kies later een naam">${NW_KRUIS}</button></div>`;
    plek.before(sec);
    const opnieuw = () => setTimeout(() => { const R = window.__rommeltjes; if (R && R.bouwWereld) { R.bouwWereld(); R.teken(1); } plaatsHoog(); }, 60);
    opnieuw();
    let gedaan = false;
    const sluit = toets => {
      const na = sec.nextElementSibling; sec.remove(); document.removeEventListener('scorebord-naam', ander); opnieuw();
      if (toets) { const k = (na && na.querySelector('a[href], button:not([disabled])')) || $('#vandaag a'); if (k) k.focus(); }
    };
    // een naam van een ander apparaat (koppelen) of uit het venster: dan is de kaart niet meer nodig (maar niet terwijl je hier zelf kiest)
    const ander = () => { const inv = sec.querySelector('.sb-nm-in'); if (!gedaan && !altijd && S.mijnNaam() && !(inv && inv.disabled)) sluit(false); };
    document.addEventListener('scorebord-naam', ander);
    sec.querySelector('.tg-nm-weg').addEventListener('click', e => { try { localStorage.setItem(NAAM_WEG, '1'); } catch (er) {} sluit(e.detail === 0); });
    sec.querySelector('.tg-nm-koppel').addEventListener('click', () => { if (S.koppel) S.koppel(); });
    S.naamForm(sec.querySelector('.tg-nm-form'), { weg: false, klaar: u => {
      if (!u) return;
      gedaan = true;
      const t = sec.querySelector('.tg-nm-tekst');
      sec.querySelector('.tg-nm-kaart').classList.add('tg-nm-klaar');
      t.innerHTML = `<h2 id="tg-nm-kop" tabindex="-1">Leuk dat je er bent, ${veilig(u.naam)}!</h2><p>${u.bord ? 'Je naam staat op het scorebord. Speel een spel, dan komen je scores er vanzelf bij.' : 'Je naam is bewaard. Hij staat niet op het scorebord.'} Veranderen kan altijd, bij Koppel je apparaten onderaan de pagina.</p><button type="button" class="tg-nm-sluit">Sluiten</button>`;
      t.querySelector('h2').focus({ preventScroll: true });
      t.querySelector('.tg-nm-sluit').addEventListener('click', e => sluit(e.detail === 0));
      opnieuw();
    } });
    // zonder scoreserver (instellingen.json zonder adres) heeft een naam geen zin
    if (S.actief) S.actief().then(ja => { if (!ja && !altijd && sec.isConnected) sluit(false); }).catch(() => {});
  }

  // ================= de zonnige stijl (sinds 9 december 2026, uit de glasproef "opgepoetst" in het proefhoekje)
  // Een zonnige achtergrond die heel langzaam beweegt, met negenentwintig kleurverlopen om uit te kiezen (de knop Achtergrond rechtsonder),
  // glas voor de knoppen, tegels die meekantelen, zoeken (ook met ⌘K, Ctrl+K of /) en een sticker die meekijkt als je muis in de
  // buurt is. De keuze voor de achtergrond onthoudt elk apparaat zelf (localStorage rommelhoekje-achtergrond, bewust niet in SLEUTELS).
  // Op een neondag wint de neon (dan staat de achtergrond stil en uit beeld).
  const ACHTERGROND = 'rommelhoekje-achtergrond';
  // negenentwintig kleurverlopen (zestien sinds 9 december 2026, twaalf erbij op 10 december, en Electric violet uit de glasproef), elk vijf zachte vlekken op een lichte grond (l). In donker dezelfde kleuren, maar diep en gedempt (d):
  // uitgerekend met donkerVan, behalve bij Zonnig (met de hand gekozen) en de twaalf van 10 december (feller, zodat ze ook in donker verschillen). Nieuwe altijd achteraan, en nooit een id veranderen.
  const VERLOPEN = [
    { id: 'zon', naam: 'Zonnig', l: ['#FFC59C', '#FFB3C6', '#FFE7C2', '#FFD596', '#E2C4FF', '#FFF0E0'], d: ['#7A3B2A', '#6E2C55', '#3A2236', '#6E5019', '#3E2F7A', '#1F1420'] },
    { id: 'perzik', naam: 'Perzik', l: ['#FFB597', '#FFD2A8', '#FFEBDD', '#FFA98F', '#FFCFC2', '#FFF2EA'] },
    { id: 'zonsondergang', naam: 'Zonsonder\u00ADgang', l: ['#FF9B85', '#FF7AA2', '#FFD2A1', '#FFB37A', '#C59BFF', '#FFEAE2'] },
    { id: 'aardbei', naam: 'Aardbei', l: ['#FF9EB4', '#FFC6D3', '#FFE6EC', '#FF8DA4', '#FFD3BC', '#FFF1F4'] },
    { id: 'kauwgom', naam: 'Kauwgom', l: ['#FFB0DD', '#A9D4FF', '#FFE0F1', '#C8B5FF', '#9FE7FF', '#FFF4FA'] },
    { id: 'lavendel', naam: 'Lavendel', l: ['#D7BEFF', '#F2C2FF', '#EEE4FF', '#B8C5FF', '#FFD0EA', '#F7F1FF'] },
    { id: 'bosbes', naam: 'Bosbes', l: ['#AFBDFF', '#D4B2FF', '#E6EAFF', '#96A9FF', '#FFC2DD', '#F1F2FF'] },
    { id: 'zee', naam: 'Zee', l: ['#94E4EE', '#B3D3FF', '#E0F7F6', '#79D3E0', '#C3F0D3', '#EEFAFB'] },
    { id: 'munt', naam: 'Munt', l: ['#AEEFCB', '#D3F5A9', '#E8FBEF', '#97E1C3', '#FFF0AE', '#F1FCF5'] },
    { id: 'noorderlicht', naam: 'Noorder\u00ADlicht', l: ['#95F2CF', '#8CC5FF', '#DFFFF3', '#C2A3FF', '#7ADDD5', '#EFFAF8'] },
    { id: 'citroen', naam: 'Citroen', l: ['#FFEE85', '#FFD06A', '#FFF7CF', '#E4F396', '#FFC287', '#FFFBE6'] },
    { id: 'herfst', naam: 'Herfst', l: ['#FFB067', '#EB8C5C', '#FFDEAD', '#DBA35F', '#F3BF78', '#FFF3E2'] },
    { id: 'duinen', naam: 'Duinen', l: ['#F2D7A4', '#E8BE88', '#FFEFD4', '#DCBD93', '#C9E1E8', '#FBF3E4'] },
    { id: 'kermis', naam: 'Kermis', l: ['#FF9E9E', '#FFDF87', '#9DE2B6', '#9DC5FF', '#E1A3FF', '#FFF7EE'] },
    { id: 'kersenvlaai', naam: 'Kersen\u00ADvlaai', l: ['#F6C49C', '#EE7676', '#FFE6C5', '#EFAF78', '#DC8C93', '#FFF2E4'] },
    { id: 'lente', naam: 'Lente', l: ['#CDF3A5', '#FFC4DC', '#F1FFE2', '#A6E4B6', '#FFE1A6', '#F7FFEF'] },
    { id: 'abrikoos', naam: 'Abrikoos', l: ['#FF9F45', '#5FD3C4', '#FFE2B8', '#FFB66B', '#8EE0D6', '#FFF4E6'], d: ['#B05907', '#2C8C7F', '#673F04', '#B05D07', '#2C8C80', '#12211F'] },
    { id: 'flamingo', naam: 'Flamingo', l: ['#FF5C9A', '#FF8A5C', '#FFC1D8', '#FF4F87', '#FFB199', '#FFEDF3'], d: ['#B00748', '#B03707', '#670429', '#B0073D', '#B02F07', '#211512'] },
    { id: 'framboos', naam: 'Framboos', l: ['#E0458F', '#6A7BFF', '#F7B6D4', '#C2367A', '#9AA6FF', '#FBEFF6'], d: ['#981F59', '#071BB0', '#5D0E33', '#8B2C5A', '#071BB0', '#121421'] },
    { id: 'pruim', naam: 'Pruim', l: ['#8F5BD6', '#F2C14E', '#D9C4F5', '#6E4AC2', '#F5A3C7', '#F6F0FC'], d: ['#54298E', '#A57913', '#311359', '#4B3286', '#A01854', '#211219'] },
    { id: 'ochtendlucht', naam: 'Ochtend\u00ADlucht', l: ['#6FB4FF', '#FFC48A', '#CFE6FF', '#4D9BF0', '#FFA8B8', '#F1F7FF'], d: ['#0758B0', '#B05B07', '#043367', '#1459A3', '#B00726', '#211215'] },
    { id: 'lagune', naam: 'Lagune', l: ['#2EC4B6', '#B5E655', '#BDF2EC', '#1FA8C9', '#E6F59A', '#EDFBF8'], d: ['#279086', '#709B1D', '#14574F', '#1E829A', '#8AA117', '#1F2112'] },
    { id: 'pistache', naam: 'Pistache', l: ['#A4C25A', '#D9C28A', '#E7F0CF', '#8AAF4A', '#E8A87C', '#F7F8EC'], d: ['#6C8335', '#876E31', '#414F1C', '#657E3A', '#975121', '#211812'] },
    { id: 'mango', naam: 'Mango', l: ['#FFB627', '#FF7E3D', '#FFE08A', '#8FCB4F', '#FFC75F', '#FFF7E0'], d: ['#B07707', '#B04007', '#674D04', '#5D8A2E', '#B07507', '#211C12'] },
    { id: 'karamel', naam: 'Karamel', l: ['#B06A35', '#F0D9B0', '#8C5A3C', '#D8A066', '#C98B7A', '#FAF2E6'], d: ['#89562E', '#956C22', '#493122', '#8E5D2A', '#7F4738', '#211512'] },
    { id: 'zonnebloem', naam: 'Zonne\u00ADbloem', l: ['#FFD21F', '#4FAE5A', '#FFEE9E', '#E0A21A', '#9AD27A', '#FFFBE3'], d: ['#B08E07', '#3C7C43', '#675604', '#9F7519', '#508632', '#172112'] },
    { id: 'tulpenveld', naam: 'Tulpen\u00ADveld', l: ['#FF4D5E', '#FFC93C', '#FFC2C8', '#6CC56E', '#FF7FB0', '#FFF6EE'], d: ['#B00717', '#B08107', '#67040E', '#378039', '#B00748', '#211218'] },
    { id: 'regenboog', naam: 'Regen\u00ADboog', l: ['#FF5C5C', '#FFB238', '#5FD068', '#4C9BFF', '#B66BFF', '#FFFBF4'], d: ['#B00707', '#B06F07', '#1B501F', '#0752B0', '#5D07B0', '#1A1221'] },
    { id: 'elektrisch', naam: 'Electric violet', l: ['#4776E6', '#8E54E9', '#B9A8FF', '#5E6BF0', '#B07CF2', '#E4DEFF'], d: ['#2B4BB5', '#5E2FB8', '#1D1650', '#3A3FB0', '#7238B8', '#110D2B'] }
  ];
  const PLEK = ['60% 50% at 8% 0%', '55% 45% at 96% 8%', '70% 55% at 50% 45%', '60% 50% at 14% 100%', '55% 50% at 92% 94%'];
  function naarHsl(hex) {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let s = 0, hu = 0;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); hu = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; }
    return [hu, s, l];
  }
  function hslHex(hu, s, l) {
    const a = s * Math.min(l, 1 - l);
    const f = n => { const k = (n + hu / 30) % 12, c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return ('0' + Math.round(c * 255).toString(16)).slice(-2); };
    return '#' + f(0) + f(8) + f(4);
  }
  const donkerVan = k => k.map((c, i) => { const x = naarHsl(c); return i === 5 ? hslHex(naarHsl(k[4])[0], .26, .1) : hslHex(x[0], Math.min(1, x[1]) * .6, i === 2 ? .19 : .31); });
  VERLOPEN.forEach(v => { if (!v.d) v.d = donkerVan(v.l); });
  const verloop = id => VERLOPEN.find(v => v.id === id) || VERLOPEN[0];
  const isDonker = () => document.documentElement.getAttribute('data-thema') === 'donker';
  const verloopCss = (v, dk) => { const k = dk ? v.d : v.l; return PLEK.map((p, i) => 'radial-gradient(' + p + ', ' + k[i] + ', transparent ' + (i === 2 ? 75 : 70) + '%)').join(', ') + ', ' + k[5]; };
  // een voorbeeldje van een kleurverloop: precies het beeld waarmee de bewegende achtergrond begint (de vlekken van BAAN, met dezelfde
  // zachte afloop als op het doekje), maar dan als CSS. De bovenste vlek in CSS is de laatste die het doekje tekent.
  const rgbaVan = (hex, a) => { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };
  const staalCss = (v, dk) => {
    const k = dk ? v.d : v.l;
    return BAAN.slice().reverse().map(b => {
      const c = k[b.k], a = b.a || 1, x = (b.x + b.ax * Math.sin(b.f)) * 100, y = (b.y + b.ay * Math.sin(b.f * 1.3)) * 100;
      return 'radial-gradient(' + Math.round(b.rx * 100) + '% ' + Math.round(b.ry * 100) + '% at ' + x.toFixed(1) + '% ' + y.toFixed(1) + '%, '
        + rgbaVan(c, a) + ', ' + rgbaVan(c, +(.85 * a).toFixed(3)) + ' ' + Math.round(b.tot * 35) + '%, ' + rgbaVan(c, +(.42 * a).toFixed(3)) + ' ' + Math.round(b.tot * 65) + '%, ' + rgbaVan(c, 0) + ' ' + Math.round(b.tot * 100) + '%)';
    }).join(', ') + ', ' + k[5];
  };
  let achterId = 'zon';
  try { achterId = verloop(localStorage.getItem(ACHTERGROND) || '').id; } catch (e) {}

  // De achtergrond beweegt: de vlekken zweven heel langzaam rond, draaien een beetje en ademen (groter en kleiner). Getekend op een
  // doekje dat half zo scherp is als het scherm (hooguit 700.000 pixels) en zacht wordt uitvergroot, vijftien keer per seconde (sinds 11 december 2026;
  // eerst dertig: de vlekken bewegen zo langzaam dat je het verschil niet ziet, en het scheelt de helft rekenwerk); bij een ander verloop vloeien de kleuren
  // in ruim een seconde in elkaar over. In een verborgen tabblad en op een neondag tekent het niets, en bij minder beweging staat alles
  // stil (één keer getekend). Na een minuut niets doen (geen muis, toets, tik of scrollen) staat hij ook stil, net als de sneeuw, en bij
  // de volgende aanraking gaat hij verder waar hij was (de tijd van de beweging, klok, loopt alleen als er getekend wordt).
  // Zonder doekje blijft de gewone, stilstaande achtergrond (--tg-verloop).
  // BAAN: per vlek de plek (x, y, als deel van het scherm), de straal (rx, ry), hoe ver hij zwerft (ax, ay), in hoeveel seconden (px, py),
  // waar hij begint (f), welke kleur (k) en waar hij helemaal doorzichtig is (tot). De laatste twee zijn kleinere zwervers.
  const BAAN = [
    { x: .5, y: .5, rx: .72, ry: .62, ax: .16, ay: .12, px: 97, py: 71, f: 3.1, k: 2, tot: .76 },
    { x: .88, y: .9, rx: .58, ry: .52, ax: .16, ay: .13, px: 77, py: 61, f: 5.2, k: 4, tot: .7 },
    { x: .16, y: .92, rx: .6, ry: .52, ax: .14, ay: .12, px: 64, py: 89, f: 4.4, k: 3, tot: .7 },
    { x: .9, y: .1, rx: .58, ry: .5, ax: .14, ay: .15, px: 59, py: 83, f: 1.7, k: 1, tot: .7 },
    { x: .1, y: .06, rx: .62, ry: .54, ax: .15, ay: .11, px: 71, py: 53, f: 0, k: 0, tot: .7 },
    { x: .6, y: .24, rx: .36, ry: .32, ax: .32, ay: .18, px: 113, py: 79, f: 2.3, k: 0, tot: .72, a: .8 },
    { x: .36, y: .72, rx: .34, ry: .3, ax: .3, ay: .2, px: 101, py: 73, f: .9, k: 4, tot: .72, a: .8 }
  ];
  const VELD = (() => {
    const DUUR = 1100, TUSSEN = 64, RUST = 60000;
    let cv = null, cx = null, W = 0, H = 0, van = null, naar = null, sinds = 0, raf = 0, laatst = 0, klok = 0, actief = Date.now();
    const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
    const neon = () => document.documentElement.hasAttribute('data-neon');
    const meng = (nu) => { let e = van && !minder ? Math.min(1, (nu - sinds) / DUUR) : 1; e = e * e * (3 - 2 * e); return { e, k: naar.map((c, i) => van && e < 1 ? [0, 1, 2].map(j => van[i][j] + (c[j] - van[i][j]) * e) : c) }; };
    function maat() {
      if (!cv) return;
      // een half zo scherp doekje (eerst een zesde: dan zag je op een scherp scherm blokjes en trapjes in het verloop), hooguit 700.000 pixels
      const cw = document.documentElement.clientWidth, ch = window.innerHeight, d = Math.max(2, Math.sqrt(cw * ch / 7e5));
      const w = Math.max(64, Math.round(cw / d)), hh = Math.max(64, Math.round(ch / d));
      if (w !== W || hh !== H) { W = cv.width = w; H = cv.height = hh; }
    }
    function teken(nu) {
      if (!cx || !naar) return;
      const m = meng(nu), k = m.k, t = minder ? 0 : klok / 1000, PI2 = Math.PI * 2;
      cx.globalAlpha = 1; cx.fillStyle = 'rgb(' + k[5].map(Math.round) + ')'; cx.fillRect(0, 0, W, H);
      for (const b of BAAN) {
        const c = k[b.k].map(Math.round).join(','), s = 1 + .09 * Math.sin(PI2 * t / (b.px * 1.37) + b.f);
        const x = (b.x + b.ax * Math.sin(PI2 * t / b.px + b.f)) * W, y = (b.y + b.ay * Math.sin(PI2 * t / b.py + b.f * 1.3)) * H;
        const g = cx.createRadialGradient(0, 0, 0, 0, 0, 1);
        // een zachte afloop (geen harde rand): veel kleur in het midden, en langzaam uitlopend naar doorzichtig
        g.addColorStop(0, 'rgba(' + c + ',1)'); g.addColorStop(b.tot * .35, 'rgba(' + c + ',.85)'); g.addColorStop(b.tot * .65, 'rgba(' + c + ',.42)'); g.addColorStop(b.tot, 'rgba(' + c + ',0)');
        cx.save(); cx.globalAlpha = b.a || 1; cx.translate(x, y); cx.rotate(.4 * Math.sin(PI2 * t / (b.py * 1.71) + b.f)); cx.scale(b.rx * W * s, b.ry * H * s);
        cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, 1, 0, PI2); cx.fill(); cx.restore();
      }
      if (m.e >= 1) van = null;
    }
    function tik(nu) {
      raf = 0; if (document.hidden || neon()) return;
      const rust = !van && Date.now() - actief > RUST;
      if (rust) { laatst = 0; return; }   // stil na een minuut niets doen: weer verder bij de volgende aanraking (wek)
      if (van || nu - laatst >= TUSSEN) { if (laatst) klok += Math.min(250, nu - laatst); laatst = nu; teken(nu); }
      if (!minder || van) raf = requestAnimationFrame(tik);
    }
    const verder = () => { if (!raf && cv && !document.hidden && !neon()) { laatst = 0; raf = requestAnimationFrame(tik); } };
    const wek = () => { actief = Date.now(); verder(); };
    return {
      start(el) {
        if (!el || !el.getContext) return;
        cv = el; cx = el.getContext('2d'); if (!cx) { cv = null; return; }
        maat();
        window.addEventListener('resize', () => { maat(); teken(performance.now()); verder(); });
        document.addEventListener('visibilitychange', () => { if (!document.hidden) actief = Date.now(); verder(); });
        ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchstart'].forEach(e => window.addEventListener(e, wek, { passive: true }));
      },
      zet(kleuren) {
        const nieuw = kleuren.map(rgb), nu = performance.now();
        if (naar && !minder) { van = meng(nu).k; sinds = nu; }   // vanaf waar de kleuren nu zijn, ook midden in een vorige overgang
        naar = nieuw; teken(nu); verder();
      },
      tijd(s) { klok += s * 1000; teken(performance.now()); }   // testhaak: de tijd vooruit zetten
    };
  })();
  window.__zonVeld = VELD;

  // de kleuren van nu op de pagina zetten (bij het begin, bij een andere keuze, en als licht of donker verandert)
  function zetAchter() {
    const v = verloop(achterId), dk = isDonker(), k = dk ? v.d : v.l, h = document.documentElement;
    h.style.setProperty('--tg-grond', k[5]);   // ook achter het doorschieten van een telefoon
    h.style.setProperty('--tg-verloop', verloopCss(v, dk));
    VELD.zet(k);
    werkKiezerBij();
  }
  function maakAchtergrond() {
    if ($('.tg-achter')) return;
    const a = document.createElement('div'); a.className = 'tg-achter'; a.setAttribute('aria-hidden', 'true');
    const c = document.createElement('canvas'); a.appendChild(c);
    document.body.insertBefore(a, document.body.firstChild);
    VELD.start(c);
    maakKiezer();
    zetAchter();
    try { new MutationObserver(zetAchter).observe(document.documentElement, { attributes: true, attributeFilter: ['data-thema', 'data-neon'] }); } catch (e) {}
  }

  // ---------- de knop Achtergrond (van glas, naast Licht en donker boven Alle spellen; tot 11 december 2026 zwevend rechtsonder, maar daar lag hij
  // over tegels, de voet en de knop Donker) met een paneel met alle kleurverlopen, vlak onder (of boven) de knop
  let kiezer = null, paneel = null;
  // elk voorbeeldje is een klein plaatje van de homepage: het logo (rood en zwart), drie tegeltjes en, bij wat je koos, een vinkje
  const STAAL_HTML = '<span class="tg-staal tg-vb" aria-hidden="true"><i class="tg-vb-logo"><b></b><b></b></i><i class="tg-vb-rij"><b></b><b></b><b></b></i><i class="tg-vb-vink"><svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></span>';
  function maakKiezer() {
    if (kiezer) return;
    kiezer = document.createElement('div'); kiezer.className = 'tg-kiezer';
    kiezer.innerHTML = '<button type="button" class="tg-kiezer-knop" aria-expanded="false" aria-controls="tg-paneel"><span class="tg-staal" aria-hidden="true"></span><span><span class="tg-kw">Achtergrond: </span><b aria-live="polite"></b></span></button>';
    paneel = document.createElement('div'); paneel.className = 'tg-paneel'; paneel.id = 'tg-paneel'; paneel.hidden = true;
    paneel.setAttribute('role', 'dialog'); paneel.setAttribute('aria-label', 'Kies een achtergrond');
    paneel.innerHTML = '<div class="tg-paneel-kop"><p class="tg-paneel-titel" role="heading" aria-level="2">Kies een achtergrond</p><div><button type="button" data-doe="verras">Verras me</button><button type="button" data-doe="klaar">Klaar</button></div></div>'
      + '<div class="tg-pkeuzes">' + VERLOPEN.map(v => '<button type="button" class="tg-pkeus" data-verloop="' + v.id + '" aria-pressed="false">' + STAAL_HTML + '<span class="tg-vb-naam">' + veilig(v.naam) + '</span></button>').join('') + '</div>'
      + '<p class="tg-paneel-voet">Elk kleurverloop heeft een lichte en een donkere kant: die volgt Licht of donker. Dit apparaat onthoudt je keuze.</p>';
    document.body.appendChild(kiezer); document.body.appendChild(paneel);   // de knop gaat daarna naar de balk boven Alle spellen (bouw)
    const knop = kiezer.querySelector('button');
    // het paneel ligt vast op het scherm, vlak onder de knop (of erboven als daar meer plek is); op een breed scherm rechts uitgelijnd met de knop
    // Past hij nergens helemaal, dan wordt hij lager (en kun je erin scrollen). De balk bovenin (zoeken) blijft vrij.
    const BOVEN = 92;
    const plaats = () => {
      if (paneel.hidden) return;
      paneel.style.maxHeight = '';
      const r = knop.getBoundingClientRect(), H = window.innerHeight, h = paneel.offsetHeight;
      const onder = H - r.bottom - 22, boven = r.top - 10 - BOVEN;
      let top;
      if (h <= onder) top = r.bottom + 10;
      else if (h <= boven) top = r.top - 10 - h;
      else if (onder >= boven) { paneel.style.maxHeight = Math.max(240, onder) + 'px'; top = r.bottom + 10; }
      else { const m = Math.max(240, boven); paneel.style.maxHeight = m + 'px'; top = r.top - 10 - m; }
      paneel.style.top = Math.round(Math.max(12, Math.min(top, H - 12 - paneel.offsetHeight))) + 'px';
      if (window.innerWidth > 700) paneel.style.right = Math.round(Math.max(12, window.innerWidth - r.right)) + 'px'; else paneel.style.right = '';
    };
    const open = aan => {
      paneel.hidden = !aan; knop.setAttribute('aria-expanded', String(aan));
      if (!aan) return;
      // is er onder en boven de knop weinig plek, schuif de pagina dan zo dat de knop bovenin staat, met het paneel eronder
      const r = knop.getBoundingClientRect(), H = window.innerHeight;
      if (H - r.bottom - 22 < 380 && r.top - 10 - BOVEN < 380) window.scrollBy(0, r.top - BOVEN);
      plaats(); const k = paneel.querySelector('[aria-pressed="true"]'); if (k) k.focus({ preventScroll: true });
    };
    window.addEventListener('scroll', plaats, { passive: true }); window.addEventListener('resize', plaats);
    knop.addEventListener('click', () => open(paneel.hidden));
    paneel.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.dataset.doe === 'klaar') { open(false); knop.focus(); return; }
      let id = b.dataset.verloop;
      if (b.dataset.doe === 'verras') { do { id = VERLOPEN[Math.floor(Math.random() * VERLOPEN.length)].id; } while (id === achterId); }
      if (!id) return;
      achterId = id;
      try { if (id === 'zon') localStorage.removeItem(ACHTERGROND); else localStorage.setItem(ACHTERGROND, id); } catch (x) {}
      zetAchter();
      if (b.dataset.doe === 'verras') { const k = paneel.querySelector('[aria-pressed="true"]'); if (k) k.scrollIntoView({ block: 'nearest' }); }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !paneel.hidden) { open(false); knop.focus(); } });
    document.addEventListener('pointerdown', e => { if (!paneel.hidden && !(e.target.closest && e.target.closest('.tg-paneel, .tg-kiezer'))) open(false); });
  }
  function werkKiezerBij() {
    if (!kiezer) return;
    const v = verloop(achterId), dk = isDonker();
    kiezer.querySelector('.tg-staal').style.background = staalCss(v, dk);
    kiezer.querySelector('b').textContent = v.naam;
    paneel.querySelectorAll('.tg-pkeus').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.verloop === v.id));
      b.querySelector('.tg-staal').style.background = staalCss(verloop(b.dataset.verloop), dk);
    });
  }

  // ---------- zoeken: het veld onder de groepen, en een glazen balk bovenin die verschijnt als je naar beneden scrolt.
  // ⌘K, Ctrl+K of / (niet terwijl je in een invulveld typt) zet je meteen in het zoekveld. Enter opent het eerste spel, Esc wist.
  const ZOEK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></svg>';
  const TOETS = /Mac|iPhone|iPad/.test(navigator.platform || '') ? '⌘K' : 'Ctrl K';
  const BEKER_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10v5.2a5 5 0 0 1-10 0z" fill="#E9B949" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M7 5.5H4.2v1.2A3.3 3.3 0 0 0 7.4 10M17 5.5h2.8v1.2a3.3 3.3 0 0 1-3.2 3.3M12 13.7v3.6M8.2 20.5h7.6M9.6 17.3h4.8v3.2H9.6z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.6 5.8v2.6" stroke="#FFF6DA" stroke-width="1.5" stroke-linecap="round"/></svg>';
  const zoekHTML = extra => '<label class="tg-zoek">' + ZOEK_SVG + '<input type="search" placeholder="Zoek een spel" aria-label="Zoek een spel" autocomplete="off" spellcheck="false" enterkeyhint="go"' + (extra || '') + '><kbd aria-hidden="true">' + TOETS + '</kbd></label>';
  function maakZoeken(blok, pasToe) {
    const veld = blok.querySelector('.tg-zoek input');
    const zb = document.createElement('div'); zb.className = 'tg-zbalk'; zb.setAttribute('aria-hidden', 'true');
    zb.innerHTML = '<a class="tg-mini" href="#" tabindex="-1" aria-label="Naar boven"><span>Ruben\'s</span><span>Rommelhoekje</span></a>' + zoekHTML(' tabindex="-1"') + '<a class="tg-zbord" href="scorebord.html" tabindex="-1" aria-label="Scorebord" title="Scorebord">' + BEKER_SVG + '<span>Scorebord</span></a>';
    document.body.appendChild(zb);
    const veld2 = zb.querySelector('input'), mini = zb.querySelector('.tg-mini'), bord = zb.querySelector('.tg-zbord'), velden = [veld, veld2];
    let zicht = false, gedwongen = false;
    const toon = aan => {
      if (aan === zicht) return; zicht = aan; zb.classList.toggle('zicht', aan);
      if (aan) zb.removeAttribute('aria-hidden'); else zb.setAttribute('aria-hidden', 'true');
      mini.tabIndex = veld2.tabIndex = bord.tabIndex = aan ? 0 : -1;
    };
    const kijk = () => toon(gedwongen || document.activeElement === veld2 || window.scrollY > 300);
    window.addEventListener('scroll', kijk, { passive: true }); kijk();
    veld2.addEventListener('blur', () => { gedwongen = false; setTimeout(kijk, 0); });
    mini.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: minder ? 'auto' : 'smooth' }); });
    const kop = blok.querySelector('.tg-balk');
    velden.forEach(v => {
      v.addEventListener('input', () => {
        velden.forEach(w => { if (w !== v) w.value = v.value; });
        pasToe(v.value.trim().toLowerCase());
        // zoek je in de balk bovenin, dan schuift de lijst in beeld
        if (v === veld2 && kop) { const r = kop.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) window.scrollTo({ top: r.top + window.scrollY - 84, behavior: 'auto' }); }
      });
      v.addEventListener('keydown', e => {
        if (e.key === 'Enter') { const t = blok.querySelector('.tg-groep:not([hidden]) .tg-tegel:not([hidden])'); if (t) location.href = t.href; }
        if (e.key === 'Escape') { velden.forEach(w => { w.value = ''; }); pasToe(''); v.blur(); }
      });
    });
    document.addEventListener('keydown', e => {
      const inVeld = e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]');
      const k = (e.key || '').toLowerCase();
      if (!(((e.metaKey || e.ctrlKey) && k === 'k') || (e.key === '/' && !inVeld && !e.metaKey && !e.ctrlKey && !e.altKey))) return;
      if (document.querySelector('dialog[open]')) return;
      e.preventDefault();
      const r = veld.getBoundingClientRect();
      if (r.top > 70 && r.bottom < innerHeight) { veld.focus(); return; }
      gedwongen = true; toon(true);
      setTimeout(() => veld2.focus(), minder ? 0 : 260);
    });
  }

  // ---------- de tegels kantelen mee, en het licht in het kleurvlak volgt de muis (alleen met een muis of pen)
  function kantelTegels(blok) {
    let oud = null;
    const los = t => { if (!t) return; t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); const vl = t.querySelector('.tg-vlak'); if (vl) { vl.style.removeProperty('--mx'); vl.style.removeProperty('--my'); } };
    blok.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const t = e.target.closest && e.target.closest('.tg-tegel');
      if (t !== oud) { los(oud); oud = t; }
      if (!t) return;
      const r = t.getBoundingClientRect(), vl = t.querySelector('.tg-vlak');
      if (vl) { const v = vl.getBoundingClientRect(); vl.style.setProperty('--mx', Math.round(e.clientX - v.left) + 'px'); vl.style.setProperty('--my', Math.round(e.clientY - v.top) + 'px'); }
      if (!minder) { t.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 8).toFixed(2) + 'deg'); t.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 8).toFixed(2) + 'deg'); }
    }, { passive: true });
    blok.addEventListener('pointerleave', () => { los(oud); oud = null; });
  }

  // ---------- de sticker kijkt mee met de muis, maar alleen als die in de buurt is (binnen anderhalve sticker, minstens 240 punten):
  // tot de helft van die afstand helemaal, daarna steeds minder, en verder weg staat hij gewoon recht. Via --kantel, dat het
  // bewegingsscript ook gebruikt als de sticker wiebelt (anders zou het kantelen dan even wegvallen).
  function stickerKijkt() {
    if (minder) return;
    let st = null, raf = 0;
    const doel = [0, 0], nu = [0, 0];
    const klem = x => Math.max(-14, Math.min(14, x));
    const stap = () => {
      raf = 0; if (!st) return;
      let klaar = true;
      for (let i = 0; i < 2; i++) { nu[i] += (doel[i] - nu[i]) * .16; if (Math.abs(doel[i] - nu[i]) < .05) nu[i] = doel[i]; else klaar = false; }
      if (!nu[0] && !nu[1]) st.style.removeProperty('--kantel');
      else st.style.setProperty('--kantel', 'perspective(700px) rotateX(' + nu[0].toFixed(2) + 'deg) rotateY(' + nu[1].toFixed(2) + 'deg)');
      if (!klaar) raf = requestAnimationFrame(stap);
    };
    const naar = (x, y) => { doel[0] = x; doel[1] = y; if (!raf) raf = requestAnimationFrame(stap); };
    window.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      st = st && st.isConnected ? st : $('.sticker'); if (!st) return;
      const r = st.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.sqrt(dx * dx + dy * dy), STRAAL = Math.max(240, r.width * 1.5);
      if (d >= STRAAL) { if (doel[0] || doel[1]) naar(0, 0); return; }
      const f = d <= STRAAL / 2 ? 1 : (STRAAL - d) / (STRAAL / 2);
      naar(klem(-dy / STRAAL * 30) * f, klem(dx / STRAAL * 30) * f);
    }, { passive: true });
    document.addEventListener('mouseout', e => { if (!e.relatedTarget && st) naar(0, 0); });
  }

  // ---------- het aantal spellen telt even op
  function telOp(el, doel) {
    if (!el) return;
    if (minder || !doel) { el.textContent = '· ' + doel; return; }
    const t0 = performance.now();
    const stap = t => { const x = Math.min(1, (t - t0) / 1200); el.textContent = '· ' + Math.round(doel * (1 - Math.pow(1 - x, 4))); if (x < 1 && el.dataset.tel === String(doel)) requestAnimationFrame(stap); };
    el.dataset.tel = String(doel); requestAnimationFrame(stap);
  }

  // ================= opbouwen (zodra home_v8 de categorieën heeft gezet)
  function bouw() {
    if (window.__v6) return; const v8 = $('.v8'); if (!v8) return;
    window.__v6 = true;
    const st = document.createElement('style'); st.id = 'v6-stijl'; st.textContent = CSS; document.head.appendChild(st);
    document.body.classList.add('v6-body');
    const cats = [...document.querySelectorAll('.v8-cat')].map(sec => ({ id: sec.id.replace(/^cat-/, ''), naam: (sec.querySelector('h2') || {}).textContent || '', kaarten: [...sec.querySelectorAll('.label:not(.leeg) .label-kaart[href]')] }));
    const kortVan = {}; document.querySelectorAll('.v8-nav a').forEach(a => { kortVan[(a.getAttribute('href') || '').replace(/^#cat-/, '')] = a.textContent.trim(); });
    const voortgang = {}; document.querySelectorAll('.v8-mini').forEach(a => { const sm = a.querySelector('small'), em = a.querySelector('em'); voortgang[a.getAttribute('href')] = { tekst: sm ? sm.textContent.trim() : '', f: em && em.style.width ? parseFloat(em.style.width) : null }; });
    // de tegels
    const tegels = [];
    for (const c of cats) for (const a of c.kaarten) {
      const so = a.querySelector('.soort'), soort = so ? ([...so.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim() || 'Spel') : 'Spel';
      tegels.push({ cat: c.id, href: a.getAttribute('href'), naam: ((a.querySelector('.naam') || {}).textContent || '').replace(/\u00AD/g, '').trim(), soort, uitleg: ((a.querySelector('p') || {}).textContent || '').trim(), icoon: (a.querySelector('.label-icoon') || {}).innerHTML || '', icoonNaam: a.dataset.icoon || '', nieuw: !!(so && so.querySelector('.stempel')) });
    }
    // de spellen in hun groep, in een vaste volgorde; het scorebord en de ideeënbox komen in de strook Rond het rommelhoekje
    const groepVan = x => { const p = String(x.href || '').split('#')[0], g = GROEPEN.find(y => y.paginas.indexOf(p) >= 0); return g ? g.id : (V8_GROEP[x.cat] || 'snel'); };
    const spellen = tegels.filter(x => !ROND[x.href]).map((x, i) => Object.assign(x, { groep: groepVan(x), volg: i }));
    const plekIn = (g, x) => { const k = g.paginas.indexOf(String(x.href).split('#')[0]); return k < 0 ? 1000 + x.volg : k; };
    const per = GROEPEN.map(g => ({ g, lijst: spellen.filter(x => x.groep === g.id).sort((a, b) => plekIn(g, a) - plekIn(g, b)) })).filter(x => x.lijst.length);
    // Lange namen breken op een telefoon (drie tegels naast elkaar) netjes af tussen de delen van het woord, met een onzichtbaar afbreekstreepje
    // (U+00AD), en niet waar de browser zelf wil (dat gaf Brokkenpi-loot en Klinkermij-nen). Namen met Rommel ervoor gaan vanzelf goed.
    const AFBREEK = { raadwoord: 'Raad|woord', kroonjacht: 'Kroon|jacht', woordkwartet: 'Woord|kwartet', klinkermijnen: 'Klinker|mijnen', letterval: 'Letter|val',
      cryptisch: 'Cryp|tisch', lichtraam: 'Licht|raam', proefwerk: 'Proef|werk', stedenvlucht: 'Steden|vlucht', blokkenrijk: 'Blokken|rijk', snuisterpoker: 'Snuister|poker',
      vlaaienbakker: 'Vlaaien|bakker', mengelmoes: 'Mengel|moes', vouwvlieger: 'Vouw|vlieger', springmaat: 'Spring|maat', brokkenpiloot: 'Brokken|piloot',
      productiefiets: 'PRODUC|TIE|FIETS', helpdesk: 'Help|desk', hopeloos: 'Hope|loos', coulissenkoor: 'Coulissen|koor', kruisjeswerk: 'Kruisjes|werk', knalbel: 'Knal|bel',
      scorebord: 'Score|bord', 'ideeënbox': 'Ideeën|box', speelgracht: 'Speel|gracht' };
    const afbreek = naam => naam.replace(/[\p{L}]{9,}/gu, w => {
      const a = AFBREEK[w.toLowerCase()];
      if (a && a.replace(/\|/g, '').toLowerCase() === w.toLowerCase()) { let uit = '', i = 0; a.split('|').forEach((d, j) => { uit += (j ? '\u00AD' : '') + w.substr(i, d.length); i += d.length; }); return uit; }
      return w.replace(/^Rommel(?=\S{5})/, 'Rommel\u00AD');
    });
    const tegelHTML = (t, i, g) => {
      const vg = voortgang[t.href], zin = ONDERSCHRIFT[t.href] || kort(t.uitleg);
      const label = t.naam + (t.uitleg ? ': ' + t.uitleg : '');
      const zoek = [t.naam, zin, t.uitleg, t.soort, g.naam].join(' ').toLowerCase();
      return `<a class="tg-tegel" href="${veilig(t.href)}" data-cat="${veilig(g.id)}" data-zoek="${veilig(zoek)}" aria-label="${veilig(label)}">
        <span class="tg-vlak ${VORMEN[i % VORMEN.length]}" aria-hidden="true">${t.icoon}</span>
        <span class="tg-naam" aria-hidden="true">${veilig(afbreek(t.naam))}</span>
        <span class="tg-zin" aria-hidden="true">${veilig(zin)}</span>
        ${vg && vg.tekst ? `<span class="tg-voortgang" aria-hidden="true"><span class="tg-vg-tekst">${veilig(vg.tekst)}</span>${vg.f != null && !isNaN(vg.f) ? `<i><em style="width:${Math.max(3, Math.min(100, vg.f))}%"></em></i>` : ''}</span>` : ''}
      </a>`;
    };
    const rondLinks = Object.keys(ROND).map(h => { const x = tegels.find(y => y.href === h); return x ? `<a href="${veilig(h)}">${ROND[h]} ${veilig(x.naam)}</a>` : ''; }).join('');
    const blok = document.createElement('section'); blok.className = 'tg'; blok.id = 'spellen'; blok.setAttribute('aria-labelledby', 'tg-kop');
    blok.innerHTML = `<div class="tg-balk"><h2 id="tg-kop"><span><i class="tg-kopnaam">Alle spellen</i><small class="tg-aantal" aria-hidden="true"></small></span></h2></div>
      <div class="tg-filters" role="group" aria-label="Kies een soort">
        <button type="button" data-cat="" aria-pressed="true">Alles</button>
        ${per.map(x => `<button type="button" data-cat="${veilig(x.g.id)}" aria-pressed="false">${veilig(x.g.kort)}</button>`).join('')}
      </div>
      ${zoekHTML()}
      <p class="tg-leeg" hidden role="status">Geen spel gevonden. Probeer een ander woord.</p>
      ${per.map(x => `<section class="tg-groep" data-groep="${veilig(x.g.id)}" aria-labelledby="tg-g-${veilig(x.g.id)}">
        <div class="tg-groep-kop"><h3 id="tg-g-${veilig(x.g.id)}">${veilig(x.g.naam)}</h3><p>${veilig(x.g.zin)}</p></div>
        <div class="tg-raster">${x.lijst.map((t, i) => tegelHTML(t, i, x.g)).join('')}</div>
      </section>`).join('')}
      <nav class="tg-rond" aria-label="Rond het rommelhoekje"><b>Rond het rommelhoekje</b><span class="tg-rond-links">${rondLinks}<a href="proefhoekje.html">🧪 Het proefhoekje</a><button type="button" class="tg-rond-koppel">🔗 Koppel je apparaten</button></span></nav>`;
    blok.querySelector('.tg-rond-koppel').addEventListener('click', () => { if (window.Scorebord && Scorebord.koppel) Scorebord.koppel(); });
    // het stickertje Nieuw: alleen de eerste NIEUW_DAGEN dagen na 'sinds' in banners.json (zoals het kaartje Nieuw)
    bannerData().then(D => {
      if (!D || !D.spellen) return; const vandaag = vandaagNr();
      blok.querySelectorAll('.tg-tegel').forEach(a => {
        const s = D.spellen[a.getAttribute('href')], dd = s && dagVanIso(s.sinds); if (dd == null || dd > vandaag || vandaag - dd >= NIEUW_DAGEN) return;
        const v = a.querySelector('.tg-vlak'); if (!v || v.querySelector('.tg-nieuw')) return;
        v.insertAdjacentHTML('beforeend', '<span class="tg-nieuw">Nieuw</span>'); a.setAttribute('aria-label', a.getAttribute('aria-label').replace(/^([^:]*)/, '$1, nieuw'));
      });
    });
    v8.before(blok);
    const maten = () => blok.querySelectorAll('.tg-vlak > svg').forEach(maatIcoon);
    requestAnimationFrame(maten); if (document.fonts && document.fonts.ready) document.fonts.ready.then(maten);
    try { maakDag(tegels, blok); } catch (e) {}
    try { maakFeestPlek(blok); } catch (e) {}
    try { maakReclame(blok); } catch (e) {}
    try { maakNaamKaart(); } catch (e) {}
    try { maakNieuw(tegels, voortgang); } catch (e) {}
    // de coulissen staan na de eerste rij kaartjes, dus in de oude weergave van home_v8: eerst eruit halen, dan pas verbergen
    const coul = $('.coulissen'); if (coul && v8.contains(coul)) blok.after(coul);
    // filteren: een groep kiezen, en (sinds 9 december 2026) zoeken op naam of zin; allebei samen
    let cat = '', term = '', bouwKlok = 0;
    const aantal = blok.querySelector('.tg-aantal'), leeg = blok.querySelector('.tg-leeg');
    const pasToe = () => {
      let n = 0;
      blok.querySelectorAll('.tg-groep').forEach(g => {
        let m = 0;
        g.querySelectorAll('.tg-tegel').forEach(t => { const ja = !term || (t.getAttribute('data-zoek') || '').indexOf(term) >= 0; t.hidden = !ja; if (ja) m++; });
        g.hidden = (!!cat && g.dataset.groep !== cat) || !m;
        if (!g.hidden) n += m;
      });
      leeg.hidden = n > 0;
      const gr = GROEPEN.find(g => g.id === cat);
      blok.querySelector('.tg-kopnaam').textContent = term ? 'Gevonden' : gr ? gr.naam : 'Alle spellen';
      aantal.dataset.tel = ''; aantal.textContent = '· ' + n;
      requestAnimationFrame(maten);
      // de rommeltjes rekenen opnieuw met wat er nu staat
      clearTimeout(bouwKlok); bouwKlok = setTimeout(() => { const R = window.__rommeltjes; if (R && R.bouwWereld) { R.bouwWereld(); R.teken(1); } }, 60);
    };
    blok.querySelector('.tg-filters').addEventListener('click', e => {
      const b = e.target.closest('button[data-cat]'); if (!b) return; cat = b.dataset.cat;
      blok.querySelectorAll('.tg-filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      pasToe();
    });
    telOp(aantal, blok.querySelectorAll('.tg-tegel').length);
    try { maakZoeken(blok, z => { term = z; pasToe(); }); } catch (e) { if (window.reportError) reportError(e); }
    try { kantelTegels(blok); stickerKijkt(); } catch (e) { if (window.reportError) reportError(e); }
    try { maakAchtergrond(); } catch (e) { if (window.reportError) reportError(e); }
    // de knop voor licht en donker
    const balk = blok.querySelector('.tg-balk');
    if (balk) {
      const w = document.createElement('div'); w.className = 'tg-weergave'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Licht of donker');
      w.innerHTML = `<button type="button" data-thema="auto"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg><span class="tg-woord">Automatisch</span></button>
        <button type="button" data-thema="licht"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg><span class="tg-woord">Licht</span></button>
        <button type="button" data-thema="donker"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/></svg><span class="tg-woord">Donker</span></button>
        <button type="button" data-thema="neon" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M4.5 13a7.5 7.5 0 0 1 15 0z M5.2 9.6h13.6v1.1H5.2z M4.6 11.7h14.8v1.1H4.6z"/><path d="M3 16.2h18M6 19.4h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="tg-woord">Neon</span></button>`;
      // de knop Achtergrond en Licht of donker samen rechts in de balk (op een telefoon samen op één rij boven Alle spellen)
      const instel = document.createElement('div'); instel.className = 'tg-instel';
      if (kiezer) instel.appendChild(kiezer);
      instel.appendChild(w); balk.appendChild(instel);
      w.addEventListener('click', e => {
        const b = e.target.closest('button[data-thema]'); if (!b) return;
        if (b.dataset.thema === 'neon') { zetNeon(true); return; }
        try { if (b.dataset.thema === 'auto') localStorage.removeItem(THEMA); else localStorage.setItem(THEMA, b.dataset.thema); } catch (x) {}
        if (neonAan()) zetNeon(false); else pasThemaToe(); // op de neondag: licht, donker of automatisch zet neon uit
      });
      pasThemaToe();
    }
    // het briefje: geen gereedschap meer, maar rommeltjes
    const p = $('.briefje p'); if (p && /het gereedschap/.test(p.textContent)) p.textContent = p.textContent.replace('het gereedschap', 'de rommeltjes in de kast');
    else if (p && /de rommeltjes gerust/.test(p.textContent)) p.textContent = p.textContent.replace('de rommeltjes gerust', 'de rommeltjes in de kast gerust');
    zetRommeltjes();
  }

  // ================= de rommeltjes: echte natuurkunde (zie "Rommeltjes met echte natuurkunde" in CLAUDE.md)
  // Een eigen kleine natuurkundemotor (Fysica, hieronder), acht soorten rommeltjes met elk een eigen kunstje,
  // kantelen en schudden, geluid en een trillinkje. Rekent alleen als er iets beweegt.
  // ==== FYSICA begin
  // Een kleine 2D-natuurkundemotor voor de rommeltjes, zonder bibliotheek.
  // Vormen: cirkels en bolle veelhoeken (lichamen), en vaste veelhoeken en lijnstukjes (de pagina).
  // Botsen met wrijving, stuiteren en draaien; een vaste tijdstap; vooruitkijkende contacten (niets
  // schiet ergens doorheen); slapen in rust; een veer om iets op te pakken. Lengtes in px, tijd in s.
  var Fysica = (function () {
    'use strict';
    var MARGE = 2.5;          // contacten tot zo ver uit elkaar tellen al mee (px)
    var SLOP = 0.5;           // zo veel overlap mag (px)
    var BETA = 0.25;          // hoe snel overlap wordt rechtgezet
    var MAX_CORR = 420;       // hooguit zo snel (px/s)
    var STUIT_DREMPEL = 70;   // langzamer dan dit stuitert niets (px/s)
    var IMPACT = 55;          // vanaf deze snelheid telt een botsing als tik (px/s)
    var SLAAP_V = 9, SLAAP_W = 0.12, SLAAP_T = 0.4;
    var ITER = 10, VMAX = 5200, WMAX = 55;

    function nieuwId(w) { return w.volg++; }

    // ---------- vormen
    function cirkel(r, k) { // k: traagheid als deel van m·r² (0,5 schijf, 0,4 bol)
      return { soort: 'cirkel', r: r, ox: 0, oy: 0, opp: Math.PI * r * r, I1: (k == null ? 0.5 : k) * Math.PI * r * r * r * r, straal: r };
    }
    function ordenen(punten) {
      var p = punten.map(function (q) { return [q[0], q[1]]; }), opp = 0, n = p.length, i;
      for (i = 0; i < n; i++) { var a = p[i], b = p[(i + 1) % n]; opp += a[0] * b[1] - b[0] * a[1]; }
      if (opp < 0) p.reverse();
      return p;
    }
    function normalen(v, n) {
      var nn = new Float64Array(2 * n);
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n, ex = v[2 * j] - v[2 * i], ey = v[2 * j + 1] - v[2 * i + 1], l = Math.hypot(ex, ey) || 1;
        nn[2 * i] = ey / l; nn[2 * i + 1] = -ex / l;
      }
      return nn;
    }
    // een bolle veelhoek, in tekencoördinaten (px rond het midden van de tekening)
    function poly(punten) {
      var p = ordenen(punten), n = p.length, i;
      var sx = p[0][0], sy = p[0][1], A = 0, cx = 0, cy = 0, I = 0;
      for (i = 0; i < n; i++) {
        var q = p[(i + 1) % n], e1x = p[i][0] - sx, e1y = p[i][1] - sy, e2x = q[0] - sx, e2y = q[1] - sy;
        var D = e1x * e2y - e1y * e2x, ta = 0.5 * D;
        A += ta; cx += ta * (e1x + e2x) / 3; cy += ta * (e1y + e2y) / 3;
        I += (0.25 / 3 * D) * (e1x * e1x + e2x * e1x + e2x * e2x + e1y * e1y + e2y * e1y + e2y * e2y);
      }
      cx /= A; cy /= A;
      var Ic = I - A * (cx * cx + cy * cy), ox = sx + cx, oy = sy + cy;
      var v = new Float64Array(2 * n), straal = 0;
      for (i = 0; i < n; i++) { v[2 * i] = p[i][0] - ox; v[2 * i + 1] = p[i][1] - oy; straal = Math.max(straal, Math.hypot(v[2 * i], v[2 * i + 1])); }
      return { soort: 'poly', n: n, v: v, nn: normalen(v, n), ox: ox, oy: oy, opp: A, I1: Ic, straal: straal };
    }
    // een rechthoek met afgeschuinde hoeken (zo rolt en tuimelt hij als iets met ronde hoeken)
    function doos(b, h, rond) { // ronde hoeken: elke hoek drie stukjes van een boog
      var x = b / 2, y = h / 2, c = Math.min(rond || 0, x * 0.45, y * 0.45), p = [];
      if (!c) return poly([[-x, -y], [x, -y], [x, y], [-x, y]]);
      var hoeken = [[x - c, y - c, 0], [-x + c, y - c, 1], [-x + c, -y + c, 2], [x - c, -y + c, 3]];
      hoeken.forEach(function (h) { for (var k = 0; k <= 3; k++) { var a = (h[2] + k / 3) * Math.PI / 2; p.push([h[0] + c * Math.cos(a), h[1] + c * Math.sin(a)]); } });
      return poly(p);
    }

    // ---------- botsen (normaal altijd van A naar B)
    function polyCirkel(P, cx, cy, r, marge) { // normaal van de veelhoek naar de cirkel
      var n = P.n, v = P.wv, nn = P.wn, best = -Infinity, bi = 0, i;
      for (i = 0; i < n; i++) {
        var s = nn[2 * i] * (cx - v[2 * i]) + nn[2 * i + 1] * (cy - v[2 * i + 1]);
        if (s > r + marge) return null;
        if (s > best) { best = s; bi = i; }
      }
      var j = (bi + 1) % n, x1 = v[2 * bi], y1 = v[2 * bi + 1], x2 = v[2 * j], y2 = v[2 * j + 1], nx, ny, sep;
      if (best < 1e-6) { nx = nn[2 * bi]; ny = nn[2 * bi + 1]; sep = best - r; }
      else {
        var u1 = (cx - x1) * (x2 - x1) + (cy - y1) * (y2 - y1), u2 = (cx - x2) * (x1 - x2) + (cy - y2) * (y1 - y2), dx, dy, d;
        if (u1 <= 0 || u2 <= 0) {
          if (u1 <= 0) { dx = cx - x1; dy = cy - y1; } else { dx = cx - x2; dy = cy - y2; }
          d = Math.hypot(dx, dy); if (d - r > marge) return null;
          nx = dx / d; ny = dy / d; sep = d - r;
        } else { nx = nn[2 * bi]; ny = nn[2 * bi + 1]; sep = best - r; }
      }
      return { nx: nx, ny: ny, pts: [{ x: cx - nx * (r + sep * 0.5), y: cy - ny * (r + sep * 0.5), sep: sep, id: 0 }] };
    }
    function segCirkel(S, cx, cy, r, marge) { // normaal van het lijnstukje naar de cirkel
      var ex = S.bx - S.ax, ey = S.by - S.ay, ll = ex * ex + ey * ey;
      var t = ll ? ((cx - S.ax) * ex + (cy - S.ay) * ey) / ll : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
      var qx = S.ax + t * ex, qy = S.ay + t * ey, dx = cx - qx, dy = cy - qy, d = Math.hypot(dx, dy), sep = d - r - S.r;
      if (sep > marge) return null;
      var nx, ny;
      if (d > 1e-9) { nx = dx / d; ny = dy / d; } else { var l = Math.sqrt(ll) || 1; nx = ey / l; ny = -ex / l; if (ny > 0) { nx = -nx; ny = -ny; } }
      return { nx: nx, ny: ny, pts: [{ x: qx + nx * (S.r + sep * 0.5), y: qy + ny * (S.r + sep * 0.5), sep: sep, id: 0 }] };
    }
    function maxScheiding(A, B) {
      var best = -Infinity, bi = 0, av = A.wv, an = A.wn, bv = B.wv, m = B.n;
      for (var i = 0; i < A.n; i++) {
        var nx = an[2 * i], ny = an[2 * i + 1], vx = av[2 * i], vy = av[2 * i + 1], mn = Infinity;
        for (var j = 0; j < m; j++) { var d = nx * (bv[2 * j] - vx) + ny * (bv[2 * j + 1] - vy); if (d < mn) mn = d; }
        if (mn > best) { best = mn; bi = i; }
      }
      return [best, bi];
    }
    function knip(p, nx, ny, off, id) { // houd het deel van het lijnstukje p (2 punten) aan de binnenkant
      var d0 = nx * p[0].x + ny * p[0].y - off, d1 = nx * p[1].x + ny * p[1].y - off, uit = [];
      if (d0 <= 0) uit.push(p[0]);
      if (d1 <= 0) uit.push(p[1]);
      if (d0 * d1 < 0) { var f = d0 / (d0 - d1); uit.push({ x: p[0].x + f * (p[1].x - p[0].x), y: p[0].y + f * (p[1].y - p[0].y), id: id }); }
      return uit.length < 2 ? null : uit;
    }
    function polyPoly(A, B, marge) {
      var ra = maxScheiding(A, B); if (ra[0] > marge) return null;
      var rb = maxScheiding(B, A); if (rb[0] > marge) return null;
      var ref, inc, e, flip;
      if (rb[0] > ra[0] + 0.05) { ref = B; inc = A; e = rb[1]; flip = 1; } else { ref = A; inc = B; e = ra[1]; flip = 0; }
      var nx = ref.wn[2 * e], ny = ref.wn[2 * e + 1], ii = 0, mn = Infinity, i;
      for (i = 0; i < inc.n; i++) { var d = nx * inc.wn[2 * i] + ny * inc.wn[2 * i + 1]; if (d < mn) { mn = d; ii = i; } }
      var i2 = (ii + 1) % inc.n, e2 = (e + 1) % ref.n, basis = flip * 10000 + e * 100;
      var v1x = ref.wv[2 * e], v1y = ref.wv[2 * e + 1], v2x = ref.wv[2 * e2], v2y = ref.wv[2 * e2 + 1];
      var tx = v2x - v1x, ty = v2y - v1y, tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      var p = [{ x: inc.wv[2 * ii], y: inc.wv[2 * ii + 1], id: basis + ii }, { x: inc.wv[2 * i2], y: inc.wv[2 * i2 + 1], id: basis + i2 }];
      p = knip(p, -tx, -ty, -(tx * v1x + ty * v1y), basis + 50); if (!p) return null;
      p = knip(p, tx, ty, tx * v2x + ty * v2y, basis + 51); if (!p) return null;
      var pts = [];
      for (i = 0; i < p.length; i++) {
        var sep = nx * (p[i].x - v1x) + ny * (p[i].y - v1y);
        if (sep <= marge) pts.push({ x: p[i].x - nx * sep * 0.5, y: p[i].y - ny * sep * 0.5, sep: sep, id: p[i].id });
      }
      if (!pts.length) return null;
      return flip ? { nx: -nx, ny: -ny, pts: pts } : { nx: nx, ny: ny, pts: pts };
    }
    function draaiOm(m) { if (m) { m.nx = -m.nx; m.ny = -m.ny; } return m; }
    // A is altijd een lichaam; B een lichaam of iets vasts
    function botsing(A, B, marge) {
      var a = A.vorm.soort, b = B.vorm.soort;
      if (a === 'cirkel') {
        if (b === 'cirkel') {
          var dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy), sep = d - A.vorm.r - B.vorm.r;
          if (sep > marge) return null;
          var nx = d > 1e-9 ? dx / d : 0, ny = d > 1e-9 ? dy / d : 1;
          return { nx: nx, ny: ny, pts: [{ x: A.x + nx * (A.vorm.r + sep * 0.5), y: A.y + ny * (A.vorm.r + sep * 0.5), sep: sep, id: 0 }] };
        }
        if (b === 'seg') return draaiOm(segCirkel(B.vorm, A.x, A.y, A.vorm.r, marge));
        return draaiOm(polyCirkel(B.geo, A.x, A.y, A.vorm.r, marge));
      }
      if (b === 'cirkel') return polyCirkel(A.geo, B.x, B.y, B.vorm.r, marge);
      return polyPoly(A.geo, B.geo, marge);
    }

    // ---------- de wereld
    function Wereld(o) {
      o = o || {};
      this.G = o.g || 2600; this.gx = 0; this.gy = this.G;
      this.lichamen = []; this.vast = []; this.veren = [];
      this.volg = 1; this.oud = new Map(); this.contacten = [];
      this.opBotsing = null; this.voorStap = null;
      this.stappen = 0;
    }
    var W = Wereld.prototype;

    W.lichaam = function (o) {
      var v = o.vorm, d = o.dichtheid || 1, a = o.a || 0, c = Math.cos(a), s = Math.sin(a);
      var b = {
        id: nieuwId(this), vorm: v, x: (o.x || 0) + c * v.ox - s * v.oy, y: (o.y || 0) + s * v.ox + c * v.oy, a: a,
        vx: o.vx || 0, vy: o.vy || 0, w: o.w || 0, m: d * v.opp, I: d * v.I1,
        wr: o.wrijving == null ? 0.5 : o.wrijving, st: o.stuit == null ? 0.2 : o.stuit,
        rol: o.rol || 0, dempL: o.dempL == null ? 0.02 : o.dempL, dempA: o.dempA == null ? 0.15 : o.dempA,
        slaap: !!o.slaap, rust: 0, vlak: !!o.vlak, kin: false, geest: false, raakt: false, glij: 0, soort: o.soort || '', data: o.data || {},
        px: 0, py: 0, pa: 0, geo: null, aabb: [0, 0, 0, 0]
      };
      b.im = 1 / b.m; b.iI = 1 / b.I;
      if (v.soort === 'poly') b.geo = { n: v.n, wv: new Float64Array(2 * v.n), wn: new Float64Array(2 * v.n) };
      b.px = b.x; b.py = b.y; b.pa = b.a;
      werk(b, 0);
      this.lichamen.push(b);
      return b;
    };
    // het midden van de tekening (voor het tekenen)
    W.midden = function (b, x, y, a) {
      var c = Math.cos(a), s = Math.sin(a), v = b.vorm;
      return [x - c * v.ox + s * v.oy, y - s * v.ox - c * v.oy];
    };
    W.zetMidden = function (b, x, y, a) {
      var c = Math.cos(a), s = Math.sin(a), v = b.vorm;
      b.a = a; b.x = x + c * v.ox - s * v.oy; b.y = y + s * v.ox + c * v.oy; b.px = b.x; b.py = b.y; b.pa = a;
      werk(b, 0);
    };

    function vastPoly(w, punten, o) {
      var p = ordenen(punten), n = p.length, v = new Float64Array(2 * n), i, mnx = Infinity, mny = Infinity, mxx = -Infinity, mxy = -Infinity;
      for (i = 0; i < n; i++) { v[2 * i] = p[i][0]; v[2 * i + 1] = p[i][1]; mnx = Math.min(mnx, p[i][0]); mny = Math.min(mny, p[i][1]); mxx = Math.max(mxx, p[i][0]); mxy = Math.max(mxy, p[i][1]); }
      var s = { id: nieuwId(w), vast: true, vorm: { soort: 'poly' }, geo: { n: n, wv: v, wn: normalen(v, n) }, aabb: [mnx, mny, mxx, mxy],
        wr: o.wrijving == null ? 0.6 : o.wrijving, st: o.stuit == null ? 0.2 : o.stuit, rand: !!o.rand, el: o.el || null, data: o.data || {} };
      w.vast.push(s);
      return s;
    }
    // een doos met afgeschuinde hoeken, in wereldcoördinaten
    W.vastDoos = function (x0, y0, x1, y1, o) {
      o = o || {};
      var c = Math.min(o.schuin || 0, (x1 - x0) * 0.3, (y1 - y0) * 0.3);
      var p = c > 0.5 ? [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]] : [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      return vastPoly(this, p, o);
    };
    // een bolle veelhoek in wereldcoördinaten (zoals een gedraaid briefje)
    W.vastVeelhoek = function (punten, o) { return vastPoly(this, punten, o || {}); };
    // een lijnstukje met een dikte (zoals een potloodstreep)
    W.vastLijn = function (ax, ay, bx, by, r, o) {
      o = o || {};
      var dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      var px = -dy * r, py = dx * r, ex = dx * r, ey = dy * r;
      var s = vastPoly(this, [[ax - ex + px, ay - ey + py], [bx + ex + px, by + ey + py], [bx + ex - px, by + ey - py], [ax - ex - px, ay - ey - py]], o);
      s.vorm = { soort: 'seg', ax: ax, ay: ay, bx: bx, by: by, r: r };
      return s;
    };
    W.weg = function (s) {
      var i = this.vast.indexOf(s); if (i >= 0) this.vast.splice(i, 1);
      i = this.lichamen.indexOf(s); if (i >= 0) this.lichamen.splice(i, 1);
    };
    W.leegVast = function (welke) { this.vast = this.vast.filter(function (s) { return !welke(s); }); };

    // ---------- wakker en slapen
    function overlapt(a, b, m) { return a[0] - m <= b[2] && b[0] - m <= a[2] && a[1] - m <= b[3] && b[1] - m <= a[3]; }
    W.wek = function (b) {
      if (!b.slaap) { b.rust = 0; return; }
      b.slaap = false; b.rust = 0;
      for (var i = 0; i < this.lichamen.length; i++) { var c = this.lichamen[i]; if (c.slaap && overlapt(b.aabb, c.aabb, 6)) this.wek(c); }
    };
    W.wekAlles = function () { for (var i = 0; i < this.lichamen.length; i++) { var b = this.lichamen[i]; b.slaap = false; b.rust = 0; } };
    W.wekBij = function (aabb, m) { for (var i = 0; i < this.lichamen.length; i++) { var b = this.lichamen[i]; if (b.slaap && overlapt(aabb, b.aabb, m || 8)) this.wek(b); } };
    W.allesSlaapt = function () {
      if (this.veren.length) return false;
      for (var i = 0; i < this.lichamen.length; i++) { var b = this.lichamen[i]; if (!b.slaap || b.kin) return false; }
      return true;
    };

    // wereldpunten, normalen en omhullende doos
    function werk(b, dt) {
      var c = Math.cos(b.a), s = Math.sin(b.a), v = b.vorm, m = MARGE + Math.hypot(b.vx, b.vy) * dt;
      if (v.soort === 'cirkel') { b.aabb[0] = b.x - v.r - m; b.aabb[1] = b.y - v.r - m; b.aabb[2] = b.x + v.r + m; b.aabb[3] = b.y + v.r + m; return; }
      var g = b.geo, mnx = Infinity, mny = Infinity, mxx = -Infinity, mxy = -Infinity;
      for (var i = 0; i < v.n; i++) {
        var lx = v.v[2 * i], ly = v.v[2 * i + 1], x = b.x + c * lx - s * ly, y = b.y + s * lx + c * ly;
        g.wv[2 * i] = x; g.wv[2 * i + 1] = y;
        g.wn[2 * i] = c * v.nn[2 * i] - s * v.nn[2 * i + 1]; g.wn[2 * i + 1] = s * v.nn[2 * i] + c * v.nn[2 * i + 1];
        if (x < mnx) mnx = x; if (y < mny) mny = y; if (x > mxx) mxx = x; if (y > mxy) mxy = y;
      }
      b.aabb[0] = mnx - m; b.aabb[1] = mny - m; b.aabb[2] = mxx + m; b.aabb[3] = mxy + m;
    }
    W.werk = function (b) { werk(b, 0); };

    // ---------- oppakken: een zachte veer naar je vinger of muis
    W.pak = function (b, wx, wy, o) {
      o = o || {};
      var c = Math.cos(-b.a), s = Math.sin(-b.a), rx = wx - b.x, ry = wy - b.y;
      var j = { b: b, lx: c * rx - s * ry, ly: s * rx + c * ry, tx: wx, ty: wy, hz: o.hz || 6, zeta: o.zeta == null ? 0.7 : o.zeta,
        maxF: (o.kracht || 40000) * b.m, ix: 0, iy: 0, rx: 0, ry: 0, M: [0, 0, 0], cx: 0, cy: 0, gamma: 0 };
      this.wek(b); b.geest = o.geest !== false;
      this.veren.push(j);
      return j;
    };
    W.laatLos = function (j) {
      var i = this.veren.indexOf(j); if (i >= 0) this.veren.splice(i, 1);
      j.b.geest = false;
    };
    function veerKlaar(j, dt) {
      var b = j.b, om = 2 * Math.PI * j.hz, d = 2 * b.m * j.zeta * om, k = b.m * om * om;
      var g = dt * (d + dt * k); j.gamma = g ? 1 / g : 0; var beta = dt * k * j.gamma;
      var c = Math.cos(b.a), s = Math.sin(b.a); j.rx = c * j.lx - s * j.ly; j.ry = s * j.lx + c * j.ly;
      var k11 = b.im + b.iI * j.ry * j.ry + j.gamma, k12 = -b.iI * j.rx * j.ry, k22 = b.im + b.iI * j.rx * j.rx + j.gamma;
      var det = k11 * k22 - k12 * k12; det = det ? 1 / det : 0;
      j.M[0] = det * k22; j.M[1] = -det * k12; j.M[2] = det * k11;
      j.cx = beta * (b.x + j.rx - j.tx); j.cy = beta * (b.y + j.ry - j.ty);
      j.ix *= 0.9; j.iy *= 0.9;
      b.vx += b.im * j.ix; b.vy += b.im * j.iy; b.w += b.iI * (j.rx * j.iy - j.ry * j.ix);
      b.w *= 0.985;
    }
    function veerLos(j, dt) {
      var b = j.b, vx = b.vx - b.w * j.ry + j.cx + j.gamma * j.ix, vy = b.vy + b.w * j.rx + j.cy + j.gamma * j.iy;
      var px = -(j.M[0] * vx + j.M[1] * vy), py = -(j.M[1] * vx + j.M[2] * vy);
      var ox = j.ix, oy = j.iy; j.ix += px; j.iy += py;
      var mx = j.maxF * dt, l = Math.hypot(j.ix, j.iy); if (l > mx) { j.ix *= mx / l; j.iy *= mx / l; }
      px = j.ix - ox; py = j.iy - oy;
      b.vx += b.im * px; b.vy += b.im * py; b.w += b.iI * (j.rx * py - j.ry * px);
    }

    // ---------- contacten klaarzetten
    function maakContact(w, A, B, m, dt) {
      var vast = !!B.vast, imA = A.kin ? 0 : A.im, iIA = A.kin ? 0 : A.iI;
      var imB = vast || B.slaap || B.kin ? 0 : B.im, iIB = vast || B.slaap || B.kin ? 0 : B.iI;
      var vBx = vast ? 0 : B.vx, vBy = vast ? 0 : B.vy, wB = vast ? 0 : B.w, bx = vast ? 0 : B.x, by = vast ? 0 : B.y;
      var nx = m.nx, ny = m.ny, tx = ny, ty = -nx;
      var c = { A: A, B: B, nx: nx, ny: ny, imA: imA, iIA: iIA, imB: imB, iIB: iIB, wr: Math.sqrt(A.wr * B.wr), st: Math.max(A.st, B.st), pts: m.pts, sleutel: A.id + '|' + B.id };
      var oud = w.oud.get(c.sleutel);
      for (var i = 0; i < m.pts.length; i++) {
        var p = m.pts[i], rax = p.x - A.x, ray = p.y - A.y, rbx = p.x - bx, rby = p.y - by;
        var rnA = rax * ny - ray * nx, rnB = rbx * ny - rby * nx, rtA = rax * ty - ray * tx, rtB = rbx * ty - rby * tx;
        var kn = imA + imB + iIA * rnA * rnA + iIB * rnB * rnB, kt = imA + imB + iIA * rtA * rtA + iIB * rtB * rtB;
        p.rax = rax; p.ray = ray; p.rbx = rbx; p.rby = rby; p.mn = kn > 0 ? 1 / kn : 0; p.mt = kt > 0 ? 1 / kt : 0;
        var dvx = vBx - wB * rby - (A.vx - A.w * ray), dvy = vBy + wB * rbx - (A.vy + A.w * rax);
        p.vn0 = dvx * nx + dvy * ny;
        p.vmin = p.sep > 0 ? -p.sep / dt : Math.min(BETA * Math.max(0, -p.sep - SLOP) / dt, MAX_CORR);
        p.pn = 0; p.pt = 0; p.maxPn = 0; p.nieuw = true;
        if (oud) for (var k = 0; k < oud.length; k++) if (oud[k].id === p.id) { p.pn = oud[k].pn * 0.85; p.pt = oud[k].pt * 0.85; p.nieuw = false; break; }
      }
      return c;
    }
    function duw(c, p, Px, Py) {
      var A = c.A, B = c.B;
      A.vx -= c.imA * Px; A.vy -= c.imA * Py; A.w -= c.iIA * (p.rax * Py - p.ray * Px);
      if (c.imB) { B.vx += c.imB * Px; B.vy += c.imB * Py; B.w += c.iIB * (p.rbx * Py - p.rby * Px); }
    }
    function relV(c, p) {
      var A = c.A, B = c.B, vBx = 0, vBy = 0, wB = 0;
      if (!B.vast) { vBx = B.vx; vBy = B.vy; wB = B.w; }
      return [vBx - wB * p.rby - (A.vx - A.w * p.ray), vBy + wB * p.rbx - (A.vy + A.w * p.rax)];
    }

    // ---------- één stap
    W.stap = function (dt) {
      var L = this.lichamen, V = this.vast, i, j, k, b;
      if (this.voorStap) this.voorStap(dt);
      this.stappen++;
      for (i = 0; i < L.length; i++) {
        b = L[i]; b.px = b.x; b.py = b.y; b.pa = b.a; var raakte = b.raakt; b.raakt = false; b.glij = 0;
        if (b.slaap || b.kin) continue;
        b.vx += this.gx * dt; b.vy += this.gy * dt;
        // een dobbelsteen balanceert niet op een hoek: langzaam en schuin op iets, dan valt hij naar de dichtstbijzijnde platte kant
        if (b.vlak && raakte && !b.geest && b.w * b.w < 4 && b.vx * b.vx + b.vy * b.vy < 3600) {
          var sch = ((b.a % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2);
          if (sch > 0.08 && sch < Math.PI / 2 - 0.08) b.w += (sch < Math.PI / 4 - 0.01 ? -1 : sch > Math.PI / 4 + 0.01 ? 1 : (b.w < 0 ? -1 : 1)) * 30 * dt;
        }
        var dl = 1 / (1 + dt * b.dempL), da = 1 / (1 + dt * b.dempA);
        b.vx *= dl; b.vy *= dl; b.w *= da;
      }
      for (i = 0; i < L.length; i++) werk(L[i], dt);
      // lichamen onderling: eerst kijken wie er wakker moet worden
      var paren = [], C = [];
      for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++) {
        var A = L[i], B = L[j];
        if (A.slaap && B.slaap) continue;
        if (A.kin && B.kin) continue;
        if (!overlapt(A.aabb, B.aabb, 0)) continue;
        var mm = botsing(A, B, MARGE + Math.hypot(A.vx - B.vx, A.vy - B.vy) * dt);
        if (mm) paren.push([A, B, mm]);
      }
      for (var ronde = 0; ronde < 3; ronde++) {
        var veranderd = false;
        for (k = 0; k < paren.length; k++) {
          var P = paren[k], X = P[0].slaap ? P[1] : P[0], Y = P[0].slaap ? P[0] : P[1];
          if (!Y.slaap || X.slaap) continue;
          var nx = P[2].nx, ny = P[2].ny, s = X === P[0] ? 1 : -1;
          var vn = -s * (X.vx * nx + X.vy * ny);
          var vast = this.veren.some(function (q) { return q.b === X; });
          if (X.kin || vast || vn < -60 || P[2].pts[0].sep < -2.5) { this.wek(Y); veranderd = true; }
        }
        if (!veranderd) break;
      }
      for (k = 0; k < paren.length; k++) {
        var Q = paren[k];
        if (Q[0].slaap && !Q[1].slaap) C.push(maakContact(this, Q[1], Q[0], draaiOm(Q[2]), dt));
        else C.push(maakContact(this, Q[0], Q[1], Q[2], dt));
      }
      // lichamen tegen de pagina
      for (i = 0; i < L.length; i++) {
        b = L[i]; if (b.slaap || b.kin) continue;
        var mg = MARGE + Math.hypot(b.vx, b.vy) * dt;
        for (j = 0; j < V.length; j++) {
          var S = V[j]; if (b.geest && !S.rand) continue;
          if (!overlapt(b.aabb, S.aabb, 0)) continue;
          var m2 = botsing(b, S, mg); if (m2) C.push(maakContact(this, b, S, m2, dt));
        }
      }
      // klaarzetten: veren en contacten opwarmen met de duwtjes van de vorige stap
      for (i = 0; i < this.veren.length; i++) veerKlaar(this.veren[i], dt);
      for (i = 0; i < C.length; i++) {
        var c = C[i];
        for (k = 0; k < c.pts.length; k++) { var p = c.pts[k]; if (p.pn || p.pt) duw(c, p, c.nx * p.pn + c.ny * p.pt, c.ny * p.pn - c.nx * p.pt); }
      }
      // oplossen
      for (var it = 0; it < ITER; it++) {
        for (i = 0; i < this.veren.length; i++) veerLos(this.veren[i], dt);
        for (i = 0; i < C.length; i++) {
          c = C[i]; var tx = c.ny, ty = -c.nx;
          for (k = 0; k < c.pts.length; k++) {
            p = c.pts[k];
            // wrijving
            var dv = relV(c, p), vt = dv[0] * tx + dv[1] * ty, lam = -p.mt * vt, maxF = c.wr * p.pn, npt = p.pt + lam;
            npt = npt < -maxF ? -maxF : npt > maxF ? maxF : npt; lam = npt - p.pt; p.pt = npt;
            duw(c, p, tx * lam, ty * lam);
            // niet door elkaar heen
            dv = relV(c, p); var vn2 = dv[0] * c.nx + dv[1] * c.ny;
            lam = p.mn * (p.vmin - vn2); var npn = p.pn + lam; if (npn < 0) npn = 0; lam = npn - p.pn; p.pn = npn;
            if (npn > p.maxPn) p.maxPn = npn;
            duw(c, p, c.nx * lam, c.ny * lam);
          }
        }
      }
      // stuiteren: met de snelheid van vóór de botsing
      for (i = 0; i < C.length; i++) {
        c = C[i]; if (c.st <= 0) continue;
        for (k = 0; k < c.pts.length; k++) {
          p = c.pts[k]; if (p.vn0 > -STUIT_DREMPEL || p.maxPn <= 0) continue;
          dv = relV(c, p); var vn3 = dv[0] * c.nx + dv[1] * c.ny;
          lam = -p.mn * (vn3 + c.st * p.vn0); var np2 = p.pn + lam; if (np2 < 0) np2 = 0; lam = np2 - p.pn; p.pn = np2;
          duw(c, p, c.nx * lam, c.ny * lam);
        }
      }
      // onthouden voor de volgende stap, tikjes melden
      var nieuwOud = new Map();
      for (i = 0; i < C.length; i++) {
        c = C[i]; var lijst = [];
        for (k = 0; k < c.pts.length; k++) {
          p = c.pts[k]; lijst.push({ id: p.id, pn: p.pn, pt: p.pt });
          if (p.maxPn > 0) {
            c.A.raakt = true; if (!c.B.vast) c.B.raakt = true;
            var dvv = relV(c, p), vtt = Math.abs(dvv[0] * c.ny - dvv[1] * c.nx);
            if (vtt > c.A.glij) c.A.glij = vtt; if (!c.B.vast && vtt > c.B.glij) c.B.glij = vtt;
            if (this.opBotsing && -p.vn0 > IMPACT && (p.nieuw || -p.vn0 > 160)) this.opBotsing(c.A, c.B, -p.vn0, p.x, p.y, c.nx, c.ny);
          }
        }
        nieuwOud.set(c.sleutel, lijst);
      }
      this.oud = nieuwOud; this.contacten = C;
      // verplaatsen
      var g2 = this.gx * this.gx + this.gy * this.gy, gewichtloos = g2 < 0.0225 * this.G * this.G;
      for (i = 0; i < L.length; i++) {
        b = L[i]; if (b.slaap) continue;
        var sp = Math.hypot(b.vx, b.vy); if (sp > VMAX) { b.vx *= VMAX / sp; b.vy *= VMAX / sp; }
        if (b.w > WMAX) b.w = WMAX; else if (b.w < -WMAX) b.w = -WMAX;
        if (b.raakt && b.rol) { var dw = b.rol / b.vorm.straal * dt; b.w = b.w > dw ? b.w - dw : b.w < -dw ? b.w + dw : 0; } // rolweerstand: een vaste rem (px/s²)
        b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt;
        if (b.kin) continue;
        var vastgepakt = b.geest;
        if (!vastgepakt && b.vx * b.vx + b.vy * b.vy < SLAAP_V * SLAAP_V && b.w * b.w < SLAAP_W * SLAAP_W && (b.raakt || gewichtloos)) {
          b.rust += dt;
          if (b.rust >= SLAAP_T) {
            b.slaap = true; b.vx = 0; b.vy = 0; b.w = 0;
          }
        } else b.rust = 0;
      }
    };

    // ---------- na loslaten: niet in de pagina blijven steken
    // schuift een lichaam uit wat vast is (liefst omhoog), hooguit een paar keer
    W.vrijMaken = function (b) {
      for (var ronde = 0; ronde < 8; ronde++) {
        werk(b, 0);
        var diepst = null, dm = null;
        for (var i = 0; i < this.vast.length; i++) {
          var S = this.vast[i]; if (!overlapt(b.aabb, S.aabb, 0)) continue;
          var m = botsing(b, S, 0); if (!m) continue;
          var sep = Math.min.apply(null, m.pts.map(function (p) { return p.sep; }));
          if (sep < -0.5 && (!dm || sep < dm.sep)) { diepst = S; dm = { sep: sep, m: m }; }
        }
        if (!diepst) return true;
        var a = b.aabb, s = diepst.aabb, h = (a[3] - a[1]) / 2, br = (a[2] - a[0]) / 2;
        var kosten = [
          [0.6 * (a[3] - s[1] + 1), 0, -(a[3] - s[1] + 1)],
          [a[2] - s[0] + 1, -(a[2] - s[0] + 1), 0],
          [s[2] - a[0] + 1, s[2] - a[0] + 1, 0],
          [1.4 * (s[3] - a[1] + 1), 0, s[3] - a[1] + 1]
        ];
        if (diepst.vorm.soort === 'seg' || diepst.rand) kosten.push([0, -dm.m.nx * (-dm.sep + 1), -dm.m.ny * (-dm.sep + 1)]);
        if (diepst.rand) kosten = [kosten[kosten.length - 1]];
        kosten.sort(function (x, y) { return x[0] - y[0]; });
        b.x += kosten[0][1]; b.y += kosten[0][2]; b.px = b.x; b.py = b.y;
        void h; void br;
      }
      werk(b, 0);
      return false;
    };

    // ---------- om te zien wat de motor ziet
    W.tekenDebug = function (ctx, ox, oy, kleur) {
      ctx.save(); ctx.translate(-ox, -oy); ctx.lineWidth = 1.5;
      function polyPad(g) { ctx.beginPath(); for (var i = 0; i < g.n; i++) { var x = g.wv[2 * i], y = g.wv[2 * i + 1]; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.closePath(); }
      ctx.strokeStyle = kleur.vast;
      for (var i = 0; i < this.vast.length; i++) { var S = this.vast[i]; if (S.rand) continue; polyPad(S.geo); ctx.stroke(); }
      for (i = 0; i < this.lichamen.length; i++) {
        var b = this.lichamen[i]; ctx.strokeStyle = b.slaap ? kleur.slaap : kleur.wakker;
        if (b.vorm.soort === 'cirkel') { ctx.beginPath(); ctx.arc(b.x, b.y, b.vorm.r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x + Math.cos(b.a) * b.vorm.r, b.y + Math.sin(b.a) * b.vorm.r); ctx.stroke(); }
        else { polyPad(b.geo); ctx.stroke(); }
        if (!b.slaap) { ctx.strokeStyle = kleur.snel; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x + b.vx * 0.05, b.y + b.vy * 0.05); ctx.stroke(); }
      }
      ctx.fillStyle = kleur.contact;
      for (i = 0; i < this.contacten.length; i++) {
        var c = this.contacten[i];
        for (var k = 0; k < c.pts.length; k++) { var p = c.pts[k]; if (p.maxPn <= 0) continue; ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.strokeStyle = kleur.contact; ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - c.nx * 10, p.y - c.ny * 10); ctx.stroke(); }
      }
      ctx.restore();
    };

    return { Wereld: Wereld, cirkel: cirkel, poly: poly, doos: doos, botsing: botsing };
  })();
  // ==== FYSICA eind
  const RM = (function () {
    const K = 52 / 64;                       // tekening: px per eenheid van het viewBox
    const SLEUTEL = 'rommeltjes-v1';         // per apparaat, bewust niet in SLEUTELS (koppelen)
    const RUSTIG = minder;
    const DT = 1 / 120;
    const pk = lijst => lijst.map(p => [(p[0] - 32) * K, (p[1] - 32) * K]);
    const lees = () => { try { return JSON.parse(localStorage.getItem(SLEUTEL) || 'null') || {}; } catch (e) { return {}; } };
    const schrijf = v => { try { localStorage.setItem(SLEUTEL, JSON.stringify(v)); } catch (e) {} };
    let opslag = lees();

    // ---------- de tekeningen en de vormen
    const OOG = { tl: [22, 22], tr: [42, 22], ml: [22, 32], mr: [42, 32], c: [32, 32], bl: [22, 42], br: [42, 42] };
    const OGEN = { 1: ['c'], 2: ['tr', 'bl'], 3: ['tr', 'c', 'bl'], 4: ['tl', 'tr', 'bl', 'br'], 5: ['tl', 'tr', 'c', 'bl', 'br'], 6: ['tl', 'tr', 'ml', 'mr', 'bl', 'br'] };
    const GETAL = ['', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes'];
    const PL = [[-22.3, -6.9], [11.4, -6.9], [22.3, 0], [11.4, 6.9], [-22.3, 6.9]], PUNT = [22.3, 0];
    const rond = (r1, r2) => `<circle class="hit fijn" cx="32" cy="32" r="${r1}"/><circle class="hit grof" cx="32" cy="32" r="${r2}"/>`;
    const DEF = {
      knikker: { naam: 'Knikker', klank: 'glas', vorm: () => Fysica.cirkel(17.7, 0.4), dichtheid: 2.6, wrijving: 0.35, stuit: 0.5, rol: 160, dempA: 0.05,
        teken: () => '<circle cx="32" cy="32" r="20" fill="#7FB3E6" stroke="#231A26" stroke-width="3.5"/><path d="M18 36c6-10 18-12 28-4" fill="none" stroke="#C8323C" stroke-width="4" stroke-linecap="round"/><path d="M24 46c5 2 12 1 16-3" fill="none" stroke="#FFE76A" stroke-width="3" stroke-linecap="round"/>',
        sch: '<circle cx="32" cy="32" r="21.5"/>', hit: rond(23, 26),
        glans: n => `<defs><clipPath id="rm-kn${n}"><circle cx="32" cy="32" r="18.3"/></clipPath></defs><circle cx="25" cy="24" r="4.5" fill="#FFFFFF" opacity=".85"/><circle cx="39.5" cy="40" r="2" fill="#FFFFFF" opacity=".5"/><g clip-path="url(#rm-kn${n})"><rect class="streep" x="-12" y="0" width="9" height="64" fill="#FFFFFF" opacity="0" transform="rotate(25 32 32)"/></g>`,
        label: 'Knikker. Tik om hem weg te tikken, sleep om te gooien.' },
      dobbelsteen: { naam: 'Dobbelsteen', klank: 'plastic', vorm: () => Fysica.doos(38.6, 38.6, 7.3), dichtheid: 1.3, wrijving: 0.6, stuit: 0.32, vlak: true,
        teken: () => '<rect x="10" y="10" width="44" height="44" rx="9" fill="#FFFFFF" stroke="#231A26" stroke-width="3.5"/>' + [1, 2, 3, 4, 5, 6].map(n => `<g class="vlak${n}"${n === 5 ? '' : ' style="opacity:0"'}>${OGEN[n].map(o => `<circle cx="${OOG[o][0]}" cy="${OOG[o][1]}" r="4.2" fill="${o === 'c' ? '#C8323C' : '#231A26'}"/>`).join('')}</g>`).join(''),
        sch: '<rect x="8.2" y="8.2" width="47.6" height="47.6" rx="10"/>',
        hit: '<rect class="hit fijn" x="6" y="6" width="52" height="52" rx="11"/><rect class="hit grof" x="4" y="4" width="56" height="56" rx="13"/>',
        label: 'Dobbelsteen. Tik om te gooien.' },
      potlood: { naam: 'Potlood', klank: 'hout', vorm: () => Fysica.poly(PL), dichtheid: 0.75, wrijving: 0.5, stuit: 0.22,
        teken: () => '<rect x="12" y="25" width="34" height="14" fill="#F2C94C" stroke="#231A26" stroke-width="3"/><path d="M15 29.7h28" stroke="#E0A92E" stroke-width="2"/><path d="M46 25l12 7-12 7z" fill="#F4DCC2" stroke="#231A26" stroke-width="3" stroke-linejoin="round"/><path d="M54 29.7l4 2.3-4 2.3z" fill="#231A26"/><rect x="6" y="25" width="7" height="14" rx="2" fill="#E8577A" stroke="#231A26" stroke-width="3"/>',
        sch: '<path d="M4.5 23.5h42l13.5 8.5-13.5 8.5h-42z"/>',
        hit: '<path class="hit fijn" d="M2 20h45l16 12-16 12H2z"/><path class="hit grof" d="M-2 16h50l18 16-18 16H-2z"/>',
        label: 'Potlood. Sleep om te tekenen, tik voor een krabbel.' },
      // (de feestdagen) een pepernoot: alleen met Sinterklaas, aangezet door feest-home.js (RM.pepernoten)
      pepernoot: { naam: 'Pepernoot', klank: 'hout', vorm: () => Fysica.cirkel(10.6, 0.45), dichtheid: 1.1, wrijving: 0.55, stuit: 0.3, rol: 120, dempA: 0.08,
        teken: () => '<ellipse cx="32" cy="34" rx="13" ry="11.5" fill="#B5733A" stroke="#231A26" stroke-width="3"/><path d="M21 31c3-5 8-7.5 11-7.5s8 2.5 11 7.5" fill="none" stroke="#D99A5B" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="36" r="1.6" fill="#6E3F1A"/><circle cx="35" cy="39" r="1.4" fill="#6E3F1A"/><circle cx="38" cy="33" r="1.3" fill="#6E3F1A"/><circle cx="30" cy="41" r="1.1" fill="#6E3F1A"/>',
        sch: '<ellipse cx="32" cy="34" rx="14.5" ry="13"/>', hit: rond(15, 20),
        label: 'Pepernoot. Tik om hem te laten rollen.' },
      // (de feestdagen) wat je op pakjesavond uitpakte: voor altijd bovenop de rommelkast (feest-home.js roept RM.feestRommels aan)
      chocoletter: { naam: 'Chocoladeletter', klank: 'hout', vorm: () => Fysica.poly([[-14, -18], [12, -18], [15, -9], [15, 18], [-14, 18]]), dichtheid: 1, wrijving: 0.6, stuit: 0.18,
        teken: () => '<path d="M18 14H34Q46 14 46 25Q46 33 38.5 35.5L46.5 50H36.5L29.5 37H27V50H18ZM27 21.5V30H33Q37.5 30 37.5 25.75Q37.5 21.5 33 21.5Z" fill="#7A4526" fill-rule="evenodd" stroke="#231A26" stroke-width="3" stroke-linejoin="round"/><path d="M21.5 18V46.5M29 17.5H34Q42 17.5 42.5 24" fill="none" stroke="#A96B3F" stroke-width="2.2" stroke-linecap="round"/><path d="M39 38.5l4.5 8.5" stroke="#5A3018" stroke-width="2" stroke-linecap="round"/><path d="M16 50.5H48" stroke="#C9C2B8" stroke-width="2.6" stroke-linecap="round"/>',
        sch: '<path d="M18 14H34Q46 14 46 25Q46 33 38.5 35.5L46.5 50H18Z"/>', hit: '<rect class="hit fijn" x="15" y="11" width="34" height="42"/><rect class="hit grof" x="10" y="6" width="44" height="52"/>',
        label: 'Chocoladeletter R, van de Sint. Tik om hem te laten wiebelen.' },
      worteltje: { naam: 'Marsepeinen worteltje', klank: 'hout', vorm: () => Fysica.poly([[-22, 0], [10, -9], [26, -8], [26, 8], [10, 9]]), dichtheid: 0.9, wrijving: 0.55, stuit: 0.2,
        teken: () => '<path d="M48 27Q54 18 59 20Q55 24 50 29ZM48 30Q57 27 60 31Q54 33 49 32ZM47 33Q53 38 51 43Q47 39 46 35Z" fill="#4DA35A" stroke="#231A26" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 33Q26 23.5 44 25Q51 32 44 40Q26 41.5 9 33Z" fill="#F08A2E" stroke="#231A26" stroke-width="3" stroke-linejoin="round"/><path d="M20 30.5l4 4.5M28 28l3.5 5M36 26.5l3 5.5M24 37.5l3-3.5" stroke="#C1601A" stroke-width="1.8" stroke-linecap="round"/><path d="M15 31.5Q27 26.5 41 27.5" fill="none" stroke="#FFC48A" stroke-width="2" stroke-linecap="round" opacity=".8"/>',
        sch: '<path d="M9 33Q26 23.5 44 25Q51 32 44 40Q26 41.5 9 33Z"/>', hit: '<rect class="hit fijn" x="6" y="20" width="54" height="24"/><rect class="hit grof" x="2" y="14" width="62" height="36"/>',
        label: 'Marsepeinen worteltje, van de Sint. Tik om het te laten rollen.' },
      goudmijter: { naam: 'Gouden Mijter', klank: 'metaal', vorm: () => Fysica.poly([[-15, 18], [-16, -4], [0, -22], [16, -4], [15, 18]]), dichtheid: 1.3, wrijving: 0.5, stuit: 0.22,
        teken: () => '<path d="M17 50L16 27Q17 17 32 10Q47 17 48 27L47 50Z" fill="#E9B949" stroke="#231A26" stroke-width="3" stroke-linejoin="round"/><path d="M32 10Q25 19 24.5 30L24 50M32 10Q39 19 39.5 30L40 50" fill="none" stroke="#B8862C" stroke-width="1.8"/><path d="M16.3 42H47.7V50H17Z" fill="#C8323C" stroke="#231A26" stroke-width="2.4" stroke-linejoin="round"/><path d="M32 19V37M25.5 26H38.5" stroke="#C8323C" stroke-width="4" stroke-linecap="round"/><path d="M32 19V37M25.5 26H38.5" stroke="#FFE7A0" stroke-width="1.3" stroke-linecap="round"/><circle cx="24" cy="46" r="1.8" fill="#FFE7A0"/><circle cx="32" cy="46" r="1.8" fill="#FFE7A0"/><circle cx="40" cy="46" r="1.8" fill="#FFE7A0"/><path d="M20 30Q21 21 29 15.5" fill="none" stroke="#FFF3C4" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>',
        sch: '<path d="M17 50L16 27Q17 17 32 10Q47 17 48 27L47 50Z"/>', hit: '<rect class="hit fijn" x="14" y="8" width="36" height="45"/><rect class="hit grof" x="9" y="3" width="46" height="55"/>',
        label: 'Gouden Mijter, voor wie elke dag zijn schoen zette. Tik om hem te laten glanzen.' },
      // (de kerst) uit de kerstkalender en van onder de boom: ook in de rommelkast
      kerstbal: { naam: 'Kerstbal', klank: 'glas', vorm: () => Fysica.cirkel(16.5, 0.4), dichtheid: 1.4, wrijving: 0.4, stuit: 0.42, rol: 150, dempA: 0.06,
        teken: () => '<path d="M28.5 12q3.5-6.5 7 0" fill="none" stroke="#231A26" stroke-width="2.2"/><rect x="27.5" y="12" width="9" height="5.5" rx="1.4" fill="#C9CED6" stroke="#231A26" stroke-width="2.2"/><circle cx="32" cy="33" r="16.5" fill="#C8323C" stroke="#231A26" stroke-width="3"/><path d="M16 31Q32 40 48 31" fill="none" stroke="#E9B949" stroke-width="3.4"/><path d="M18 38.5Q32 46 46 38.5" fill="none" stroke="#FFE7A0" stroke-width="2" stroke-dasharray="1.5 4" stroke-linecap="round"/><path d="M22.5 27q2-6 8-8" fill="none" stroke="#FFB0B0" stroke-width="3" stroke-linecap="round"/>',
        sch: '<circle cx="32" cy="33" r="18"/>', hit: '<circle class="hit fijn" cx="32" cy="32" r="20"/><circle class="hit grof" cx="32" cy="32" r="24"/>',
        glans: n => `<defs><clipPath id="rm-kbl${n}"><circle cx="32" cy="33" r="15"/></clipPath></defs><g clip-path="url(#rm-kbl${n})"><rect class="streep" x="-12" y="0" width="9" height="64" fill="#FFFFFF" opacity="0" transform="rotate(25 32 32)"/></g>`,
        label: 'Kerstbal, uit de kerstkalender. Tik om hem te laten rollen.' },
      sneeuwbol: { naam: 'Sneeuwbol', klank: 'glas', vorm: () => Fysica.poly([[-16, -3], [-11, -14], [0, -18], [11, -14], [16, -3], [17, 20], [-17, 20]]), dichtheid: 1.6, wrijving: 0.6, stuit: 0.25,
        teken: () => '<path d="M15 52L18 42H46L49 52Z" fill="#7A4E2D" stroke="#231A26" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 47H47" stroke="#E9B949" stroke-width="2.4"/><circle cx="32" cy="29" r="15" fill="#DCEEFA" stroke="#231A26" stroke-width="2.8"/><path d="M18.5 34Q32 29 45.5 34Q42 41 32 43Q22 41 18.5 34Z" fill="#FFFFFF"/><path d="M27 36V30L32 25.5L37 30V36Z" fill="#C8323C" stroke="#231A26" stroke-width="1.4"/><path d="M25.5 30.5L32 24.5L38.5 30.5" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><rect x="30.5" y="32" width="3" height="4" fill="#6E4A30"/><path d="M41 36L38.5 31H40L37.5 26.5L41 22L44.5 26.5H42L44.5 31H43Z" fill="#2E8B62" stroke="#231A26" stroke-width="1"/>' +
          [[24, 20], [30, 17], [38, 19], [42, 25], [22, 27], [35, 22], [27, 23], [40, 30]].map(p => `<circle class="sb-vlok" cx="${p[0]}" cy="${p[1]}" r="1.15" fill="#FFFFFF" stroke="#A9C6DE" stroke-width=".5"/>`).join('') + '<path d="M21 22q2-6 8-8" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>',
        sch: '<path d="M15 52L18 42H46L49 52Z"/><circle cx="32" cy="29" r="16.4"/>', hit: '<rect class="hit fijn" x="13" y="11" width="38" height="43"/><rect class="hit grof" x="8" y="6" width="48" height="53"/>',
        label: 'Sneeuwbol, van onder de kerstboom. Tik, of schud je telefoon, en het sneeuwt erin.' },
      // (oud en nieuw) de nieuwjaarsmunt: een gouden munt die rolt
      nieuwjaarsmunt: { naam: 'Nieuwjaarsmunt', klank: 'metaal', vorm: () => Fysica.cirkel(16, 0.45), dichtheid: 2.2, wrijving: 0.45, stuit: 0.3, rol: 170, dempA: 0.05,
        teken: () => '<circle cx="32" cy="33" r="16" fill="#E0A92E" stroke="#231A26" stroke-width="3"/><circle cx="32" cy="33" r="12.6" fill="#F6CB2F" stroke="#B9801E" stroke-width="1.1"/><path d="M23.5 26.5A11 11 0 0 1 33.5 21.6" fill="none" stroke="#FFF4C2" stroke-width="1.8" stroke-linecap="round"/><text x="32" y="36.6" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="8.6" fill="#8A5A12">2027</text><path d="M32 23.2l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="#8A5A12"/><path d="M26 41.3h12" stroke="#B9801E" stroke-width="1.4" stroke-linecap="round"/>',
        sch: '<circle cx="32" cy="33" r="17.5"/>', hit: '<circle class="hit fijn" cx="32" cy="32" r="20"/><circle class="hit grof" cx="32" cy="32" r="24"/>',
        glans: n => `<defs><clipPath id="rm-nm${n}"><circle cx="32" cy="33" r="14"/></clipPath></defs><g clip-path="url(#rm-nm${n})"><rect class="streep" x="-12" y="0" width="9" height="64" fill="#FFFFFF" opacity="0" transform="rotate(25 32 32)"/></g>`,
        label: 'Nieuwjaarsmunt 2027, van oud en nieuw. Tik om hem te laten rollen.' },
    };
    // ---------- de knipoogjes in de rommelkast: hebbedingetjes uit series en films, als eigen tekeningen
    // (geen namen, logo's of personages; een hamer, een kubus, een kopje ...). romp: de botsvorm (bol, in tekencoördinaten).
    const KNIPOOG = (function () {
      const I = '#231A26';
      const f1 = v => +v.toFixed(1);
      const pol = (cx, cy, r, a) => [f1(cx + Math.sin(a * Math.PI / 180) * r), f1(cy - Math.cos(a * Math.PI / 180) * r)];
      const steen = (x, y, kleur, i) => `<g class="rm-steen" style="--i:${i}"><path d="M${x - 5.5} ${y - 2.5}L${x - 2.5} ${y - 6}h5l3 3.5L${x} ${y + 6.5}z" fill="${kleur}" stroke="${I}" stroke-width="1.9" stroke-linejoin="round"/><path d="M${x - 5.5} ${y - 2.5}h11M${x - 2.5} ${y - 6}l1 3.5L${x} ${y + 6.5}M${x + 2.5} ${y - 6}l-1 3.5" fill="none" stroke="${I}" stroke-width=".9" opacity=".45"/><path d="M${x - 3.6} ${y - 3.8}l1.3-1.2" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity=".9"/></g>`;
      const K = {
        // ================= Marvel
        hamer: { naam: 'Hamer', serie: 'Marvel', zin: 'Probeer hem maar eens op te tillen.', klank: 'metaal', dichtheid: 30, wrijving: 0.8, stuit: 0.05,
          romp: [[26, 5], [39, 5], [54, 33], [54, 53], [47, 60], [11, 60], [11, 40], [19, 33]],
          svg: n => `<path d="M29.5 9.5c-3-4-10-4-11.5 0-1.6 4.5 2.5 9.5 9 12" fill="none" stroke="${I}" stroke-width="5.2" stroke-linecap="round"/>
            <path d="M29.5 9.5c-3-4-10-4-11.5 0-1.6 4.5 2.5 9.5 9 12" fill="none" stroke="#6B4426" stroke-width="2.4" stroke-linecap="round"/>
            <rect x="28" y="12" width="9" height="24" rx="1.5" fill="#7A4E2D" stroke="${I}" stroke-width="2.4"/>
            <path d="M28 16.5l9-2.4M28 21l9-2.4M28 25.5l9-2.4M28 30l9-2.4" stroke="#4E321C" stroke-width="2.2"/>
            <path d="M29.5 14v19" stroke="#A5754A" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>
            <rect x="26.5" y="6.5" width="12" height="6" rx="2" fill="#B8C0CA" stroke="${I}" stroke-width="2.2"/>
            <path d="M28.5 9h4" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round"/>
            <rect x="26.5" y="33" width="12" height="4" rx="1" fill="#8C939E" stroke="${I}" stroke-width="2"/>
            <path d="M11 40l8-7h35l-8 7z" fill="#C9D0D8" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M46 40l8-7v20l-8 7z" fill="#727C89" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <rect x="11" y="40" width="35" height="20" fill="#A3ACB7" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M14 44h29M14 56h29" stroke="#7D8794" stroke-width="1.6"/>
            <path d="M28.5 46.5l4 3.5-4 3.5-4-3.5z" fill="#8C939E" stroke="#5E6672" stroke-width="1.3"/>
            ${[[16, 50], [41, 50]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#5E6672"/>`).join('')}
            <path d="M14 42h12" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
            <path d="M48.5 41l3-2.6" stroke="#A3ACB7" stroke-width="1.3" stroke-linecap="round"/>` },
        kubus: { naam: 'Blauwe kubus', serie: 'Marvel', zin: 'Niet aankomen. Oké, één keer dan.', klank: 'glas', dichtheid: 1.6, wrijving: 0.5, stuit: 0.25,
          romp: [[12, 24], [20, 15], [53, 15], [53, 48], [45, 57], [12, 57]],
          svg: n => `<defs><radialGradient id="kb-g${n}"><stop offset="0" stop-color="#9FE8FF" stop-opacity=".55"/><stop offset="1" stop-color="#9FE8FF" stop-opacity="0"/></radialGradient></defs>
            <circle class="rm-gloed" cx="32" cy="36" r="31" fill="url(#kb-g${n})"/>
            <path d="M12 24l8-9h33l-8 9z" fill="#B7F0FF" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M45 24l8-9v33l-8 9z" fill="#1F7FC4" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <rect x="12" y="24" width="33" height="33" fill="#3FA9E6" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <rect x="16.5" y="28.5" width="24" height="24" rx="2" fill="none" stroke="#9BE3FF" stroke-width="1.6" opacity=".9"/>
            <path d="M22 46c3-7 6-11 13-14M20 37c5-1 8 2 11 6M33 47c1-4 4-6 8-7" fill="none" stroke="#E4FBFF" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
            <circle cx="28.5" cy="40.5" r="3.2" fill="#E4FBFF"/>
            <path d="M17 21.5l6-6.5h10" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M49 25v16" stroke="#58B9EE" stroke-width="1.5" stroke-linecap="round"/>
            ${[[7, 16], [58, 10], [59, 54], [5, 50]].map(p => `<path class="rm-gloed" d="M${p[0]} ${p[1] - 3}v6M${p[0] - 3} ${p[1]}h6" stroke="#58B9EE" stroke-width="1.5" stroke-linecap="round"/>`).join('')}` },
        stenen: { naam: 'Zes steentjes', serie: 'Marvel', zin: 'Zes steentjes. Eén knip.', klank: 'hout', dichtheid: 1.1, wrijving: 0.7, stuit: 0.15,
          romp: [[7, 36], [14, 28], [50, 28], [57, 36], [53, 50], [41, 60], [23, 60], [11, 50]],
          svg: n => `<ellipse cx="32" cy="36" rx="25" ry="7.5" fill="#4E2F19" stroke="${I}" stroke-width="2.4"/>
            ${steen(21, 34.5, '#3DBA6A', 0)}${steen(32, 33, '#8E5BD6', 1)}${steen(43, 34.5, '#F2C94C', 2)}${steen(16, 40.5, '#3F7FE0', 3)}${steen(32, 41.5, '#E0384A', 4)}${steen(48, 40.5, '#F08A2C', 5)}
            <path d="M7 36A25 7.5 0 0 0 57 36C57 47 46 55 32 55S7 47 7 36z" fill="#8A5B34" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M9.5 38.5A25 7.5 0 0 0 54.5 38.5" fill="none" stroke="#C08B55" stroke-width="2"/>
            <path d="M13 46c5 4 12 6 19 6M18 49.5c4 2 8 3 13 3" fill="none" stroke="#6B4426" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M12 42c1 3 3 5 5 6.5" fill="none" stroke="#B07A4A" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M24 54.5h16l2 5.5H22z" fill="#6B4426" stroke="${I}" stroke-width="2.2" stroke-linejoin="round"/>` },
        // ================= Back to the Future
        foto: { naam: 'Familiefoto', serie: 'Back to the Future', zin: 'Een familiefoto. Hij wordt wel steeds vager.', klank: 'hout', dichtheid: 0.7, wrijving: 0.6, stuit: 0.2,
          romp: [[12, 5], [52, 5], [52, 59], [12, 59]],
          svg: n => `<rect x="12" y="5" width="40" height="54" rx="2" fill="#B9834F" stroke="${I}" stroke-width="2.6"/>
            <path d="M12 5l5 5h30l5-5M12 59l5-5h30l5 5" fill="none" stroke="#8E5E36" stroke-width="1.5"/>
            <rect x="17" y="10" width="30" height="44" fill="#FBF6E9" stroke="${I}" stroke-width="1.8"/>
            <rect x="20" y="13" width="24" height="29" fill="#9CC4DE" stroke="${I}" stroke-width="1.4"/>
            <path d="M20 34c6-2 17-2 24 0v8H20z" fill="#86B06A"/>
            <path d="M33 34v-6l3-3 3 3v6" fill="#D9C8A8" stroke="${I}" stroke-width=".9"/>
            ${[[25, '#5A3820', '#C8323C', 0], [31.5, '#E9B949', '#2F6FB5', -1.5], [38, '#2B2733', '#E8833A', 0]].map((f, i) => `<g class="rm-kind" style="--i:${i}"><circle cx="${f[0]}" cy="${29 + f[3]}" r="2.6" fill="#F2C9A0" stroke="${I}" stroke-width="1"/><path d="M${f[0] - 2.8} ${28 + f[3]}a2.8 2.8 0 0 1 5.6 0" fill="${f[1]}" stroke="${I}" stroke-width="1"/><path d="M${f[0] - 3} ${39}v-4.5a3 3 0 0 1 6 0V${39}z" fill="${f[2]}" stroke="${I}" stroke-width="1" transform="translate(0 ${f[3]})"/></g>`).join('')}
            <path d="M21 48h12M21 51h8" stroke="#C9BFAE" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M20 13l6 0" stroke="#FFFFFF" stroke-width="1.2" opacity=".7"/>` },
        klok: { naam: 'Klokje op 10:04', serie: 'Back to the Future', zin: 'Hij staat stil sinds de bliksem insloeg.', klank: 'hout', dichtheid: 1.1, wrijving: 0.6, stuit: 0.15,
          romp: [[12, 28], [18, 14], [32, 8], [46, 14], [52, 28], [53, 60], [11, 60]],
          svg: n => `<path d="M12 58V28a20 20 0 0 1 40 0v30z" fill="#7A4E2D" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M16 54V28a16 16 0 0 1 32 0v26" fill="none" stroke="#5A3820" stroke-width="1.6"/>
            <circle cx="32" cy="28" r="14" fill="#E2C277" stroke="${I}" stroke-width="2"/>
            <circle cx="32" cy="28" r="11.5" fill="#FBF6E9" stroke="${I}" stroke-width="1.4"/>
            ${Array.from({ length: 12 }, (_, i) => { const a = pol(32, 28, i % 3 ? 9.8 : 8.6, i * 30), b = pol(32, 28, 10.8, i * 30); return `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${I}" stroke-width="${i % 3 ? 1 : 1.8}" stroke-linecap="round"/>`; }).join('')}
            <g class="rm-uur" style="transform-origin:32px 28px;transform:rotate(302deg)"><path d="M32 29v-6.5" stroke="${I}" stroke-width="2.4" stroke-linecap="round"/></g>
            <g class="rm-min" style="transform-origin:32px 28px;transform:rotate(24deg)"><path d="M32 29.5v-9.5" stroke="${I}" stroke-width="1.6" stroke-linecap="round"/></g>
            <circle cx="32" cy="28" r="1.6" fill="#C8323C"/>
            <rect x="25.5" y="44.5" width="13" height="10" rx="2" fill="#2E1A10" stroke="${I}" stroke-width="1.8"/>
            <path d="M32 44.5v5" stroke="#E2C277" stroke-width="1.2"/><circle cx="32" cy="51" r="2.2" fill="#E2C277" stroke="${I}" stroke-width="1"/>
            <path d="M10 58h44v2.5H10z" fill="#5A3820" stroke="${I}" stroke-width="2" stroke-linejoin="round"/>
            <path d="M17.5 21a16 16 0 0 1 9-8" fill="none" stroke="#A5754A" stroke-width="1.8" stroke-linecap="round"/>
            <path class="rm-flitsje" d="M46 5l-5 8h4l-3 7 7-9h-4l3-6z" fill="#FFE76A" stroke="${I}" stroke-width="1.4" stroke-linejoin="round"/>` },
        meter: { naam: 'Snelheidsmeter', serie: 'Back to the Future', zin: 'Bij 88 gebeurt er iets.', klank: 'metaal', dichtheid: 1.4, wrijving: 0.6, stuit: 0.2,
          romp: [[10, 28], [17, 12], [32, 6], [47, 12], [54, 28], [47, 44], [43, 60], [21, 60], [17, 44]],
          svg: n => `<path d="M24 47h16l4 12H20z" fill="#3B3F48" stroke="${I}" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M17 59h30" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
            <circle cx="32" cy="28" r="22" fill="#B8C0CA" stroke="${I}" stroke-width="2.6"/>
            <circle cx="32" cy="28" r="18" fill="#17191E" stroke="${I}" stroke-width="1.6"/>
            <path d="M16 18a22 22 0 0 1 12-9" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".8"/>
            ${Array.from({ length: 11 }, (_, i) => { const g = -125 + i * 25, a = pol(32, 28, i % 2 ? 14.2 : 13, g), b = pol(32, 28, 16, g); return `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${i > 8 ? '#E8414E' : '#F6F2EA'}" stroke-width="${i % 2 ? 1.2 : 2}" stroke-linecap="round"/>`; }).join('')}
            <path d="M${pol(32, 28, 15.5, 100).join(' ')}A15.5 15.5 0 0 1 ${pol(32, 28, 15.5, 125).join(' ')}" fill="none" stroke="#E8414E" stroke-width="2.4"/>
            <g class="rm-naald" style="transform-origin:32px 28px;transform:rotate(-110deg)"><path d="M32 30.5V15" stroke="#F08A2C" stroke-width="2.2" stroke-linecap="round"/></g>
            <circle cx="32" cy="28" r="2.6" fill="#F6F2EA" stroke="${I}" stroke-width="1.2"/>
            <rect x="25" y="35" width="14" height="7.5" rx="1.5" fill="#3A0E12" stroke="#E8414E" stroke-width="1.2"/>
            <text x="32" y="41.3" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-weight="700" font-size="6.5" fill="#FF6B6B">88</text>` },
        // ================= Severance
        computer: { naam: 'Oude computer', serie: 'Severance', zin: 'De cijfers voelen eng. Niemand weet waarom.', klank: 'plastic', dichtheid: 1.2, wrijving: 0.7, stuit: 0.15,
          romp: [[8, 8], [56, 8], [56, 44], [60, 52], [60, 59], [4, 59], [4, 52], [8, 44]],
          svg: n => `<rect x="8" y="5" width="48" height="40" rx="6" fill="#D3DCCB" stroke="${I}" stroke-width="2.6"/>
            <path d="M11 41h42" stroke="#B8C2B0" stroke-width="2" stroke-linecap="round"/>
            <rect x="13" y="10" width="38" height="27" rx="4" fill="#0D2633" stroke="${I}" stroke-width="2"/>
            <g class="rm-cijfers" font-family="ui-monospace,Menlo,monospace" font-weight="700" font-size="4.6" fill="#7FE0F0">${['5 3 8 1 6 2', '9 0 4 7 2 8', '1 6 2 9 8 5', '4 8 7 3 5 0'].map((r, i) => `<text x="32" y="${16.5 + i * 5.6}" text-anchor="middle" letter-spacing=".25">${r}</text>`).join('')}</g>
            <rect x="23.5" y="19" width="12" height="11" rx="1.5" fill="none" stroke="#FFE76A" stroke-width="1" stroke-dasharray="1.6 1.2"/>
            <path d="M15.5 13c3-1 6-1.5 9-1.5" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
            <circle cx="50" cy="41" r="1.5" fill="#7BE07B" stroke="${I}" stroke-width=".8"/>
            <path d="M8 46h48l4 6v7H4v-7z" fill="#BFC9B6" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M10 51h44M9 55h46" stroke="#93A08B" stroke-width="1.6" stroke-dasharray="3 1.6"/>` },
        wafel: { naam: 'Wafel', serie: 'Severance', zin: 'Wafelfeest! Voor het beste team van de verdieping.', klank: 'plof', dichtheid: 0.8, wrijving: 0.7, stuit: 0.1,
          romp: [[6, 47], [12, 39], [32, 34], [52, 39], [58, 47], [56, 58], [8, 58]],
          svg: n => `<defs><clipPath id="wf-c${n}"><ellipse cx="32" cy="43" rx="20.5" ry="9.5"/></clipPath><mask id="wf-m${n}"><rect x="0" y="0" width="64" height="64" fill="#FFFFFF"/>${[[50, 39], [53.5, 45], [47.5, 50]].map((b, i) => `<circle class="rm-hap rm-hap${i}" cx="${b[0]}" cy="${b[1]}" r="0" fill="#000000"/>`).join('')}</mask></defs>
            <ellipse cx="32" cy="54" rx="26" ry="5" fill="#FFFFFF" stroke="${I}" stroke-width="2.4"/>
            <ellipse cx="32" cy="53.2" rx="17" ry="2.6" fill="none" stroke="#DDD6CA" stroke-width="1.4"/>
            <g mask="url(#wf-m${n})"><ellipse cx="32" cy="46.5" rx="21.5" ry="9.5" fill="#B9782A" stroke="${I}" stroke-width="2.4"/>
            <ellipse cx="32" cy="43" rx="21.5" ry="9.5" fill="#E2A443" stroke="${I}" stroke-width="2.4"/>
            <g clip-path="url(#wf-c${n})" fill="#C2832F">${[0, 1, 2, 3, 4, 5].map(i => [0, 1, 2, 3].map(j => `<rect x="${12.5 + i * 7}" y="${35 + j * 4.3}" width="4.6" height="2.6" rx=".8"/>`).join('')).join('')}</g>
            <path d="M22 41.5l13-4 6 2.5-13 4z" fill="#FFF0A3" stroke="${I}" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M17 44c5 3 10 3 14 1s9-3 14-1" fill="none" stroke="#9A5418" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>
            <path d="M18 38.5c4-2 8-3 12-3" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity=".55"/></g>` },
        vingerval: { naam: 'Vingerval', serie: 'Severance', zin: 'Een cadeautje van de baas. Hoera.', klank: 'plastic', dichtheid: 0.5, wrijving: 0.8, stuit: 0.3,
          romp: [[4, 37], [8, 30], [56, 30], [60, 37], [60, 50], [56, 57], [8, 57], [4, 50]],
          svg: n => `<defs><clipPath id="vv-c${n}"><rect x="5" y="31" width="54" height="25" rx="12.5"/></clipPath></defs>
            <rect x="5" y="31" width="54" height="25" rx="12.5" fill="#E9C27A"/>
            <g clip-path="url(#vv-c${n})" stroke-width="3.2">${Array.from({ length: 12 }, (_, i) => `<path d="M${-6 + i * 7} 58l15-29" stroke="${i % 2 ? '#C8323C' : '#2E8B62'}"/><path d="M${-6 + i * 7} 29l15 29" stroke="#F6E2B3"/>`).join('')}
            <rect x="0" y="31" width="64" height="7" fill="#FFFFFF" opacity=".28"/><rect x="0" y="49" width="64" height="7" fill="#231A26" opacity=".14"/></g>
            <rect x="5" y="31" width="54" height="25" rx="12.5" fill="none" stroke="${I}" stroke-width="2.6"/>
            <ellipse cx="9.5" cy="43.5" rx="3" ry="9" fill="#8A5B34" stroke="${I}" stroke-width="1.8"/>
            <ellipse cx="54.5" cy="43.5" rx="3" ry="9" fill="#8A5B34" stroke="${I}" stroke-width="1.8"/>
            <ellipse cx="9.5" cy="43.5" rx="1.2" ry="5" fill="#4E2F19"/><ellipse cx="54.5" cy="43.5" rx="1.2" ry="5" fill="#4E2F19"/>` },
        // ================= Ted Lasso
        bordje: { naam: 'Bordje GELOOF', serie: 'Ted Lasso', zin: 'Hangt boven de deur van de kleedkamer.', klank: 'hout', dichtheid: 0.7, wrijving: 0.7, stuit: 0.15,
          romp: [[8, 10], [56, 10], [56, 46], [52, 60], [12, 60], [8, 46]],
          svg: n => { const bord = `<rect x="8" y="12" width="48" height="29" rx="1" fill="#F6D44A" stroke="${I}" stroke-width="2.4"/><path d="M10 14l44 0" stroke="#FFF2A8" stroke-width="1.4" opacity=".8"/><text x="32" y="31.5" text-anchor="middle" font-family="'Bricolage Grotesque',system-ui,sans-serif" font-weight="800" font-size="11.5" textLength="38" lengthAdjust="spacingAndGlyphs" fill="#2F5FA8">GELOOF</text><path d="M14 36c8 1.5 24 1.5 36 0" fill="none" stroke="#2F5FA8" stroke-width="1.6" stroke-linecap="round"/>`;
            return `<defs><clipPath id="bj-l${n}"><path d="M0 0H32L30 8 33 15 30 23 32 30 30 37 32 44V64H0z"/></clipPath><clipPath id="bj-r${n}"><path d="M64 0H32L30 8 33 15 30 23 32 30 30 37 32 44V64H64z"/></clipPath></defs>
            <path d="M20 40L14 60M44 40l6 20" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M20 40L14 60M44 40l6 20" stroke="#A5754A" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M32 8v-3" stroke="${I}" stroke-width="3" stroke-linecap="round"/>
            <g class="rm-helft rm-links" clip-path="url(#bj-l${n})">${bord}</g><g class="rm-helft rm-rechts" clip-path="url(#bj-r${n})">${bord}</g>
            <rect class="rm-plakker" x="28.5" y="19" width="7" height="17" rx="1" fill="#E8E2D6" fill-opacity=".5" stroke="${I}" stroke-width="1.2" opacity="0"/>
            <rect x="9" y="40.5" width="46" height="5" rx="1.5" fill="#B9834F" stroke="${I}" stroke-width="2.2"/>
            <rect x="4" y="9.5" width="11" height="5.5" rx="1" fill="#E8E2D6" fill-opacity=".9" stroke="${I}" stroke-width="1.2" transform="rotate(-28 9.5 12)"/>
            <rect x="49" y="9.5" width="11" height="5.5" rx="1" fill="#E8E2D6" fill-opacity=".9" stroke="${I}" stroke-width="1.2" transform="rotate(28 54.5 12)"/>`; } },
        koekjes: { naam: 'Koekjes voor de baas', serie: 'Ted Lasso', zin: 'Elke ochtend vers, voor de baas.', klank: 'plastic', dichtheid: 0.7, wrijving: 0.7, stuit: 0.15,
          romp: [[8, 34], [12, 10], [52, 10], [56, 34], [56, 58], [8, 58]],
          svg: n => `<g class="rm-deksel" style="transform-origin:32px 28px"><path d="M13 28l-1-18h40l-1 18z" fill="#F9CFDE" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 25l-.6-12h33.2l-.6 12" fill="none" stroke="#F0A9C4" stroke-width="1.5"/></g>
            <path d="M8 34l5-6h38l5 6z" fill="#F7E9DE" stroke="${I}" stroke-width="2.2" stroke-linejoin="round"/>
            ${[15, 22, 29, 36, 43].map((x, i) => `<rect x="${x}" y="${21 + (i % 2)}" width="6.5" height="14" rx="1.5" fill="#E9C27A" stroke="${I}" stroke-width="1.5"/><circle cx="${x + 2}" cy="${25 + (i % 2)}" r=".7" fill="#B9853F"/><circle cx="${x + 4.5}" cy="${29 + (i % 2)}" r=".7" fill="#B9853F"/>`).join('')}
            <rect x="8" y="34" width="48" height="24" rx="2.5" fill="#F6B9CF" stroke="${I}" stroke-width="2.6"/>
            <path d="M8 34l-4 6h8M56 34l4 6h-8" fill="#F9CFDE" stroke="${I}" stroke-width="1.8" stroke-linejoin="round"/>
            <rect x="21" y="40" width="22" height="12" rx="2" fill="#FFFFFF" stroke="${I}" stroke-width="1.6"/>
            <path d="M25 44h14M25 47.5h9" stroke="#E894B4" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M11 38v16" stroke="#F9D4E1" stroke-width="2" stroke-linecap="round"/>` },
        // ================= Dexter
        donutdoos: { naam: 'Doos donuts', serie: 'Dexter', zin: 'Hij neemt elke vrijdag donuts mee.', klank: 'plastic', dichtheid: 0.6, wrijving: 0.7, stuit: 0.15,
          romp: [[6, 36], [14, 8], [50, 8], [58, 36], [58, 58], [6, 58]],
          svg: n => `<path d="M12 28l2-20h36l2 20z" fill="#F6C3D6" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M16 12h32M15.5 17h33" stroke="#EE9DBD" stroke-width="2"/>
            <path d="M6 36l6-8h40l6 8z" fill="#EADBC8" stroke="${I}" stroke-width="2.2" stroke-linejoin="round"/>
            ${[[18, '#F28DB4'], [32, '#6B3A26'], [46, '#FFF3D6']].map((d, i) => `<g class="rm-donut${i === 1 ? ' rm-wip' : ''}"><ellipse cx="${d[0]}" cy="33" rx="7.5" ry="4.4" fill="#D49A5E" stroke="${I}" stroke-width="1.6"/><ellipse cx="${d[0]}" cy="32.2" rx="6" ry="3.2" fill="${d[1]}" stroke="${I}" stroke-width="1"/><ellipse cx="${d[0]}" cy="32.4" rx="2" ry="1.1" fill="#5A3820"/>${d[1] === '#F28DB4' ? `<path d="M${d[0] - 3.5} 31h1.5M${d[0] + 2} 30.5h1.5M${d[0] - 1} 34h1.5" stroke="#FFE76A" stroke-width="1" stroke-linecap="round"/>` : ''}</g>`).join('')}
            <rect x="6" y="36" width="52" height="22" rx="2.5" fill="#FFFFFF" stroke="${I}" stroke-width="2.6"/>
            <path d="M6 42.5h52M6 47h52" stroke="#E8577A" stroke-width="2.4"/>
            <circle cx="47" cy="52.5" r="3.2" fill="#FFE76A" stroke="${I}" stroke-width="1.4"/>
            <path d="M10 53h20" stroke="#F3D7E1" stroke-width="1.8" stroke-linecap="round"/>` },
        glaasjes: { naam: 'Kistje met glaasjes', serie: 'Dexter', zin: 'Gewoon een hobby. Echt.', klank: 'hout', dichtheid: 1.0, wrijving: 0.7, stuit: 0.15,
          romp: [[8, 36], [14, 8], [50, 8], [56, 36], [56, 58], [8, 58]],
          svg: n => `<path d="M12 30l2-22h36l2 22z" fill="#6E3B2A" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M16 27l1.6-15.5h28.8L48 27z" fill="#8E1F2A" stroke="#4E2A1D" stroke-width="1.4"/>
            <path d="M19 15c4-1 9-1 13-1" stroke="#B8424C" stroke-width="1.6" stroke-linecap="round"/>
            <path d="M8 36l4-6h40l4 6z" fill="#2E170F" stroke="${I}" stroke-width="2.2" stroke-linejoin="round"/>
            ${[16, 23.5, 31, 38.5, 46].map((x, i) => `<g class="rm-glas${i === 2 ? ' rm-wip' : ''}"><rect x="${x - 2.8}" y="${i === 2 ? 17 : 19 + (i % 2) * 1.5}" width="5.6" height="22" rx=".8" fill="#DCEFF6" stroke="${I}" stroke-width="1.3"/><rect x="${x - 2.8}" y="${i === 2 ? 17 : 19 + (i % 2) * 1.5}" width="5.6" height="4" fill="#FFFFFF" stroke="${I}" stroke-width="1"/><circle cx="${x}" cy="${(i === 2 ? 17 : 19 + (i % 2) * 1.5) + 8.5}" r="1.6" fill="#C8323C"/></g>`).join('')}
            <rect x="8" y="36" width="48" height="22" rx="2" fill="#7A3E2C" stroke="${I}" stroke-width="2.6"/>
            <path d="M11 43c9-1.5 22-1.5 42 0M11 51c12 1 25 1 42-1" fill="none" stroke="#5E2E20" stroke-width="1.3" stroke-linecap="round"/>
            <rect x="28" y="39" width="8" height="8" rx="1.5" fill="#D9AE5B" stroke="${I}" stroke-width="1.5"/><path d="M32 41.5v3" stroke="${I}" stroke-width="1.4" stroke-linecap="round"/>
            ${[[8, 36], [52, 36], [8, 54], [52, 54]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="4" height="4" rx=".6" fill="#D9AE5B" stroke="${I}" stroke-width="1"/>`).join('')}` },
        // ================= Hannibal
        kopje: { naam: 'Theekopje', serie: 'Hannibal', zin: 'Een mooi kopje. Laat het niet vallen.', klank: 'glas', dichtheid: 0.9, wrijving: 0.6, stuit: 0.2,
          romp: [[8, 26], [48, 22], [58, 30], [57, 46], [56, 59], [4, 59], [4, 52]],
          svg: n => `<path class="rm-damp rm-gloed" d="M24 18c-3-4 3-6 0-10M33 17c-3-4 3-6 0-10" fill="none" stroke="#C9C3B8" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
            <ellipse cx="30" cy="55" rx="26" ry="5" fill="#FFFFFF" stroke="${I}" stroke-width="2.4"/>
            <ellipse cx="30" cy="54" rx="14" ry="2.4" fill="none" stroke="#3F6FB0" stroke-width="1.2"/>
            <path d="M46 29c8-2 11 3 10 7.5s-6.5 7.5-12 6.5" fill="none" stroke="${I}" stroke-width="6.2" stroke-linecap="round"/>
            <path d="M46 29c8-2 11 3 10 7.5s-6.5 7.5-12 6.5" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M10 25h40c0 15-7 27-20 27S10 40 10 25z" fill="#FFFFFF" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/>
            <ellipse cx="30" cy="25" rx="20" ry="4.6" fill="#8B5A2B" stroke="${I}" stroke-width="2.2"/>
            <ellipse cx="30" cy="25" rx="20" ry="4.6" fill="none" stroke="#E2C277" stroke-width="1.2"/>
            <path d="M15.5 33c3 1 4 4 7 3M28 40c2-2 5-1 6-3M38.5 32c1 2 3 3 4.5 2" fill="none" stroke="#3F6FB0" stroke-width="1.6" stroke-linecap="round"/>
            ${[[19, 35.5, 1.6], [32, 41, 1.6], [43, 34.5, 1.4], [24, 44, 1.1], [37, 46, 1.1]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#3F6FB0"/>`).join('')}
            <path d="M13.5 31c1 4 2.5 8 5 10.5" fill="none" stroke="#ECE7DE" stroke-width="2" stroke-linecap="round"/><path class="rm-barst rm-gloed" d="M27 29.5l3 5-4 4.5 3.5 4-2 6M30 34.5l5 1.5 2 4.5M26 39l-5 1" fill="none" stroke="${I}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
            <path d="M46 53l11-6" stroke="${I}" stroke-width="3.6" stroke-linecap="round"/><path d="M46 53l11-6" stroke="#C9CED6" stroke-width="1.6" stroke-linecap="round"/>` },
        hert: { naam: 'Zwart hertje', serie: 'Hannibal', zin: 'Het kijkt je aan. Altijd.', klank: 'hout', dichtheid: 1.2, wrijving: 0.7, stuit: 0.15,
          romp: [[10, 52], [26, 26], [36, 4], [58, 8], [58, 30], [54, 60], [10, 60]],
          svg: n => `<path d="M40 22c-5-5-5-11-2-16M39.5 13.5c3-1.5 5-4 5-7.5M38.5 17c-3-.5-5.5-2.5-6.5-5.5M44 21.5c3-5 7-8 12.5-9M50.5 14.5c1-3 .5-6-1.5-8.5M51.5 15c3 0 5.5-1 7-3.5M55.5 13c1.5 1 2.5 2.5 2.5 4.5" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>
            <path d="M40 22c-5-5-5-11-2-16M39.5 13.5c3-1.5 5-4 5-7.5M38.5 17c-3-.5-5.5-2.5-6.5-5.5M44 21.5c3-5 7-8 12.5-9M50.5 14.5c1-3 .5-6-1.5-8.5M51.5 15c3 0 5.5-1 7-3.5M55.5 13c1.5 1 2.5 2.5 2.5 4.5" fill="none" stroke="#5E5670" stroke-width="1.6" stroke-linecap="round"/>
            <path d="M17 36c1-6 8-8.5 16-8.5 3.5 0 5.5-1.5 6.5-4.5l3-3.5c2.5 0 4.5 1 5.5 3.5l-2 2.5c-1 3-3 5-4.2 7.5 1 4.5 0 8.5-3 10.5V53h-3.3V44c-3.8.8-7.6.8-11.4 0v9h-3.3v-9.5C18.5 42 17 39.5 17 36z" fill="#3A3444" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><path d="M19.5 33.5c2-3.5 7-5 13.5-5 4 0 6.3-1.6 7.4-4.6l2.2-2.6" fill="none" stroke="#7A7190" stroke-width="1.2" stroke-linecap="round"/>
            <path d="M17.5 37c-2.5 0-4-1.5-4-4" fill="none" stroke="#3A3444" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M22 33c2-1.5 4-2 6-2M23 37.5c2.5-1 5-1.5 7.5-1.5M30 33.5c2-1 4-1.2 6-1" fill="none" stroke="#5E5670" stroke-width="1.3" stroke-linecap="round"/>
            <circle cx="45" cy="23.5" r="1.1" fill="#F6F2EA"/><circle class="rm-oog rm-gloed" cx="45" cy="23.5" r="1.9" fill="#FF4A55" opacity="0"/>
            <rect x="10" y="53" width="44" height="7" rx="2" fill="#7A4E2D" stroke="${I}" stroke-width="2.4"/>
            <rect x="26" y="55" width="12" height="3" rx=".8" fill="#D9AE5B" stroke="${I}" stroke-width=".9"/>` },
      };
      return K;
    })();
    const KAST_RIJ = [['hamer', 'kubus', 'stenen'], ['klok', 'foto', 'meter'], ['computer', 'wafel', 'vingerval'], ['bordje', 'koekjes', 'donutdoos'], ['glaasjes', 'kopje', 'hert']];
    const KAST_ALLES = [].concat.apply([], KAST_RIJ);
    // wat er in de vakjes van de kast staat: de knipoogjes, en daarachter wat je met de feestdagen kreeg (RM.feestRommels)
    const KAST_VAK = KAST_ALLES.slice();
    // een bolle vorm iets groter maken (voor waar je hem kunt pakken)
    function uitzet(romp, d) {
      let cx = 0, cy = 0; romp.forEach(p => { cx += p[0]; cy += p[1]; }); cx /= romp.length; cy /= romp.length;
      return romp.map(p => { const dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy) || 1; return (p[0] + dx / l * d).toFixed(1) + ',' + (p[1] + dy / l * d).toFixed(1); }).join(' ');
    }
    const zonderDefs = s => s.replace(/<defs>[\s\S]*?<\/defs>/g, '').replace(/ (clip-path|mask)="url\(#[^)]*\)"/g, '');
    KAST_ALLES.forEach(id => {
      const k = KNIPOOG[id];
      DEF[id] = { naam: k.naam, serie: k.serie, zin: k.zin, klank: k.klank, knipoog: true, vorm: () => Fysica.poly(pk(k.romp)), dichtheid: k.dichtheid, wrijving: k.wrijving, stuit: k.stuit,
        teken: k.svg, schVan: n => zonderDefs(k.svg(n + 's')),
        hit: `<polygon class="hit fijn" points="${uitzet(k.romp, 2.5)}"/><polygon class="hit grof" points="${uitzet(k.romp, 7)}"/>`,
        label: `${k.naam}, uit ${k.serie}. ${k.zin} Tik voor een verrassing, sleep om te verplaatsen.` };
    });

    const wereld = new Fysica.Wereld({ g: 2600 });
    let laag = null, lijnen = null, docB = 0, docH = 0, vloerY = 0;
    const rommels = [];
    const tel = {};

    // ---------- geluid (Web Audio; pas na de eerste aanraking, nooit bij het openen)
    const Klank = (function () {
      let ctx = null, hoofd = null, ruis = null, aan = opslag.g !== 0;
      const laatst = {}, lussen = {};
      function start() {
        if (!aan) return;
        if (ctx) { if (ctx.state === 'suspended') { try { ctx.resume().catch(() => {}); } catch (e) {} } return; }
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        try { ctx = new AC(); if (ctx.resume) ctx.resume().catch(() => {}); } catch (e) { ctx = null; return; }
        hoofd = ctx.createGain(); hoofd.gain.value = 0.5; hoofd.connect(ctx.destination);
        const n = ctx.sampleRate, buf = ctx.createBuffer(1, n, n), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        ruis = buf;
      }
      const klaar = () => ctx && aan && ctx.state === 'running';
      function env(g, t, piek, duur) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, piek), t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + duur); }
      function toon(f, piek, duur, type, eind, na) { const t = ctx.currentTime + (na || 0), o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (eind) o.frequency.exponentialRampToValueAtTime(eind, t + duur); env(g, t, piek, duur); o.connect(g); g.connect(hoofd); o.start(t); o.stop(t + duur + 0.03); }
      function sis(f, q, piek, duur, soort) { const t = ctx.currentTime, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruis; s.playbackRate.value = 0.8 + Math.random() * 0.4; fl.type = soort || 'bandpass'; fl.frequency.value = f; fl.Q.value = q; env(g, t, piek, duur); s.connect(fl); fl.connect(g); g.connect(hoofd); s.start(t, Math.random() * 0.5); s.stop(t + duur + 0.03); }
      function tik(soort, sterkte, wie) {
        if (!klaar()) return;
        const nu = ctx.currentTime, k = wie || soort; if (laatst[k] && nu - laatst[k] < 0.045) return; laatst[k] = nu;
        const v = Math.min(1, sterkte / 1100), r = 0.92 + Math.random() * 0.16;
        if (v < 0.03) return;
        if (soort === 'glas') { toon(2650 * r, 0.3 * v, 0.11); toon(2650 * r * 2.76, 0.11 * v, 0.06); }
        else if (soort === 'plastic') { sis(2300 * r, 1.4, 0.45 * v, 0.04); toon(1150 * r, 0.11 * v, 0.03, 'triangle'); }
        else if (soort === 'hout') { sis(950 * r, 1.8, 0.42 * v, 0.055); toon(420 * r, 0.13 * v, 0.045, 'triangle'); }
        else if (soort === 'metaal') { toon(3300 * r, 0.16 * v, 0.07); toon(5100 * r, 0.07 * v, 0.05); sis(6500, 1, 0.12 * v, 0.03, 'highpass'); }
        else if (soort === 'plof') { toon(170 * r, 0.28 * v, 0.1, 'sine', 80); sis(500, 0.7, 0.16 * v, 0.06, 'lowpass'); }
        else if (soort === 'gooi') toon(620 * r, 0.06, 0.08, 'sine', 1300);
        else if (soort === 'boing') toon(180 * (wie || 1), 0.16 * Math.max(0.4, v), 0.22, 'triangle', 420 * (wie || 1));
        else if (soort === 'fonkel') [1568, 2093, 2637, 3136].forEach((f, i) => toon(f * r, 0.05, 0.16, 'sine', 0, i * 0.055));
        else if (soort === 'krabbel') sis(3200, 0.9, 0.05, 0.05);
        else if (soort === 'donder') { sis(160, 0.6, 0.55 * v, 0.75, 'lowpass'); toon(68, 0.22 * v, 0.6, 'sine', 38); }
        else if (soort === 'knip') { sis(3600, 2.5, 0.6 * v, 0.035); toon(1700, 0.06 * v, 0.03, 'square'); }
        else if (soort === 'zap') { toon(320, 0.07, 0.28, 'sawtooth', 1900); toon(1500, 0.05, 0.22, 'sine', 420); }
        else if (soort === 'zoef') toon(140, 0.06, 1.0, 'sawtooth', 1300);
        else if (soort === 'knal') { sis(420, 0.5, 0.7 * v, 0.4, 'lowpass'); toon(95, 0.28 * v, 0.32, 'sine', 40); }
        else if (soort === 'klik') sis(5200, 4, 0.3 * v, 0.016);
        else if (soort === 'hap') { sis(1500, 0.8, 0.5 * v, 0.09); sis(800, 1.2, 0.32 * v, 0.07); }
        else if (soort === 'scheur') { sis(2300, 0.6, 0.45 * v, 0.28); sis(1200, 0.8, 0.25 * v, 0.2); }
        else if (soort === 'plak') sis(1100, 1, 0.3 * v, 0.14);
        else if (soort === 'tink') { toon(3150 * r, 0.14 * v, 0.4); toon(4700 * r, 0.05 * v, 0.28); }
        else if (soort === 'ding') { toon(1320, 0.09, 0.45); toon(1980, 0.04, 0.55, 'sine', 0, 0.02); }
        else if (soort === 'brom') toon(92, 0.16 * v, 0.9, 'triangle', 62);
      }
      // aanhoudend: het krassen van het potlood en het rollen van de knikker
      function lus(naam, maak) { if (!lussen[naam]) lussen[naam] = maak(); return lussen[naam]; }
      function ruisLus(f, q, typ) { const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruis; s.loop = true; fl.type = typ; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0.0001; s.connect(fl); fl.connect(g); g.connect(hoofd); s.start(); return { g, fl }; }
      function zet(naam, gain, maak, f) {
        if (!ctx) return;
        const l = lussen[naam] || (gain > 0.001 && klaar() ? lus(naam, maak) : null); if (!l) return;
        l.g.gain.setTargetAtTime(klaar() ? Math.max(0.0001, gain) : 0.0001, ctx.currentTime, 0.04);
        if (f && l.o) l.o.frequency.setTargetAtTime(f, ctx.currentTime, 0.05);
      }
      return {
        start, tik,
        krassen: v => zet('kras', Math.min(0.12, v / 2500 * 0.12), () => ruisLus(3400, 0.7, 'bandpass')),
        rollen: v => zet('rol', v > 25 ? Math.min(0.2, v / 900 * 0.2) : 0, () => ruisLus(320, 0.6, 'lowpass')),
        get aan() { return aan; },
        zetAan(b) { aan = b; if (b) start(); else if (ctx) Object.keys(lussen).forEach(k => { lussen[k].g.gain.value = 0.0001; }); }
      };
    })();
    let trilKlok = 0;
    function tril(ms) { const nu = performance.now(); if (nu - trilKlok < 120) return; trilKlok = nu; try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(ms); } catch (e) {} }

    // ---------- een rommeltje maken
    function maak(soort, plek, nr) {
      const d = DEF[soort], el = document.createElement('button'), n = rommels.length;
      el.type = 'button'; el.className = 'tg-rommel' + (d.knipoog ? ' rm-knipoog' : ''); el.dataset.rommel = soort; el.setAttribute('aria-label', d.label);
      el.innerHTML = `<span class="rm-sch${d.knipoog ? ' rm-vol' : ''}" aria-hidden="true"><svg viewBox="0 0 64 64">${d.knipoog ? d.schVan(n) : d.sch}</svg></span><span class="rm-draai" aria-hidden="true"><svg viewBox="0 0 64 64"><g class="tek">${d.teken(n)}</g>${d.hit}</svg></span>` + (d.glans ? `<span class="rm-glans" aria-hidden="true"><svg viewBox="0 0 64 64">${d.glans(n)}</svg></span>` : '');
      laag.appendChild(el);
      const b = wereld.lichaam({ vorm: d.vorm(), dichtheid: d.dichtheid, wrijving: d.wrijving, stuit: d.stuit, rol: d.rol, dempA: d.dempA, vlak: d.vlak, soort, x: -300, y: -300, slaap: true });
      const r = { id: soort + nr, soort, plek, d, el, b, sch: el.querySelector('.rm-sch'), draai: el.querySelector('.rm-draai'), lift: 0, liftDoel: 0, face: 5, draaiSom: 0, gerold: false, zessen: 0, weg: false, getoond: '', td: '', ts: '' };
      b.data.r = r; b.data.st0 = d.stuit;
      rommels.push(r); koppel(r);
      return r;
    }

    // ---------- de wereld: wat er vast op de pagina staat
    function hoekVan(el) { const t = getComputedStyle(el).transform; if (!t || t === 'none') return 0; const m = t.match(/matrix\(([^)]+)\)/); if (!m) return 0; const v = m[1].split(',').map(parseFloat); return Math.atan2(v[1], v[0]); }
    // een gedraaide rechthoek (de randen van het element, met afgeschuinde hoeken), in documentcoördinaten
    function vastVan(el, o) {
      const q = el.getBoundingClientRect(); if (!q.width || !q.height) return null;
      const w = o.w || el.offsetWidth || q.width, h = o.h || el.offsetHeight || q.height, a = o.hoek != null ? o.hoek : hoekVan(el);
      const cx = (o.cx != null ? o.cx : q.left + q.width / 2) + scrollX, cy = (o.cy != null ? o.cy : q.top + q.height / 2) + scrollY;
      const x = w / 2, y = h / 2, c = Math.min(o.schuin || 0, x * 0.3, y * 0.3), co = Math.cos(a), si = Math.sin(a);
      const p = c > 0.5 ? [[-x + c, -y], [x - c, -y], [x, -y + c], [x, y - c], [x - c, y], [-x + c, y], [-x, y - c], [-x, -y + c]] : [[-x, -y], [x, -y], [x, y], [-x, y]];
      return wereld.vastVeelhoek(p.map(v => [cx + co * v[0] - si * v[1], cy + si * v[0] + co * v[1]]), { wrijving: o.wrijving || 0.6, el: o.el || el, rand: o.rand, data: { naam: o.naam, klank: o.klank || 'plof', anker: o.anker, tik: o.tik } });
    }
    // de sticker: een ovaal om het hoofd (de hoeken van het plaatje zijn doorzichtig)
    function stickerVast(el) {
      const q = el.getBoundingClientRect(); if (!q.width) return;
      const w = el.offsetWidth, h = el.offsetHeight, a = hoekVan(el), cx0 = q.left + q.width / 2 + scrollX, cy0 = q.top + q.height / 2 + scrollY;
      const co = Math.cos(a), si = Math.sin(a), mx = 0, my = -0.06 * h, rx = 0.42 * w, ry = 0.38 * h, p = [];
      for (let i = 0; i < 14; i++) { const t = i / 14 * Math.PI * 2, lx = mx + rx * Math.cos(t), ly = my + ry * Math.sin(t); p.push([cx0 + co * lx - si * ly, cy0 + si * lx + co * ly]); }
      wereld.vastVeelhoek(p, { wrijving: 0.5, el, data: { naam: 'sticker', klank: 'plof', anker: 'sticker' } });
    }
    function rect(el) { const q = el.getBoundingClientRect(); return { l: q.left + scrollX, t: q.top + scrollY, r: q.right + scrollX, b: q.bottom + scrollY, w: q.width, h: q.height }; }
    // ---------- de rommelkast: liggend in de pagina, tussen de advertentie en Alle spellen. Past hij niet met 8 kolommen (een telefoon),
    // dan wordt het één lange plank die je opzij schuift (de rij, RJ). Maten in px.
    const KAST = { cel: 58, wand: 13, binnen: 20, vak: 72, plank: 10, voet: 8, rijCel: 64 };
    let kastEl = null, kastSec = null, kastSig = '', kastMaat = null, rol = null, rolTape = null, RJ = null, uil = null;
    function kastTeken(cols, cel) {
      const rijen = Math.ceil(KAST_VAK.length / cols), w = cols * cel + 2 * KAST.wand, h = KAST.binnen + rijen * (KAST.vak + KAST.plank) + KAST.voet, sig = cols + ':' + cel + ':' + rijen;
      if (kastEl.dataset.sig !== sig) {
        kastEl.dataset.sig = sig; kastEl.style.width = w + 'px'; kastEl.style.height = h + 'px';
        let html = '<span class="rm-kast-kast"></span><span class="rm-kast-achter"></span>';
        for (let i = 0; i < rijen; i++) html += `<span class="rm-kast-plank" style="top:${KAST.binnen + KAST.vak + i * (KAST.vak + KAST.plank)}px"></span>`;
        kastEl.innerHTML = html + '<span class="rm-kast-voet l"></span><span class="rm-kast-voet r"></span><span class="rm-kast-kroon"></span><span class="rm-kast-tape">Rommelkast</span>';
      }
      return { cols, cel, rijen, w, h };
    }
    function zetKast() {
      const main = $('main'); if (!main || !kastEl) return null;
      kastSec.hidden = false; kastSec.classList.toggle('met-uil', !!uil);
      const bw = kastSec.clientWidth || rect(main).w - 48, smal = bw - 26 < 8 * KAST.cel;
      kastSec.classList.toggle('rij', smal);
      if (smal) {
        if (!rol) maakRol();
        if (rolTape.parentNode !== kastSec) kastSec.appendChild(rolTape);
        if (rol.parentNode !== kastSec) kastSec.appendChild(rol);
        if (rolPijlen.parentNode !== kastSec) kastSec.appendChild(rolPijlen);
        if (kastEl.parentNode !== rol) rol.appendChild(kastEl);
        const k = kastTeken(KAST_VAK.length, KAST.rijCel); k.modus = 'rij'; return k;
      }
      if (rol) { rol.remove(); rolTape.remove(); rolPijlen.remove(); }
      if (kastEl.parentNode !== kastSec) kastSec.appendChild(kastEl);
      const cols = Math.max(3, Math.min(8, Math.floor((bw - 26) / KAST.cel))), cel = Math.min(84, Math.floor((bw - 26) / cols));
      const k = kastTeken(cols, cel); k.modus = 'plank'; return k;
    }
    // de rij: een schuifvenster (native opzij scrollen), een losse tape erboven en twee pijltjes eronder (voor een muis)
    let rolPijlen = null, rolRaf = 0, rolGlij = 0;
    function maakRol() {
      rol = document.createElement('div'); rol.className = 'rm-kast-rol';
      rolTape = document.createElement('span'); rolTape.className = 'rm-kast-tape los'; rolTape.textContent = 'Rommelkast';
      rolPijlen = document.createElement('div'); rolPijlen.className = 'rm-kast-pijlen';
      rolPijlen.innerHTML = '<button type="button" tabindex="-1" data-r="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6l-6 6 6 6"/></svg></button><span>Veeg voor meer</span><button type="button" tabindex="-1" data-r="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 6l6 6-6 6"/></svg></button>';
      rolPijlen.addEventListener('click', e => { const k = e.target.closest('button[data-r]'); if (!k) return; stopGlij(); rol.scrollBy({ left: +k.dataset.r * Math.max(120, rol.clientWidth * 0.7), behavior: RUSTIG ? 'auto' : 'smooth' }); });
      rol.addEventListener('scroll', () => { if (!rolRaf) rolRaf = requestAnimationFrame(() => { rolRaf = 0; schuifRij(); }); }, { passive: true });
    }
    function stopGlij() { cancelAnimationFrame(rolGlij); rolGlij = 0; }
    // een rommeltje in de rij: zijn plek is r.rij (in px vanaf het begin van de kast). Wat buiten het venster valt, doet even niet mee
    // (geparkeerd: r.park, en r.weg zodat de natuurkunde het overslaat); het blijft wel te bereiken met het toetsenbord.
    function parkeer(r, aan) {
      const i = wereld.lichamen.indexOf(r.b);
      if (aan && !r.park) { r.park = true; r.weg = true; if (i >= 0) wereld.lichamen.splice(i, 1); }
      else if (!aan && r.park) { r.park = false; r.weg = false; if (i < 0) wereld.lichamen.push(r.b); r.b.slaap = true; r.b.rust = 0; r.b.vx = r.b.vy = r.b.w = 0; }
    }
    function plaatsInRij(r) {
      const b = r.b, x = RJ.x0 + r.rij, dx = x - b.x;
      if (Math.abs(dx) > 0.01) { b.x = x; b.px = x; wereld.werk(b); }
      parkeer(r, x < RJ.winL + 22 || x > RJ.winR - 22);
      if (r.park) tekenEen(r, 1);
    }
    // wie ligt er in de rij (op de plank of bovenop de kast)?
    function rijLeden() {
      if (!RJ) return;
      for (const r of rommels) { if (r.park || (greep && greep.r === r)) continue; if (r.weg) { r.rij = null; continue; } const s = draagVlak(r.b); r.rij = s && s.data.rij ? r.b.x - RJ.x0 : null; }
    }
    function schuifRij() {
      if (!RJ || !rol) return;
      const off = rol.scrollLeft; if (Math.abs(off - RJ.off) < 0.01) return;
      // wat net bewoog en op de plank (of bovenop de kast) belandde, schuift ook mee (gemeten met de oude stand van de plank)
      for (const r of rommels) if (!r.park && !r.weg && (r.rij == null || !r.b.slaap) && !(greep && greep.r === r && greep.sleept)) { const s = draagVlak(r.b); r.rij = s && s.data.rij ? r.b.x - RJ.x0 : null; }
      RJ.off = off; RJ.x0 = RJ.winL - off;
      rijLichamen();
      for (const r of rommels) if (r.rij != null) plaatsInRij(r);
      teken(1);
      if (kaartVan) toonKaart(kaartVan);
    }
    // de vaste delen van de kast in de rij: alleen wat in (of vlak naast) het venster staat
    function rijLichamen() {
      wereld.leegVast(s => s.data.rij);
      const { winL, winR, x0, w, h, y0 } = RJ, L = Math.max(2, winL - 30), R = Math.min(docB - 2, winR + 30);
      const tL = Math.max(L, x0 - 6), tR = Math.min(R, x0 + w + 6);
      if (tR - tL > 20) wereld.vastDoos(tL, y0, tR, y0 + KAST.binnen, { schuin: 2, wrijving: 0.7, el: kastEl.querySelector('.rm-kast-kroon'), data: { naam: 'kast', klank: 'hout', anker: 'kast-rij', rij: 1 } });
      const pL = Math.max(L, x0 + KAST.wand), pR = Math.min(R, x0 + w - KAST.wand), py = RJ.plankY;
      if (pR - pL > 20) wereld.vastDoos(pL, py, pR, py + KAST.plank, { wrijving: 0.7, el: kastEl.querySelector('.rm-kast-plank'), data: { naam: 'kast', klank: 'hout', anker: 'kast-rij', kast: 0, rij: 1 } });
      if (x0 + KAST.wand > L) wereld.vastDoos(x0, y0 + 12, x0 + KAST.wand, y0 + h, { wrijving: 0.6, data: { naam: 'kastwand', klank: 'hout', rij: 1 } });
      if (x0 + w - KAST.wand < R) wereld.vastDoos(x0 + w - KAST.wand, y0 + 12, x0 + w, y0 + h, { wrijving: 0.6, data: { naam: 'kastwand', klank: 'hout', rij: 1 } });
    }
    // het uiltje (tussen middernacht en vijf uur, uit het grapjesblok): rechts bovenop de kast, op een plekje dat de kast voor hem vrijhoudt
    // (.tg-kast.met-uil). In de natuurkunde een klein vast blokje: wat je op de kast gooit, botst tegen hem op.
    window.__uilPlek = el => { uil = el; el.classList.add('op-kast'); if (laag) { bouwWereld(); teken(1); } };
    function zetUil() {
      if (!uil || !kastMaat) return;
      const q = rect(kastEl), rechts = RJ ? Math.min(RJ.winR, q.l + kastMaat.w) : q.l + kastMaat.w, x = Math.round(rechts - 60), y = Math.round(q.t - 62);
      uil.style.left = x + 'px'; uil.style.top = y + 'px'; uil.hidden = false;
      wereld.vastDoos(x + 8, y + 14, x + 48, q.t, { schuin: 6, wrijving: 0.6, data: { naam: 'uil', klank: 'hout' } });
    }
    // de bovenkant van iets vasts onder x (ook als het een beetje scheef staat)
    function topVan(s, x) {
      const g = s.geo;
      for (let i = 0; i < g.n; i++) { const j = (i + 1) % g.n, ax = g.wv[2 * i], ay = g.wv[2 * i + 1], bx = g.wv[2 * j], by = g.wv[2 * j + 1]; if (g.wn[2 * i + 1] < -0.5 && (ax - x) * (bx - x) <= 0 && ax !== bx) return ay + (by - ay) * (x - ax) / (bx - ax); }
      return s.aabb[1];
    }
    // waar een rommeltje thuishoort: op zijn plek in de kast (een pepernoot op het feestbord, of anders bovenop de kast)
    function thuis(r) {
      if (r.plek === 'feest') return legOp(r, r.thuisAnker || 'feest', r.thuisF == null ? 0.5 : r.thuisF) || legOp(r, 'kast-top', r.thuisF == null ? 0.5 : r.thuisF);
      const k = kastMaat; if (!k) return false;
      if (k.modus === 'rij') {
        if (!RJ) return false; parkeer(r, false);
        const x = RJ.x0 + KAST.wand + k.cel * (KAST_VAK.indexOf(r.soort) + 0.5);
        opRust(r, x + r.b.vorm.ox, RJ.plankY, 0); r.rij = r.b.x - RJ.x0; plaatsInRij(r); return true;
      }
      const i = KAST_VAK.indexOf(r.soort), rij = Math.floor(i / k.cols), j = i % k.cols, n = Math.min(k.cols, KAST_VAK.length - rij * k.cols);
      const s = ankerVast('kast' + k.cols + ':' + rij); if (!s) return false;
      const x = s.aabb[0] + (k.cols - n) * k.cel / 2 + k.cel * (j + 0.5);
      opRust(r, x + r.b.vorm.ox, topVan(s, x), 0); return true;
    }
    function draagVlak(b) {
      for (const s of wereld.vast) { if (s.data.lijn || !s.el) continue; const m = Fysica.botsing(b, s, 4); if (m && m.ny > 0.4) return s; }
      return null;
    }
    function steunt(b) {
      wereld.werk(b);
      for (const s of wereld.vast.concat(wereld.lichamen)) { if (s === b || (s.data && s.data.r && s.data.r.weg)) continue; const m = Fysica.botsing(b, s, 3); if (m && m.ny > 0.4) return true; }
      return false;
    }
    function bouwWereld() {
      rijLeden(); const geparkeerd = rommels.filter(r => r.park), oudRJ = RJ && { y0: RJ.y0, plankY: RJ.plankY };
      const oud = rommels.filter(r => !r.weg && r.rij == null).map(r => { const s = draagVlak(r.b); return s ? [r, s.el, s.aabb[0], s.aabb[1], s.data.kast != null] : null; }).filter(Boolean);
      docB = document.documentElement.clientWidth;
      const voet = $('footer'), main = $('main');
      const vb = voet ? rect(voet) : null, mb = main ? rect(main) : { b: document.documentElement.scrollHeight };
      vloerY = vb && vb.h ? vb.t : mb.b; docH = vb && vb.h ? vb.b : mb.b + 40;
      laag.style.width = docB + 'px'; laag.style.height = docH + 'px';
      lijnen.setAttribute('width', docB); lijnen.setAttribute('height', docH);
      // eerst de kast (die kan de pagina eronder verschuiven), dan de knopjes eronder en de hoge advertentie
      const k = zetKast(), sig = k ? k.modus + k.cols + ':' + k.cel + ':' + k.rijen : '', anders = !!kastSig && sig !== kastSig; kastSig = sig; kastMaat = k;
      if (k && k.modus === 'rij') { const q = rect(rol), kq = rect(kastEl); RJ = { winL: q.l, winR: q.r, off: rol.scrollLeft, x0: q.l - rol.scrollLeft, w: k.w, h: k.h, y0: kq.t, plankY: kq.t + KAST.binnen + KAST.vak }; }
      else RJ = null;
      plaatsKnopjes(); plaatsHoog();
      wereld.leegVast(s => !s.data.lijn);
      wereld.vastDoos(-600, -600, 0, docH + 600, { rand: true, data: { naam: 'muur' } });
      wereld.vastDoos(docB, -600, docB + 600, docH + 600, { rand: true, data: { naam: 'muur' } });
      wereld.vastDoos(-600, -600, docB + 600, 0, { rand: true, data: { naam: 'plafond' } });
      wereld.vastDoos(-600, vloerY, docB + 600, vloerY + 800, { rand: true, wrijving: 0.7, el: voet || document.body, data: { naam: 'vloer', klank: 'plof', anker: 'vloer' } });
      const zichtbaar = el => el && el.getClientRects().length > 0;
      document.querySelectorAll('.held h1 .tape').forEach((el, i) => vastVan(el, { schuin: 3, naam: 'tape', anker: 'tape' + i }));
      const st = $('.sticker'); if (zichtbaar(st) && getComputedStyle(st).visibility !== 'hidden') stickerVast(st);
      const brief = $('.briefje'); if (zichtbaar(brief)) vastVan(brief, { schuin: 3, naam: 'briefje', anker: 'briefje', tik: true });
      const blad = $('.tg-blad'); if (zichtbaar(blad)) vastVan(blad, { schuin: 6, naam: 'blad', anker: 'blad', tik: true });
      const nw = $('.tg-nw-link'); if (zichtbaar(nw)) vastVan(nw, { schuin: 12, hoek: 0, naam: 'nieuw', anker: 'nieuw', el: nw.parentNode });
      const fb = $('.tg-feest-bord'); if (zichtbaar(fb)) vastVan(fb, { schuin: 12, hoek: 0, naam: 'feest', anker: 'feest' });
      // de advertenties (die rouleren, dus het blok hangt aan de vaste plek eromheen)
      const rb = $('.tg-reclame'), ra = rb && rb.querySelector('.ra'); if (zichtbaar(ra)) vastVan(ra, { hoek: 0, naam: 'reclame', anker: 'reclame', el: rb });
      const rh = reclameHoog, rha = rh && !rh.hidden && rh.querySelector('.ra'); if (zichtbaar(rha)) vastVan(rha, { hoek: 0, naam: 'reclame', anker: 'reclame-hoog', el: rh });
      document.querySelectorAll('#vandaag .tg-dk').forEach((el, i) => vastVan(el, { schuin: 8, hoek: 0, naam: 'dag', anker: 'dag' + i, tik: true }));
      const kop = $('#tg-kop span'); if (zichtbaar(kop)) vastVan(kop, { schuin: 2, naam: 'kop', anker: 'kop' });
      // tegels: de plek van het vlak zonder het optillen bij aanwijzen (dat zit op het vlak zelf)
      document.querySelectorAll('.tg-raster .tg-tegel').forEach(a => {
        if (a.hidden) return; const v = a.querySelector('.tg-vlak'); if (!v) return;
        const q = a.getBoundingClientRect(); if (!q.width) return;
        vastVan(v, { schuin: 9, hoek: 0, w: v.offsetWidth, h: v.offsetHeight, cx: q.left + v.offsetWidth / 2, cy: q.top + v.offsetHeight / 2, el: a, naam: 'tegel', anker: 'tegel:' + a.getAttribute('href'), tik: true });
      });
      const coul = $('.coulissen'); if (zichtbaar(coul)) vastVan(coul, { schuin: 0, hoek: 0, naam: 'coulissen', anker: 'coulissen' });
      // de kast: een bovenkant om iets op te leggen, twee zijwanden en de planken (in de rij alleen wat in het venster staat)
      if (RJ) rijLichamen();
      else if (kastMaat) {
        const q = rect(kastEl), x0 = q.l, y0 = q.t, w = kastMaat.w, h = kastMaat.h;
        wereld.vastDoos(x0 - 6, y0, x0 + w + 6, y0 + KAST.binnen, { schuin: 2, wrijving: 0.7, el: kastEl.querySelector('.rm-kast-kroon'), data: { naam: 'kast', klank: 'hout', anker: 'kast-top' } });
        wereld.vastDoos(x0, y0 + 12, x0 + KAST.wand, y0 + h, { wrijving: 0.6, data: { naam: 'kastwand', klank: 'hout' } });
        wereld.vastDoos(x0 + w - KAST.wand, y0 + 12, x0 + w, y0 + h, { wrijving: 0.6, data: { naam: 'kastwand', klank: 'hout' } });
        kastEl.querySelectorAll('.rm-kast-plank').forEach((p, i) => {
          const y = y0 + KAST.binnen + KAST.vak + i * (KAST.vak + KAST.plank);
          wereld.vastDoos(x0 + KAST.wand, y, x0 + w - KAST.wand, y + KAST.plank, { wrijving: 0.7, el: p, data: { naam: 'kast', klank: 'hout', anker: 'kast' + kastMaat.cols + ':' + i, kast: i } });
        });
      }
      zetUil();
      // wat in de rij lag, blijft op zijn plek in de rij (of gaat terug naar zijn plek in de kast, als de kast nu anders is)
      for (const r of rommels) {
        if (r.rij == null && !r.park) continue;
        if (anders || !RJ) { parkeer(r, false); r.rij = null; thuis(r); continue; }
        // schoof de kast omhoog of omlaag (bijvoorbeeld toen het uiltje kwam), dan schuift alles in de rij mee, ook wat buiten beeld staat
        if (oudRJ) { const dy = r.b.y < oudRJ.y0 + KAST.binnen ? RJ.y0 - oudRJ.y0 : RJ.plankY - oudRJ.plankY; if (Math.abs(dy) > 0.01) { r.b.y += dy; r.b.py += dy; wereld.werk(r.b); } }
        plaatsInRij(r);
      }
      void geparkeerd;
      // wat ergens op lag, schuift mee met dat ding (en wat in een kast stond die nu anders is, gaat terug naar zijn plek)
      for (const o of oud) {
        if (anders && o[4]) { thuis(o[0]); continue; }
        const nieuw = wereld.vast.find(s => s.el === o[1]); if (!nieuw) continue;
        const dx = nieuw.data.naam === 'vloer' ? 0 : nieuw.aabb[0] - o[2], dy = nieuw.aabb[1] - o[3], b = o[0].b;
        if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) { b.x += dx; b.y += dy; b.px = b.x; b.py = b.y; }
      }
      for (const r of rommels) { if (r.weg || r.rij != null) continue; const b = r.b; if (b.x > docB - 12) b.x = docB - 30; if (b.x < 12) b.x = 30; if (b.y > vloerY) b.y = vloerY - 30; wereld.werk(b); }
    }
    function zetWeg(r, weg) {
      r.weg = weg; r.el.hidden = weg;
      const i = wereld.lichamen.indexOf(r.b);
      if (weg && i >= 0) wereld.lichamen.splice(i, 1); else if (!weg && i < 0) wereld.lichamen.push(r.b);
    }

    // ---------- neerleggen: precies op iets, in rust (dan hoeft er bij het openen niets gerekend te worden)
    function opRust(r, x, onder, a) {
      const b = r.b, v = b.vorm; let h = v.soort === 'cirkel' ? v.r : 0;
      if (v.soort === 'poly') { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < v.n; i++) h = Math.max(h, s * v.v[2 * i] + c * v.v[2 * i + 1]); }
      b.a = a; b.x = x; b.y = onder - h - 0.3; b.vx = b.vy = b.w = 0; b.px = b.x; b.py = b.y; b.pa = a; wereld.werk(b);
    }
    function ankerVast(naam) { return wereld.vast.find(s => s.data.anker === naam); }
    function legOp(r, anker, f) {
      const s = ankerVast(anker); if (!s) return false;
      const x0 = s.aabb[0], x1 = s.aabb[2], x = x0 + (x1 - x0) * (f == null ? 0.5 : f);
      opRust(r, x, topVan(s, x), r.d.a0 || 0); return true;
    }
    function beginPlek() {
      const bewaard = opslag.p || {};
      for (const r of rommels) {
        if (r.weg) continue;
        const p = bewaard[r.id];
        if (p && p[0] === 'kast-rij') {
          if (!RJ) { thuis(r); continue; }
          const b = r.b; r.rij = Math.max(KAST.wand + 10, Math.min(RJ.w - KAST.wand - 10, +p[1] || 0)); b.x = RJ.x0 + r.rij; b.y = RJ.plankY + (+p[2] || 0); b.a = +p[3] || 0; b.px = b.x; b.py = b.y; b.pa = b.a; b.vx = b.vy = b.w = 0;
          if (r.soort === 'dobbelsteen' && p[4]) zetVlak(r, p[4]);
          wereld.werk(b); plaatsInRij(r); continue;
        }
        const s = p && ankerVast(p[0]);
        if (s) {
          const w = s.aabb[2] - s.aabb[0], b = r.b;
          b.x = s.aabb[0] + Math.max(8, Math.min(w - 8, p[1])); b.y = s.aabb[1] + p[2]; b.a = p[3] || 0; b.px = b.x; b.py = b.y; b.pa = b.a; b.vx = b.vy = b.w = 0;
          if (r.soort === 'dobbelsteen' && p[4]) zetVlak(r, p[4]);
          wereld.werk(b); continue;
        }
        thuis(r);
      }
      for (const r of rommels) { if (r.weg) continue; wereld.vrijMaken(r.b); r.b.slaap = steunt(r.b); r.b.rust = 0; }
      teken(1);
    }
    function bewaar() {
      const p = {}; rijLeden();
      for (const r of rommels) {
        if (r.rij != null && RJ) { p[r.id] = ['kast-rij', Math.round(r.rij * 10) / 10, Math.round((r.b.y - RJ.plankY) * 10) / 10, Math.round(r.b.a * 1000) / 1000, r.soort === 'dobbelsteen' ? r.face : 0]; continue; }
        if (r.weg) continue; const s = draagVlak(r.b); if (!s || !s.data.anker) continue;
        p[r.id] = [s.data.anker, Math.round((r.b.x - s.aabb[0]) * 10) / 10, Math.round((r.b.y - s.aabb[1]) * 10) / 10, Math.round(r.b.a * 1000) / 1000, r.soort === 'dobbelsteen' ? r.face : 0];
      }
      opslag = Object.assign(lees(), { v: 1, p, g: Klank.aan ? 1 : 0 }); schrijf(opslag);
    }

    // ---------- tekenen: alleen transform (en opacity)
    function teken(alfa) { for (const r of rommels) if (!r.weg) tekenEen(r, alfa); }
    function tekenEen(r, alfa) {
      {
        const b = r.b, x = b.px + (b.x - b.px) * alfa, y = b.py + (b.y - b.py) * alfa, a = b.pa + (b.a - b.pa) * alfa, m = wereld.midden(b, x, y, a);
        r.lift += (r.liftDoel - r.lift) * 0.3; if (Math.abs(r.lift - r.liftDoel) < 0.01) r.lift = r.liftDoel;
        const sl = r.lift, sc = 1 + 0.1 * sl, gr = (a * 180 / Math.PI).toFixed(2);
        const sy = sc;
        const t = `translate3d(${m[0].toFixed(2)}px,${m[1].toFixed(2)}px,0)`;
        if (t !== r.getoond) { r.el.style.transform = t; r.getoond = t; }
        const td = `rotate(${gr}deg) scale(${sc.toFixed(3)},${sy.toFixed(3)})`;
        if (td !== r.td) { r.draai.style.transform = td; r.td = td; }
        const ts = `translate(${(1 + 2 * sl).toFixed(2)}px,${(3 + 8 * sl).toFixed(2)}px) rotate(${gr}deg) scale(${sc.toFixed(3)},${sy.toFixed(3)})`;
        if (ts !== r.ts) { r.sch.style.transform = ts; r.ts = ts; }
        // in de rij: alleen wat binnen het venster valt is te zien
        let cp = '';
        if (RJ && r.rij != null) { const L = m[0] - 33, cl = Math.max(0, RJ.winL - L), cr = Math.max(0, L + 66 - RJ.winR); cp = cl >= 66 || cr >= 66 ? 'inset(50%)' : cl || cr ? `polygon(${cl.toFixed(1)}px -80px,${(66 - cr).toFixed(1)}px -80px,${(66 - cr).toFixed(1)}px 146px,${cl.toFixed(1)}px 146px)` : ''; }
        if (cp !== (r.clip || '')) { r.el.style.clipPath = cp; r.clip = cp; }
      }
    }

    // ---------- de lus: rekenen alleen als er iets beweegt, hooguit 60 beelden per seconde
    let raf = 0, vorige = 0, rest = 0, laatsteBeeld = 0, telStap = 0, telBeeld = 0, telKlok = 0, bewaarKlok = 0;
    function lus(t) {
      raf = 0;
      if (document.hidden) { vorige = 0; return; }
      if (!vorige) vorige = t;
      if (laatsteBeeld && t - laatsteBeeld < 1000 / 60 - 3) { raf = requestAnimationFrame(lus); return; }
      laatsteBeeld = t;
      rest += Math.min(0.1, (t - vorige) / 1000); vorige = t;
      let n = 0;
      if (!RUSTIG) while (rest >= DT && n < 10) { stap(); rest -= DT; n++; }
      if (n === 10) rest = 0;
      teken(RUSTIG ? 1 : rest / DT);
      telBeeld++; telStap += n;
      geluiden();
      if (debug.aan) debug.teken(t, telStap, telBeeld);
      if (t - telKlok > 500) { debug.tel = [telStap * 1000 / (t - telKlok), telBeeld * 1000 / (t - telKlok)]; telKlok = t; telStap = 0; telBeeld = 0; }
      const lift = rommels.some(r => r.lift !== r.liftDoel), draait = kantel.aan && Math.hypot(kantel.doel[0] - wereld.gx, kantel.doel[1] - wereld.gy) > 2;
      if ((!RUSTIG && !wereld.allesSlaapt()) || lift || tekenaar || pad || draait) raf = requestAnimationFrame(lus);
      else { vorige = 0; rest = 0; laatsteBeeld = 0; teken(1); Klank.rollen(0); clearTimeout(bewaarKlok); bewaarKlok = setTimeout(bewaar, 400); debug.tel = [0, 0]; if (debug.aan) debug.teken(t, 0, 0); }
    }
    function wek() { if (!raf && !document.hidden) { raf = requestAnimationFrame(lus); telKlok = performance.now(); telStap = telBeeld = 0; } }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !wereld.allesSlaapt()) wek(); });
    function geluiden() {
      let rol = 0;
      for (const r of rommels) if (r.soort === 'knikker' && !r.weg && !r.b.slaap && r.b.raakt) rol = Math.max(rol, r.b.glij * 0.25 + Math.abs(r.b.w) * 17.7 * 0.75);
      Klank.rollen(rol);
      const T = tekenaar || pad; Klank.krassen(T && T.streep && !T.rustig ? T.kras || 0 : 0);
    }

    function stap() {
      kantel.stap(DT);
      wereld.stap(DT);
      for (const r of rommels) {
        if (r.weg) continue; const b = r.b;
        if (r.soort === 'dobbelsteen' && !b.slaap) {
          // elke kwartslag tuimelen: een ander vlak boven (een buurvlak, nooit het vlak aan de overkant)
          r.draaiSom += Math.abs(b.a - b.pa);
          while (r.draaiSom >= Math.PI / 2) { r.draaiSom -= Math.PI / 2; const buren = [1, 2, 3, 4, 5, 6].filter(n => n !== r.face && n !== 7 - r.face); zetVlak(r, buren[Math.floor(Math.random() * 4)]); r.gerold = true; }
        }
        if (r.soort === 'dobbelsteen' && b.slaap && r.gerold) { r.gerold = false; r.draaiSom = 0; uitslagDobbel(r); }
      }
    }
    wereld.opBotsing = (A, B, v, x, y) => {
      const ra = A.data.r, rb = B.vast ? null : B.data.r;
      if (ra) Klank.tik(ra.d.klank, v, ra.id);
      if (rb) Klank.tik(rb.d.klank, v, rb.id);
      if (B.vast && B.data.klank && v > 160) Klank.tik(B.data.klank, v * 0.6, 'v' + B.id);
      if (v > 1150) { if (ra && ra.soort === 'kopje') kopjeBreekt(ra); if (rb && rb.soort === 'kopje') kopjeBreekt(rb); }
      // hard tegen een advertentie: die schudt en wisselt (banners.js houdt bij dat het niet te vaak gebeurt)
      if (B.vast && B.data.naam === 'reclame' && v > 650 && window.RommelBanner && RommelBanner.raak) { try { RommelBanner.raak(B.el); } catch (e) {} }
      if (B.vast && B.data.tik && v > 260 && !RUSTIG) { // de tegel (of het kaartje) voelt een klein tikje
        const doel = B.el.classList && B.el.classList.contains('tg-tegel') ? B.el.querySelector('.tg-vlak') : B.el;
        try { doel.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${Math.min(3, v / 450).toFixed(1)}px)` }, { transform: 'translateY(0)' }], { duration: 170, easing: 'ease-out', composite: 'add' }); } catch (e) {}
      }
      if (v > 900) tril(6);
    };

    // ---------- springen: mik terug op het midden van waar het op ligt (anders valt het zo van een smal plankje)
    function steun(b) {
      wereld.werk(b); const s = draagVlak(b);
      if (!s) return { midden: b.x, breed: 999 };
      return { midden: Math.max(s.aabb[0] + 20, Math.min(s.aabb[2] - 20, b.x)) * 0.35 + (s.aabb[0] + s.aabb[2]) / 2 * 0.65, breed: s.aabb[2] - s.aabb[0] };
    }
    function naarMidden(b, st, sprong) { const tijd = 2 * sprong / wereld.G; return Math.max(-260, Math.min(260, (st.midden - b.x) / tijd)); }

    // ---------- de dobbelsteen
    function zetVlak(r, n) { r.face = n; for (let i = 1; i <= 6; i++) { const g = r.el.querySelector('.vlak' + i); if (g) g.style.opacity = i === n ? '' : '0'; } }
    function uitslagDobbel(r) {
      const n = r.face; r.zessen = n === 6 ? r.zessen + 1 : 0;
      r.el.setAttribute('aria-label', `Dobbelsteen: je gooide een ${GETAL[n]}. Tik om opnieuw te gooien.`);
      if (r.zessen === 3) { // verborgen grapje: drie keer zes op rij
        r.zessen = 0; aankondig('Dobbelsteen: drie keer zes op rij!'); bel(r, 'Drie keer zes!');
        if (!RUSTIG) { for (const q of rommels) if (q !== r && !q.weg && !q.b.kin && !teZwaar(q)) { wereld.wek(q.b); q.b.vy -= 650 + Math.random() * 350; q.b.w += (Math.random() - 0.5) * 14; } wek(); }
        Klank.tik('fonkel', 900); tril(20); return;
      }
      aankondig(`Dobbelsteen: je gooide een ${GETAL[n]}.`); bel(r, GETAL[n] + '!'); tril(8);
    }
    function gooi(r) {
      const b = r.b, inDeLucht = !b.slaap && !b.raakt && r.gerold, st = inDeLucht ? r.steun : steun(b), smal = st.breed < 140; wereld.wek(b);
      r.steun = st;
      // nog in de lucht? dan een klein sprongetje (zo kun je hem jongleren)
      b.vy = inDeLucht ? -(430 + Math.random() * 120) : -(720 + Math.random() * 360); b.vx = naarMidden(b, st, -b.vy) + (Math.random() - 0.5) * (smal ? 40 : 300);
      b.w = (Math.random() < 0.5 ? -1 : 1) * (smal ? 6 + Math.random() * 3 : 15 + Math.random() * 11); r.gerold = true; Klank.tik('gooi', 600); wek();
    }

    // ---------- het potlood (tekenen en krabbelen): langs een pad
    let tekenaar = null, pad = null; // tekenaar: het potlood in je hand; pad: iets dat zelf een route volgt
    const stroken = []; let lijnTeller = 0;
    function nieuweStreep(x, y) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)}`); lijnen.appendChild(p);
      const s = { p, pts: [[x, y]], d: `M${x.toFixed(1)} ${y.toFixed(1)}`, vast: [], aabb: [x, y, x, y] };
      stroken.push(s); return s;
    }
    function verleng(s, x, y) {
      const l = s.pts[s.pts.length - 1];
      if (Math.hypot(x - l[0], y - l[1]) < 6) return;
      s.pts.push([x, y]); s.d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; s.p.setAttribute('d', s.d);
      s.vast.push(wereld.vastLijn(l[0], l[1], x, y, 2.5, { wrijving: 0.55, stuit: 0.15, data: { lijn: true, klank: 'hout' } })); lijnTeller++;
      s.aabb[0] = Math.min(s.aabb[0], x); s.aabb[1] = Math.min(s.aabb[1], y); s.aabb[2] = Math.max(s.aabb[2], x); s.aabb[3] = Math.max(s.aabb[3], y);
      while (lijnTeller > 400 && stroken.length > 1) haalWeg(stroken[0]);
    }
    function haalWeg(s) {
      const i = stroken.indexOf(s); if (i < 0) return; stroken.splice(i, 1);
      for (const v of s.vast) wereld.weg(v); lijnTeller -= s.vast.length;
      s.p.remove(); clearTimeout(s.klok);
      wereld.wekBij([s.aabb[0] - 30, s.aabb[1] - 60, s.aabb[2] + 30, s.aabb[3] + 30], 4); wek();
    }
    function laatVervagen(s) { if (s.pts.length < 2) { haalWeg(s); return; } requestAnimationFrame(() => s.p.classList.add('vervaag')); s.klok = setTimeout(() => haalWeg(s), 9200); }
    function puntVan(b) { const v = b.vorm, c = Math.cos(b.a), s = Math.sin(b.a), lx = PUNT[0] - v.ox, ly = PUNT[1] - v.oy; return [b.x + c * lx - s * ly, b.y + s * lx + c * ly]; }
    const SCHRIJF = 2.25; // de hoek waarin je een potlood vasthoudt (punt naar linksonder)
    function beginTekenen(r, px, py) {
      if (pad && pad.r === r) stopPad();
      const b = r.b, p = puntVan(b);
      if (RUSTIG) { tekenaar = { r, rustig: true, streep: nieuweStreep(p[0], p[1]), dx: p[0] - px, dy: p[1] - py }; r.el.classList.add('vast'); return; }
      wereld.wek(b); b.kin = true; b.slaap = false;
      tekenaar = { r, px, py, tx: p[0], ty: p[1], streep: nieuweStreep(p[0], p[1]), hoek: b.a, vorigX: p[0] };
      r.liftDoel = 0.6; r.el.classList.add('vast'); wek();
    }
    // het potlood volgt de vinger (of de krabbel) met zijn punt
    function stuurPotlood(T, dt) {
      const b = T.r.b, k = Math.min(1, dt * (T.zelf ? 60 : 26));
      T.tx += (T.px - T.tx) * k; T.ty += (T.py - T.ty) * k;
      const vx = (T.tx - T.vorigX) / dt; T.vorigX = T.tx;
      const doelHoek = SCHRIJF - Math.max(-0.35, Math.min(0.35, vx / 2500));
      let dh = doelHoek - T.hoek; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); T.hoek += dh * Math.min(1, dt * 14);
      const v = b.vorm, c = Math.cos(T.hoek), s = Math.sin(T.hoek), lx = PUNT[0] - v.ox, ly = PUNT[1] - v.oy;
      b.vx = (T.tx - (c * lx - s * ly) - b.x) / dt; b.vy = (T.ty - (s * lx + c * ly) - b.y) / dt;
      let da = T.hoek - b.a; da = Math.atan2(Math.sin(da), Math.cos(da)); b.w = da / dt;
      if (T.streep) verleng(T.streep, T.tx, T.ty);
      T.kras = Math.hypot(b.vx, b.vy);
    }
    function voorStap(dt) {
      if (tekenaar && !tekenaar.rustig) stuurPotlood(tekenaar, dt);
      if (pad) {
        pad.t += dt; const f = Math.min(1, pad.t / pad.duur);
        const q = pad.vorm(f); pad.px = pad.cx + q[0]; pad.py = pad.cy + q[1];
        if (pad.t < 0.18) { pad.px = pad.tx + (pad.px - pad.tx) * (pad.t / 0.18); pad.py = pad.ty + (pad.py - pad.ty) * (pad.t / 0.18); }
        stuurPotlood(pad, dt);
        if (pad.t >= pad.duur + 0.08) stopPad();
      }
    }
    wereld.voorStap = voorStap;
    function loslaten(T, werp) {
      const b = T.r.b; b.kin = false; b.rust = 0;
      const sp = Math.hypot(b.vx, b.vy);
      if (!werp || sp < 160) { b.vx *= 0.2; b.vy *= 0.2; b.w *= 0.2; } else if (sp > 3200) { b.vx *= 3200 / sp; b.vy *= 3200 / sp; }
      b.w = Math.max(-20, Math.min(20, b.w));
      wereld.vrijMaken(b);
      if (T.streep) laatVervagen(T.streep);
      T.r.liftDoel = 0; T.r.el.classList.remove('vast'); wek();
    }
    function stopTekenen(werp) {
      const T = tekenaar; if (!T) return; tekenaar = null;
      if (T.rustig) { laatVervagen(T.streep); T.r.el.classList.remove('vast'); T.r.b.a = 0; T.r.b.pa = 0; wereld.vrijMaken(T.r.b); teken(1); bewaar(); return; }
      loslaten(T, werp);
    }
    function stopPad() { const T = pad; if (!T) return; pad = null; loslaten(T, true); }
    const KRABBELS = [
      ['een hartje', f => { const a = f * Math.PI * 2; return [2.1 * 16 * Math.pow(Math.sin(a), 3), -2.1 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; }, 1.5],
      ['een ster', f => { const k = f * 10, i = Math.floor(k) % 10, j = (i + 1) % 10, t = k - Math.floor(k), pt = n => { const a = -Math.PI / 2 + n * Math.PI / 5, r = n % 2 ? 13 : 32; return [Math.cos(a) * r, Math.sin(a) * r]; }, A = pt(i), B = pt(j); return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; }, 1.6],
      ['een spiraal', f => { const a = f * Math.PI * 7, r = 3 + 30 * f; return [Math.cos(a) * r, Math.sin(a) * r]; }, 1.5],
      ['een golfje', f => [-55 + 110 * f, -12 * Math.sin(f * Math.PI * 4)], 1.2],
      ['krulletjes', f => { const a = f * Math.PI * 8; return [-50 + 100 * f + 13 * Math.cos(a + Math.PI), -13 * Math.sin(a)]; }, 1.6]
    ];
    let krabbelNr = Math.floor(Math.random() * KRABBELS.length);
    function krabbel(r) {
      if (tekenaar || pad) return;
      const b = r.b; wereld.wek(b); b.kin = true; b.slaap = false;
      const p = puntVan(b), K2 = KRABBELS[krabbelNr++ % KRABBELS.length];
      const cx = Math.max(70, Math.min(docB - 70, p[0])), cy = Math.max(70, p[1] - 75), s0 = K2[1](0);
      pad = { soort: 'krabbel', r, t: 0, duur: K2[2], vorm: K2[1], cx, cy, px: cx + s0[0], py: cy + s0[1], tx: p[0], ty: p[1], hoek: b.a, vorigX: p[0], zelf: true, streep: nieuweStreep(p[0], p[1]) };
      r.liftDoel = 0.6; aankondig('Potlood: het tekent ' + K2[0] + '.'); Klank.tik('krabbel', 800); wek();
    }

    // ---------- de knikker
    function tikKnikker(r, vanX) {
      const b = r.b; wereld.wek(b);
      const kant = vanX == null ? (Math.random() < 0.5 ? -1 : 1) : vanX < b.x ? 1 : -1;
      b.vx = kant * (380 + Math.random() * 180); b.vy = -110; b.w = b.vx / 17.7;
      Klank.tik(r.d.klank, 700, r.soort + '-tik'); glans(r); wek();
    }
    function glans(r) { const s = r.el.querySelector('.streep'); if (!s || RUSTIG) return; try { s.animate([{ opacity: 0, transform: 'translateX(0px)' }, { opacity: 0.75, offset: 0.3 }, { opacity: 0, transform: 'translateX(70px)' }], { duration: 650, easing: 'ease-out' }); } catch (e) {} }

    // ---------- de knipoogjes: een kaartje met de naam en de serie, en voor elk een eigen kunstje
    let kaartEl = null, kaartVan = null, kaartKlok = 0;
    function toonKaart(r, ms) {
      if (!r.d.knipoog || r.weg) return;
      if (!kaartEl) { kaartEl = document.createElement('div'); kaartEl.className = 'rm-kaart'; kaartEl.setAttribute('aria-hidden', 'true'); }
      if (kaartEl.parentNode !== laag || laag.lastChild !== kaartEl) laag.appendChild(kaartEl);
      if (kaartVan !== r) kaartEl.innerHTML = `<b>${r.d.naam}</b><span class="rm-serie">${r.d.serie}</span><span class="rm-zin">${r.d.zin}</span>`;
      kaartVan = r;
      const b = r.b, w = kaartEl.offsetWidth, h = kaartEl.offsetHeight, l = Math.max(8, Math.min(docB - w - 8, b.x - w / 2));
      let y = b.aabb[3] + 8; if (y + h > scrollY + innerHeight - 8 || y + h > docH - 8) y = b.aabb[1] - h - 36;
      kaartEl.style.transform = `translate(${Math.round(l)}px,${Math.round(y)}px)`; kaartEl.classList.add('zichtbaar');
      clearTimeout(kaartKlok); if (ms) kaartKlok = setTimeout(() => verbergKaart(), ms);
    }
    function verbergKaart(r) { if (r && kaartVan !== r) return; clearTimeout(kaartKlok); if (kaartEl) kaartEl.classList.remove('zichtbaar'); kaartVan = null; }
    const kq = (r, s) => r.draai.querySelector(s), kqa = (r, s) => [...r.draai.querySelectorAll(s)];
    function speel(el, k, o) { if (!el || !el.animate) return null; try { return el.animate(k, o); } catch (e) { return null; } }
    function weg(el, ms) { setTimeout(() => el.remove(), ms); }
    function wiebel(r, s) { if (RUSTIG) return; speel(r.draai.querySelector('svg'), [0, -6, 5, -3, 1.5, 0].map(g => ({ transform: `rotate(${g * s}deg)` })), { duration: 480, easing: 'ease-out' }); }
    // een korte lichtflits (zonder beweging)
    function flits(x, y, kleur, s) {
      const f = document.createElement('span'); f.className = 'rm-flits'; f.setAttribute('aria-hidden', 'true');
      f.style.width = f.style.height = s + 'px'; f.style.background = `radial-gradient(circle, ${kleur} 0, rgba(255,255,255,0) 68%)`; f.style.transform = `translate(${Math.round(x - s / 2)}px,${Math.round(y - s / 2)}px)`;
      laag.appendChild(f); speel(f, [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], { duration: 650, easing: 'ease-out' }); weg(f, 700);
    }
    function bliksem(r) {
      const z = document.createElement('span'); z.className = 'rm-bliksem'; z.setAttribute('aria-hidden', 'true');
      z.innerHTML = '<svg viewBox="0 0 40 80"><path d="M25 1L7 44h13L11 79 36 31H22L32 1z"/></svg>';
      z.style.transform = `translate(${Math.round(r.b.x - 20)}px,${Math.round(r.b.aabb[1] - 84)}px)`; laag.appendChild(z);
      speel(z, RUSTIG ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 0.25, offset: 0.2 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 750 }); weg(z, 800);
      flits(r.b.x, r.b.y, 'rgba(255,236,140,.9)', 150); Klank.tik('donder', 900);
    }
    // iets kleins dat even wegvliegt (een koekje, stof)
    function deeltje(html, x, y, dx, dy, ms, klasse) {
      if (RUSTIG) return;
      const d = document.createElement('span'); d.className = 'rm-deeltje' + (klasse ? ' ' + klasse : ''); d.setAttribute('aria-hidden', 'true'); d.innerHTML = html; laag.appendChild(d);
      speel(d, [{ transform: `translate(${x}px,${y}px) rotate(0deg)`, opacity: 1 }, { transform: `translate(${x + dx * 0.6}px,${y + dy}px) rotate(${dx * 2}deg)`, opacity: 1, offset: 0.5 }, { transform: `translate(${x + dx}px,${y + dy * 0.4}px) rotate(${dx * 4}deg)`, opacity: 0 }], { duration: ms, easing: 'ease-out' });
      weg(d, ms + 50);
    }
    // de hamer: alleen wie het waard is, tilt hem op (na drie keer proberen)
    let hamerWaard = false, hamerPoging = 0;
    const teZwaar = r => r.soort === 'hamer' && !hamerWaard;
    function probeerHamer(r) {
      if (hamerWaard) return true;
      if (++hamerPoging < 3) { wiebel(r, 0.5); Klank.tik('metaal', 700, r.id); bel(r, hamerPoging === 1 ? 'Te zwaar!' : 'Echt te zwaar…'); aankondig('Hamer: hij is te zwaar om op te tillen.'); return false; }
      hamerWaard = true; bliksem(r); bel(r, 'Je bent het waard!'); aankondig('Hamer: je bent het waard! Nu kun je hem optillen.');
      return true;
    }
    function kopjeBreekt(r) {
      if (r.barst) return; r.barst = true; const c = kq(r, '.rm-barst'); if (c) c.setAttribute('opacity', '1');
      Klank.tik('tink', 1100, 'barst'); bel(r, 'Krak!');
      setTimeout(() => { speel(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 800 }); setTimeout(() => { if (c) c.setAttribute('opacity', '0'); r.barst = false; bel(r, 'Weer heel.'); aankondig('Theekopje: het is vanzelf weer heel.'); }, 800); }, 2600);
    }
    // de kubus verdwijnt en duikt ergens anders op (op iets dat in beeld is)
    function teleport(r) {
      const b = r.b, nu = draagVlak(b);
      const keus = wereld.vast.filter(s => s !== nu && s.data.anker && !s.rand && s.data.naam !== 'vloer' && s.aabb[2] - s.aabb[0] >= 70 && s.aabb[1] > scrollY + 100 && s.aabb[1] < scrollY + innerHeight - 30);
      if (!keus.length) { wiebel(r, 1); bel(r, 'Nergens plek.'); return 400; }
      // een vrij plekje: niet bovenop een ander rommeltje
      const w2 = (b.aabb[2] - b.aabb[0]) / 2 + 4, vrij = (s, x) => { const y = topVan(s, x); return !rommels.some(q => q !== r && !q.weg && q.b.aabb[0] < x + w2 && q.b.aabb[2] > x - w2 && q.b.aabb[3] > y - 60 && q.b.aabb[1] < y); };
      let s = null, x = 0;
      for (let i = 0; i < 24 && !s; i++) { const z = keus[Math.floor(Math.random() * keus.length)], xx = z.aabb[0] + 30 + Math.random() * (z.aabb[2] - z.aabb[0] - 60); if (vrij(z, xx)) { s = z; x = xx; } }
      if (!s) { wiebel(r, 1); bel(r, 'Nergens plek.'); return 400; }
      flits(b.x, b.y, 'rgba(130,220,255,.95)', 140); Klank.tik('zap', 900);
      const zet = () => {
        opRust(r, x + b.vorm.ox, topVan(s, x), 0); if (!RUSTIG) { b.y -= 30; b.py = b.y; }
        wereld.vrijMaken(b); wereld.wek(b); teken(1); flits(b.x, b.y, 'rgba(130,220,255,.95)', 140); Klank.tik('zap', 700, 'zap2');
        if (RUSTIG) { b.slaap = steunt(b); bewaar(); } else wek();
        speel(r.el, [{ opacity: 0 }, { opacity: 1 }], { duration: RUSTIG ? 10 : 260 });
      };
      if (RUSTIG) { zet(); aankondig('Blauwe kubus: hij staat nu ergens anders.'); return 300; }
      const an = speel(r.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
      setTimeout(() => { if (an) an.cancel(); zet(); }, 230);
      aankondig('Blauwe kubus: hij verdwijnt en duikt ergens anders op.'); return 700;
    }
    const KUNST = {
      hamer(r) {
        if (!hamerWaard) { if (!probeerHamer(r)) return 500; } else { bliksem(r); bel(r, 'Donder!'); }
        if (!RUSTIG) { wereld.wek(r.b); r.b.vy = -480; r.b.w = 0; wek(); }
        return 800;
      },
      kubus: teleport,
      stenen(r) {
        kqa(r, '.rm-steen').forEach((g, i) => speel(g, RUSTIG ? [{ opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }] : [{ transform: 'scale(1)' }, { transform: 'scale(1.45)' }, { transform: 'scale(1)' }], { duration: 380, delay: i * 110 }));
        Klank.tik('fonkel', 900);
        setTimeout(() => {
          Klank.tik('knip', 1000); bel(r, 'Knip!');
          const ander = rommels.filter(q => q !== r && !q.weg).sort(() => Math.random() - 0.5), n = Math.floor(ander.length / 2);
          ander.slice(0, n).forEach(q => {
            const v = Math.random() * 350;
            speel(q.el, [{ opacity: 1 }, { opacity: 0, offset: 0.22 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], { duration: 3600, delay: v });
            for (let i = 0; i < 4; i++) setTimeout(() => deeltje('<i></i>', q.b.x - 3 + (Math.random() - 0.5) * 30, q.b.y - 3 + (Math.random() - 0.5) * 24, 14 + Math.random() * 26, -18 - Math.random() * 26, 900 + Math.random() * 400, 'rm-stof'), v + i * 70);
          });
          aankondig(`Zes steentjes: knip! ${n} rommeltjes zijn even weg.`);
        }, 6 * 110 + 280);
        return 4500;
      },
      klok(r) {
        bliksem(r); bel(r, '10:04!'); aankondig('Klokje: de bliksem slaat in, en hij blijft stilstaan op 10:04.');
        if (!RUSTIG) {
          speel(kq(r, '.rm-uur'), [{ transform: 'rotate(302deg)' }, { transform: 'rotate(1022deg)' }], { duration: 1500, easing: 'cubic-bezier(.3,0,.2,1)' });
          speel(kq(r, '.rm-min'), [{ transform: 'rotate(24deg)' }, { transform: 'rotate(2184deg)' }], { duration: 1500, easing: 'cubic-bezier(.3,0,.2,1)' });
          for (let i = 1; i < 6; i++) setTimeout(() => Klank.tik('klik', 700, 'klok' + i), 200 + i * 200);
        }
        return 1700;
      },
      foto(r) {
        kqa(r, '.rm-kind').forEach((k, i) => speel(k, [{ opacity: 1 }, { opacity: 0, offset: 0.3 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], { duration: 2400, delay: i * 320 }));
        bel(r, 'Ze vervagen!'); Klank.tik('brom', 600);
        setTimeout(() => { bel(r, 'Nog net op tijd!'); Klank.tik('ding', 600); }, 3100);
        aankondig('Familiefoto: de kinderen vervagen, en komen nog net op tijd terug.'); return 3300;
      },
      meter(r) {
        const nd = kq(r, '.rm-naald');
        if (RUSTIG) { bel(r, '88!'); aankondig('Snelheidsmeter: 88! Er gebeurt iets.'); return 600; }
        const an = speel(nd, [{ transform: 'rotate(-110deg)' }, { transform: 'rotate(96deg)' }], { duration: 1000, easing: 'ease-in', fill: 'forwards' });
        Klank.tik('zoef', 900);
        setTimeout(() => {
          const b = r.b, links = b.x > docB / 2;
          flits(b.x, b.y, 'rgba(255,255,255,.95)', 170); Klank.tik('knal', 1000); bel(r, '88!');
          for (const dy of [-5, 4]) {
            const v = document.createElement('span'); v.className = 'rm-vuur' + (links ? ' links' : ''); v.setAttribute('aria-hidden', 'true');
            v.style.left = Math.round(links ? b.x - 150 : b.x) + 'px'; v.style.top = Math.round(b.aabb[3] - 9 + dy) + 'px'; laag.appendChild(v);
            speel(v, [{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: 1, offset: 0.3 }, { transform: 'scaleX(1)', opacity: 0 }], { duration: 1300, easing: 'ease-out' }); weg(v, 1350);
          }
          speel(r.el, [{ opacity: 1 }, { opacity: 0, offset: 0.06 }, { opacity: 0, offset: 0.85 }, { opacity: 1 }], { duration: 1700 });
          setTimeout(() => { if (an) an.cancel(); flits(r.b.x, r.b.y, 'rgba(255,255,255,.9)', 130); Klank.tik('plof', 700, 'meter-terug'); aankondig('Snelheidsmeter: 88! Hij was even weg, en is terug.'); }, 1450);
        }, 1000);
        return 2800;
      },
      computer(r) {
        const t = kqa(r, '.rm-cijfers text'), oud = t.map(e => e.textContent);
        aankondig('Oude computer: de enge cijfers zijn verfijnd.');
        if (RUSTIG) { bel(r, 'Verfijnd: 100%'); return 600; }
        let n = 0;
        const iv = setInterval(() => {
          t.forEach(e => { e.textContent = e.textContent.replace(/\d/g, () => String(Math.floor(Math.random() * 10))); });
          if (n % 2 === 0) Klank.tik('klik', 600, 'pc' + (n % 4));
          if (++n >= 14) { clearInterval(iv); t.forEach((e, i) => { e.textContent = oud[i]; }); bel(r, 'Verfijnd: 100%'); Klank.tik('ding', 600); }
        }, 75);
        return 1300;
      },
      wafel(r) {
        const i = r.hap || 0, c = kq(r, '.rm-hap' + i); if (c) c.setAttribute('r', '6.5'); r.hap = i + 1; Klank.tik('hap', 800);
        if (r.hap < 3) { bel(r, i ? 'Nog een hap!' : 'Hap!'); aankondig('Wafel: hap!'); return 250; }
        bel(r, 'Wafelfeest!'); aankondig('Wafel: op! Wafelfeest.');
        setTimeout(() => { kqa(r, '.rm-hap').forEach(h => h.setAttribute('r', '0')); r.hap = 0; Klank.tik('ding', 600); bel(r, 'Nog een wafel!'); }, 1900);
        return 2100;
      },
      vingerval(r) {
        if (!RUSTIG) speel(kq(r, '.tek'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.3,.84)', offset: 0.4 }, { transform: 'scale(.95,1.05)', offset: 0.7 }, { transform: 'scale(1,1)' }], { duration: 700, easing: 'ease-out' });
        Klank.tik('boing', 700, 1.3); bel(r, 'Hoera.'); aankondig('Vingerval: hoera.'); return 750;
      },
      bordje(r) {
        const p = kq(r, '.rm-plakker'); if (p) p.setAttribute('opacity', '0');
        Klank.tik('scheur', 900); bel(r, 'Oeps!');
        if (!RUSTIG) {
          const k = g => [{ transform: 'none' }, { transform: `translate(${-2.5 * g}px,1px) rotate(${-10 * g}deg)`, offset: 0.3 }, { transform: `translate(${-2.5 * g}px,1px) rotate(${-10 * g}deg)`, offset: 0.65 }, { transform: 'none' }];
          speel(kq(r, '.rm-links'), k(1), { duration: 1300, easing: 'ease-in-out' }); speel(kq(r, '.rm-rechts'), k(-1), { duration: 1300, easing: 'ease-in-out' });
        }
        setTimeout(() => { if (p) p.setAttribute('opacity', '1'); Klank.tik('plak', 700); bel(r, 'GELOOF!'); aankondig('Bordje: gescheurd en weer vastgeplakt. Geloof!'); }, RUSTIG ? 300 : 1150);
        return 1500;
      },
      koekjes(r) {
        if (!RUSTIG) speel(kq(r, '.rm-deksel'), [{ transform: 'rotate(0deg)' }, { transform: 'translateY(-3px) rotate(-12deg)', offset: 0.3 }, { transform: 'rotate(0deg)' }], { duration: 750, easing: 'ease-out' });
        deeltje('<svg viewBox="0 0 14 14"><rect x="3" y="1" width="8" height="12" rx="2" fill="#E9C27A" stroke="#231A26" stroke-width="1.6"/></svg>', r.b.x - 7, r.b.aabb[1] + 4, r.b.x > docB / 2 ? -46 : 46, -46, 900);
        Klank.tik('hout', 600, r.id); bel(r, 'Voor de baas!'); aankondig('Koekjes: elke ochtend vers, voor de baas.'); return 900;
      },
      donutdoos(r) {
        if (!RUSTIG) speel(kq(r, '.rm-wip'), [{ transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(-9px) rotate(-10deg)', offset: 0.4 }, { transform: 'translateY(0) rotate(0deg)' }], { duration: 650, easing: 'ease-out' });
        const tot = (12 - new Date().getDay()) % 7, t = tot === 0 ? 'Het is vrijdag!' : tot === 1 ? 'Morgen is het vrijdag' : `Nog ${tot} dagen tot vrijdag`;
        Klank.tik('plastic', 600, r.id); bel(r, t); aankondig('Doos donuts: ' + t.toLowerCase() + '.'); return 700;
      },
      glaasjes(r) {
        if (!RUSTIG) speel(kq(r, '.rm-wip'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-7px)', offset: 0.35 }, { transform: 'translateY(-7px)', offset: 0.6 }, { transform: 'translateY(0)' }], { duration: 800, easing: 'ease-in-out' });
        Klank.tik('glas', 500, r.id); bel(r, 'Gewoon een hobby.'); aankondig('Kistje met glaasjes: gewoon een hobby. Echt.'); return 850;
      },
      kopje(r) {
        if (!RUSTIG) speel(kq(r, '.rm-damp'), [{ transform: 'translateY(0)', opacity: 0.8 }, { transform: 'translateY(-6px)', opacity: 0 }, { transform: 'translateY(3px)', opacity: 0, offset: 0.55 }, { transform: 'translateY(0)', opacity: 0.8 }], { duration: 1600 });
        Klank.tik('tink', 700, r.id); bel(r, 'Thee?'); aankondig('Theekopje: thee?'); return 900;
      },
      hert(r) {
        speel(kq(r, '.rm-oog'), [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { duration: 1900 });
        Klank.tik('brom', 800); bel(r, 'Altijd.'); aankondig('Zwart hertje: het kijkt je aan. Altijd.'); return 1900;
      }
    };
    function knipoogActie(r) {
      toonKaart(r, 2800);
      if (r.bezig || (r.b.kin && !RUSTIG)) return;
      const f = KUNST[r.soort]; if (!f) return;
      const ms = f(r) || 600; r.bezig = true; setTimeout(() => { r.bezig = false; }, ms);
    }

    // ---------- uitkomsten voor iedereen (ook voor schermlezers)
    let meldEl = null;
    function aankondig(t) { if (!meldEl) return; meldEl.textContent = ''; setTimeout(() => { meldEl.textContent = t; }, 30); }
    function bel(r, tekst) {
      const d = document.createElement('div'); d.className = 'rm-bel'; d.textContent = tekst; d.setAttribute('aria-hidden', 'true'); laag.appendChild(d);
      const w = d.offsetWidth, l = Math.max(8, Math.min(docB - w - 8, r.b.x - w / 2)), y = Math.min(r.b.y - 44, r.b.aabb[1] - 30);
      const k = [{ transform: `translate(${l}px,${y}px) scale(.6)`, opacity: 0 }, { transform: `translate(${l}px,${y - 14}px) scale(1)`, opacity: 1, offset: .2 }, { transform: `translate(${l}px,${y - 18}px) scale(1)`, opacity: 1, offset: .8 }, { transform: `translate(${l}px,${y - 26}px) scale(1)`, opacity: 0 }];
      d.style.transform = k[1].transform;
      try { const an = d.animate(RUSTIG ? [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { opacity: 0 }] : k, { duration: 1500, easing: 'ease-out' }); an.onfinish = () => d.remove(); } catch (e) { setTimeout(() => d.remove(), 1500); }
    }
    // de sneeuwbol: de vlokjes dwarrelen even rond
    function sneeuwen(r) {
      Klank.tik('glas', 900, 'sneeuwbol-tik');
      if (RUSTIG) { aankondig('Sneeuwbol: het sneeuwt!'); return; }
      r.el.querySelectorAll('.sb-vlok').forEach((c, i) => { try { c.animate([{ transform: 'translate(0px,0px)' }, { transform: `translate(${(i % 3 - 1) * 4}px,-7px)`, offset: 0.25 }, { transform: `translate(${i % 2 ? 3 : -3}px,${7 + (i % 3) * 2}px)`, offset: 0.7 }, { transform: 'translate(0px,0px)' }], { duration: 2000 + i * 130, easing: 'ease-in-out' }); } catch (e) {} });
    }
    function hupje(r) { r.el.classList.remove('hup'); void r.el.offsetWidth; r.el.classList.add('hup'); }

    // ---------- aanraken: oppakken, gooien, tikken
    let greep = null;
    function koppel(r) {
      const el = r.el;
      el.addEventListener('pointerdown', e => {
        if (greep || (e.pointerType === 'mouse' && e.button !== 0)) return;
        if (r.park) { e.preventDefault(); stopGlij(); greep = { r, id: e.pointerId, x0: e.pageX, y0: e.pageY, t0: performance.now(), cx: e.clientX, cy: e.clientY, sleept: false, veer: null, park: true }; try { el.setPointerCapture(e.pointerId); } catch (x) {} return; }
        e.preventDefault(); Klank.start(); bouwWereld(); clearTimeout(r.kaartKlok);
        try { (e.target.setPointerCapture ? e.target : el).setPointerCapture(e.pointerId); } catch (x) {}
        stopGlij();
        greep = { r, id: e.pointerId, x0: e.pageX, y0: e.pageY, t0: performance.now(), cx: e.clientX, cy: e.clientY, sleept: false, veer: null };
      });
      el.addEventListener('pointermove', e => {
        if (!greep || greep.id !== e.pointerId) return;
        greep.cx = e.clientX; greep.cy = e.clientY;
        const x = e.pageX, y = e.pageY;
        if (greep.schuif) { const S = greep.schuif, nu = performance.now(); rol.scrollLeft = S.s0 - (x - greep.x0); S.v = 0.7 * S.v + 0.3 * (x - S.lx) / Math.max(8, nu - S.t); S.t = nu; S.lx = x; return; }
        if (!greep.sleept && Math.hypot(x - greep.x0, y - greep.y0) > 6) {
          if (RJ && rol && greep.r.rij != null && (greep.park || (e.pointerType !== 'mouse' && Math.abs(x - greep.x0) > Math.abs(y - greep.y0) * 1.15))) { verbergKaart(); greep.schuif = { s0: rol.scrollLeft + (x - greep.x0), t: performance.now(), v: 0, lx: x }; rol.scrollLeft = greep.schuif.s0 - (x - greep.x0); return; }
          startSlepen(x, y);
        }
        if (greep.sleept) volg(x, y);
      });
      const los = e => {
        if (!greep || greep.id !== e.pointerId) return;
        const g = greep; greep = null;
        if (g.schuif) { glij(-g.schuif.v * 16); return; }
        if (g.park) { if (RJ && rol && g.r.rij != null) rol.scrollTo({ left: Math.max(0, g.r.rij - (RJ.winR - RJ.winL) / 2), behavior: RUSTIG ? 'auto' : 'smooth' }); return; }
        if (!g.sleept) { if (e.type === 'pointerup' && performance.now() - g.t0 < 400) actie(g.r, e.pageX); return; }
        if (g.r.soort === 'potlood') stopTekenen(true);
        else if (g.veer) {
          wereld.laatLos(g.veer); const b = g.r.b, sp = Math.hypot(b.vx, b.vy); if (sp > 3600) { b.vx *= 3600 / sp; b.vy *= 3600 / sp; }
          wereld.vrijMaken(b); g.r.liftDoel = 0; g.r.el.classList.remove('vast'); if (sp > 700) Klank.tik('gooi', sp * 0.5);
          if (g.r.soort === 'dobbelsteen') g.r.gerold = true;
          wek();
        } else if (RUSTIG) { g.r.liftDoel = 0; g.r.el.classList.remove('vast'); teken(1); bewaar(); }
      };
      el.addEventListener('pointerup', los); el.addEventListener('pointercancel', los); el.addEventListener('lostpointercapture', los);
      el.addEventListener('click', e => e.preventDefault());
      el.addEventListener('pointerover', e => { // een klein hupje als de muis erover gaat
        if (e.pointerType !== 'mouse' || greep || RUSTIG || teZwaar(r)) return;
        const nu = performance.now(); if (r.hupKlok && nu - r.hupKlok < 700) return; r.hupKlok = nu;
        const b = r.b; if (!b.slaap || b.kin) return; wereld.wek(b); b.vy = -150; b.w = (Math.random() - 0.5) * 2; wek();
      });
      // het kaartje met de naam: als de muis erop blijft staan, of met het toetsenbord
      if (r.d.knipoog) {
        el.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(r.kaartKlok); r.kaartKlok = setTimeout(() => { if (!greep) toonKaart(r); }, 280); });
        el.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; clearTimeout(r.kaartKlok); verbergKaart(r); });
        el.addEventListener('focus', () => { let z = true; try { z = el.matches(':focus-visible'); } catch (x) {} if (z) toonKaart(r); });
        el.addEventListener('blur', () => verbergKaart(r));
      }
      el.addEventListener('focus', () => { if (!RJ || !rol || r.rij == null) return; const w = RJ.winR - RJ.winL, x = r.rij - RJ.off; if (x < 40 || x > w - 40) rol.scrollTo({ left: Math.max(0, r.rij - w / 2), behavior: RUSTIG ? 'auto' : 'smooth' }); });
      el.addEventListener('keydown', e => {
        const b = r.b;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Klank.start(); bouwWereld(); actie(r, null); return; }
        const duw = { ArrowLeft: [-380, -260], ArrowRight: [380, -260], ArrowUp: [0, -900], ArrowDown: [0, 320] }[e.key];
        if (!duw) return; e.preventDefault(); Klank.start();
        if (teZwaar(r)) { wiebel(r, 0.5); bel(r, 'Te zwaar!'); return; }
        if (RUSTIG) { b.x += Math.sign(duw[0]) * 16; b.y += duw[1] > 0 ? 16 : duw[0] ? 0 : -16; b.px = b.x; b.py = b.y; wereld.vrijMaken(b); teken(1); bewaar(); return; }
        if (b.kin) return; bouwWereld(); wereld.wek(b); b.vx += duw[0]; b.vy += duw[1]; if (duw[0]) b.w += duw[0] / 60; wek();
      });
    }
    // na het vegen: de plank glijdt nog even door (zoals gewoon scrollen)
    function glij(v) {
      stopGlij(); if (RUSTIG || !rol || Math.abs(v) < 1) return;
      const stap = () => { rol.scrollLeft += v; v *= 0.93; if (Math.abs(v) > 0.4) rolGlij = requestAnimationFrame(stap); else rolGlij = 0; };
      rolGlij = requestAnimationFrame(stap);
    }
    function startSlepen(x, y) {
      const g = greep, r = g.r; g.sleept = true; tril(4); verbergKaart(); r.rij = null;
      if (teZwaar(r) && !probeerHamer(r)) { g.vast = true; return; }
      if (pad && pad.r === r) stopPad();
      if (r.soort === 'potlood') { beginTekenen(r, x, y); return; }
      if (RUSTIG) { g.dx = r.b.x - x; g.dy = r.b.y - y; r.liftDoel = 0.6; r.el.classList.add('vast'); return; }
      g.veer = wereld.pak(r.b, x, y, { hz: 6, zeta: 0.6 }); r.liftDoel = 1; r.el.classList.add('vast'); wek();
    }
    function volg(x, y) {
      const g = greep, r = g.r; if (g.vast) return;
      if (r.soort === 'potlood' && tekenaar && tekenaar.rustig) {
        const T = tekenaar, b = r.b, tx = x + T.dx * 0.3, ty = y + T.dy * 0.3, v = b.vorm, c = Math.cos(SCHRIJF), s = Math.sin(SCHRIJF), lx = PUNT[0] - v.ox, ly = PUNT[1] - v.oy;
        b.a = SCHRIJF; b.x = tx - (c * lx - s * ly); b.y = ty - (s * lx + c * ly); b.px = b.x; b.py = b.y; b.pa = b.a; wereld.werk(b);
        verleng(T.streep, tx, ty); teken(1); return;
      }
      if (r.soort === 'potlood' && tekenaar) { tekenaar.px = x; tekenaar.py = y; return; }
      if (g.veer) { g.veer.tx = Math.max(4, Math.min(docB - 4, x)); g.veer.ty = Math.max(4, Math.min(vloerY - 4, y)); wek(); return; }
      if (RUSTIG) { const b = r.b; b.x = Math.max(20, Math.min(docB - 20, x + g.dx)); b.y = Math.max(20, Math.min(vloerY - 20, y + g.dy)); b.px = b.x; b.py = b.y; wereld.werk(b); teken(1); }
    }
    addEventListener('scroll', () => { if (greep && greep.sleept) volg(greep.cx + scrollX, greep.cy + scrollY); }, { passive: true });
    function actie(r, vanX) {
      if (r.d.knipoog) { knipoogActie(r); return; }
      if (RUSTIG) { // minder beweging: een rustig hupje en de uitkomst, verder niets
        hupje(r);
        if (r.soort === 'dobbelsteen') { zetVlak(r, 1 + Math.floor(Math.random() * 6)); uitslagDobbel(r); bewaar(); }
        else { Klank.tik(r.d.klank, 600, r.id); aankondig(r.d.naam + ': hupje!'); }
        return;
      }
      if (r.b.kin) return;
      if (r.soort === 'dobbelsteen') gooi(r);
      else if (r.soort === 'knikker' || r.soort === 'pepernoot' || r.soort === 'worteltje' || r.soort === 'kerstbal' || r.soort === 'nieuwjaarsmunt') tikKnikker(r, vanX);
      else if (r.soort === 'sneeuwbol') { const b = r.b; wereld.wek(b); b.vy = -300; b.w = (Math.random() < 0.5 ? -1 : 1) * 1.5; sneeuwen(r); wek(); }
      else if (r.soort === 'potlood') krabbel(r);
      else if (r.soort === 'chocoletter' || r.soort === 'goudmijter') { // een sprongetje met een draai
        const b = r.b; wereld.wek(b); b.vy = -560; b.vx = (vanX == null ? (Math.random() - 0.5) : vanX < b.x ? 0.5 : -0.5) * 120; b.w = (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 3);
        Klank.tik(r.d.klank, 700, r.soort + '-tik'); wek();
      }
    }

    // ---------- kantelen en schudden (telefoon en tablet)
    const kantel = {
      aan: false, kreegIets: false, doel: [0, 2600], wekG: [0, 2600], meterKlok: 0, knop: null,
      stap(dt) { if (!this.aan) return; const k = 1 - Math.exp(-dt / 0.07); wereld.gx += (this.doel[0] - wereld.gx) * k; wereld.gy += (this.doel[1] - wereld.gy) * k; },
      orientatie(e) {
        if (e.beta == null || e.gamma == null) return; kantel.kreegIets = true;
        const be = e.beta * Math.PI / 180, ga = e.gamma * Math.PI / 180, gx = Math.cos(be) * Math.sin(ga), gy = Math.sin(be);
        const th = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * Math.PI / 180;
        const x2 = gx * Math.cos(th) + gy * Math.sin(th), y2 = -gx * Math.sin(th) + gy * Math.cos(th);
        kantel.doel = [x2 * wereld.G, Math.max(-0.3, y2) * wereld.G];
        // wie slaapt, wordt pas wakker als de zwaartekracht echt anders staat (niet bij elk trillen van je hand)
        if (Math.hypot(kantel.doel[0] - kantel.wekG[0], kantel.doel[1] - kantel.wekG[1]) > wereld.G * 0.025) { kantel.wekG = kantel.doel.slice(); bouwWereld(); wereld.wekAlles(); wek(); }
      },
      schudKlok: 0,
      beweging(e) {
        const a = e.acceleration; if (!a || a.x == null) return; kantel.kreegIets = true;
        const m = Math.hypot(a.x, a.y, a.z || 0), nu = performance.now();
        if (m < 15 || nu - kantel.schudKlok < 250) return; kantel.schudKlok = nu;
        for (const r of rommels) { const b = r.b; if (b.kin || r.weg || teZwaar(r)) continue; wereld.wek(b); b.vx += (Math.random() - 0.5) * 1600 - a.x * 60; b.vy += -400 - Math.random() * 900; b.w += (Math.random() - 0.5) * 30; }
        for (const r of rommels) if (r.soort === 'sneeuwbol' && !r.weg) sneeuwen(r);
        tril(10); wek();
      },
      uit() {
        this.aan = false; removeEventListener('deviceorientation', this.orientatie); removeEventListener('devicemotion', this.beweging);
        wereld.gx = 0; wereld.gy = wereld.G; this.doel = [0, wereld.G]; bouwWereld(); wereld.wekAlles(); wek();
        if (this.knop) this.knop.setAttribute('aria-pressed', 'false');
      },
      async wissel() {
        if (this.aan) { this.uit(); aankondig('Kantelen staat uit.'); return; }
        Klank.start();
        try {
          if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
            // iPhone en iPad: toestemming vragen, meteen bij de tik (allebei tegelijk, anders is de tik al 'op')
            const vragen = [DeviceOrientationEvent.requestPermission()];
            if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') vragen.push(DeviceMotionEvent.requestPermission().catch(() => 'denied'));
            const ant = await Promise.all(vragen);
            if (ant[0] !== 'granted') { aankondig('Geen toestemming: de rommeltjes werken gewoon zonder kantelen.'); toast('Geen toestemming: ze werken gewoon zonder kantelen.'); return; }
          }
        } catch (e) { toast('Kantelen kan hier niet.'); return; }
        this.aan = true; this.kreegIets = false; this.wekG = [wereld.gx, wereld.gy]; this.doel = [wereld.gx, wereld.gy];
        if (this.knop) this.knop.setAttribute('aria-pressed', 'true');
        addEventListener('deviceorientation', this.orientatie); addEventListener('devicemotion', this.beweging);
        toast('Kantel je telefoon, of schud eens!'); aankondig('Kantelen staat aan.');
        setTimeout(() => { if (kantel.aan && !kantel.kreegIets) { toast('Dit apparaat geeft geen kanteling door.'); kantel.uit(); } }, 1600);
      }
    };
    let toastEl = null, toastKlok = 0;
    function toast(t) { if (!toastEl) return; toastEl.textContent = t; toastEl.classList.add('zichtbaar'); clearTimeout(toastKlok); toastKlok = setTimeout(() => toastEl.classList.remove('zichtbaar'), 2600); }

    // ---------- verborgen: typ "natuurkunde" en zie wat de motor ziet
    const debug = {
      aan: false, doek: null, ctx: null, label: null, tel: [0, 0],
      wissel() {
        this.aan = !this.aan;
        if (!this.doek) { this.doek = document.createElement('canvas'); this.doek.className = 'rm-debug'; this.doek.setAttribute('aria-hidden', 'true'); this.ctx = this.doek.getContext('2d'); this.label = document.createElement('div'); this.label.className = 'rm-debuglabel'; this.label.setAttribute('aria-hidden', 'true'); document.body.appendChild(this.doek); document.body.appendChild(this.label); }
        this.doek.hidden = this.label.hidden = !this.aan; this.teken(performance.now(), 0, 0);
      },
      teken() {
        if (!this.aan) return;
        const dpr = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight, c = this.ctx;
        if (this.doek.width !== Math.round(w * dpr) || this.doek.height !== Math.round(h * dpr)) { this.doek.width = Math.round(w * dpr); this.doek.height = Math.round(h * dpr); }
        c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
        wereld.tekenDebug(c, scrollX, scrollY, { vast: 'rgba(47,111,181,.85)', wakker: '#C8323C', slaap: '#2E8B62', snel: '#C8323C', contact: '#E89B1C' });
        const wakker = wereld.lichamen.filter(b => !b.slaap).length;
        this.label.textContent = raf ? `rekent · ${Math.round(this.tel[0])} stappen/s · ${Math.round(this.tel[1])} beelden/s · ${wakker} wakker` : 'in rust · rekent niets';
      }
    };
    let getypt = '';
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || /input|textarea|select/i.test((e.target && e.target.tagName) || '')) return;
      getypt = (getypt + e.key.toLowerCase()).slice(-11);
      if (getypt === 'natuurkunde') { getypt = ''; debug.wissel(); }
    });
    addEventListener('scroll', () => { if (debug.aan && !raf) debug.teken(); }, { passive: true });

    // ---------- de knopjes (geluid, terugzetten en kantelen): onder de rommelkast
    let knopGroep = null, knopPlek = null;
    function plaatsKnopjes() {
      if (!knopGroep || !kastSec) return;
      if (!knopPlek) { knopPlek = document.createElement('div'); knopPlek.className = 'tg-rommelplek'; }
      if (kastSec.nextElementSibling !== knopPlek) kastSec.after(knopPlek);
      if (knopGroep.parentNode !== knopPlek) knopPlek.appendChild(knopGroep);
      knopPlek.hidden = kastSec.hidden; knopPlek.classList.toggle('rij', kastSec.classList.contains('rij'));
    }
    function knopjes() {
      if (knopGroep) return;
      const w = document.createElement('div'); w.className = 'tg-rommelknop'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'De rommeltjes in de kast');
      const kan = typeof DeviceOrientationEvent !== 'undefined' && window.matchMedia && matchMedia('(any-pointer: coarse)').matches && !RUSTIG;
      w.innerHTML = `<button type="button" class="tg-rk-geluid" aria-pressed="${Klank.aan}" aria-label="Geluid van de rommeltjes"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path class="rk-golf" d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/><path class="rk-stil" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button>` +
        `<button type="button" class="tg-rk-terug" aria-label="Zet de rommeltjes terug op hun plek"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4.5v4h4"/></svg></button>` +
        (kan ? `<button type="button" class="tg-rk-kantel" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="3.5" width="9" height="16" rx="2" transform="rotate(18 12.5 11.5)"/><path d="M3.5 15.5a8 8 0 0 0 4 4.5M20.5 8.5a8 8 0 0 0-4-4.5"/></svg><span>Kantel</span></button>` : '');
      knopGroep = w;
      const gk = w.querySelector('.tg-rk-geluid');
      gk.addEventListener('click', () => { const aan = !Klank.aan; Klank.zetAan(aan); gk.setAttribute('aria-pressed', String(aan)); bewaar(); toast(aan ? 'Geluid van de rommeltjes staat aan.' : 'Geluid van de rommeltjes staat uit.'); });
      w.querySelector('.tg-rk-terug').addEventListener('click', legTerug);
      const kk = w.querySelector('.tg-rk-kantel'); if (kk) { kantel.knop = kk; kk.addEventListener('click', () => kantel.wissel()); }
    }

    // ---------- alles terug op zijn plek
    function legTerug() {
      if (greep) return;
      if (tekenaar) stopTekenen(false); if (pad) stopPad();
      for (const s of stroken.slice()) haalWeg(s);
      for (const r of rommels) { if (r.park) parkeer(r, false); r.rij = null; }
      if (rol) { stopGlij(); rol.scrollLeft = 0; }
      bouwWereld();
      for (const r of rommels) {
        if (r.weg) continue; const b = r.b;
        b.kin = false; b.st = b.data.st0; r.liftDoel = 0;
        thuis(r);
      }
      for (const r of rommels) { if (r.weg) continue; wereld.vrijMaken(r.b); r.b.slaap = steunt(r.b); r.b.rust = 0; if (!r.b.slaap) wek(); }
      teken(1); opslag = Object.assign(lees(), { p: {} }); schrijf(opslag);
      Klank.start(); Klank.tik('hout', 500, 'terug'); aankondig('De rommeltjes liggen weer op hun plek.'); toast('Alles staat weer op zijn plek.');
    }

    // ---------- starten
    function start() {
      if (laag) return;
      laag = document.createElement('div'); laag.id = 'rm-laag';
      lijnen = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lijnen.id = 'rm-lijnen'; lijnen.setAttribute('aria-hidden', 'true');
      meldEl = document.createElement('div'); meldEl.className = 'rm-weg'; meldEl.setAttribute('aria-live', 'polite');
      toastEl = document.createElement('div'); toastEl.className = 'rm-toast'; toastEl.setAttribute('role', 'status');
      document.body.appendChild(lijnen); document.body.appendChild(laag); document.body.appendChild(meldEl); document.body.appendChild(toastEl);
      // wat je met de feestdagen kreeg, staat meteen in de kast (anders groeit hij zichtbaar als feest.js later binnenkomt)
      try { const fz = JSON.parse(localStorage.getItem('rommelhoekje-feest-v1') || 'null'), st = fz && Array.isArray(fz.st) ? fz.st : [], ID = { chocoletter: 'hp-chocoletter', worteltje: 'hp-worteltje', goudmijter: 'mijter26', kerstbal: 'hp-kerstbal', sneeuwbol: 'hp-sneeuwbol', nieuwjaarsmunt: 'munt2027' }; FEESTSPUL.forEach(s => { if (st.indexOf(ID[s]) >= 0 && KAST_VAK.indexOf(s) < 0) KAST_VAK.push(s); }); } catch (e) {}
      KAST_VAK.forEach(s => maak(s, 'kast', 0));
      // de rommelkast: een lege plek in de pagina (tussen de advertentie en Alle spellen), of in de kantlijn
      kastSec = document.createElement('section'); kastSec.className = 'tg-kast'; kastSec.setAttribute('aria-hidden', 'true'); kastSec.hidden = true;
      const spellen = $('#spellen'); if (spellen) spellen.before(kastSec); else document.body.appendChild(kastSec);
      kastEl = document.createElement('div'); kastEl.className = 'rm-kast'; kastEl.setAttribute('aria-hidden', 'true');
      knopjes();
      if (window.__uilWacht) { uil = window.__uilWacht; uil.classList.add('op-kast'); window.__uilWacht = null; }
      bouwWereld();
      beginPlek();
      for (const r of rommels) if (!r.weg && !r.b.slaap) { wek(); break; }
      let herKlok = 0;
      const herbouw = () => { clearTimeout(herKlok); herKlok = setTimeout(() => { bouwWereld(); naVerspringen(); }, 150); };
      addEventListener('resize', herbouw);
      addEventListener('load', herbouw);
      setTimeout(herbouw, 900);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(herbouw);
      if ('ResizeObserver' in window) { let eerste = true; new ResizeObserver(() => { if (eerste) { eerste = false; return; } herbouw(); }).observe(document.body); }
      document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.tg-filters button')) setTimeout(herbouw, 30); });
    }
    // (de feestdagen) pepernoten tussen de rommeltjes, alleen met Sinterklaas (feest-home.js zet ze aan en uit)
    const PEPERNOOT = [['feest', 0.12], ['feest', 0.2], ['feest', 0.84], ['feest', 0.9]];
    function pepernoten(aan) {
      if (!laag) return;
      const er = rommels.filter(r => r.soort === 'pepernoot');
      if (aan && !er.length) {
        bouwWereld(); const bewaard = opslag.p || {};
        PEPERNOOT.forEach((x, i) => {
          const r = maak('pepernoot', 'feest', i); r.thuisAnker = x[0]; r.thuisF = x[1];
          const p = bewaard[r.id], s = p && p[0] !== 'kast-rij' && ankerVast(p[0]);
          if (s) { const b = r.b; b.x = s.aabb[0] + Math.max(8, Math.min(s.aabb[2] - s.aabb[0] - 8, p[1])); b.y = s.aabb[1] + p[2]; b.a = p[3] || 0; b.px = b.x; b.py = b.y; b.pa = b.a; wereld.werk(b); } else thuis(r);
          wereld.vrijMaken(r.b); r.b.slaap = steunt(r.b); if (!r.b.slaap) wek();
        });
        teken(1);
      } else if (!aan && er.length) {
        for (const r of er) { if (greep && greep.r === r) greep = null; r.el.remove(); r.sch = null; const i = wereld.lichamen.indexOf(r.b); if (i >= 0) wereld.lichamen.splice(i, 1); rommels.splice(rommels.indexOf(r), 1); }
      }
    }
    // (de feestdagen) wat je op pakjesavond uitpakte (de chocoladeletter, het marsepeinen worteltje en de Gouden Mijter): voor altijd in de
    // rommelkast, in een eigen vakje achter de knipoogjes (de kast groeit mee). feest-home.js geeft de lijst met wat je hebt.
    const FEESTSPUL = ['chocoletter', 'worteltje', 'goudmijter', 'kerstbal', 'sneeuwbol', 'nieuwjaarsmunt'];
    function feestRommels(lijst) {
      if (!laag) return;
      const nieuw = FEESTSPUL.filter(s => lijst.indexOf(s) >= 0 && KAST_VAK.indexOf(s) < 0);
      if (!nieuw.length) return;
      for (const s of nieuw) KAST_VAK.push(s);
      const rs = nieuw.map(s => maak(s, 'kast', 0));
      bouwWereld(); const bewaard = opslag.p || {};
      for (const r of rs) {
        const p = bewaard[r.id], b = r.b;
        if (p && p[0] === 'kast-rij' && RJ) { r.rij = Math.max(KAST.wand + 10, Math.min(RJ.w - KAST.wand - 10, +p[1] || 0)); b.x = RJ.x0 + r.rij; b.y = RJ.plankY + (+p[2] || 0); b.a = +p[3] || 0; b.px = b.x; b.py = b.y; b.pa = b.a; wereld.werk(b); plaatsInRij(r); }
        else { const s = p && p[0] !== 'kast-rij' && ankerVast(p[0]); if (s) { b.x = s.aabb[0] + Math.max(8, Math.min(s.aabb[2] - s.aabb[0] - 8, p[1])); b.y = s.aabb[1] + p[2]; b.a = p[3] || 0; b.px = b.x; b.py = b.y; b.pa = b.a; wereld.werk(b); } else thuis(r); }
        wereld.vrijMaken(b); b.slaap = steunt(b); if (!b.slaap) wek();
      }
      teken(1);
    }
    function naVerspringen() { for (const r of rommels) { if (r.weg) continue; wereld.vrijMaken(r.b); if (!r.b.kin && !steunt(r.b)) { wereld.wek(r.b); wek(); } } teken(1); }
    // (het Au!-grapje, in het grapjesblok: zes keer snel op het bordje Rommelkast) alles in de kast springt even op, behalve de te zware hamer
    function springOp() {
      if (!laag || RUSTIG) return;
      for (const q of rommels) if (!q.weg && !q.park && !q.b.kin && !teZwaar(q) && !(greep && greep.r === q)) { wereld.wek(q.b); q.b.vy -= 480 + Math.random() * 260; q.b.w += (Math.random() - 0.5) * 10; }
      Klank.start(); Klank.tik('hout', 700); wek();
    }
    return { start, springOp, wereld, rommels, get raf() { return raf; }, bouwWereld, stap, teken, wek, legTerug, pepernoten, feestRommels, actie: (id, x) => actie(rommels.find(r => r.id === id), x), debug, botsing: Fysica.botsing };
  })();
  function zetRommeltjes() { try { RM.start(); window.__rommeltjes = RM; } catch (e) { if (window.reportError) reportError(e); } }

  // ================= starten, en daarna de homepage zacht laten verschijnen
  const klaar = () => requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('hp-klaar')));
  const begin = () => { try { bouw(); } finally { klaar(); } };
  if ($('.v8')) begin();
  else { const w = new MutationObserver(() => { if ($('.v8')) { w.disconnect(); begin(); } }); w.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(() => { w.disconnect(); klaar(); }, 2500); }
})();
